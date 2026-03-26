// Apply share links from create-share-links.js output back to markdown files
// Usage: node scripts/apply-share-links.mjs scripts/exports/share-links-output.json

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const inputFile = process.argv[2];
if (!inputFile) {
  console.error('Usage: node scripts/apply-share-links.mjs <path-to-json>');
  process.exit(1);
}

const { results, failed } = JSON.parse(readFileSync(inputFile, 'utf8'));
const photosDir = new URL('../src/content/photos/', import.meta.url).pathname;

let updated = 0;
let skipped = 0;

for (const { slug, shareUrl } of results) {
  const filePath = join(photosDir, `${slug}.md`);
  let content;
  try {
    content = readFileSync(filePath, 'utf8');
  } catch {
    console.warn(`⚠️  File not found: ${slug}.md`);
    skipped++;
    continue;
  }

  const updated_content = content.replace(
    /link: 'https:\/\/photos\.google\.com\/album\/[^']+'/,
    `link: '${shareUrl}'`
  );

  if (updated_content === content) {
    console.log(`  skip: ${slug} (already share link or not matched)`);
    skipped++;
    continue;
  }

  writeFileSync(filePath, updated_content, 'utf8');
  console.log(`  ✅ ${slug}`);
  updated++;
}

console.log(`\nUpdated: ${updated}  Skipped: ${skipped}  Failed (needs manual): ${failed?.length ?? 0}`);
if (failed?.length) {
  console.log('\nAlbums needing manual sharing:');
  for (const a of failed) console.log(`  - ${a.title}: ${a.albumUrl}`);
}
