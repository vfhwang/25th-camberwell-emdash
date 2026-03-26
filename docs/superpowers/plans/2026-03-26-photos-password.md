# Photos Password Protection Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a password gate to the `/photos` page, configurable via TinaCMS, stored in the site's configuration content file (renamed from "Homepage" to "Configuration").

**Architecture:** The password is stored in `src/content/homepage/index.json` alongside existing homepage config. That file is read at build time via a direct `import` (not `getEntry` — it is not an Astro content collection). Astro renders a password prompt overlay on `/photos`. Client-side JS checks the entered password and, on success, stores a flag in `sessionStorage` so the user doesn't have to re-enter on refresh. No server-side auth — this is light protection against casual visitors, not cryptographic security.

**Tech Stack:** Astro (static), TinaCMS, vanilla JS, sessionStorage, scoped CSS with site custom properties

---

## Files

| File | Change |
|------|--------|
| `src/content/homepage/index.json` | Add `photosPassword` field |
| `tina/config.ts` | Rename "Homepage" → "Configuration", add `photosPassword` field |
| `src/pages/photos.astro` | Read password via direct JSON import, render gate UI, add client-side check |

Note: `src/content/config.ts` does **not** need updating — the homepage JSON is not part of an Astro content collection and is read via `import`, not `getEntry`.

---

### Task 1: Add `photosPassword` to the config file and TinaCMS

**Files:**
- Modify: `src/content/homepage/index.json`
- Modify: `tina/config.ts`

- [ ] **Step 1: Add `photosPassword` to `src/content/homepage/index.json`**

The homepage JSON is read via a direct `import` in Astro pages — it is not part of a content collection. Simply add the field:

```json
{
  "tagline": "Providing Scouting for Dulwich College and the surrounding area",
  "photosPassword": "",
  "images": [
    { "photo": "/images/tshirt-yellow.png", "caption": "Whatever", "order": 1 },
    { "photo": "/images/IMG_1766.jpeg", "caption": "Another one", "order": 2 },
    { "photo": "/images/1c170a_eed3c3c3748a401bafda04b47099fb14~mv2.jpg", "caption": "Something else" }
  ]
}
```

Leave `photosPassword` as an empty string — empty means no gate is shown.

- [ ] **Step 2: Update TinaCMS schema in `tina/config.ts`**

Find the `homepage` collection object (search for `name: 'homepage'`). Make two changes:

1. Change `label: 'Homepage'` → `label: 'Configuration'`
2. Add the `photosPassword` field to the `fields` array, between `tagline` and `images`:

```typescript
{
  type: 'string',
  name: 'photosPassword',
  label: 'Photos page password',
  description: 'If set, visitors must enter this password to view the photos page. Leave blank for no password.',
},
```

The full updated collection should look like:

```typescript
{
  name: 'homepage',
  label: 'Configuration',
  path: 'src/content/homepage',
  format: 'json',
  ui: {
    allowedActions: { create: false, delete: false },
  },
  fields: [
    { type: 'string', name: 'tagline', label: 'Tagline' },
    {
      type: 'string',
      name: 'photosPassword',
      label: 'Photos page password',
      description: 'If set, visitors must enter this password to view the photos page. Leave blank for no password.',
    },
    {
      type: 'object',
      name: 'images',
      label: 'Carousel Images',
      list: true,
      fields: [
        { type: 'image', name: 'photo', label: 'Photo' },
        { type: 'string', name: 'caption', label: 'Caption' },
        { type: 'number', name: 'order', label: 'Order' },
      ],
    },
  ],
},
```

- [ ] **Step 3: Verify build still works**

```bash
npx astro build
```

Expected: build succeeds with no errors.

- [ ] **Step 4: Commit**

```bash
git add src/content/homepage/index.json tina/config.ts
git commit -m "feat: rename Homepage to Configuration in TinaCMS, add photosPassword field"
```

---

### Task 2: Add password gate to `/photos` page

**Files:**
- Modify: `src/pages/photos.astro`

- [ ] **Step 1: Import the config JSON and extract the password**

At the top of the frontmatter in `src/pages/photos.astro`, add a direct JSON import (keep all existing imports):

```typescript
import { getCollection } from 'astro:content';
import Layout from '../layouts/Layout.astro';
import configData from '../content/homepage/index.json';

const photosPassword: string = (configData as any).photosPassword ?? '';

const allAlbums = await getCollection('photos');
// ... existing sort logic unchanged
```

- [ ] **Step 2: Wrap existing page content and add the gate overlay**

In the HTML template, wrap all existing content in a `<div id="photo-content">` and add a gate overlay above it when a password is set. The site uses plain CSS with custom properties (no Tailwind) — use a `<style>` block for the gate styles.

Replace the opening of the `<Layout title="Photos">` block with:

```astro
<Layout title="Photos">
  <meta name="robots" content="noindex" slot="head" />

  {photosPassword && (
    <div id="photo-gate">
      <div class="gate-inner">
        <h2 class="gate-heading">Enter password to view photos</h2>
        <form id="gate-form" class="gate-form">
          <input
            id="gate-input"
            type="password"
            placeholder="Password"
            autocomplete="off"
            class="gate-input"
          />
          <button type="submit" class="gate-btn">Enter</button>
        </form>
        <p id="gate-error" class="gate-error" hidden>Incorrect password.</p>
      </div>
    </div>
  )}

  <div id="photo-content" style={photosPassword ? 'display:none' : ''}>
    <!-- existing page content goes here — move everything that was
         directly inside <Layout> into this div -->
  </div>
</Layout>

<style>
  #photo-gate {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-bg);
  }
  .gate-inner {
    width: 100%;
    max-width: 360px;
    padding: 0 1.5rem;
  }
  .gate-heading {
    font-size: 1.25rem;
    font-weight: 500;
    margin-bottom: 1rem;
  }
  .gate-form {
    display: flex;
    gap: 0.5rem;
  }
  .gate-input {
    flex: 1;
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--color-site-border);
    background: var(--color-bg);
    color: var(--color-text);
    border-radius: 4px;
    outline: none;
    font-size: 0.875rem;
  }
  .gate-input:focus {
    border-color: var(--color-text);
  }
  .gate-btn {
    padding: 0.5rem 1rem;
    background: var(--color-text);
    color: var(--color-bg);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.875rem;
  }
  .gate-btn:hover { opacity: 0.8; }
  .gate-error {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: #dc2626;
  }
</style>
```

- [ ] **Step 3: Add client-side password check script**

Add a new `<script>` block (separate from the existing filter/search script). Use `define:vars` to pass the server-side password to the client at build time:

```astro
{photosPassword && (
  <script define:vars={{ photosPassword }}>
    const SESSION_KEY = 'photos_gate_unlocked';
    const gate    = document.getElementById('photo-gate');
    const content = document.getElementById('photo-content');
    const form    = document.getElementById('gate-form');
    const input   = document.getElementById('gate-input');
    const error   = document.getElementById('gate-error');

    // Already unlocked this session?
    if (sessionStorage.getItem(SESSION_KEY) === 'true') {
      gate.remove();
      content.style.display = '';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value === photosPassword) {
        sessionStorage.setItem(SESSION_KEY, 'true');
        gate.remove();
        content.style.display = '';
      } else {
        error.hidden = false;
        input.value = '';
        input.focus();
      }
    });
  </script>
)}
```

Note: the password is visible in the built HTML source — this is intentional. The gate is light-touch protection against casual visitors, not cryptographic security.

- [ ] **Step 4: Test locally**

```bash
npm run dev
```

1. Set `"photosPassword": "test123"` in `src/content/homepage/index.json`
2. Visit `http://localhost:4321/photos`
3. Verify gate overlay appears over a blank page (albums hidden)
4. Enter wrong password → error message shown, input cleared
5. Enter `test123` → overlay removed, albums appear
6. Refresh page → albums still visible (sessionStorage persists within tab session)
7. Open new tab → gate appears again
8. Set `"photosPassword": ""` → page loads directly with no gate

- [ ] **Step 5: Commit**

```bash
git add src/pages/photos.astro
git commit -m "feat: add password gate to photos page"
```

---

### Task 3: Build verification

- [ ] **Step 1: Run full build**

```bash
npm run build
```

Expected: builds successfully with no TypeScript or Astro errors.

- [ ] **Step 2: Confirm TinaCMS admin shows "Configuration" label**

```bash
npm run dev
```

Navigate to `http://localhost:4321/admin` and verify the sidebar shows "Configuration" (not "Homepage") with a "Photos page password" field visible.
