# parthkg

Personal site of Parth Krishan Goswami. A home page and two doors, one skeleton:

- `/` Home: photo, intro, and the two ways in. Follows the system theme.
- `/research` Research: studies, results, writing. Light by default.
- `/engineering` Engineering: products, architecture, screens. Dark by default.

`/workshop` and `/production` are old names and redirect to `/engineering`.

Built on the MIT-licensed layout from [chanhdai.com](https://chanhdai.com) (Nguyen Chanh Dai), see `LICENSE`. Next.js 15, React 19, Tailwind CSS 4, Motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import it on vercel.com, framework preset Next.js, no build settings to change.
3. Environment variables (Project Settings → Environment Variables):

| Variable | Value | Why |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | `https://<your-domain>` | canonical URLs, OG image URLs, sitemap |
| `HASHNODE_PUBLICATION_HOST` | `parthkg.hashnode.dev` | optional, this is the default |

The Blog panel fetches the five latest posts from Hashnode at build time and every 6 hours after. If the fetch fails it shows the committed list in `src/features/blog/data/fallback.ts`.

## Before going live

- [ ] Name recording: drop an `.mp3` at `public/audio/name.mp3` and set `namePronunciationUrl: "/audio/name.mp3"` in `src/features/profile/data/user.ts`. Until then the speaker icon uses the browser's speech synthesis.
- [ ] Screens: add five screenshots under `public/screens/` and fill in `src` for each entry in `SCREENS` (`src/features/engineering/data/content.tsx`).
- [ ] Terminal: `TERMINAL_SCRIPT` (same file) shows the commands the repos run and their counts. If a count changes (tests, source files), update the line there and in `numbers.ts`.
- [ ] `NEXT_PUBLIC_APP_URL` set on Vercel, and `SITE_INFO.url` in `src/config/site.ts` if the domain is not `parthkg.vercel.app`.
- [ ] GitHub README fixes on your side (MNIST, lang-helper-bot, MeraPaisa test counts, profile README links and pins).

## Where things live

| What | File |
| --- | --- |
| Name, tagline, flip sentences, email, intro rows | `src/features/profile/data/user.ts` |
| Home page copy: intro paragraph, the two door cards | `src/features/home/data/content.ts` |
| Every number on the site | `src/features/profile/data/numbers.ts` |
| Research, experience, projects, awards, certifications, stack | `src/features/profile/data/*.ts` |
| Engineering copy: terminal, products, screens, receipts, stats, currently | `src/features/engineering/data/content.tsx` |
| Nav, site URL, page list | `src/config/site.ts` |
| Charts | `src/features/profile/components/results/charts.tsx` |
| OG images, avatar, social icons | `public/` |

Numbers on the site are typed once in `numbers.ts` and read everywhere else, so a corrected figure changes in the chart, the table and the prose together.
