
# Atom ctrl ( redesign ) :)

this is the source code for my startup site, https://www.atomctrl.com/

i use this site to put everything in one place:
my research, my ideas around machine learning and thinking machines for robots, the stuff i am building, and my blog-style research pages too. it is basically the home for what i am doing with atom ctrl (my tiny startup)

## routes

- `/` introduces our work and the waitlist.
- `/research` lists articles at `/research/[slug]`.
- `/about` covers our story and team.
- `/deicida` describes Initiative Deicida.

## project map

- `app/` holds routes, page layouts, and Next.js metadata endpoints.
- `components/site/` holds the shared shell, navigation, waitlist, FAQ, contact section, footer, and structured data.
- `components/home/` holds the film, predictive models, WAM, notes, mission, and timeline.
- `components/research/` holds the article list, scroll tracking, and article renderer.
- `content/` holds article HTML and the home page topics.
- `lib/` holds server logic, data registries, and SEO helpers.
- `public/` holds site assets and fonts.
- `tests/` covers articles, routing, and search metadata.

Keep component styles next to the component with the same base name. Shared layout rules live in `components/site/shell.module.css`.

## publishing research

Keep trusted article HTML in `content/`. Register each article in `lib/research.ts` and add its slug to `researchOrder`. The research index, original preview images, research sitemap and both machine-readable indexes use this registry.

## how to run it

install deps:

```bash
npm ci
```

start dev server:

```bash
npm run dev
```

open:

```txt
http://localhost:3000
```

other commands:

```bash
npm run build
npm run start
npm run lint
npm run typecheck
npm test
```
