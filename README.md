# Ayush Shrivastava's portfolio

[GitHub Pages](https://ayush-020198.github.io/Portfolio/) · React, TypeScript and Vite

React renders the content at build time. The resulting `build/index.html` opens
directly from disk. It contains the portrait, styles, illustration and browser
code. The work, case studies, amendment walkthrough and email link work without
JavaScript. No data or model service is required for the lab.

## Develop

Use Node.js 22.12 or later and npm. Run `npm ci`, then `npm start` for local
development. `npm run build` type-checks and generates the static site.

`npm test` builds the site and runs the browser tests against that output. It
uses an installed Edge on Windows or Chrome elsewhere. Set `BROWSER_CHANNEL`
to `chrome` or `msedge` to override. The tests intercept contact requests;
they never send a message or verify live Formspree delivery.

| To change | Edit |
| --- | --- |
| Introduction, profile, social links and contact form | `src/App.tsx` |
| Case studies and illustrations | `src/Work.tsx` |
| [Fictional TenderLens example](https://github.com/ayush-020198/tenderlens/blob/main/fixtures/demo.json) | `src/Lab.tsx` |
| Interactive landscape | `src/terrain.ts` |
| Appearance and print layout | `src/site.css` |
| Metadata, theme preferences and social preview | `index.html`, `src/client.ts`, `public/preview.png` |

## Publish

The source branch is `master`. GitHub Pages serves the **root of `gh-pages`**,
not `master`. Merging a source PR alone does not publish the site. After review,
from an up-to-date checkout of `master` with write access, run `npm ci`, `npm test`
and then `npm run deploy`. The deploy script rebuilds and publishes `build/`.
Verify the [homepage](https://ayush-020198.github.io/Portfolio/) and the
[lab](https://ayush-020198.github.io/Portfolio/#lab).
