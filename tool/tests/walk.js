const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const file = 'file://' + process.argv[2];
  const res = {};
  for (const [name, w, h] of [['desk', 1366, 900], ['phone', 390, 844]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(file); await p.waitForTimeout(400);
    const ids = await p.evaluate(() => [...BUILDINGS, ...TECHS].map(e => e.id));
    const over = [];
    for (const id of ids) { await p.evaluate(i => location.hash = 'e-' + i, id); await p.waitForTimeout(60);
      const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > w) over.push(id + ':' + sw); }
    const panels = await p.evaluate(() => [...document.querySelectorAll('#tools [data-panel]')].map(b => b.dataset.panel));
    for (const pn of panels) { await p.click(`#tools [data-panel=${pn}]`); await p.waitForTimeout(80);
      const sw = await p.evaluate(() => Math.max(document.documentElement.scrollWidth, document.querySelector('.sheetIn').scrollWidth)); if (sw > w) over.push(pn + ':' + sw);
      if (['castle','compare','timeline','year','tables','checks','narrow','subst'].includes(pn) ) await (await p.$('.sheetIn')).screenshot({ path: `shots/${name}_p_${pn}.png` });
      await p.click('#sheetX'); await p.waitForTimeout(50); }
    // search test
    await p.fill('#q', '바닥 데우는'); await p.waitForTimeout(100);
    const s1 = await p.evaluate(() => document.querySelector('.cnt').textContent + ' | ' + document.querySelector('#axis').textContent);
    await p.fill('#q', '초기화'); await p.waitForTimeout(100);
    const s2 = await p.evaluate(() => document.querySelector('#c3').innerText.slice(0, 120));
    await p.fill('#q', '');
    const cov = await p.evaluate(() => JSON.stringify(__cov()));
    res[name] = { errs, over, s1, s2, cov: name === 'desk' ? cov : '' };
    await p.close();
  }
  console.log(JSON.stringify(res, null, 1)); await b.close();
})();
