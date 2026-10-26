# House of Nytherra — Showcase Site

One-page portfolio + commissions site for Nytherra's VTuber art work, built with Astro.
All artwork © Nytherra. Live commission links point to [VGen](https://vgen.co/houseofnytherra).

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Dev server at `localhost:4321`             |
| `npm run build`   | Production build to `./dist/`              |
| `npm run preview` | Preview the production build locally       |

## Editing content

All text content, prices, services and gallery images live in **one file**:
`src/data/site.ts`

- **Services** — add/remove cards in the `services` array (grouped by category tabs:
  `vtuber`, `illustration`, `ych`).
- **Portfolio gallery** — add images to `galleryItems` with a category
  (`VTuber`, `Illustration`, `Emotes`, `YCH`, `Sketches`) — the filter chips and
  lightbox pick them up automatically.
- **Social links** — `links` object (VGen, Twitter/X, YouTube).
- **Add-on prices** — `extras` array.

To add a new image: drop the file into `src/assets/art/`, import it at the top of
`src/data/site.ts`, and reference it in `galleryItems` or a service card.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com) → *Add New Project* → import the repo.
3. Vercel auto-detects Astro — no config needed. Deploy.

## Structure

```
src/
  assets/art/     downloaded artwork (webp)
  components/     Nav, Hero, About, Services, Gallery, Contact
  data/site.ts    ← all editable content
  layouts/        Layout.astro (head, fonts, scroll-reveal script)
  pages/index.astro
  styles/global.css
```
