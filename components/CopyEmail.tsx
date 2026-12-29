"use client";

import { useEffect, useState } from "react";

type Props = {
  email: string;
  className?: string;
};

// Copies the email address, for visitors whose computer has no email app set up.
// The label changes to confirm the copy, and screen readers hear it through the live region.
export function CopyEmail({ email, className }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      // Older browsers, or a page without clipboard permission: fall back to a hidden text box.
      const box = document.createElement("textarea");
      box.value = email;
      box.setAttribute("readonly", "");
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      box.remove();
      setState(ok ? "copied" : "failed");
    }
  }

  const label = state === "copied" ? "Email copied" : state === "failed" ? "Couldn't copy" : "Copy email";

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}
