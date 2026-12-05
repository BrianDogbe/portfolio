// Set NEXT_PUBLIC_SITE_URL in Vercel (for example https://briandogbe.com) once the domain is live.
// It is used for link previews and the sitemap.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
