# Jay Unadkat · Portfolio

A personal portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The design follows the Eshiv reference requested by Jay: a dark graph-paper canvas, animated cosmic banner, pixel headings, illustrated social links, a section index, and colorful activity cards. A complete light theme is included.

## Development

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. Requires Node.js 20.9 or newer.

```sh
npm run typecheck
npm run build
```

The production build exports the site to `out/`. Serve that folder with a static host, or deploy the Next.js project on Vercel. No database, authentication service, or API keys are required.

## Content and design

- `src/lib/content.ts`: project copy, ownership, technologies, and contact links.
- `src/app/page.tsx`: homepage, internship, education, skills, achievements, and personal details.
- `src/app/projects/[slug]/page.tsx`: statically generated case studies.
- `src/app/globals.css`: theme tokens, typography, layouts, breakpoints, and motion.
- `src/components/project-visual.tsx`: original architecture illustrations; these are not product screenshots.
- `public/Jay-Unadkat-Resume.pdf`: supplied resume.
- `public/fonts/`: self-hosted Google Fonts and their OFL licenses.

The theme defaults to dark, initializes before paint, and saves the selected preference locally. Motion respects reduced-motion settings. The nebula caps its drawing resolution and frame rate, and pauses offscreen or in background tabs. Core content and native experience disclosure remain usable without JavaScript; the command menu and notes-folder interaction need JavaScript.

- `src/components/header.tsx`: profile, section index, searchable Ctrl/Cmd+K menu, animated 3D rocket, and effect controls.
- `src/components/live-clock.tsx`: live India time (Asia/Kolkata), labeled IST with AM/PM, refreshed on focus and tab visibility changes. Uses the visitor's device clock.
- `src/components/cursor-effects.tsx`: blue/yellow pixel trail, expanding click ripples, and a quiet recording of a real mouse click. The speaker button saves the sound preference locally; clicking the rocket toggles visual effects. Canvas drawing stops when idle or hidden and respects reduced motion.
- `src/components/intro.tsx`: handwritten name reveal and diagonal paper peel on fresh homepage loads. Skip intro or Escape exits immediately; reduced-motion users and direct section/case-study links bypass it. The underlying page loads normally, and a fail-open timer prevents a stuck intro if hydration fails.
- `src/components/nebula.tsx`: lightweight WebGL background with a CSS fallback; no animation library dependency.
- `src/components/notes-folder.tsx`: interactive case-study folder.
- `src/lib/github-activity.json`: verified GitHub activity snapshot fetched on 21 December 2026. The interface labels the snapshot date and links to current activity; it does not claim to update live.
- `ASSETS.md`: decorative asset and font sources.

## Content boundaries

NexusAI is presented as work completed during the May–July 2026 PragetX-AI internship. CampusOne is a team project, with Jay credited for backend development. Graduation is expected in 2027. There is no prominent open-to-work banner and the upcoming internship is omitted until details are supplied.

CodeStage's load-test result is attributed to submission requests, using Autocannon. It does not claim 1,000 concurrent code executions. Detailed test conditions were not provided.

## Before public launch

- Set `SITE_URL` to the final public origin before building. Metadata and the sitemap use this value; indexing is disabled while it is unset. Add canonical URLs once the domain is confirmed.
- The VoyAgent and CodeStage live demos returned HTTP 200 at implementation time; their internal authenticated flows have not been tested.
- The interface has local browser checks; run a hosted Lighthouse audit after choosing a production domain and hosting configuration.

No site has been publicly deployed by this local implementation.
