const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2]); await p.waitForTimeout(300);
  console.log(await p.evaluate(() => JSON.stringify({ draw: Object.keys(DRAW).length, plan: Object.keys(PLAN).length, src: Object.keys(SRC).length,
    bsec: BUILDINGS.filter(e => e.sec).length, bplan: BUILDINGS.filter(e => e.plan).length,
    hist: [...BUILDINGS, ...TECHS].filter(e => e.history && !e.history.some(h => /확인 전/.test(h[1]))).length, all: BUILDINGS.length + TECHS.length,
    stub: BUILDINGS.filter(e => e.strength === '모름').map(e => e.ko), subst: SUBST.length, myths: MYTHS.length,
    forts: BUILDINGS.filter(e => e.u1 === '지킴 성곽').length, prompts: BUILDINGS.length * 3 + TECHS.length,
    unk: [...BUILDINGS, ...TECHS].filter(e => JSON.stringify(e).includes('확인 전')).length })));
  await b.close(); })();
