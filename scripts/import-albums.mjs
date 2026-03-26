#!/usr/bin/env node
/**
 * import-albums.mjs
 *
 * Takes the JSON output from extract-google-photos.js and:
 *  - Downloads each cover photo to public/images/albums/
 *  - Creates a markdown file in src/content/photos/ for each album
 *
 * Usage:
 *   node scripts/import-albums.mjs albums.json
 *
 * Or pipe directly:
 *   pbpaste | node scripts/import-albums.mjs
 *
 * Options:
 *   --dry-run   Print what would be created without writing files
 *   --force     Overwrite existing markdown files
 */

import { writeFile, mkdir, readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { createReadStream } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const IMAGES_DIR = path.join(ROOT, 'public', 'images', 'albums');
const PHOTOS_DIR = path.join(ROOT, 'src', 'content', 'photos');

const DRY_RUN = process.argv.includes('--dry-run');
const FORCE   = process.argv.includes('--force');

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function readInput() {
  // If a file argument is given, read it
  const fileArg = process.argv.find(a => a.endsWith('.json'));
  if (fileArg) {
    return readFile(fileArg, 'utf8');
  }
  // Otherwise read stdin (piped input)
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => data += chunk);
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', reject);
  });
}

async function downloadCover(url, destPath) {
  try {
    // Google Photos thumbnail URLs can be resized by appending =w800
    const fetchUrl = url.includes('googleusercontent.com') ? `${url.split('=')[0]}=w800` : url;
    const res = await fetch(fetchUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buffer);
    return true;
  } catch (err) {
    console.warn(`  ⚠  Cover download failed: ${err.message}`);
    return false;
  }
}

function buildMarkdown({ title, photo, link }) {
  const lines = [
    '---',
    `title: '${title.replace(/'/g, "''")}'`,
  ];
  if (photo) lines.push(`photo: '${photo}'`);
  lines.push(`link: '${link}'`);
  lines.push('---');
  lines.push('');
  return lines.join('\n');
}

async function main() {
  if (DRY_RUN) console.log('🔍  DRY RUN — no files will be written\n');

  const raw = await readInput();

  // Strip any surrounding noise (the === COPY === markers etc.)
  const jsonStart = raw.indexOf('[');
  const jsonEnd   = raw.lastIndexOf(']') + 1;
  if (jsonStart === -1 || jsonEnd === 0) {
    console.error('❌  Could not find a JSON array in the input.');
    console.error('    Make sure you copied everything between the === markers.');
    process.exit(1);
  }

  let albums;
  try {
    albums = JSON.parse(raw.slice(jsonStart, jsonEnd));
  } catch (err) {
    console.error('❌  Invalid JSON:', err.message);
    process.exit(1);
  }

  console.log(`Found ${albums.length} albums\n`);

  if (!DRY_RUN) {
    await mkdir(IMAGES_DIR, { recursive: true });
    await mkdir(PHOTOS_DIR, { recursive: true });
  }

  const stats = { created: 0, skipped: 0, failed: 0 };

  for (const album of albums) {
    const title = album.title ?? 'Untitled';
    const slug  = slugify(title);
    const mdPath = path.join(PHOTOS_DIR, `${slug}.md`);

    console.log(`📷  ${title}`);

    if (!FORCE && existsSync(mdPath)) {
      console.log('     → already exists, skipping (use --force to overwrite)\n');
      stats.skipped++;
      continue;
    }

    try {
      // Download cover photo
      let photoPath = null;
      if (album.coverUrl) {
        const imgFile = `${slug}.jpg`;
        const imgDest = path.join(IMAGES_DIR, imgFile);
        if (DRY_RUN) {
          console.log(`     → would download cover to /images/albums/${imgFile}`);
          photoPath = `/images/albums/${imgFile}`;
        } else {
          const ok = await downloadCover(album.coverUrl, imgDest);
          if (ok) {
            photoPath = `/images/albums/${imgFile}`;
            console.log(`     → cover saved to ${photoPath}`);
          }
        }
      }

      const md = buildMarkdown({ title, photo: photoPath, link: album.href });

      if (DRY_RUN) {
        console.log('     → would write:\n');
        console.log(md);
      } else {
        await writeFile(mdPath, md);
        console.log(`     → written to src/content/photos/${slug}.md\n`);
      }

      stats.created++;
    } catch (err) {
      console.error(`     ❌  ${err.message}\n`);
      stats.failed++;
    }
  }

  console.log('─'.repeat(50));
  console.log(`✅  Done — ${stats.created} created, ${stats.skipped} skipped, ${stats.failed} failed`);

  if (stats.created > 0 && !DRY_RUN) {
    console.log('\nNext steps:');
    console.log('  1. Edit sections: [cubs, scouts, explorers] in each src/content/photos/*.md');
    console.log('  2. Run npm run dev to preview');
  }
}

main().catch(err => {
  console.error('Fatal:', err);
  process.exit(1);
});
