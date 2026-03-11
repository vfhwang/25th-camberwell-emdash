# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # TinaCMS + Astro dev server (http://localhost:4321, admin at /admin/index.html)
npm run build     # tinacms build then astro build (outputs to dist/)
npm run preview   # preview the built site
npx astro build   # build Astro only (no TinaCMS — useful for quick checks)
```

## Architecture

**Stack:** Astro (static), TinaCMS, deployed to Netlify.

**Content flow:** Markdown files in `src/content/sections/` are the source of truth. Astro content collections reads them at build time. TinaCMS provides a UI at `/admin` that edits those same files (via git). No TinaCMS GraphQL client is used in pages — content is read entirely through Astro's `getCollection` / `getEntry` APIs.

**Pages:**
- `src/pages/index.astro` — home page listing all three sections
- `src/pages/[section].astro` — dynamic route renders Cubs, Scouts, or Explorers from content collections

**Content schema:** defined in both `src/content/config.ts` (Astro) and `tina/config.ts` (TinaCMS) — keep these in sync. Fields: `title`, `tagline`, `ageRange`, `meetingDay`, `meetingTime`, `meetingLocation`, `contactEmail`, plus markdown body.

**Styling:** plain CSS in `src/layouts/Layout.astro` and scoped `<style>` blocks. No CSS framework. Section accent colors are set per-slug in `[section].astro`.

## TinaCMS setup

For local development, run `npm run dev` which starts TinaCMS in local mode (no auth needed). For production editing via TinaCloud, add credentials to `.env` (see `.env.example`).

TinaCMS generates files into `tina/__generated__/` and `public/admin/` — both are gitignored.
