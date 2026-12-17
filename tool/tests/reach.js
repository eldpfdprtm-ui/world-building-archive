// 기능 닿는 표: 첫 화면에서 기능마다 누름 수 · 보이는 이름 (390 · 1280)
// 쓰기: node tool/tests/reach.js "$PWD/tool/index.html" > docs/기능닿는표.md
const { chromium } = require('playwright');
const file = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const rows = {};
  for (const [w, h] of [[1280, 860], [390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + file); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(300);
    const items = await p.evaluate(() => {
      const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[hidden]'); };
      const inView = el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; };
      const out = [];
      const add = (key, el, name) => { if (!el) { out.push({ key, name, found: false }); return; } out.push({ key, name: name || (el.getAttribute('aria-label') || el.textContent || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 40), found: vis(el), view: inView(el) }); };
      add('처음', document.querySelector('#home, [data-home], .ib'));
      add('이전', [...document.querySelectorAll('header button, header a')].find(e => /이전/.test(e.textContent)));
      add('찾기 칸', document.querySelector('header input[type=search], input[type=search]'), '찾기');
      add('쓰임 축', [...document.querySelectorAll('button')].find(e => /^쓰임/.test(e.textContent.trim())));
      add('기술 축', [...document.querySelectorAll('button')].find(e => /^기술/.test(e.textContent.trim())));
      add('1층 칸', [...document.querySelectorAll('.dir button')].find(e => /^(목욕|사는 집|지킴 성곽)/.test(e.textContent.trim())));
      add('글자 크기', [...document.querySelectorAll('header select, header button')].find(e => /크기|글자|가/.test(e.getAttribute('aria-label') || e.textContent)));
      add('고대비', [...document.querySelectorAll('header button, header label')].find(e => /고대비/.test(e.textContent + (e.getAttribute('aria-label') || ''))));
      add('밝기', [...document.querySelectorAll('header select, header button')].find(e => /밝기|어둡|기기대로/.test(e.textContent + (e.getAttribute('aria-label') || ''))));
      add('판 · 거르기 바로가기', document.querySelector('#jump'));
      document.querySelectorAll('#tools [data-panel]').forEach(el => add('판:' + el.dataset.panel, el));
      return out;
    });
    for (const it of items) {
      const r = rows[it.key] = rows[it.key] || { name: it.name };
      // 누름: 첫 화면에 보이면 1 · 내려야 보이면(390은 바로가기 1번 + 누름) 2 · 없으면 —
      r[w] = !it.found ? (it.key.includes('바로가기') && w !== 390 ? '해당 없음(390 전용)' : '—') : it.view ? 1 : (w === 390 && it.key.startsWith('판:') ? 2 : '1(내림)');
    }
    if (w === 1280) {
      await p.click('#tools [data-panel=year]'); await p.waitForTimeout(200);
      rows.date = await p.evaluate(() => ({ y: !!document.querySelector('#calY'), m: !!document.querySelector('#calM'), t: !!document.querySelector('[data-cal=today]'), x: !!document.querySelector('#calT') }));
    }
    await p.close();
  }
  const date = rows.date; delete rows.date;
  await b.close();
  const keys = Object.keys(rows);
  const o = v => v ? '○' : '×';
  console.log('| 기능 | 보이는 이름 | 1280 누름 | 390 누름 |\n|---|---|---|---|');
  keys.forEach(k => console.log(`| ${k.replace(/^판:/, '판 · ')} | ${rows[k].name} | ${rows[k][1280]} | ${rows[k][390]} |`));
  const n = keys.length, one = keys.filter(k => rows[k][1280] === 1).length, one390 = keys.filter(k => rows[k][390] === 1).length, miss = keys.filter(k => rows[k][1280] === '—' || rows[k][390] === '—');
  console.log(`\n날짜 화면(해로 찾기): 해 고름 ${o(date.y)} · 달 고름 ${o(date.m)} · 오늘 ${o(date.t)} · 글로 넣기 ${o(date.x)}`);
  console.log(`\n기능 ${n} · 1280 누름 1 ${one} · 390 누름 1 ${one390} · 못 찾음 ${miss.length}${miss.length ? ' (' + miss.join(', ') + ')' : ''}`);
})();
