# AGENTS.md — TrailBlaze Outdoors

## Project Overview

Amazon affiliate outdoor blog. Publishes Markdown-driven gear reviews and adventure guides with embedded Amazon affiliate product links. Built on TanStack Start deployed to Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Content | Content Collections (type-safe markdown) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
content/posts/              # Markdown blog posts (source of truth for content)
src/
  components/
    Header.tsx              # Site-wide nav with category links + affiliate disclosure bar
    Footer.tsx              # Footer with category links + legal affiliate disclosure
    blog-posts.tsx          # Homepage grid with hero section and featured/regular split
    ui/card.tsx             # Radix-based card primitive
  routes/
    __root.tsx              # Root shell: wraps all pages with Header + Footer
    index.tsx               # Homepage — renders BlogPosts with showHero=true
    posts.$slug.tsx         # Post detail page with sidebar (related posts, affiliate CTA)
    category.$category.tsx  # Filtered post list by category
  styles.css                # Global styles + Tailwind + prose + affiliate link styling
  lib/utils.ts              # cn() helper
content-collections.ts      # Zod schema for posts collection
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` — Root layout wrapping all pages
- `index.tsx` — Route for `/`
- `api.*.ts` — Server API endpoints

### Content Schema

Every post in `content/posts/*.md` must include this frontmatter:

```yaml
---
date: YYYY-MM-DD
title: "Post Title"
summary: "One-paragraph description"
categories:
  - Hiking   # one or more of the valid categories
image: filename.jpg
featured: true  # optional; appears prominently on homepage
---
```

Valid categories: `Hiking`, `Camping`, `Climbing`, `Water Sports`, `Winter Sports`, `Gear Reviews`, `Beginners Guide`

### Affiliate Links

Amazon affiliate links in Markdown use the format:
```
[**Check Price on Amazon →**](https://www.amazon.com/dp/ASIN?tag=YOURTAG-20)
```

The CSS in `styles.css` auto-styles any `a[href*="amazon.com"]` as an orange button — no additional classes needed in Markdown.

Replace `YOURTAG-20` with the real Amazon Associates tracking tag before going live.

### Styling

- Colors follow a forest/nature palette: deep green `#1b4332`, mid green `#2d6a4f`, light green `#95d5b2`
- Amazon orange `#ff9900` used for affiliate CTAs
- Body uses serif font; headings and UI use system-ui sans-serif
- `prose` class (custom, defined in `styles.css`) styles rendered Markdown content

## Non-Obvious Decisions

- **No image files**: Post images render as emoji placeholders. The `image` frontmatter field is preserved for future real image implementation.
- **Category colors**: Defined as a static map in both `blog-posts.tsx` and `posts.$slug.tsx` — intentionally duplicated for simplicity.
- **`featured` posts**: Shown in a separate hero row on the homepage with a landscape card layout. Non-featured posts appear in a 3-column grid.
- **Affiliate disclosure**: Appears in three locations — header bar (sitewide), inline callout on each post page, and footer legal section. This satisfies FTC disclosure requirements.

## Development Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
netlify dev      # Local dev with Netlify feature emulation (port 8888)
```

## Conventions

- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files
- Strict TypeScript with `@/` import alias for `src/`
