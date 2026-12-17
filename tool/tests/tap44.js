// 누르는 곳 44px 시험: 1280 · 390 · 360에서 보이는 단추 · 칩 · 링크가 44px 아래인 수
// 쓰기: node tool/tests/tap44.js "$PWD/tool/index.html"
const { chromium } = require('playwright');
const file = process.argv[2];
(async () => {
  const b = await chromium.launch(); const out = {};
  for (const [w, h] of [[1280, 860], [390, 844], [360, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + file); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
    out[w] = await p.evaluate(() => [...document.querySelectorAll('button, a.ib, a.btn, select, input:not([type=checkbox]):not([type=radio]), [role=button], .tool')].filter(el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[hidden]') && r.height < 43.5; }).map(el => el.tagName + '.' + (el.className||'') + '#' + (el.id||'') + '[' + (el.textContent||'').trim().slice(0,12) + ']:' + Math.round(el.getBoundingClientRect().height)).slice(0, 200));
  }
  for (const k in out) console.log(k, out[k].length, out[k].slice(0, 14).join(' | '));
  await b.close();
})();
