const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1366, height: 900 } });
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(300);
  const hits = new Map();
  const grab = async (where) => { const t = await p.evaluate(() => document.body.innerText); for (const line of t.split('\n')) for (const s of line.split(/(?<=[.!?])\s+|\s·\s/)) { const x = s.trim(); if (/다[.)」]?$/.test(x) && !/(바다|다리|사다리|다다|가다|모다|씨다|구다|섬다)$/.test(x)) { if (!hits.has(x)) hits.set(x, where); } } };
  await grab('first');
  const ids = await p.evaluate(() => [...BUILDINGS, ...TECHS].map(e => e.id));
  for (const id of ids) { await p.evaluate(i => location.hash = 'e-' + i, id); await p.waitForTimeout(30); await grab(id); }
  const ps = await p.evaluate(() => [...document.querySelectorAll('[data-panel]')].map(b => b.dataset.panel)); for (const k of ps) { await p.evaluate(i => location.hash = 'p-' + i, k); await p.waitForTimeout(60); await grab('p-' + k); }
  const OK = /(니다|가나다|마다|그라나다|마사다)[.)」]?$/;
  const real = [...hits].filter(([k]) => !OK.test(k)), skip = hits.size - real.length - [...hits].filter(([k]) => /니다[.)」]?$/.test(k)).length;
  console.log(`화면 말투: 해라체 「-다」 ${real.length} (제외 ${skip}: 이름 · 「마다」)`);
  for (const [k, v] of real) console.log(v + ' | ' + k);
  process.exitCode = real.length ? 1 : 0;
  await b.close(); })();
