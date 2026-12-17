/* ───────── 26판 — 한 집 3D 층 벗기기(CSS 3D · 바깥 라이브러리 없음 · 기존 그림 값을 층으로 쌓음) ───────── */
const L3 = [['ground', '땅 · 터'], ['floor', '바닥 · 기둥'], ['wall', '벽'], ['roof', '지붕'], ['plan', '방 배치(위에서)']];
const layerSvg26 = (e, k) => {
  const rk = roofKind(e), wc = wallCls(e), up = /높은 마루|말뚝|기둥 위/.test((e.structure || []).join(' ') + e.u2) ? 30 : 0, g = 176;
  if (k === 'ground') return GROUND(g);
  if (k === 'floor') return R(80, 140 - up, 160, 6, 'd-floor') + (up ? [80, 120, 200, 240].map(x => R(x, g - up, 6, up, 'd-wood')).join('') : '');
  if (k === 'wall') return rk === 'dome' || rk === 'tent' ? P(`M60 ${g - up}A100 110 0 0 1 260 ${g - up}Z`, rk === 'tent' ? 'd-cloth' : wc) : R(66, 96 - up, 14, g - 96, wc) + R(240, 96 - up, 14, g - 96, wc);
  if (k === 'roof') return ({ gable: P(`M50 ${96 - up}L160 ${40 - up}L270 ${96 - up}Z`, 'd-roof'), hip: P(`M40 ${96 - up}L110 ${52 - up}H210L280 ${96 - up}Z`, 'd-roof'), flat: R(56, 86 - up, 208, 12, 'd-roof'), cone: P(`M70 ${100 - up}L160 ${30 - up}L250 ${100 - up}Z`, 'd-roof'), dome: '', tent: '', unk: P(`M60 ${96 - up}L160 ${50 - up}L260 ${96 - up}Z`, 'd-dash') })[rk] || '';
  return AUTO_PLAN(e);
};
const house3d26 = e => {
  const off = store.get('h3off', []), on = L3.filter(([k]) => !off.includes(k));
  return `<div class="h3">
    <div class="h3chips" role="group" aria-label="층 고르기">${L3.map(([k, n]) => `<button class="chip ${off.includes(k) ? '' : 'on'}" data-h3="${k}" aria-pressed="${!off.includes(k)}">${n}</button>`).join('')}</div>
    <div class="h3stage" role="img" aria-label="${esc(e.ko)} 층 쌓기 그림">${on.map(([k, n], i) => `<div class="h3l" style="--i:${i};--n:${on.length}"><svg viewBox="0 0 320 200">${layerSvg26(e, k)}</svg><span class="h3n">${n}</span></div>`).join('')}</div>
    <p class="m">층 단추를 누르면 그 층이 빠집니다. 짓는 도면 아님 · 비례 대략 · 점선 = 짐작</p></div>`;
};
const house3dOn = () => store.get('h3on', false);
PANELS.house.r0 = PANELS.house.r;
PANELS.house.r = () => {
  const base = PANELS.house.r0(), hs = AXES.use.list.filter(autoOK), id = store.get('house9', hs[0].id), e = byId[id] && autoOK(byId[id]) ? byId[id] : hs[0];
  return base + `<h4>층 벗기기(3D)</h4><p><button class="chip ${house3dOn() ? 'on' : ''}" data-h3on="1" aria-pressed="${house3dOn()}">${house3dOn() ? '3D 끄기' : '3D 켜기'}</button> <span class="m">내부 시험 · 기본은 꺼짐</span></p>` + (house3dOn() ? house3d26(e) : '');
};
document.addEventListener('click', ev => {
  const a = ev.target.closest('[data-h3on],[data-h3]'); if (!a) return;
  if (a.dataset.h3on) store.set('h3on', !house3dOn());
  else { const off = store.get('h3off', []); const k = a.dataset.h3; store.set('h3off', off.includes(k) ? off.filter(x => x !== k) : [...off, k]); }
  render();
}, true);

/* ───────── 그림 관리 — 여러 파일 한꺼번에 올리기(파일 이름 `아이디_종류.png`) ───────── */
PANELS.pics.r0 = PANELS.pics.r;
PANELS.pics.r = () => PANELS.pics.r0() + `<h4>그림 여러 장 한꺼번에 올리기</h4>
  <p class="m">파일 이름을 <b>아이디_종류.png</b>로 지으세요(예: <code>ongseong_복원.png</code>). 복원 그림만 이 기기에 붙습니다. 단면 · 평면은 손그림이 따로 있어 붙이지 않고 「못 붙음」으로 셉니다.</p>
  <p><label class="chip" for="bulk26">파일 고르기(여러 장)</label><input id="bulk26" type="file" accept="image/*" multiple> <label><input type="checkbox" id="bulkAi26" checked> 그림 앱으로 만든 그림(그렇게 표시됨)</label></p>
  <p id="bulkOut26" class="m" role="status">붙음 0 · 못 붙음 0</p>`;
const readImg26 = f => new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const w = Math.min(1200, im.width), h = Math.round(im.height * w / im.width), c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); res(c.toDataURL('image/jpeg', 0.82)); }; im.onerror = () => res(null); im.src = r.result; }; r.onerror = () => res(null); r.readAsDataURL(f); });
document.addEventListener('change', async ev => {
  const t = ev.target; if (t.id !== 'bulk26') return;
  const ai = $('#bulkAi26').checked; let ok = 0; const bad = [];
  for (const f of t.files) {
    const m = f.name.match(/^(.+)_(복원|단면|평면)\.[a-z]+$/i);
    if (!m || m[2] !== '복원' || !byId[m[1]] || byId[m[1]].kind !== 'b') { bad.push(f.name); continue; }
    const d = await readImg26(f); if (d && store.set('img:' + m[1], { d, ai })) ok++; else bad.push(f.name);
  }
  render(); const o = $('#bulkOut26'); if (o) o.textContent = `붙음 ${ok} · 못 붙음 ${bad.length}` + (bad.length ? ' — ' + bad.slice(0, 8).join(' · ') : '');
}, true);
