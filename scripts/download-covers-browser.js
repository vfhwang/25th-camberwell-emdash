// Google Photos Cover Image Downloader
//
// HOW TO USE:
// 1. Open the file scripts/albums-export.json, select all, copy
// 2. Replace PASTE_JSON_HERE below with the copied content
// 3. Make sure you're on https://photos.google.com (logged in)
// 4. Open DevTools (Cmd+Option+J) and paste this script into the Console
// 5. A folder picker will open — navigate to your project's public/images/albums/ folder and select it
// 6. Images will be written directly into that folder

(async () => {
  // ---- PASTE YOUR albums-export.json content here ----
  const albums = PASTE_JSON_HERE;
  // ----------------------------------------------------

  function slugify(title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  let dirHandle;
  try {
    dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
  } catch (e) {
    console.error('Folder picker cancelled or not supported:', e.message);
    return;
  }
  console.log('Writing to folder: ' + dirHandle.name);

  let ok = 0, fail = 0;

  for (const album of albums) {
    if (!album.coverUrl) { fail++; continue; }

    const slug = slugify(album.title);
    const url = album.coverUrl.replace(/=[^=]+$/, '=w800');

    try {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const ext = blob.type === 'image/png' ? 'png' : 'jpg';
      const filename = slug + '.' + ext;

      const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();

      ok++;
      if (ok % 10 === 0) console.log('  ' + ok + '/' + albums.length + ' saved...');
    } catch (e) {
      console.warn('  x ' + album.title + ': ' + e.message);
      fail++;
    }
  }

  console.log('\nDone - ' + ok + ' saved, ' + fail + ' failed');
})();
