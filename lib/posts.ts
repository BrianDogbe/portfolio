// Posts for the Writing section. Text can use **bold**, *italic* and `code` inline.

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; lang: string; code: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, e.g. 2026-12-29 */
  date: string;
  blocks: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "never-let-the-browser-set-the-price",
    title: "Never let the browser set the price",
    summary:
      "Why the checkouts I build send only items and quantities, and let the database look up prices, lock stock and save the whole order in one step.",
    date: "2026-12-29",
    blocks: [
      { type: "p", text: "When I built an ordering website for a restaurant in Tema and an online store for a fragrance retailer in Accra, one rule shaped the checkout more than anything else: the customer’s browser never decides what anything costs." },
      { type: "h2", text: "The problem" },
      { type: "p", text: "A shopping bag lives in the customer’s browser, and anything in the browser can be changed. With the browser’s developer tools, anyone can edit the request that goes to the server and send a price of GH₵ 1 for a GH₵ 120 meal. If the server saves whatever total the browser sends, sooner or later someone pays the wrong amount, on purpose or because of a bug." },
      { type: "p", text: "Two other problems hide in the same place:" },
      {
        type: "ul",
        items: [
          "**The last item.** Two customers can try to buy the last portion at the same moment. If both checks happen before either order is saved, both succeed and the shop sells something it doesn’t have.",
          "**Half-saved orders.** If the order is saved in several separate steps and one step fails, the shop is left with an order that has no items, or stock that went down for an order that never existed.",
        ],
      },
      { type: "h2", text: "What the browser sends" },
      { type: "p", text: "The browser only sends *what* the customer wants and *how many*:" },
      { type: "code", lang: "json", code: "[\n  { \"variant_id\": \"6f1c…\", \"quantity\": 2 },\n  { \"variant_id\": \"a93e…\", \"quantity\": 1 }\n]" },
      { type: "p", text: "No prices and no totals. Even if someone edits this, the worst they can do is ask for a different dish." },
      { type: "h2", text: "What the database does" },
      { type: "p", text: "One database function takes that list and does everything else: it checks each item, looks up the real price, locks the stock while it counts, and saves the order. Here is a simplified version of the idea (an example written for this post, not code from either client’s project):" },
      { type: "code", lang: "sql", code: "create or replace function public.place_order(p_items jsonb)\nreturns uuid\nlanguage plpgsql\nsecurity definer\nset search_path = ''\nas $$\ndeclare\n  v_order   uuid;\n  v_item    jsonb;\n  v_variant public.variants;\n  v_qty     int;\n  v_total   int := 0;  -- money in pesewas (GH₵ 1 = 100), so there is no rounding\nbegin\n  insert into public.orders (total_pesewas) values (0) returning id into v_order;\n\n  for v_item in select * from jsonb_array_elements(p_items) loop\n    v_qty := (v_item ->> 'quantity')::int;\n    if v_qty is null or v_qty not between 1 and 20 then\n      raise exception 'INVALID_QUANTITY';\n    end if;\n\n    -- \"for update\" locks this row until the order is saved,\n    -- so a second customer waits instead of buying the same last portion.\n    select * into v_variant\n      from public.variants\n     where id = (v_item ->> 'variant_id')::uuid and is_active\n       for update;\n\n    if not found then raise exception 'UNAVAILABLE'; end if;\n    if v_variant.stock < v_qty then raise exception 'OUT_OF_STOCK'; end if;\n\n    update public.variants set stock = stock - v_qty where id = v_variant.id;\n\n    insert into public.order_items (order_id, variant_id, unit_price_pesewas, quantity)\n    values (v_order, v_variant.id, v_variant.price_pesewas, v_qty);\n\n    v_total := v_total + v_variant.price_pesewas * v_qty;\n  end loop;\n\n  update public.orders set total_pesewas = v_total where id = v_order;\n  return v_order;\nend $$;" },
      { type: "p", text: "Three details do most of the work:" },
      {
        type: "ol",
        items: [
          "**The price comes from the database.** `v_variant.price_pesewas` is read from the table, never from the request.",
          "**The row lock.** `for update` makes a second checkout wait until the first one is finished, so the stock check and the stock update can’t be split by another order.",
          "**All or nothing.** The whole function runs as one transaction. If any check fails and raises an error, everything it did is undone: no half-saved order, and no stock taken for nothing.",
        ],
      },
      { type: "p", text: "The function is also locked away from the browser. Only my server code can call it:" },
      { type: "code", lang: "sql", code: "revoke execute on function public.place_order(jsonb) from public, anon, authenticated;" },
      { type: "h2", text: "One more layer: limits on the server" },
      { type: "p", text: "A correct price doesn’t stop someone from placing fake orders that use up the stock. So before calling the function, the server counts recent orders. On the restaurant site it allows at most 3 orders from one phone number in 10 minutes, and 40 orders in total in 5 minutes. A real customer never comes close; a script sending hundreds of orders stops quickly." },
      { type: "h2", text: "What I took from it" },
      { type: "p", text: "The screens are there to make ordering easy, not to enforce the rules. Anything that matters, like prices, stock, opening hours and who can see what, belongs in the database or on the server, where the customer can’t change it. The checkout code then stays simple: the browser asks, and the database decides." },
    ],
  },
];
