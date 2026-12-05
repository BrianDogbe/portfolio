# Brian Dela Dogbe: portfolio

My personal portfolio website: client work, personal projects, experience, skills and services.

Built with **Next.js 16** (App Router), **React 19** and **TypeScript**, with plain CSS and no other dependencies.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (also checks TypeScript) |
| `npm run start` | Run the production build |
| `npm run typecheck` | TypeScript check only |

## Where things live

| Path | Contents |
| --- | --- |
| `lib/data.ts` | All the content: profile, projects, experience, skills, services |
| `app/page.tsx` | Home page |
| `app/projects/[slug]/page.tsx` | One page per project, with the full screenshot gallery |
| `app/globals.css` | All styles and design tokens |
| `public/projects/` | Project screenshots (WebP) |
| `public/Brian-Dela-Dogbe-CV.pdf` | CV download |

To add or update a project, edit `lib/data.ts` and put its screenshots in `public/projects/<slug>/`.

## Deploy

1. Push this folder to a new GitHub repository.
2. Import the repository on [Vercel](https://vercel.com/new) and deploy (no settings needed).
3. Once you have your own domain, add it in Vercel and set the environment variable
   `NEXT_PUBLIC_SITE_URL` to it (for example `https://briandogbe.com`), then redeploy.
   It is used for link previews and the sitemap.
