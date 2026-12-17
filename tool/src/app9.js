/* ───────── 9판 — 밀린 지시 22줄 · 더할 기능 3 ───────── */

/* 출처 층 셋(1차 · 2차 · 대중) — 「확인됨」은 1차 원문 근거 열이 있을 때만 */
const TIER_1 = /whc\.unesco\.org\/en\/list\/\d+|law\.go\.kr\/|icomos\.org\/.+charter|venice_e\.pdf|heritage\.go\.kr\/heri\/cul\/|data\.go\.kr|doi\.org\/|jstor\.org\/stable|ich\.unesco\.org\/en\/RL\//;
const TIER_2 = /wikipedia\.org|encykorea\.aks\.ac\.kr|britannica\.com|dh\.aks\.ac\.kr|namu\.wiki|doopedia|terms\.naver/;
const tierOf = k => { const s = SRC[k]; if (!s) return '없음'; if (s.tier) return s.tier; return TIER_1.test(s.u || '') ? '1차' : TIER_2.test(s.u || '') ? '2차' : '대중'; };
const proofOf = (e, k) => (e.proof || []).filter(p => p.k === k && p.q && tierOf(p.s) === '1차');
/* 남아 있음 — 보이는 값 */
const remainShow = e => {
  if (e.kind !== 'b') return '해당 없음';
  const v = e.remain[0];
  if (v !== '확인됨') return v;
  if (proofOf(e, 'remain').length) return '확인됨';
  const ts = e.src.map(tierOf);
  return ts.includes('2차') || ts.includes('1차') ? '확인 전(2차)' : ts.includes('대중') ? '확인 전(대중)' : '확인 전(원문 없음)';
};
const remainBucket = e => { const v = remainShow(e); return v.startsWith('확인 전') ? '확인 전' : v; };
const tagCls = v => String(v).startsWith('확인됨') ? 'ok' : String(v).startsWith('확인 전') ? 'unk' : String(v).startsWith('없음') ? 'no' : 'na';

/* 분류 신뢰도 */
const BOUNDARY_IDS = () => new Set((covReport().boundary || []).map(([, id]) => id));
let _bnd = null;
const trustOf = e => { _bnd = _bnd || BOUNDARY_IDS(); return _bnd.has(e.id) ? ['낮음', '경계 사례 — 두 갈래에 걸침'] : e.strength === '학설' ? ['보통', '설명이 학설로 갈림'] : ['높음', '코드북 규칙 한 줄로 갈래가 정해짐']; };
/* 확인 전 % — 표제어마다 글 칸 가운데 「확인 전」이 든 칸 */
const TEXT_KEYS = ['era', 'size', 'cost', 'builder', 'rooms', 'heat', 'cool', 'water', 'climate', 'place', 'nowUse', 'solves', 'other'];
const unkCells = e => { const ks = TEXT_KEYS.filter(k => typeof e[k] === 'string'); const u = ks.filter(k => /확인 전|모름/.test(e[k])).length + (e.kind === 'b' && remainShow(e).startsWith('확인 전') ? 1 : 0); return [u, ks.length + (e.kind === 'b' ? 1 : 0)]; };
const unkPct = list => { const [u, n] = list.map(unkCells).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]); return n ? Math.round(u / n * 1000) / 10 : 0; };

/* 한 장 새 칸 이름(카드 머리 칩 줄에 보임) */
const MORE_KEYS = ['짜임 원리', '지금 이어짐', '재료 · 짜맞춤', '거리 얼굴', '불 · 더위와 건물', '바람 · 불 · 공기와 집', '숨긴 공법', '왜 이 꼴', '버려진 까닭', '처음 평판', '누가 언제 쌓았나'];
const VIRTUES = ['튼튼함', '쓸모', '아름다움'];
const FALL_V = ['공성', '지진', '불', '버려짐', '헐림', '남음'];
const slug = k => 'f9-' + norm(k);
const fieldNames = e => [
  ...(e.span ? ['다리 짜임'] : []), ...(e.halls ? ['궁궐 → 전각'] : []), ...(e.buried ? ['묻힌 사람'] : []), ...(Array.isArray(e.rebuild) ? ['다시 지어 본 기록'] : []),
  ...MORE_KEYS.filter(k => e.more && e.more[k]), ...(e.bad ? ['잘못 지은 건축'] : []), ...(e.rlog ? ['복원 이력'] : []), ...(e.fall ? ['무너진 까닭'] : []),
  ...(e.views ? ['두 견해 나란히'] : []), ...(e.whs ? ['세계유산'] : [])
];
const fchips = e => { const ns = fieldNames(e); return ns.length ? `<div class="fchips" aria-label="이 한 장의 칸"><span class="m">칸</span>${ns.map(n => `<button class="chip sm" data-jump="${slug(n)}">${esc(n)}</button>`).join('')}</div>` : ''; };
const whsChip = e => e.whs ? `<a class="bd whs" href="https://whc.unesco.org/en/list/${esc(e.whs.n)}" target="_blank" rel="noopener" title="${esc(e.whs.name)}">세계유산 <b>${e.whs.y}</b> ↗</a>` : '';
const trustChip = e => { const [v, why] = trustOf(e); return `<span class="bd" title="${esc(why)}">분류 신뢰도 <b>${v}</b></span>`; };

const more9 = e => {
  const rows = MORE_KEYS.filter(k => e.more && e.more[k]).map(k => `<div class="f" id="${slug(k)}"><dt>${esc(k)}</dt><dd>${esc(e.more[k])}</dd></div>`).join('');
  const bad = e.bad ? `<div class="f" id="${slug('잘못 지은 건축')}"><dt>잘못 지은 건축</dt><dd>${VIRTUES.map(v => `<span class="vt ${e.bad.fail.includes(v) ? 'x' : ''}">${v} ${e.bad.fail.includes(v) ? '모자람' : '—'}</span>`).join('')}<br>${esc(e.bad.say)} <span class="m">· 세 덕목 잣대(튼튼함 · 쓸모 · 아름다움)는 옛 로마 건축 책의 셋 · 「잘못 지은 건축」 판</span></dd></div>` : '';
  const fall = e.fall ? `<div class="f" id="${slug('무너진 까닭')}"><dt>무너진 까닭</dt><dd>${tagFall(e.fall[0])} ${esc(e.fall[1])} · ${esc(e.fall[2])} <span class="m">· 「성 꼴 연표」 판</span></dd></div>` : '';
  const rl = e.rlog ? `<div class="f wide" id="${slug('복원 이력')}"><dt>복원 이력</dt><dd>${tbl(['언제', '누가', '무엇을', '원칙 넷에 맞나'], e.rlog.map(([w, who, what, ok, note]) => `<tr><th>${esc(w)}</th><td>${esc(who)}</td><td>${esc(what)}</td><td>${tagOk(ok)} ${esc(note || '')}</td></tr>`), 'stack')}</dd></div>` : '';
  const whs = e.whs ? `<div class="f" id="${slug('세계유산')}"><dt>세계유산</dt><dd>${e.whs.y}년 등재 · ${esc(e.whs.name)} · <a href="https://whc.unesco.org/en/list/${esc(e.whs.n)}" target="_blank" rel="noopener">유네스코 목록 쪽 ↗</a></dd></div>` : '';
  const [tv, tw] = trustOf(e);
  const trust = `<div class="f"><dt>분류 신뢰도</dt><dd><b>${tv}</b> · ${esc(tw)} · 이 한 장 글 칸 가운데 확인 전 ${unkCells(e)[0]} / ${unkCells(e)[1]}</dd></div>`;
  return `<dl class="fields f9">${rows}${bad}${fall}${whs}${trust}${rl}</dl>`;
};
const tagFall = v => `<span class="v3 v-${v === '남음' ? 'ok' : v === '버려짐' ? 'unk' : 'no'}">${esc(v)}</span>`;
const tagOk = v => `<span class="v3 v-${v === '맞음' ? 'ok' : v === '논란' ? 'no' : 'unk'}">${esc(v)}</span>`;

/* 이날 고리 — 한 장의 해 · 때에서 달력으로, 같은 달 다른 일로 */
const evList9 = e => {
  const ev = e.events || [];
  if (!ev.length) return '<p class="m">해가 적힌 일 없음 · 시대 칸만</p>';
  const ms = [...new Set(ev.filter(([, m]) => m).map(([, m]) => m))];
  const same = ms.length ? EVENTS.filter(v => ms.includes(v.m) && v.id !== e.id).slice(0, 8) : [];
  return `<ul class="ev">${ev.map(([y, m, t]) => `<li><b>${yearText(y)}${m ? '년 ' + m + '월' : '년'}</b> ${esc(t)} <button class="chip sm" data-calgo="${y}:${m || 0}">달력에서 이 해</button></li>`).join('')}</ul>` +
    (same.length ? `<p class="m">이날 고리 — 같은 달(${ms.map(m => m + '월').join(' · ')}) 다른 한 장의 일: ${same.map(v => `${yearText(v.y)}.${v.m} ${eBtn(v.id)}`).join(' ')}</p>` : '<p class="m">이날 고리 — 달까지 적힌 일이 없어 해로만 잇습니다 · 날(일)은 실린 기록에 없음</p>');
};

/* 한 집 단면 · 평면 — 카드 값으로 그림(자료 SVG) */
const roofKind = e => { const r = (e.roof || '') + ' ' + (e.structure || []).join(' ') + ' ' + (e.material || []).join(' '); return /둥근|돔|얼음|눈/.test(r) ? 'dome' : /평|흙 지붕|평지붕/.test(r) ? 'flat' : /우진각|모임/.test(r) ? 'hip' : /원뿔|고깔/.test(r) ? 'cone' : /천막|털|펠트/.test(r) ? 'tent' : /박공|맞배|갓쇼|초가|기와|짚|억새/.test(r) ? 'gable' : 'unk'; };
const wallCls = e => { const m = (e.mat0 || (e.material || [])[0] || '') + ''; return /돌/.test(m) ? 'd-wall' : /흙|벽돌|진흙/.test(m) ? 'd-earth2' : /나무|통나무/.test(m) ? 'd-wood2' : /얼음|눈/.test(m) ? 'd-air2' : /털|천|펠트|갈대/.test(m) ? 'd-cloth' : 'd-air2'; };
const AUTO_SEC = e => {
  const rk = roofKind(e), wc = wallCls(e), up = /높은 마루|말뚝|기둥 위/.test((e.structure || []).join(' ') + e.u2) ? 30 : 0, g = 176;
  const roof = { gable: P(`M50 ${96 - up}L160 ${40 - up}L270 ${96 - up}Z`, 'd-roof'), hip: P(`M40 ${96 - up}L110 ${52 - up}H210L280 ${96 - up}Z`, 'd-roof'), flat: R(56, 86 - up, 208, 12, 'd-roof'),
    dome: P(`M60 ${g - up}A100 ${110} 0 0 1 260 ${g - up}Z`, wc), cone: P(`M70 ${100 - up}L160 ${30 - up}L250 ${100 - up}Z`, 'd-roof'), tent: P(`M50 ${g - up}L160 ${60 - up}L270 ${g - up}Z`, 'd-cloth'), unk: P(`M60 ${96 - up}L160 ${50 - up}L260 ${96 - up}`, 'd-dash') }[rk];
  const walls = rk === 'dome' || rk === 'tent' ? '' : R(66, 96 - up, 14, g - 96, wc) + R(240, 96 - up, 14, g - 96, wc) + R(80, 140 - up, 160, 6, 'd-floor');
  const stilts = up ? [80, 120, 200, 240].map(x => R(x, g - up, 6, up, 'd-wood')).join('') : '';
  return GROUND(g) + walls + roof + stilts + T(160, 196, `자료로 그림 · 지붕 ${({ gable: '박공', hip: '우진각', flat: '평지붕', dome: '둥근 지붕', cone: '원뿔', tent: '천막', unk: '확인 전' })[rk]} · 벽 ${esc(e.mat0 || '확인 전')}`, 'middle', 'd-txs');
};
const AUTO_PLAN = e => {
  const rs = String(e.rooms || '').split(/\s*[·,]\s*|\s*→\s*/).filter(x => x && x.length < 22).slice(0, 6);
  if (!rs.length) return R(60, 40, 200, 120, 'd-dash') + T(160, 106, '방 배치 확인 전', 'middle', 'd-txs');
  const n = rs.length, cols = n <= 3 ? n : Math.ceil(n / 2), rows = n <= 3 ? 1 : 2, w = 260 / cols, h = 130 / rows;
  return rs.map((r, i) => { const c = i % cols, ro = Math.floor(i / cols); return R(30 + c * w, 30 + ro * h, w - 4, h - 4, i ? 'd-floor2' : 'd-floor') + T(30 + c * w + (w - 4) / 2, 30 + ro * h + h / 2, esc(r.length > 9 ? r.slice(0, 9) + '…' : r), 'middle', 'd-txs'); }).join('') +
    T(160, 192, '자료로 그림 · 「방 차례」 칸 순서대로 · 넓이 비례 아님', 'middle', 'd-txs');
};
const autoOK = e => e.kind === 'b' && (e.u1 === '사는 집' || e.auto9);

/* 그림 관리 한 화면 */
const picRow = e => { const im = store.get('img:' + e.id, null); const s = [im ? '있음' : '—', e.kind === 'b' ? (e.plan && PLAN[e.plan] ? '손그림' : autoOK(e) ? '자료 그림' : '—') : (e.plan && PLAN[e.plan] ? '손그림' : '—'), e.sec && DRAW[e.sec] ? '손그림' : (autoOK(e) ? '자료 그림' : '—')]; return s; };

/* 9판 판 */
Object.assign(PANELS, {
  pics: { t: '그림 관리', k: '그림 관리 요청 글 내려받기 올리기 사진 복원 평면 단면 관리자', r: () => {
      const L = ALL.filter(e => e.kind === 'b');
      const rows = L.map(e => [e, ...picRow(e)]);
      const n = i => rows.filter(r => r[i] !== '—').length;
      return `<p class="lede">한 화면에서 표제어마다 그림 칸을 봅니다. 요청 글을 복사하거나 모두 내려받고, 만든 그림을 바로 올립니다. 올린 그림은 이 기기에만 남습니다.</p>
        <div class="acts"><button class="btn" data-dlall="1">요청 글 모두 내려받기(.txt · ${PROMPT_N()}개)</button><button class="btn" data-copyall="1">모두 복사</button></div>
        ${tbl(['칸', '있음', '없음'], [['복원 그림(올린 그림)', n(1)], ['평면', n(2)], ['단면', n(3)]].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td><td>${L.length - v}</td></tr>`))}
        <p class="m">사진 칸은 바깥 공개 사진으로 잇기만 합니다(이용 조건이 사진마다 다름) · 건물 ${L.length}</p>
        ${tbl(['표제어', '복원 그림', '평면', '단면', '할 일'], rows.map(([e, a, b, c]) => `<tr><th>${eBtn(e.id)}</th><td>${a}</td><td>${b}</td><td>${c}</td><td><button class="chip sm" data-copyprompt="${e.id}:복원">요청 글</button><label class="chip sm">올리기<input type="file" accept="image/*" data-up="${e.id}" hidden></label></td></tr>`), 'stack')}`;
    } },
  house: { t: '한 집 단면 · 평면(카드 값으로)', k: '한 집 단면 평면 자료 그림 벽 재료 지붕 꼴 방 배치 사는 집', r: () => {
      const hs = AXES.use.list.filter(autoOK), id = store.get('house9', hs[0].id), e = byId[id] && autoOK(byId[id]) ? byId[id] : hs[0];
      return `<p class="lede">사는 집 한 장의 「재료 · 지붕 · 방 차례」 칸 값으로 단면 · 평면을 그립니다. 손그림이 없는 집도 같은 꼴로 봅니다. 모르는 칸은 「확인 전」으로 그립니다.</p>
        <label class="mini">집 고르기 <select id="house9">${hs.map(h => `<option value="${h.id}" ${h.id === e.id ? 'selected' : ''}>${esc(h.ko)}</option>`).join('')}</select></label>
        <div class="boardpair"><svg viewBox="0 0 320 200" role="img" aria-label="${esc(e.ko)} 자료 단면">${AUTO_SEC(e)}</svg><svg viewBox="0 0 320 200" role="img" aria-label="${esc(e.ko)} 자료 평면">${AUTO_PLAN(e)}</svg></div>
        <p class="m">짓는 도면 아님 · 비례 대략 · 점선 = 확인 전 · 손그림이 있으면 한 장에서는 손그림을 먼저 보입니다</p>
        ${tbl(['칸', '값'], [['벽 재료', e.mat0 || '확인 전'], ['재료 모두', (e.material || []).join(' · ') || '확인 전'], ['짜임', (e.structure || []).join(' · ') || '확인 전'], ['지붕', e.roof || '확인 전'], ['방 차례', e.rooms || '확인 전'], ['기후 띠', bandOf(e)]].map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`))}
        <p>${eBtn(e.id)} 한 장 열기</p>`;
    } },
  climhome: { t: '기후 × 집 꼴 판', k: '기후 집 꼴 더위 추위 비 바람 사막 극지 사는 집 띠', r: () => {
      const hs = AXES.use.list.filter(e => e.u1 === '사는 집'), cols = CLIM_BANDS.map(b => b[0]), kinds = USE_AXIS.find(a => a[0] === '사는 집')[1];
      const cell = (k, b) => hs.filter(e => e.u2 === k && bandOf(e) === b);
      return `<p class="lede">기후 띠마다 어느 집 꼴이 나타나는지 셉니다. 함께 나타남만 보이고 까닭은 말하지 않습니다. 0인 줄도 숨기지 않습니다.</p>
        ${tbl(['집 꼴', ...cols, '합계'], kinds.map(k => { const r = cols.map(b => cell(k, b)); return `<tr class="${r.some(l => l.length) ? '' : 'zero'}"><th>${esc(k)}</th>${r.map(l => `<td>${l.length ? l.map(e => eBtn(e.id)).join(' ') : '0'}</td>`).join('')}<td><b>${r.reduce((a, l) => a + l.length, 0)}</b></td></tr>`; }), 'stack')}
        <p class="m">기후 띠는 한 장의 「기후」 칸 말을 묶은 대략입니다 · 「이 땅 기후」 자세한 값은 기후 · 날씨 · 바다 도감 열쇠가 생기면 잇습니다 · 사는 집 ${hs.length}</p>`;
    } },
  fortline: { t: '성 꼴 연표 · 무너진 까닭', k: '성 꼴 연표 시대 맞히기 별 꼴 삼중 성벽 대포 산성 무너진 까닭 공성 지진 버려짐', r: () => {
      const fs = AXES.use.list.filter(e => e.u1 === '지킴 성곽').sort((a, b) => a.y - b.y);
      const formOf = e => FORT_FORM.find(([, f]) => f(e)) || ['그 밖', null, '—'];
      const fc = countBy(fs, e => e.fall ? e.fall[0] : '확인 전');
      return `<p class="lede">성은 꼴로 대략의 때를 맞힐 수 있습니다. 흙 언덕 성 · 높은 돌 성벽 · 겹 성 · 대포 뒤 낮고 두꺼운 별 꼴 성 차례입니다. 땅마다 때가 다르니 맞히기는 대략입니다.</p>
        <h4>꼴로 시대 맞히기</h4>${tbl(['꼴', '흔한 때', '실린 성'], FORT_FORM.map(([n, f, when]) => { const l = fs.filter(e => formOf(e)[0] === n); return `<tr class="${l.length ? '' : 'zero'}"><th>${esc(n)}</th><td>${esc(when)}</td><td>${l.map(e => eBtn(e.id)).join(' ') || '0'}</td></tr>`; }), 'stack')}
        <h4>연표</h4><ul class="ev">${fs.map(e => `<li><b>${yearText(e.y)}</b> ${eBtn(e.id)} <span class="m">${esc(formOf(e)[0])} · ${esc(e.u2)}</span></li>`).join('')}</ul>
        <h4>무너진 까닭 — 공성 · 지진 · 불 · 버려짐 · 헐림 · 남음</h4>${tbl(['까닭', '성 수', '성'], [...FALL_V, '확인 전'].map(v => { const l = fs.filter(e => (e.fall ? e.fall[0] : '확인 전') === v); return `<tr class="${l.length ? '' : 'zero'}"><th>${tagFall(v)}</th><td>${fc[v] || 0}</td><td>${l.map(e => eBtn(e.id)).join(' ') || '—'}</td></tr>`; }), 'stack')}
        <p class="m">한 성이 여러 번 무너졌으면 가장 큰 일 하나로 셉니다 · 공성은 뜻만(공격 세부는 무기 도감) · 성 ${fs.length}</p>`;
    } },
  matremain: { t: '재료로 남는 것', k: '재료 남는 것 남아 있음 진흙벽돌 돌 나무 사라짐 궁 신전', r: () => {
      const bs = AXES.use.list, vals = ['확인됨', '확인 전', '없음'];
      const cell = (m, v) => bs.filter(e => matsOf(e).includes(m) && remainBucket(e) === v);
      return `<p class="lede">무엇으로 지었느냐가 무엇이 남느냐를 가릅니다. 옛 이집트는 신전 · 무덤을 돌로, 궁과 집은 진흙벽돌로 지어 궁은 거의 남지 않았습니다. 남은 것만 보면 옛사람이 신전만 지은 듯 보입니다.</p>
        ${tbl(['재료', ...vals.map(v => '남아 있음 ' + v), '합계'], MAT_CLASS.map(([m]) => { const r = vals.map(v => cell(m, v)); return `<tr><th>${esc(m)}</th>${r.map(l => `<td>${l.length}</td>`).join('')}<td><b>${r.reduce((a, l) => a + l.length, 0)}</b></td></tr>`; }), 'cross')}
        <h4>남는 것 · 사라지는 것 — 줄</h4><ul class="notes">${MAT_NOTES.map(([k, v, ids]) => `<li><b>${esc(k)}</b> ${esc(v)} ${(ids || []).filter(i => byId[i]).map(eBtn).join(' ')}</li>`).join('')}</ul>
        <p class="m">「확인 전」에는 2차 출처뿐인 「확인됨」도 듭니다(1차 원문 근거가 생기면 옮김) · 한 건물이 재료 여럿이면 줄마다 셉니다</p>`;
    } },
  badbuild: { t: '잘못 지은 건축 · 세 덕목', k: '잘못 지은 건축 망한 공사 무너짐 짓다 만 처음 평판 세 덕목 튼튼함 쓸모 아름다움 랜드마크', r: () => {
      const bs = ALL.filter(e => e.bad), fr = ALL.filter(e => e.more && e.more['처음 평판']);
      return `<p class="lede">옛 로마 건축 책은 좋은 건축의 덕목을 셋으로 꼽았습니다: 튼튼함 · 쓸모 · 아름다움. 잘못 지은 건축이 어느 덕목에서 모자랐는지 칸마다 봅니다. 한 줄 판정은 기록에 남은 까닭만 적습니다.</p>
        ${tbl(['건축', ...VIRTUES, '무슨 일'], bs.map(e => `<tr><th>${eBtn(e.id)}</th>${VIRTUES.map(v => `<td>${e.bad.fail.includes(v) ? '<span class="vt x">모자람</span>' : '—'}</td>`).join('')}<td>${esc(e.bad.say)}</td></tr>`), 'stack')}
        <h4>덕목마다 수</h4>${tbl(['덕목', '모자란 건축 수'], VIRTUES.map(v => `<tr><th>${v}</th><td>${bs.filter(e => e.bad.fail.includes(v)).length}</td></tr>`))}
        <h4>처음 평판 — 처음엔 미움받은 대표 건축</h4><ul class="notes">${fr.map(e => `<li>${eBtn(e.id)} ${esc(e.more['처음 평판'])}</li>`).join('') || '<li>없음</li>'}</ul>
        <p class="m">사람이 다친 일은 수와 까닭만 한 줄로 · 탓할 사람 이름은 싣지 않음</p>`;
    } },
  citypath: { t: '도시가 바뀌는 길', k: '도시 바뀌는 길 빈민가 공공 주택 게토 층마다 계층 고밀 거리 얼굴 간판 허묾', r: () => `<p class="lede">도시의 한 구역이 바뀌어 가는 길을 띠로 늘어놓습니다. 차례는 흔한 꼴일 뿐 모든 도시가 이 길을 가지는 않습니다.</p>
        <ol class="band">${CITY_PATH.map(([k, v, ids, s]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span>${(ids || []).filter(i => byId[i]).map(eBtn).join(' ')}${s && SRC[s] ? ` <a class="m" href="${esc(SRC[s].u)}" target="_blank" rel="noopener">출처 ↗</a>` : ''}</li>`).join('')}</ol>
        <p class="m">띠 줄마다 걸린 한 장이 있으면 누름 1로 엽니다 · 한 장 없는 줄은 출처만</p>` },
  restoremap: { t: '복원 이력 · 원칙 넷', k: '복원 이력 원칙 베니스 헌장 원형 가름 되돌릴 덜 들게 시멘트 다시 쌓음 폐허', r: () => {
      const rs = ALL.filter(e => e.rlog), rows = rs.flatMap(e => e.rlog.map(r => [e, ...r]));
      const c = countBy(rows, r => r[4]);
      return `<p class="lede">복원에 흔히 드는 원칙 넷: ① 원형이 확실할 때만 ② 옛것과 새것을 가름 ③ 되돌릴 수 있게 ④ 덜 손댐. 한 장의 「복원 이력」 칸마다 원칙에 맞는지 세 값(맞음 · 논란 · 확인 전)으로 적습니다.</p>
        ${tbl(['원칙', '근거'], RESTORE_RULES.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`), 'stack')}
        <h4>값마다 수</h4><p>${['맞음', '논란', '확인 전'].map(v => `${tagOk(v)} ${c[v] || 0}`).join(' · ')}</p>
        ${tbl(['한 장', '언제', '누가', '무엇을', '원칙'], rows.map(([e, w, who, what, ok, note]) => `<tr><th>${eBtn(e.id)}</th><td>${esc(w)}</td><td>${esc(who)}</td><td>${esc(what)}</td><td>${tagOk(ok)} ${esc(note || '')}</td></tr>`), 'stack')}
        <p class="m">원칙 판정은 기록된 논쟁이 있을 때만 「논란」 · 판정을 내리지 않은 줄은 「확인 전」</p>`;
    } },
  whs: { t: '세계유산 열쇠 · 등재 해', k: '세계유산 유네스코 등재 해 목록 whs unesco', r: () => {
      const ws = ALL.filter(e => e.whs).sort((a, b) => a.whs.y - b.whs.y || a.ko.localeCompare(b.ko, 'ko'));
      const by = countBy(ws, e => Math.floor(e.whs.y / 10) * 10 + '년대'), u1 = countBy(ws, e => e.u1);
      return `<p class="lede">유네스코 세계유산 목록 쪽(1차 원문)에서 이 도감 한 장이 든 유산과 등재 해를 잇습니다. 건물 ${AXES.use.list.length} 가운데 ${ws.length}.</p>
        ${tbl(['쓰임 1층', '세계유산 든 수', '건물 수'], USE_AXIS.map(([n]) => `<tr class="${u1[n] ? '' : 'zero'}"><th>${esc(n)}</th><td>${u1[n] || 0}</td><td>${AXES.use.list.filter(e => e.u1 === n).length}</td></tr>`))}
        <h4>등재 해 띠</h4><p>${Object.entries(by).map(([k, v]) => `${k} ${v}`).join(' · ')}</p>
        ${tbl(['등재 해', '한 장', '유산 이름', '목록 쪽'], ws.map(e => `<tr><th>${e.whs.y}</th><td>${eBtn(e.id)}</td><td>${esc(e.whs.name)}</td><td><a href="https://whc.unesco.org/en/list/${esc(e.whs.n)}" target="_blank" rel="noopener">${esc(e.whs.n)} ↗</a></td></tr>`), 'stack')}`;
    } }
});

/* 덮기 시험 판에 더하는 9판 시험 */
const checks9 = () => {
  const c = covReport(), bs = AXES.use.list;
  const urlBad = Object.entries(SRC).filter(([, s]) => { try { const u = new URL(s.u); return u.pathname === '/' || u.pathname === '' ; } catch (er) { return true; } }).map(([k]) => k);
  const proofEmpty = bs.filter(e => remainShow(e) === '확인됨' && !proofOf(e, 'remain').length).length;
  const only2 = bs.filter(e => remainShow(e) === '확인됨' && !(e.proof || []).some(p => tierOf(p.s) === '1차')).length;
  const tr = countBy(Object.keys(SRC), tierOf), rs = countBy(bs, remainShow);
  const pairTB = ALL.filter(e => e.kind === 't').flatMap(t => (t.usedIn || []).filter(b => !byId[b] || !(byId[b].techs || []).includes(t.id)).map(b => t.ko + ' → ' + (byId[b] ? byId[b].ko : b)));
  const pairBT = bs.flatMap(b => (b.techs || []).filter(t => !byId[t] || !(byId[t].usedIn || []).includes(b.id)).map(t => b.ko + ' → ' + (byId[t] ? byId[t].ko : t)));
  const ok = v => v === 0 ? '<span class="ok">0 ✓</span>' : `<span class="bad">${v}</span>`;
  return `<h4>출처 층 셋 — 「확인됨」 잠금</h4>${tbl(['층', '출처 수'], ['1차', '2차', '대중'].map(k => `<tr><th>${k}</th><td>${tr[k] || 0}</td></tr>`))}
    <p>남아 있음: ${Object.entries(rs).map(([k, v]) => `${esc(k)} ${v}`).join(' · ')}</p>
    <p>근거 열이 빈 확인됨 ${ok(proofEmpty)} · 2차 · 대중만 받친 확인됨 ${ok(only2)} · 누리집 첫 쪽 주소(쪽 주소가 아닌 출처) ${ok(urlBad.length)}${urlBad.length ? ' — ' + urlBad.map(esc).join(' · ') : ''}</p>
    <h4>짝 갈래 — 도구(건물) ↔ 기술</h4><p>기술 → 건물 짝 빠짐 ${ok(pairTB.length)} · 건물 → 기술 짝 빠짐 ${ok(pairBT.length)}${pairTB.length + pairBT.length ? '<br><span class="m">' + [...pairTB, ...pairBT].map(esc).join(' · ') + '</span>' : ''}${typeof PAIR_FIX !== 'undefined' ? `<br><span class="m">9판에 서로 채운 짝: 기술 → 건물 ${PAIR_FIX.before[0]} · 건물 → 기술 ${PAIR_FIX.before[1]}</span>` : ''}</p>
    <h4>분류 신뢰도 · 확인 전 %</h4><p>${Object.entries(countBy(ALL, e => trustOf(e)[0])).map(([k, v]) => `${k} ${v}`).join(' · ')} · 글 칸 가운데 확인 전 ${unkPct(ALL)}%(건물 ${unkPct(bs)}% · 기술 ${unkPct(ALL.filter(e => e.kind === 't'))}%)</p>
    <h4>분류 일치도(κ) 두 번 재기</h4>${tbl(['차례', '표본', '경계 줄', 'κ', '무엇을 고쳤나'], KAPPA.map(k => `<tr><th>${esc(k.no)}</th><td>${k.n}</td><td>${k.hard}</td><td>${k.k}</td><td>${esc(k.fix)}</td></tr>`), 'stack')}
    <p class="m">${esc(KAPPA_NOTE)}</p>`;
};

/* 9판 누름 */
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-jump],[data-calgo],[data-dlall],[data-lv],[data-dev9]');
  if (!b) return;
  const d = b.dataset;
  if (d.jump) { const t = document.getElementById(d.jump); if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1200); } }
  else if (d.calgo) { const [y, m] = d.calgo.split(':').map(Number); cal = { y, m }; store.set('cal', cal); go({ panel: 'year' }); }
  else if (d.dlall) { const txt = ALL.flatMap(e => (e.kind === 'b' ? ['복원', '단면', '평면'] : ['단면']).map(k => `[${e.ko} · ${k}]\n${buildPrompt(e.id, k)}`)).join('\n\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = '건축도감_그림요청글.txt'; a.click(); toast('요청 글을 내려받았습니다'); }
  else if (d.lv) { store.set('lv', d.lv); renderCols(); }
  else if (d.dev9 === 'defaults') { const keep = {}; store.keys().forEach(k => { if (/^jsg:(memo|img):/.test(k)) keep[k] = 1; }); const old = {}; store.keys().forEach(k => { if (!keep[k]) { old[k] = localStorage.getItem(k); localStorage.removeItem(k); } }); Object.assign(cfg, { size: 16, contrast: false, theme: '' }); applyCfg(); cal = { y: 1433, m: 0 }; go({ ...JSON.parse(JSON.stringify(DEF)) }); toast('처음 값으로 돌렸습니다(메모 · 그림은 둠)', () => { Object.entries(old).forEach(([k, v]) => localStorage.setItem(k, v)); location.reload(); }); }
});
document.addEventListener('change', ev => { if (ev.target.id === 'house9') { store.set('house9', ev.target.value); render(); } });
const PROMPT_N = () => ALL.reduce((a, e) => a + (e.kind === 'b' ? 3 : 1), 0);

/* 표로 보기 — 0인 줄 숨기지 않음 · 거른 ○ / 전체 ○ */
const listTable9 = L => `<div class="scroll"><table class="lt9"><thead><tr><th>표제어</th><th>${S.axis === 'use' ? '쓰임' : '기술'} 2층</th><th>땅</th><th>시대</th>${S.axis === 'use' ? '<th>남아 있음</th>' : ''}<th>확인 전 칸</th></tr></thead><tbody>${L.map(e => `<tr class="${S.id === e.id ? 'on' : ''}"><th><button class="lnk" data-id="${e.id}">${esc(e.ko)}</button></th><td>${esc(l2Of(e))}</td><td>${esc(e.region)}</td><td>${esc(eraOf(e.y))}</td>${S.axis === 'use' ? `<td>${tagV(remainShow(e))}</td>` : ''}<td>${unkCells(e)[0]} / ${unkCells(e)[1]}</td></tr>`).join('')}</tbody></table></div>`;
