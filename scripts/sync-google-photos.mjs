#!/usr/bin/env node
/**
 * sync-google-photos.mjs
 *
 * Fetches all albums from Google Photos, creates shareable links,
 * downloads cover images, and generates markdown files for the site.
 *
 * SETUP (one-time, ~5 min):
 * 1. Go to https://console.cloud.google.com/
 * 2. Create a project (or select an existing one)
 * 3. Enable "Photos Library API"
 * 4. Go to APIs & Services → Credentials → Create Credentials → OAuth client ID
 * 5. Application type: Desktop app — give it any name
 * 6. Copy the Client ID and Client Secret
 *
 * RUN:
 *   GOOGLE_CLIENT_ID=xxx GOOGLE_CLIENT_SECRET=yyy node scripts/sync-google-photos.mjs
 *
 * On first run it will open a browser for you to log in and approve access.
 * Credentials are saved to .google-credentials.json so subsequent runs skip the login.
 *
 * OPTIONS:
 *   --dry-run    Print what would be created without writing any files
 *   --force      Overwrite existing markdown files (default: skip existing)
 */

import { createServer } from 'http';
import { writeFile, mkdir, readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { OAuth2Client } from 'google-auth-library';

// ── Config ─────────────────────────────────────────────────────────────────

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = 'http://localhost:4567';
const TOKEN_PATH = path.join(ROOT, '.google-credentials.json');
const IMAGES_DIR = path.join(ROOT, 'public', 'images', 'albums');
const PHOTOS_DIR = path.join(ROOT, 'src', 'content', 'photos');

const SCOPES = [
  'https://www.googleapis.com/auth/photoslibrary',
];

const DRY_RUN = process.argv.includes('--dry-run');
const FORCE = process.argv.includes('--force');

// ── Helpers ────────────────────────────────────────────────────────────────

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function openBrowser(url) {
  const cmd =
    process.platform === 'darwin' ? `open "${url}"` :
    process.platform === 'win32' ? `start "" "${url}"` :
    `xdg-open "${url}"`;
  exec(cmd);
}

async function waitForCode(oAuth2Client) {
  const authUrl = oAuth2Client.generateAuthUrl({ access_type: 'offline', scope: SCOPES });
  console.log('\nOpening browser for Google authorisation...');
  console.log('If it does not open automatically, visit:\n', authUrl, '\n');
  openBrowser(authUrl);

  return new Promise((resolve, reject) => {
    const server = createServer(async (req, res) => {
      if (!req.url.startsWith('/?')) return;
      const params = new URL(req.url, REDIRECT_URI).searchParams;
      const code = params.get('code');
      res.end('<h2>Authorised! You can close this tab.</h2>');
      server.close();
      if (code) resolve(code);
      else reject(new Error('No code in callback'));
    });
    server.listen(4567);
  });
}

async function getAuthClient() {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    console.error('❌  Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET env vars.');
    console.error('    See the setup instructions at the top of this file.');
    process.exit(1);
  }

  const oAuth2Client = new OAuth2Client(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

  if (existsSync(TOKEN_PATH)) {
    const saved = JSON.parse(await readFile(TOKEN_PATH, 'utf8'));
    oAuth2Client.setCredentials(saved);
    console.log('✓  Using saved credentials from .google-credentials.json');
  } else {
    const code = await waitForCode(oAuth2Client);
    const { tokens } = await oAuth2Client.getToken(code);
    oAuth2Client.setCredentials(tokens);
    if (!DRY_RUN) {
      await writeFile(TOKEN_PATH, JSON.stringify(tokens, null, 2));
      console.log('✓  Credentials saved to .google-credentials.json');
    }
  }

  return oAuth2Client;
}

async function photosGet(auth, url) {
  const { token } = await auth.getAccessToken();
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Photos API error ${res.status}: ${text}`);
  }
  return res.json();
}

async function photosPost(auth, url, body) {
  const { token } = await auth.getAccessToken();
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Photos API error ${res.status}: ${text}`);
  }
  return res.json();
}

async function listAllAlbums(auth) {
  const albums = [];
  let pageToken = null;

  do {
    const url = new URL('https://photoslibrary.googleapis.com/v1/albums');
    url.searchParams.set('pageSize', '50');
    if (pageToken) url.searchParams.set('pageToken', pageToken);

    const data = await photosGet(auth, url.toString());
    if (data.albums) albums.push(...data.albums);
    pageToken = data.nextPageToken ?? null;
  } while (pageToken);

  return albums;
}

async function shareAlbum(auth, albumId) {
  try {
    const data = await photosPost(
      auth,
      `https://photoslibrary.googleapis.com/v1/albums/${albumId}:share`,
      { sharedAlbumOptions: { isCollaborative: false, isCommentable: false } }
    );
    return data.shareInfo?.shareableUrl ?? null;
  } catch (err) {
    // Album may already be shared — try fetching existing share info
    console.warn(`  ⚠  Could not share album (${err.message}), will use album ID URL`);
    return null;
  }
}

async function downloadCoverPhoto(auth, album, filename) {
  if (!album.coverPhotoBaseUrl) return null;

  const { token } = await auth.getAccessToken();
  // Append =w800 to get an 800px wide JPEG
  const imageUrl = `${album.coverPhotoBaseUrl}=w800`;
  const res = await fetch(imageUrl, { headers: { Authorization: `Bearer ${token}` } });

  if (!res.ok) {
    console.warn(`  ⚠  Could not download cover photo for "${album.title}"`);
    return null;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  const destPath = path.join(IMAGES_DIR, filename);

  if (!DRY_RUN) {
    await writeFile(destPath, buffer);
  }

  return `/images/albums/${filename}`;
}

function buildMarkdown({ title, date, photo, link }) {
  const lines = [
    '---',
    `title: '${title.replace(/'/g, "\\'")}'`,
  ];
  if (date) lines.push(`date: '${date}'`);
  if (photo) lines.push(`photo: '${photo}'`);
  lines.push(`link: '${link}'`);
  lines.push('sections:');
  lines.push('---');
  lines.push('');
  return lines.join('\n');
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log(DRY_RUN ? '🔍  DRY RUN — no files will be written\n' : '');

  const auth = await getAuthClient();

  console.log('\nFetching albums from Google Photos...');
  const albums = await listAllAlbums(auth);

  if (albums.length === 0) {
    console.log('No albums found in your Google Photos account.');
    return;
  }

  console.log(`Found ${albums.length} album(s)\n`);

  if (!DRY_RUN) {
    await mkdir(IMAGES_DIR, { recursive: true });
    await mkdir(PHOTOS_DIR, { recursive: true });
  }

  const results = { created: 0, skipped: 0, failed: 0 };

  for (const album of albums) {
    const title = album.title ?? 'Untitled';
    const slug = slugify(title);
    const mdPath = path.join(PHOTOS_DIR, `${slug}.md`);

    console.log(`📷  ${title}`);

    // Skip if file exists and --force not passed
    if (!FORCE && existsSync(mdPath)) {
      console.log('     → already exists, skipping (use --force to overwrite)\n');
      results.skipped++;
      continue;
    }

    try {
      // Get or create shareable link
      let shareableUrl = null;
      if (album.shareInfo?.shareableUrl) {
        shareableUrl = album.shareInfo.shareableUrl;
        console.log(`     → already shared: ${shareableUrl}`);
      } else {
        console.log('     → creating shareable link...');
        shareableUrl = await shareAlbum(auth, album.id);
        if (shareableUrl) {
          console.log(`     → shared: ${shareableUrl}`);
        }
      }

      // Fall back to a direct album URL if sharing failed
      const link = shareableUrl ?? `https://photos.google.com/album/${album.id}`;

      // Download cover photo
      let photoPath = null;
      if (album.coverPhotoBaseUrl) {
        console.log('     → downloading cover photo...');
        const ext = 'jpg';
        photoPath = await downloadCoverPhoto(auth, album, `${slug}.${ext}`);
        if (photoPath) console.log(`     → saved to ${photoPath}`);
      }

      // Determine date
      const date = album.mediaItemsCount
        ? undefined  // No reliable date from the API without fetching items
        : undefined;

      // Build and write markdown
      const md = buildMarkdown({ title, date, photo: photoPath, link });

      if (DRY_RUN) {
        console.log('\n--- would write to', mdPath, '---');
        console.log(md);
        console.log('---\n');
      } else {
        await writeFile(mdPath, md);
        console.log(`     → written to src/content/photos/${slug}.md\n`);
      }

      results.created++;
    } catch (err) {
      console.error(`     ❌  Failed: ${err.message}\n`);
      results.failed++;
    }
  }

  console.log('─'.repeat(50));
  console.log(`✅  Done — ${results.created} created, ${results.skipped} skipped, ${results.failed} failed`);

  if (results.created > 0 && !DRY_RUN) {
    console.log('\nNext steps:');
    console.log('  1. Review the generated files in src/content/photos/');
    console.log('  2. Edit sections: [cubs, scouts, explorers] in each file as needed');
    console.log('  3. Run npm run dev to preview');
  }
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
