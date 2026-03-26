// Google Photos - Create Share Links
//
// HOW TO USE:
// 1. Open scripts/private-albums.json and copy ALL of its contents
// 2. Replace the [] on the ALBUMS line below with that JSON
// 3. Go to https://photos.google.com (logged in, stay on this page)
// 4. Open DevTools (Cmd+Option+J), paste whole script, press Enter
// 5. Wait ~15 min - do not close or navigate the tab
// 6. Copy the JSON output at the end and send to Claude

(async () => {

  const ALBUMS = []; // <-- replace [] with contents of private-albums.json

  // ─────────────────────────────────────────────────────────────────────────
  if (!ALBUMS.length) { console.error('❌ Paste the album list first!'); return; }

  // Get session tokens from the page (avoids needing to hardcode them)
  const wiz = window.WIZ_global_data || {};
  const at  = wiz.SNlM0e || '';
  const sid = wiz.FdrFJe || '';
  const bl  = wiz.cfb2h  || '';
  if (!at) { console.error('❌ Could not find XSRF token. Make sure you are on photos.google.com'); return; }
  console.log(`Session tokens: at=${at.slice(0,12)}… sid=${sid} bl=${bl}`);

  // Resume or start fresh
  const KEY = 'gp_share_v5';
  let job = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (!job) {
    const albums = ALBUMS.map(a => ({ slug: a.slug || '', title: a.title || '', albumUrl: a.albumUrl || a.href || '' }))
                         .filter(a => a.albumUrl.includes('/album/'));
    console.log(`Starting: ${albums.length} private albums`);
    job = { albums, done: [], failed: [], i: 0 };
  } else {
    console.log(`Resuming at ${job.i + 1}/${job.albums.length} (done: ${job.done.length} failed: ${job.failed.length})`);
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(job));

  // Check if an album already has a share link (by fetching its page HTML)
  async function getShareUrl(albumUrl) {
    const r = await fetch(albumUrl, { credentials: 'include' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const html = await r.text();
    const tok = html.match(/"shareToken":"(AF[\w-]+)"/);
    const key = html.match(/"shareKey":"([\w-]+)"/);
    if (!tok) return null;
    return key ? `https://photos.google.com/share/${tok[1]}?key=${key[1]}`
               : `https://photos.google.com/share/${tok[1]}`;
  }

  // Create a share link via the internal SFKp8c RPC (observed from network traffic)
  async function createShareLink(albumUrl) {
    const albumId = albumUrl.match(/\/album\/([\w-]+)/)?.[1];
    if (!albumId) throw new Error('Cannot parse album ID from: ' + albumUrl);

    const payload = `[null,null,[null,1,null,null,1,null,[[[1,1],1],[[1,2],1],[[2,1],1],[[2,2],1],[[3,1],1]],null,null,null,null,null,null,[1,2]],[1,[["${albumId}"],[1,2,3]],null,null,null,null,[1]],null,null,null,null,[1,2,3,5,6]]`;

    const params = new URLSearchParams({
      rpcids: 'SFKp8c',
      'source-path': `/album/${albumId}`,
      'f.sid': sid, bl, hl: 'en-GB',
      'soc-app': '165', 'soc-platform': '1', 'soc-device': '1',
      _reqid: String(Math.floor(Math.random() * 9000000) + 1000000),
      rt: 'c'
    });

    const body = new URLSearchParams({
      'f.req': JSON.stringify([[['SFKp8c', payload, null, 'generic']]]),
      at,
    });

    const r = await fetch(
      `https://photos.google.com/_/PhotosUi/data/batchexecute?${params}`,
      { method: 'POST', credentials: 'include',
        headers: { 'content-type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString() }
    );
    if (!r.ok) throw new Error('batchexecute HTTP ' + r.status);

    // Give Google a moment to create the link, then fetch it
    await new Promise(r => setTimeout(r, 2000));
    return getShareUrl(albumUrl);
  }

  // Main loop
  for (; job.i < job.albums.length; job.i++) {
    const album = job.albums[job.i];
    console.log(`[${job.i + 1}/${job.albums.length}] ${album.title}`);
    try {
      let shareUrl = await getShareUrl(album.albumUrl);
      if (!shareUrl) {
        console.log('  → creating share link...');
        shareUrl = await createShareLink(album.albumUrl);
      }
      if (shareUrl) {
        console.log('  ✅', shareUrl);
        job.done.push({ slug: album.slug, title: album.title, shareUrl });
      } else {
        console.log('  ⚠️  share URL not found after creation');
        job.failed.push(album);
      }
    } catch(e) {
      console.log('  ❌', e.message);
      job.failed.push(album);
    }
    save();
    await new Promise(r => setTimeout(r, 600));
  }

  localStorage.removeItem(KEY);
  console.log(`\n✅ Done! Shared: ${job.done.length}  Failed: ${job.failed.length}`);
  if (job.failed.length) {
    console.log('Failed:');
    job.failed.forEach(a => console.log(' -', a.title));
  }
  console.log('\n=== COPY BELOW ===');
  console.log(JSON.stringify({ done: job.done, failed: job.failed }, null, 2));
  console.log('=== COPY ABOVE ===');
})();
