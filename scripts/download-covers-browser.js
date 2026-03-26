// Google Photos Cover Image Downloader (Full Resolution)
//
// HOW TO USE:
// 1. Open scripts/exports/albums-export-3.json, copy ALL contents
// 2. Replace the [] on the ALBUMS line below with that JSON
// 3. Go to https://photos.google.com (logged in)
// 4. Open DevTools (Cmd+Option+J), paste the whole script, press Enter
// 5. A folder picker opens — navigate to public/images/albums/ and click Select
// 6. Images download automatically (~3-4 min for 198 albums)
//
// Safe to re-run — skips files that already exist unless you choose to overwrite.

(async () => {

  const ALBUMS = []; // <-- replace [] with contents of albums-export-3.json

  // ─────────────────────────────────────────────────────────────────────────
  if (!ALBUMS.length) { console.error('❌ Paste the album list first!'); return; }

  // Ask user to pick the public/images/albums/ folder
  let dir;
  try {
    dir = await window.showDirectoryPicker({ mode: 'readwrite' });
  } catch(e) {
    console.error('❌ Folder picker cancelled or not supported:', e.message);
    return;
  }
  console.log(`📁 Saving to: ${dir.name}`);

  function slugify(title) {
    return title.toLowerCase()
      .replace(/['']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function bigUrl(coverUrl) {
    // Replace any size suffix (=s24-..., =w400, etc.) with =w800
    return coverUrl.replace(/=[swh]\d+[^"]*$/, '=w800');
  }

  let saved = 0, skipped = 0, failed = 0;

  for (let i = 0; i < ALBUMS.length; i++) {
    const album = ALBUMS[i];
    if (!album.coverUrl) { skipped++; continue; }

    const slug = slugify(album.title);
    const filename = `${slug}.jpg`;

    // Check if file already exists
    try {
      await dir.getFileHandle(filename);
      console.log(`[${i+1}/${ALBUMS.length}] skip (exists): ${filename}`);
      skipped++;
      continue;
    } catch {}

    const url = bigUrl(album.coverUrl);
    try {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      if (blob.size < 5000) throw new Error(`Suspiciously small (${blob.size} bytes) — likely an error response`);
      const fh = await dir.getFileHandle(filename, { create: true });
      const w = await fh.createWritable();
      await w.write(blob);
      await w.close();
      console.log(`[${i+1}/${ALBUMS.length}] ✅ ${filename} (${Math.round(blob.size/1024)}KB)`);
      saved++;
    } catch(e) {
      console.log(`[${i+1}/${ALBUMS.length}] ❌ ${filename}: ${e.message}`);
      failed++;
    }

    await new Promise(r => setTimeout(r, 200));
  }

  console.log(`\nDone! Saved: ${saved}  Skipped: ${skipped}  Failed: ${failed}`);
})();
