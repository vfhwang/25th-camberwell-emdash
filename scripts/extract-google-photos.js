// Google Photos Album Extractor
//
// HOW TO USE:
// 1. Open https://photos.google.com/albums in your browser
// 2. Open DevTools (Cmd+Option+J on Mac)
// 3. Paste this entire script into the Console and press Enter
// 4. Leave the tab open and in focus — it will auto-scroll slowly (~2-3 min)
// 5. Copy the JSON output and paste it back to Claude

(async () => {
  // Find the element that actually scrolls
  function findScroller() {
    let best = null;
    let bestScore = 0;
    for (const el of document.querySelectorAll('*')) {
      const { overflowY, overflow } = getComputedStyle(el);
      if (!['auto','scroll','overlay'].some(v => overflowY === v || overflow === v)) continue;
      const scrollable = el.scrollHeight - el.clientHeight;
      if (scrollable > bestScore) { bestScore = scrollable; best = el; }
    }
    return best;
  }

  const scroller = findScroller();
  if (!scroller) { console.error('No scrollable container found'); return; }
  console.log(`Scroller: <${scroller.tagName.toLowerCase()}> scrollHeight=${scroller.scrollHeight} clientHeight=${scroller.clientHeight}`);

  const collected = new Map();

  function harvest() {
    for (const link of document.querySelectorAll('a[href*="/album/"], a[href*="/share/"]')) {
      const href = link.href;
      if (!href || collected.has(href)) continue;

      let title = link.getAttribute('aria-label') || '';
      if (!title) {
        const leaves = [...link.querySelectorAll('*')]
          .filter(el => el.childElementCount === 0)
          .map(el => el.textContent.trim())
          .filter(t => t.length > 1 && t.length < 120);
        title = leaves[0] || '';
      }
      title = title.replace(/\s+/g, ' ').trim();
      if (!title) continue;

      let coverUrl = null;
      const img = link.querySelector('img');
      if (img?.src) {
        coverUrl = img.src;
      } else {
        for (const el of link.querySelectorAll('[style*="background"]')) {
          const bg = el.style.backgroundImage || getComputedStyle(el).backgroundImage;
          const m = bg?.match(/url\(["']?(.+?)["']?\)/);
          if (m) { coverUrl = m[1]; break; }
        }
      }
      collected.set(href, { title, href, coverUrl });
    }
  }

  const STEP = 400;
  const PAUSE = 700;

  // Start from the top
  scroller.scrollTop = 0;
  await new Promise(r => setTimeout(r, 500));

  while (true) {
    harvest();

    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 10;
    console.log(`  scrollTop=${Math.round(scroller.scrollTop)}/${scroller.scrollHeight} albums=${collected.size}${atBottom ? ' — BOTTOM' : ''}`);

    if (atBottom) break;

    scroller.scrollTop += STEP;
    await new Promise(r => setTimeout(r, PAUSE));
  }

  harvest();
  scroller.scrollTop = 0;

  const results = [...collected.values()];
  console.log(`\n✅ Found ${results.length} albums`);
  console.log('=== COPY EVERYTHING BELOW THIS LINE ===');
  console.log(JSON.stringify(results, null, 2));
  console.log('=== COPY EVERYTHING ABOVE THIS LINE ===');
})();
