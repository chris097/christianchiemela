# christianchiemela.dev: Portfolio

Personal portfolio of **Christian Chiemela**, Frontend & Mobile Engineer.

Built with Next.js (pages router), TypeScript and Tailwind CSS. Fully static, except for `/sitemap.xml`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

You don't need to touch components to update the site:

| What | Where |
| --- | --- |
| Name, role, email, résumé link, socials, availability | `src/config/site.ts` |
| Projects, experience, skills, articles | `src/helpers/data.ts` |

Projects support optional `role`, `year` and `highlights` fields. Fill them in to turn each project page into a proper case study.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` to your production domain (used for canonical URLs, Open Graph and the sitemap), and update the `Sitemap:` line in `public/robots.txt` to match.
