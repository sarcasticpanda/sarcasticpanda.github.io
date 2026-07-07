# lunarpanda.me

Personal portfolio for **Saubhagya Kashyap** (`sarcasticpanda`) — Data Scientist · ML / GenAI Engineer.

Live at **[lunarpanda.me](https://lunarpanda.me)**. Sawad-inspired dark editorial UI, built on the content of a data/AI engineer.

## Stack

- **Next.js** (App Router) with static export (`output: 'export'`) — no server runtime
- **Tailwind CSS** with custom Sawad design tokens
- **Framer Motion** for scroll-reveal + hover motion
- Blog posts authored as TSX in `components/posts/`
- Deployed to **GitHub Pages** via GitHub Actions (`.github/workflows/deploy.yml`)

## Commands

```bash
npm install      # install deps
npm run dev      # local dev at http://localhost:3000
npm run build    # static export to ./out
```

## Where the content lives

Everything is data-driven from two files — edit these to change the site:

- `lib/content.ts` — profile, stats, projects, experience, skills, certifications, hackathons, contact
- `lib/posts.ts` — blog post metadata (bodies in `components/posts/<slug>.tsx`)

## Swapping in real assets (placeholders today)

- **Portrait photo:** drop `public/portrait.jpg`, then set `USE_PHOTO = true` in `components/ProfileCard.tsx`.
- **Project screenshots:** currently styled gradient tiles (`components/ProjectThumb.tsx`); replace with `<img>` where used.

## Deployment

Pushing to `main` triggers the Actions workflow, which builds and publishes `./out` to Pages.
**One-time setup:** repo **Settings → Pages → Source → GitHub Actions**. The `CNAME`
(`public/CNAME` → `lunarpanda.me`) is copied into every build, keeping the custom domain intact.
