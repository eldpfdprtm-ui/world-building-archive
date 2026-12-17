/* ───────── 25판 — 셈 방법 · 열쇠 표 · 성곽 부품 짝 ───────── */
const AX25 = {
  use: ['쓰임', e => e.u1],
  region: ['큰 땅', e => e.region || '모름'],
  era: ['시대', e => eraOf(e.y)],
  restore: ['복원', e => restoreOf(e)],
  remain: ['남아 있음', e => remainOf(e)],
  mat: ['재료', e => e.mat0 || '모름'],
  tech: ['기술', e => { const t = (e.techs || []).map(k => byId[k]).find(x => x && x.t1); return t ? t.t1 : '기술 칸 없음'; }]
};
const chi25 = (rows, cols, cnt) => {
  const N = rows.reduce((n, r) => n + cols.reduce((m, c) => m + cnt[r][c], 0), 0);
  const rt = Object.fromEntries(rows.map(r => [r, cols.reduce((m, c) => m + cnt[r][c], 0)]));
  const ct = Object.fromEntries(cols.map(c => [c, rows.reduce((m, r) => m + cnt[r][c], 0)]));
  let chi = 0, low = 0, cells = 0, big = 0; const res = {};
  rows.forEach(r => cols.forEach(c => {
    const ex = rt[r] * ct[c] / N; cells++; if (ex < 5) low++;
    const z = ex ? (cnt[r][c] - ex) / Math.sqrt(ex * (1 - rt[r] / N) * (1 - ct[c] / N) || 1) : 0;
    res[r + '|' + c] = z; chi += ex ? (cnt[r][c] - ex) ** 2 / ex : 0; big = Math.max(big, cnt[r][c]);
  }));
  const k = Math.min(rows.length, cols.length) - 1;
  return { N, rt, ct, chi, low, cells, lowPct: cells ? 100 * low / cells : 0, V: k > 0 && N ? Math.sqrt(chi / (N * k)) : 0, df: (rows.length - 1) * (cols.length - 1), res, big };
};
const cx25 = () => {
  const s = store.get('cx25', { a: 'use', b: 'region' }), A = AX25[s.a] || AX25.use, B = AX25[s.b] || AX25.region;
  const list = AXES.use.list;
  const rows = [...new Set(list.map(A[1]))], cols = [...new Set(list.map(B[1]))];
  const cnt = Object.fromEntries(rows.map(r => [r, Object.fromEntries(cols.map(c => [c, 0]))]));
  list.forEach(e => { cnt[A[1](e)][B[1](e)]++; });
  const m = chi25(rows, cols, cnt), unk = list.filter(e => remainShow(e) !== '확인됨').length;
  const opt = (cur) => Object.entries(AX25).map(([k, v]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${v[0]}</option>`).join('');
  const colMax = cols.map(c => [c, m.ct[c]]).sort((x, y) => y[1] - x[1])[0];
  const cellMax = Math.max(...rows.flatMap(r => cols.map(c => cnt[r][c])));
  const head = ['', ...cols.map(esc), '행 합'];
  const body = rows.map(r => `<tr><th>${esc(r)}</th>${cols.map(c => { const z = m.res[r + '|' + c], cls = m.lowPct > 20 && Math.abs(z) > 2 ? (z > 0 ? 'zp' : 'zn') : ''; return `<td class="${cls}">${cnt[r][c] || ''}</td>`; }).join('')}<td><b>${m.rt[r]}</b></td></tr>`);
  body.push(`<tr class="tot"><th>열 합 · 총</th>${cols.map(c => `<td>${m.ct[c]}</td>`).join('')}<td><b>${m.N}</b></td></tr>`);
  const way = m.lowPct > 20
    ? `<b>검정 안 함 — 기대값 5 아래 ${m.lowPct.toFixed(0)}%</b>(칸 ${m.cells}개 중 ${m.low}개). 대신 몰림 지수(가장 큰 열의 몫): ${esc(colMax[0])} ${(100 * colMax[1] / m.N).toFixed(1)}% · 표준화 잔차가 +2 넘으면 짙은 칸, −2 아래면 옅은 칸 · 확인 전 몫 ${(100 * unk / list.length).toFixed(0)}%`
    : `<b>검정 냄</b> — 기대값 5 아래 ${m.lowPct.toFixed(0)}% · 카이제곱 ${m.chi.toFixed(1)}(자유도 ${m.df}) · 크라메르 V ${m.V.toFixed(2)} · 확인 전 몫 ${(100 * unk / list.length).toFixed(0)}%`;
  return `<p class="lede">가로 · 세로 축을 골라 건물 표제어 ${list.length}장을 셉니다. 합계는 총 ${ALL.length}장 중 건물만 세므로 ${list.length}입니다.</p>
    <div class="cxsel"><label>가로 <select data-cx="a">${opt(s.a)}</select></label> <label>세로 <select data-cx="b">${opt(s.b)}</select></label></div>
    ${tbl(head, body, 'xt cx')}
    <p class="m" id="cxway">셈 방법: ${way}</p>
    <p class="m">까닭을 말하지 않습니다. 동아시아가 많은 것은 자료를 모은 차례 때문일 수 있습니다(가장 큰 칸 ${cellMax}). 숫자는 이 도감이 고른 표제어 수입니다.</p>`;
};
/* 열쇠 표 */
const keyRows25 = () => ALL.filter(e => e.kind === 'b').map(e => {
  const cb = (typeof CLIM_BANDS !== 'undefined' && CLIM_BANDS.find(b => e.climate && b[1] && b[1].test && b[1].test(e.climate))) || null;
  const wh = (e.proof || []).filter(p => /whc|whs/i.test(p.s || '')).map(p => p.s.replace(/\D/g, '')).join(' ');
  const wn = ((e.src || []).find(k => /^whc\d+/.test(k)) || '').replace('whc', '') || wh;
  const cost = Array.isArray(e.cost) ? e.cost.join(' ') : (e.cost || '');
  return [e.id, e.ko, e.local || '', e.region || '', e.place || '', e.lat || '', e.lng || '', e.y == null ? '' : e.y, cb ? cb[0] : '', wn, e.costY || '', cost];
});
const csv25 = rows => rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
let join25 = null;
const parseCsv25 = t => t.split(/\r?\n/).filter(Boolean).map(l => (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || []).map(x => x.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"')));
function saveCsv25(name, txt) {
  if (typeof saveTxt10 === 'function') return saveTxt10(name, '\ufeff' + txt);
}
/* 성곽 부품 짝 */
const PARTS25 = [['옹성', '성문 앞을 한 겹 더 두름', '문 앞에서 바로 들이닥치지 못하게 함'], ['치', '성벽에서 튀어나온 부분', '성벽 바로 밑을 옆에서 살필 수 있게 함'], ['적대', '성문 양옆의 튀어나온 대', '성문 앞을 옆에서 살핌'], ['해자', '성벽 바깥을 두른 물길 · 도랑', '성벽에 바싹 다가오는 길을 막음'], ['여장', '성가퀴 · 낮은 담', '몸을 가리고 내다봄'], ['마치콜레이션', '유럽 성벽 위로 내민 바닥 열린 시설', '벽 밑을 위에서 살핌'], ['바비칸', '유럽 성문 앞 바깥 보루', '성문 앞을 한 겹 더 두름(옹성과 같은 일)'], ['반월성', '반달꼴 앞 성', '성문 앞을 한 겹 더 두름'], ['능보', '유럽 근세 성벽 모서리의 뾰족 보루', '벽 모서리의 사각을 줄임']];
Object.assign(PANELS, {
  cross25: { t: '셈 방법 · 축 고르기', k: '교차표 셈 방법 검정 카이제곱 몰림 잔차 축 고르기 가로 세로', r: cx25 },
  keytab: { t: '열쇠 표 · 붙이기', k: '열쇠 표 csv 내려받기 붙이기 기후 세계유산 번호 위도', r: () => {
      const n = ALL.filter(e => e.kind === 'b').length;
      return `<p class="lede">다른 도구와 이을 때 쓰는 열쇠 표입니다. 고을 지도 · 기후 도감에서 받은 값을 아래 칸에 붙이면 이 도감의 건물과 아이디로 잇습니다.</p>
        <p><button class="chip" data-k25="dl">열쇠 표 내려받기(${n}행)</button> <span class="m">열: 아이디 · 한국어 이름 · 원어 이름 · 큰 땅 · 고장 · 위도 · 경도 · 시대 해 · 기후 띠 · 세계유산 번호 · 지은 값 해 · 그때 돈 한 줄</span></p>
        <textarea id="k25in" rows="5" style="width:100%" aria-label="다른 도구 표 붙이기" placeholder="첫 줄은 열 이름 · 첫 열은 아이디"></textarea>
        <p><button class="chip" data-k25="join">이어 보기</button> <span id="k25out" class="m">이어진 0 / ${n} · 못 이은 0</span></p>
        <p class="m">단계 손잡이는 「꺼짐 → 내부 시험」입니다. 받는 쪽은 대기입니다.</p>`;
    } },
  parts25: { t: '성곽 부품 짝', k: '성곽 부품 옹성 치 적대 해자 여장 마치콜레이션 바비칸 반월성 능보 막는 것', r: () => `<p class="lede">성곽 부품 ${PARTS25.length}개가 무엇을 막는지 이름 · 짝만 적습니다. 자세한 공격 방법은 싣지 않습니다.</p>` +
      tbl(['부품', '생김', '막는 것'], PARTS25.map(p => `<tr><th>${esc(p[0])}</th><td>${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`)) + `<p class="m">그림은 짓는 도면 아님 · 비례 대략 · 점선 = 짐작.</p>` }
});
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && t.dataset.cx) { const s = store.get('cx25', { a: 'use', b: 'region' }); s[t.dataset.cx] = t.value; store.set('cx25', s); render(); } });
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-k25]'); if (!b) return;
  if (b.dataset.k25 === 'dl') saveCsv25('열쇠표_25판.csv', csv25([['id', '한국어 이름', '원어 이름', '큰 땅', '고장', '위도', '경도', '시대 해', '기후 띠', '세계유산 번호', '지은 값 해', '그때 돈 한 줄'], ...keyRows25()]));
  else if (b.dataset.k25 === 'join') {
    const rows = parseCsv25($('#k25in').value), ids = new Set(ALL.filter(e => e.kind === 'b').map(e => e.id)), ok = rows.slice(1).filter(r => ids.has(r[0])).length;
    $('#k25out').textContent = `이어진 ${ok} / ${ids.size} · 못 이은 ${Math.max(0, rows.length - 1 - ok)}`;
  }
}, true);
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-k25="pj"]'); if (!b) return;
  const kinds = e => e.kind === 'b' ? ['복원', '단면', '평면'] : ['단면'];
  const arr = ALL.flatMap(e => kinds(e).map(k => ({ id: e.id, kind: k, prompt: buildPrompt(e.id, k), ref: k === '복원' ? '같은 쓰임 갈래 대표 밑그림 한 장 먼저' : '없음' })));
  saveTxt10('건축도감_그림요청글_25판.json', JSON.stringify(arr, null, 1));
}, true);
