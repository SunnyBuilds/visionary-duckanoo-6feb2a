# TrailBlaze Outdoors

An Amazon affiliate outdoor blog built with TanStack Start and deployed on Netlify. The site publishes gear reviews and adventure guides for hiking, camping, rock climbing, water sports, and winter sports, with affiliate product links embedded throughout the content.

## Key Technologies

| Technology | Purpose |
|---|---|
| TanStack Start | Full-stack React framework with file-based routing |
| TanStack Router v1 | Type-safe client-side routing |
| React 19 | UI layer |
| Vite 7 | Build tooling |
| Tailwind CSS 4 | Utility-first styling |
| Content Collections | Type-safe Markdown content management |
| TypeScript 5.7 (strict) | Type safety throughout |
| Netlify | Hosting and deployment |

## Running Locally

```bash
# Install dependencies
npm install

# Start development server (runs on port 3000, Netlify CLI on 8888)
npm run dev

# Production build
npm run build
```

To use all Netlify features locally (Edge Functions, Forms, etc.), run via the Netlify CLI:

```bash
netlify dev
```

## Content

Blog posts live in `content/posts/` as Markdown files with YAML frontmatter. Each post supports:

- `title` — post title
- `summary` — short description shown in post cards
- `categories` — array of category labels (Hiking, Camping, Climbing, Water Sports, Winter Sports, Gear Reviews, Beginners Guide)
- `image` — image filename (currently used as a reference; emoji placeholders render in the UI)
- `date` — publication date (YYYY-MM-DD)
- `featured` — boolean; featured posts appear prominently on the homepage

## Amazon Affiliate Setup

Replace all instances of `YOURTAG-20` with your actual Amazon Associates tracking ID. The tag appears in affiliate links embedded in blog post Markdown files as well as sidebar CTAs in the post detail page.
