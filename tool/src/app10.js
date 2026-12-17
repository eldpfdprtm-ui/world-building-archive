/* ───────── 10판 — 높이 띠 · 쓰임 × 높이 구간 · 「가장 높은」 기준 칩 ───────── */
const H_BANDS = [['10 m 아래', 0, 10], ['10 ~ 30 m', 10, 30], ['30 ~ 100 m', 30, 100], ['100 ~ 300 m', 100, 300], ['300 m 넘음', 300, 1e9]];
const H_BASIS = [['s', '짜임 높이(뾰족탑 넣음 · 안테나 · 깃대 뺌)'], ['a', '꼭대기 끝까지(안테나 · 깃대 넣음)']];
const hmOf = (e, k) => !e.hm ? null : k === 'a' && e.hm.a ? e.hm.a : e.hm.v;
const hBand = v => (H_BANDS.find(([, lo, hi]) => v >= lo && v < hi) || ['모름'])[0];
Object.assign(PANELS, {
  height: { t: '높이 띠 · 쓰임 × 높이', k: '높이 띠 가장 높은 초고층 탑 피라미드 기준 안테나 첨탑 쓰임 높이 구간 m', r: () => {
      const k = store.get('hbasis', 's'), hs = AXES.use.list.filter(e => e.hm).sort((a, b) => hmOf(b, k) - hmOf(a, k)), top = hmOf(hs[0], k) || 1;
      const uses = USE_AXIS.map(a => a[0]).filter(u => u !== '확인 전'), cnt = (u, b) => hs.filter(e => e.u1 === u && hBand(hmOf(e, k)) === b).length;
      return `<p class="lede">높이를 아는 건물을 한 줄로 세웁니다. 높이는 한 장의 크기 칸 값이며 「처음 높이」인지 「지금 높이」인지 줄마다 적습니다. 높이를 모르는 건물은 넣지 않고 수만 셉니다.</p>
        <div class="vchips" role="group" aria-label="「가장 높은」 기준">${H_BASIS.map(([v, n]) => `<button class="chip ${k === v ? 'on' : ''}" data-hbasis="${v}" aria-pressed="${k === v}">${n}</button>`).join('')}</div>
        <p class="m">높이를 아는 건물 ${hs.length} / 전체 ${AXES.use.list.length} · 기준에 따라 차례가 바뀌는 곳: ${hs.filter(e => e.hm.a).map(e => eBtn(e.id)).join(' ') || '없음'}</p>
        <div class="hbars">${hs.map(e => { const v = hmOf(e, k); return `<div class="hbar"><span class="hn">${eBtn(e.id)}</span><span class="hb" style="width:${Math.max(1, v / top * 100)}%"></span><span class="hv">${v.toLocaleString('ko-KR')} m</span><span class="m">${esc(e.hm.k)}</span></div>`; }).join('')}</div>
        <h4>쓰임 × 높이 구간(0인 칸도 보임)</h4>
        ${tbl(['쓰임', ...H_BANDS.map(b => b[0]), '소계'], [...uses.map(u => { const row = H_BANDS.map(([b]) => cnt(u, b)); return `<tr class="${row.every(x => !x) ? 'zero' : ''}"><th>${u}</th>${row.map(x => `<td>${x}</td>`).join('')}<td><b>${row.reduce((a, b) => a + b, 0)}</b></td></tr>`; }),
          `<tr><th>합계</th>${H_BANDS.map(([b]) => `<td><b>${hs.filter(e => hBand(hmOf(e, k)) === b).length}</b></td>`).join('')}<td><b>${hs.length}</b></td></tr>`], 'stack')}
        <p class="m">짓는 도면 아님 · 높이는 자료마다 다를 수 있음 · 무너지거나 깎인 건물은 「처음 높이」 · 「지금 높이」를 가름</p>`;
    } }
});
document.addEventListener('click', ev => {
  const h = ev.target.closest('[data-hbasis]'); if (!h) return;
  store.set('hbasis', h.dataset.hbasis); render();
});

/* 내려받기 — 게시본은 게시 틀의 내려받기 허락으로 · 파일본은 링크로 */
let DL10 = null;
if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(x => { DL10 = x; }, () => { DL10 = null; });
function saveTxt10(name, txt) {
  if (DL10) { DL10.save({ filename: name, data: txt }).then(() => toast('요청 글을 내려받았습니다'), () => toast('내려받기를 하지 않았습니다 — 「모두 복사」를 쓰면 됩니다')); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = name; a.click(); toast('요청 글을 내려받았습니다');
}
