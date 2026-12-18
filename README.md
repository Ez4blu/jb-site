# jb-site

Personal website and technical blog of an **IT DevOps aka Support** engineer, written in Vietnamese and English.

**Live:** [hijb.cloud](https://hijb.cloud)

[![CI](https://github.com/Ez4blu/jb-site/actions/workflows/ci.yml/badge.svg)](https://github.com/Ez4blu/jb-site/actions/workflows/ci.yml)

## What this is

A static site where I write up labs, incidents and lessons learned in networking, systems, DevOps and helpdesk work.
The repository itself is also a small DevOps project: everything from build checks to deployment runs automatically on every push.

## Stack

| Layer | Tool |
|---|---|
| Framework | [Astro](https://astro.build) (static output) |
| Content | Markdown with typed frontmatter (Astro Content Collections) |
| i18n | `/vi/` and `/en/` routes, shared UI strings, linked translations |
| CI | GitHub Actions: markdownlint, build, internal link check (lychee) |
| Hosting | Cloudflare Workers (static assets), deployed by Workers Builds |
| DNS / TLS | Cloudflare DNS, automatic certificates, custom domain |

## How a change goes live

```mermaid
flowchart LR
  A[git push to main] --> B[GitHub Actions CI]
  B --> B1[markdownlint]
  B --> B2[astro build]
  B --> B3[lychee link check]
  A --> C[Cloudflare Workers Builds]
  C --> D[npm run build]
  D --> E[wrangler deploy]
  E --> F[hijb.cloud]
```

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev        # http://localhost:4321/vi/
npm run build      # output in dist/
npm run lint:md    # check Markdown style
```

## Project structure

```text
.github/workflows/ci.yml   CI pipeline
src/content/blog/{vi,en}/  blog posts in Markdown
src/content/projects.json  project cards (bilingual)
src/content.config.ts      content schema
src/i18n/ui.ts             UI strings for vi / en
src/pages/[lang]/          all pages, generated for each language
wrangler.jsonc             Cloudflare Worker config and custom domains
```

## Writing a post

Add a Markdown file to `src/content/blog/vi/` or `src/content/blog/en/`.
Posts that share the same `translationKey` are linked by the language switcher.
Set `draft: true` to keep a post out of the production build.

## Notes

- All examples on the blog are rebuilt in a personal lab. Hostnames, IPs and system names are made up.
- Setup guide (Vietnamese) used to build this site: [docs/HUONG-DAN.md](docs/HUONG-DAN.md).
