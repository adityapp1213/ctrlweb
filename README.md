# Atom Ctrl :)

this is the source code for [atomctrl.com](https://www.atomctrl.com/), the home of my tiny startup.

i started Atom Technologies in late 2025 as a blog where i wrote machine learning guides and shared whatever i was building. somewhere along the way, i got stuck on a question. how does a robot figure out what’ll happen if it moves?

that’s what we’re working on at Atom Ctrl. this site is where we share our work on world models, the datasets behind them, and what we’re learning as we go. [the blog’s still here too](https://www.atomctrl.com/research).

## routes

- [`/`](https://www.atomctrl.com/) introduces WAM-0.1, our world action model, and the research behind it.
- [`/research`](https://www.atomctrl.com/research) lists the posts. each one lives at `/research/[slug]`.
- [`/about`](https://www.atomctrl.com/about) tells the story of the blog and introduces the team.
- [`/deicida`](https://www.atomctrl.com/deicida) lays out the longer-term ideas we’re exploring through Initiative Deicida.
- [`/waitlist`](https://www.atomctrl.com/waitlist) is where you can sign up for early access to WAM-0.1.

## how to run it

the site uses Next.js 16, React 19, TypeScript, Tailwind CSS, and CSS Modules. i use Node.js 22 and npm.

```bash
npm ci
npm run dev
```

open [localhost:3000](http://localhost:3000). you can browse the whole site without a database. saving a waitlist signup needs Neon Postgres.

## the waitlist

the homepage passes your email to `/waitlist` through session storage and clears it once the form is filled in. the email stays out of the URL. the footer links go straight to the same form.

when you confirm, [the server action](lib/waitlist.ts) saves the email and signup time in `atom_private.waitlist`. signing up twice with the same address keeps the original entry.

to set it up locally, run [db/waitlist.sql](db/waitlist.sql) once in the Neon SQL editor on your development branch. put the pooled connection string for that same branch in `.env.local` at the project root.

```dotenv
DATABASE_URL="<your Neon connection string>"
```

restart the dev server after adding it. keep the URL server-side and leave `.env.local` out of Git.

on Vercel, set `DATABASE_URL` for Production and run the same SQL on the production database. redeploy after changing the variable so the running site picks it up.

## project map

- [app/](app/) holds the routes, layouts, page styles, sitemaps, and metadata.
- [components/site/](components/site/) holds the shared navigation, FAQ, contact section, footer, and structured data.
- [components/home/](components/home/) holds the intro, film, model sections, mission, and timeline. the film buffers during the intro and starts on the first scroll.
- [components/research/](components/research/) handles the research index, scroll tracking, and article layout.
- [content/](content/) holds the article HTML and [homepage topics](content/topics.json).
- [lib/](lib/) holds the article reader, research and team data, SEO helpers, and waitlist action.
- [public/](public/) holds the images, fonts, and video files.
- [tests/](tests/) covers articles, routing, and search metadata.

keep component styles next to the component. shared layout rules live in [shell.module.css](components/site/shell.module.css).

## publishing research

1. add the trusted article HTML to [content/](content/). [Monarch](content/monarch-source.html) is a working example.
2. put the cover image in [public/assets/blog-cards/](public/assets/blog-cards/). we use the original artwork for link previews.
3. add an entry to `blogArticles` in [lib/research.ts](lib/research.ts) with the source filename, title, summary, image, alt text, and SEO details.
4. add the slug to `researchOrder` where you want it to appear. check the index and open the article at `/research/[slug]`.

the same registry feeds [the research sitemap](https://www.atomctrl.com/research/sitemap.xml), [llms.txt](https://www.atomctrl.com/llms.txt), and [llms-full.txt](https://www.atomctrl.com/llms-full.txt).

## before pushing

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

to preview the production build locally, run `npm start`.
