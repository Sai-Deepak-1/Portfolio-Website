# Portfolio

Edit [src/config/portfolio.ts](src/config/portfolio.ts) to update the site. Its contents are public, including any hidden entries. Keep secrets out of this file.

| Setting | What it controls |
| --- | --- |
| `profile`, `hero`, `availability` | Name, initials, role, location, bio, links, primary action and optional work status |
| `site`, `theme` | Canonical URL, SEO copy, theme defaults, colors, animation, search, filters and footer |
| `sections`, `navigation`, `headings`, `labels` | Section visibility, order, heading text, navigation and interface copy |
| `projects` | Cards, project URLs, search results and filter categories |
| `experience`, `experiencePage` | Job history, homepage summary length and optional detail page |
| `skills`, `sampleSkills`, `certifications` | Grouped skills, credentials, verification links and sample labels |
| `magnet` | Spring settings for the main hero actions and experience link |

## Updating content

- Put your newest job first. Add a summary, highlights and tools to show on the detail page. Remove each job's `sample` flag once the content is real. Until then, the page is marked noindex and omitted from the sitemap.
- Set `experiencePage.enabled` to `false` to show all job summaries on the homepage and disable the detail view. Remove `"experience"` from `sections` to hide both.
- Set `sampleSkills` to `false` and remove certification sample flags after replacing the examples. Add a credential URL to make a certificate clickable.
- Use a URL or a public file path for the résumé. For example, put a PDF at `public/resume.pdf` and set `profile.resume` to `"/resume.pdf"`.
- For project artwork, use `"documents"`, `"identity"` or a path such as `"/images/project.webp"` under `public/`. Category buttons appear when `site.projectFilters` is enabled or the existing `NEXT_PUBLIC_PROJECT_FILTERS=true` environment override is set.
- Set `magnet.enabled` to `false` to stop magnetic movement. Touch input and reduced-motion preferences already disable it.

## Local development

Run `npm run skills:install` to install or verify the four [Nyx UI skills](https://nyxui.com/skills) for Codex in this checkout. UI Review, Dark Mode Polish, Micro-interactions and Typography System live under `.agents/skills/`. They are optional development tools and stay out of the deployed site. If upstream Markdown changes, inspect the new version before updating its SHA-256 hash in the installer.

Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000) and [the experience page](http://localhost:3000/experience/).

Run `npm run lint` and `npm run build` before publishing. The production site is a static export in `out/`. Rebuild after editing the config.
