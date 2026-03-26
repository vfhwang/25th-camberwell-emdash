// Google Photos Album Extractor
// Paste into DevTools console on https://photos.google.com/albums

(async () => {
  console.log('Starting — finding scrollable container...');

  const collected = new Map();

  function harvest() {
    const links = [...document.querySelectorAll('a[href*="/album/"]')];
    for (const link of links) {
      const href = link.href;
      if (!href || collected.has(href)) continue;

      const title = (
        link.getAttribute('aria-label') ||
        [...link.querySelectorAll('div, span')]
          .map(el => el.childElementCount === 0 ? el.textContent.trim() : '')
          .filter(t => t.length > 1 && t.length < 120)[0] ||
        'Untitled'
      ).replace(/\s+/g, ' ').trim();

      if (!title || title === 'Untitled') continue;

      let coverUrl = null;
      const img = link.querySelector('img');
      if (img?.src) {
        coverUrl = img.src;
      } else {
        for (const div of link.querySelectorAll('div')) {
          const bg = getComputedStyle(div).backgroundImage;
          if (bg && bg !== 'none') {
            const m = bg.match(/url\("?(.+?)"?\)/);
            if (m) { coverUrl = m[1]; break; }
          }
        }
      }

      collected.set(href, { title, href, coverUrl });
    }
  }

  // Find the scrollable container — Google Photos scrolls a specific div, not the body
  function findScroller() {
    const candidates = [...document.querySelectorAll('*')].filter(el => {
      if (el === document.body || el === document.documentElement) return false;
      const s = getComputedStyle(el);
      const overflows = ['auto', 'scroll'];
      return (overflows.includes(s.overflowY) || overflows.includes(s.overflow)) &&
             el.scrollHeight > el.clientHeight + 50;
    });
    // Pick the tallest one
    return candidates.sort((a, b) => b.scrollHeight - a.scrollHeight)[0] || document.documentElement;
  }

  const scroller = findScroller();
  console.log('Scrolling:', scroller.tagName, scroller.className.slice(0, 60));

  let lastScrollHeight = -1;
  let stuckCount = 0;

  while (stuckCount < 6) {
    harvest();

    const before = scroller.scrollTop;
    scroller.scrollTop += 2000;
    window.scrollBy(0, 2000); // also try window scroll as fallback

    await new Promise(r => setTimeout(r, 1000));

    harvest();

    const currentScrollHeight = scroller.scrollHeight;
    const scrolled = scroller.scrollTop;

    console.log(`  scrollTop=${Math.round(scrolled)} scrollHeight=${currentScrollHeight} albums=${collected.size}`);

    if (currentScrollHeight === lastScrollHeight) {
      stuckCount++;
    } else {
      stuckCount = 0;
    }
    lastScrollHeight = currentScrollHeight;
  }

  harvest();

  const results = [...collected.values()];
  console.log(`\n✅ Done — found ${results.length} albums`);
  console.log('=== COPY EVERYTHING BELOW THIS LINE ===');
  console.log(JSON.stringify(results, null, 2));
  console.log('=== COPY EVERYTHING ABOVE THIS LINE ===');
})();
