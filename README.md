# EDUC 144 Assessment Portfolio — Laydee Graceth R. Pernito

Grade 5 Science, Term 1 (SY 2026–2027). A static website whose Term Assessment Plan (TAP) is the clickable
table of contents for every assessment entry.

## Stack

- **Next.js 16 (App Router) + TypeScript**: one route per portfolio section, exported as plain static HTML.
- **Tailwind CSS 4 + DaisyUI 5**: purple "portfolio" theme in `src/app/globals.css`.
- **shadcn/ui** (Radix) Accordion and Tabs in `src/components/ui/`: answer-key toggles, mock exam views.
- **Recharts**: DO 015 component-weights chart on the TAP page.
- **Zod**: `npm run validate` checks that every TAP link points to a real entry, formative tasks are ungraded,
  routes match, WW/PT counts meet DO 015, TOS arithmetic adds up and paper totals match. It runs before every build.

TanStack Query, Axios and React Hook Form were left out on purpose: the site has no server or forms.

## Project structure

```
src/
  app/                 one folder per page (tap, quizzes, assignments, exit-tickets, performance-task,
                       tos, mock-exam, appendix, introduction, ai-use) + layout.tsx, globals.css
  components/          entry card + reflection, paper renderer, TAP table, chips, header, chart, ui/
  content/             ALL academic content — edit text here, not in components
    site.ts            name, intro, journey, philosophy, navigation, photo path
    plan.ts            objectives O1–O9, TAP rows, calendar, DO 015 weights
    entries.ts         every assessment entry with its reflection (IDs used everywhere)
    mock-exam.ts       final mock exam (approved corrections marked)
    papers.ts          quizzes, exercise, written works
    tasks.ts           exit tickets and performance tasks with rubrics
    tos.ts             final Table of Specifications
  lib/                 types, Zod checks, helpers
public/pdf/            original submitted PDFs
scripts/validate-content.ts
```

## Run, build, deploy

Requires Node.js 20 or newer.

```bash
npm install          # install dependencies
npm run dev          # local preview at http://localhost:3000
npm run build        # validate content, then export the static site to ./out
npm start            # serve ./out locally to test the exported site
```

**Deploy (free), so the link opens for anyone:**

- **Vercel or Netlify:** import the folder/repository; build command `npm run build`, output directory `out`.
- **GitHub Pages:** build with `NEXT_PUBLIC_BASE_PATH=/<repo-name> npm run build`, then publish the `out` folder
  (add an empty `out/.nojekyll` file).

## Still to add

- Your photo: put it in `public/images/` and set `author.photo` in `src/content/site.ts` (e.g. `/images/laydee.jpg`).
- AI Use Note: replace the placeholder in `src/app/ai-use/page.tsx` with the official Level 2 wording and your statement.
