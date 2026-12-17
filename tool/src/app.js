{
/* ───────── 바탕 ───────── */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().replace(/[\s·\-()「」.,]/g, '');
const store = {
  get(k, d) { try { const v = localStorage.getItem('jsg:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('jsg:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('jsg:' + k); } catch (e) { } },
  keys() { try { return Object.keys(localStorage).filter(k => k.startsWith('jsg:')); } catch (e) { return []; } }
};
const yearText = y => y == null ? '확인 전' : y < 0 ? `기원전 ${-y}` : `${y}`;
const ALL = [...BUILDINGS.map(b => ({ ...b, kind: 'b' })), ...TECHS.map(t => ({ ...t, kind: 't' }))];
const byId = Object.fromEntries(ALL.map(e => [e.id, e]));
const AXES = { use: { name: '쓰임', tree: USE_AXIS, list: ALL.filter(e => e.kind === 'b'), k1: 'u1', k2: 'u2' }, tech: { name: '기술', tree: TECH_AXIS, list: ALL.filter(e => e.kind === 't'), k1: 't1', k2: 't2' } };
const l1Of = e => e.kind === 'b' ? e.u1 : e.t1, l2Of = e => e.kind === 'b' ? e.u2 : e.t2;
const remainOf = e => e.kind === 'b' ? remainBucket(e) : '해당 없음';
const restoreOf = e => e.kind === 'b' ? e.restore[0] : '해당 없음';

/* ───────── 상태 ───────── */
const DEF = { axis: 'use', l1: '목욕', l2: null, id: null, q: '', f: { remain: '', restore: '', region: '', era: '' }, sort: 'ko', view: 'four', panel: null };
let S = JSON.parse(JSON.stringify(DEF));
const saved = store.get('state', null);
let resumed = false;
if (saved && saved.id && byId[saved.id]) { S = { ...S, ...saved, panel: null, q: '' }; resumed = true; }
const cfg = Object.assign({ size: 16, contrast: false, theme: '' }, store.get('cfg', {}));

/* ───────── 거르기 ───────── */
const passF = (e, skip) => {
  const f = S.f;
  if (skip !== 'remain' && f.remain && remainOf(e) !== f.remain) return false;
  if (skip !== 'restore' && f.restore && restoreOf(e) !== f.restore) return false;
  if (skip !== 'region' && f.region && e.region !== f.region) return false;
  if (skip !== 'era' && f.era && eraOf(e.y) !== f.era) return false;
  return true;
};
const hay = e => norm([e.ko, e.local, e.en, e.old, e.words, e.buried, (e.halls || []).map(h => h.join(' ')).join(' '), e.place, e.other, e.era, (e.principle || []).join(' '), e.rooms, e.heat, l1Of(e), l2Of(e)].join(' '));
const HAY = Object.fromEntries(ALL.map(e => [e.id, hay(e)]));
const passQ = e => !S.q || norm(S.q).split(/\s+/).every(w => HAY[e.id].includes(w)) || norm(S.q).length > 0 && HAY[e.id].includes(norm(S.q));
const inAxis = ax => AXES[ax].list.filter(e => passQ(e) && passF(e));
const sorters = {
  ko: (a, b) => a.ko.localeCompare(b.ko, 'ko'),
  year: (a, b) => (a.y ?? 1e9) - (b.y ?? 1e9),
  region: (a, b) => REGIONS.indexOf(a.region) - REGIONS.indexOf(b.region) || a.ko.localeCompare(b.ko, 'ko')
};
const listNow = () => inAxis(S.axis).filter(e => (!S.l1 || l1Of(e) === S.l1) && (!S.l2 || l2Of(e) === S.l2)).sort(sorters[S.sort]);

const fixState = () => {
  const L = listNow();
  if (!S.id || !byId[S.id] || !L.find(e => e.id === S.id)) {
    if (L.length) S.id = L[0].id;
  }
};

/* ───────── 길(처음 · 이전 · 주소 꼬리) ───────── */
const snaps = {};
const hashOf = () => S.panel ? 'p-' + S.panel : 'e-' + (S.id || 'none');
const save = () => { store.set('state', { axis: S.axis, l1: S.l1, l2: S.l2, id: S.id, f: S.f, sort: S.sort, view: S.view }); };
const go = (patch, push = true) => {
  Object.assign(S, patch);
  if (!patch.panel && !('panel' in patch)) S.panel = S.panel;
  fixState();
  const h = hashOf();
  snaps[h] = JSON.parse(JSON.stringify(S));
  if (push && location.hash.slice(1) !== h) { try { location.hash = h; } catch (e) { } }
  render(); save();
};
const openEntry = id => { const e = byId[id]; if (!e) return; go({ axis: e.kind === 'b' ? 'use' : 'tech', l1: l1Of(e), l2: null, id, panel: null }); };
window.addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  if (snaps[h]) { S = JSON.parse(JSON.stringify(snaps[h])); render(); save(); return; }
  if (h.startsWith('e-') && byId[h.slice(2)]) { const e = byId[h.slice(2)]; Object.assign(S, { axis: e.kind === 'b' ? 'use' : 'tech', l1: l1Of(e), l2: null, id: e.id, panel: null }); render(); }
  else if (h.startsWith('p-') && PANELS[h.slice(2)]) { S.panel = h.slice(2); render(); }
  else if (!h) { S.panel = null; render(); }
});

/* ───────── 머리 줄 ───────── */
const applyCfg = () => {
  const r = document.documentElement;
  r.style.fontSize = cfg.size + 'px';
  r.dataset.contrast = cfg.contrast ? 'high' : '';
  if (cfg.theme) r.dataset.theme = cfg.theme; else r.removeAttribute('data-theme');
  $('#sz').textContent = { 14: '작게', 16: '보통', 18: '크게', 20: '아주 크게' }[cfg.size];
  $('#hc').setAttribute('aria-pressed', cfg.contrast); $('#hc').classList.toggle('on', cfg.contrast);
  $('#th').value = cfg.theme;
  store.set('cfg', cfg);
};

/* ───────── 세로 칸 ───────── */
const countBy = (arr, fn) => arr.reduce((m, e) => (m[fn(e)] = (m[fn(e)] || 0) + 1, m), {});
const renderCols = () => {
  const ax = AXES[S.axis], base = inAxis(S.axis), c1 = countBy(base, l1Of);
  const other = S.axis === 'use' ? 'tech' : 'use', otherN = inAxis(other).length;
  $('#axis').innerHTML = ['use', 'tech'].map(a => `<button class="chip ${S.axis === a ? 'on' : ''}" data-axis="${a}" aria-pressed="${S.axis === a}">${AXES[a].name} 축 <b>${inAxis(a).length}</b></button>`).join('');
  $('#c1').innerHTML = `<h3>${ax.name} · 1층</h3><button class="row ${!S.l1 ? 'on' : ''}" data-l1=""><span>전체</span><b>${base.length}</b></button>` +
    ax.tree.map(([n]) => `<button class="row ${S.l1 === n ? 'on' : ''} ${c1[n] ? '' : 'zero'}" data-l1="${esc(n)}"><span>${esc(n)}</span><b>${c1[n] || 0}</b></button>`).join('');
  const sub = S.l1 ? (ax.tree.find(t => t[0] === S.l1) || [0, []])[1] : [...new Set(base.map(l2Of))];
  const in1 = base.filter(e => !S.l1 || l1Of(e) === S.l1), c2 = countBy(in1, l2Of);
  $('#c2').innerHTML = `<h3>${S.l1 ? esc(S.l1) + ' · 2층' : '2층'}</h3><button class="row ${!S.l2 ? 'on' : ''}" data-l2=""><span>전체</span><b>${in1.length}</b></button>` +
    sub.map(n => `<button class="row ${S.l2 === n ? 'on' : ''} ${c2[n] ? '' : 'zero'}" data-l2="${esc(n)}"><span>${esc(n)}</span><b>${c2[n] || 0}</b></button>`).join('');
  const L = listNow();
  const hint = S.q && !L.length && otherN ? `<button class="chip" data-axis="${other}">${AXES[other].name} 축에 찾은 것 ${otherN}개 보기</button>` : '';
  const panelHits = S.q ? Object.entries(PANELS).filter(([k, p]) => norm(p.t + ' ' + (p.k || '')).includes(norm(S.q))) : [];
  const lv = store.get('lv', 'list');
  $('#c3').innerHTML = `<div class="c3h"><h3>표제어</h3><span class="cnt">거른 ${L.length} / 전체 ${AXES[S.axis].list.length}</span><span class="lvs" role="group" aria-label="보기"><button class="chip sm ${lv === 'list' ? 'on' : ''}" data-lv="list" aria-pressed="${lv === 'list'}">목록</button><button class="chip sm ${lv === 'table' ? 'on' : ''}" data-lv="table" aria-pressed="${lv === 'table'}">표로 보기</button></span>
      <label class="mini">정렬 <select id="sort"><option value="ko">가나다</option><option value="year">시대 순</option><option value="region">땅 순</option></select></label></div>` +
    (panelHits.length ? `<div class="hits">기능 ${panelHits.map(([k, p]) => `<button class="chip" data-panel="${k}">${esc(p.t)}</button>`).join('')}</div>` : '') +
    (L.length && lv === 'table' ? listTable9(L) : L.length ? L.map(e => `<button class="item ${S.id === e.id ? 'on' : ''}" data-id="${e.id}"><span class="nm">${esc(e.ko)}</span><span class="sub">${esc(l2Of(e))} · ${esc(e.region)} · ${esc(eraOf(e.y))}</span>${e.kind === 'b' ? tagV(remainShow(e)) : ''}</button>`).join('')
      : `<div class="empty"><b>찾은 것 0</b><p>다른 이름(그 땅 이름 · 영어 이름)으로 찾거나 거르기를 푸세요. 실린 갈래: 난방 · 목욕 · 성곽 · 도성 · 종교 · 무덤 · 사는 집 · 다스림 · 물 · 길 · 다리 · 일터 · 모임(쓰임 · 기술 두 축).</p>${hint}<button class="chip" id="clr">찾기 · 거르기 모두 풀기</button></div>`);
  $('#sort').value = S.sort;
  /* 위 거르기 드롭다운 — 값마다 수 */
  const fdef = [['remain', '남아 있음', ['확인됨', '확인 전', '없음', '해당 없음'], remainOf], ['restore', '복원', ['원래대로', '고쳐 지음', '새로 지음', '그림 · 모형만', '해당 없음', '모름'], restoreOf], ['region', '큰 땅', REGIONS, e => e.region], ['era', '시대', ERAS.map(e => e[0]), e => eraOf(e.y)]];
  $('#filters').innerHTML = fdef.map(([k, lab, vals, fn]) => {
    const pool = AXES[S.axis].list.filter(e => passQ(e) && passF(e, k)), c = countBy(pool, fn);
    return `<label class="flt ${S.f[k] ? 'set' : ''}">${lab}<select data-f="${k}"><option value="">모두 (${pool.length})</option>${vals.map(v => `<option value="${esc(v)}" ${S.f[k] === v ? 'selected' : ''} ${c[v] ? '' : 'class="z"'}>${esc(v)} (${c[v] || 0})</option>`).join('')}</select></label>`;
  }).join('') + (Object.values(S.f).some(Boolean) ? '<button class="chip" id="fclr">거르기 풀기</button>' : '');
  $('#path').innerHTML = [`<button data-crumb="axis">${ax.name}</button>`, S.l1 ? `<button data-crumb="l1">${esc(S.l1)}</button>` : '', S.l2 ? `<button data-crumb="l2">${esc(S.l2)}</button>` : '', S.id ? `<span>${esc(byId[S.id].ko)}</span>` : ''].filter(Boolean).join('<i>›</i>');
};

/* ───────── 한 장 ───────── */
const srcLine = k => { const s = SRC[k]; return s ? `<li><span class="tier t-${tierOf(k) === '1차' ? 1 : tierOf(k) === '2차' ? 2 : 3}">${tierOf(k)}</span> <a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a> · <span class="m">${esc(s.c)} · 받은 날 ${s.got || GOT}</span></li>` : ''; };
const tagV = (v) => `<span class="v3 v-${tagCls(v)}">${esc(v)}</span>`;
const field = (k, v) => v ? `<div class="f" id="${slug(k)}"><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '';
const fieldH = (k, v) => v ? `<div class="f" id="${slug(k)}"><dt>${k}</dt><dd>${v}</dd></div>` : '';
const histHTML = h => `<ol class="hist">${h.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol>`;
const mythHTML = ids => ids.length ? `<table class="myth"><thead><tr><th>말</th><th>통설</th><th>판정</th></tr></thead><tbody>${ids.map(i => MYTHS.find(m => m.id === i)).filter(Boolean).map(m => `<tr><td>${esc(m.s)}</td><td>${esc(m.f)}</td><td>${verdict(m.v)}</td></tr>`).join('')}</tbody></table>` : '<p class="m">이 표제어에 걸린 흔한 오해 없음</p>';
const verdict = v => `<span class="vd vd-${v === '틀림' ? 'x' : v === '반쯤 맞음' ? 'h' : 's'}">${esc(v)}</span>`;
const figCap = '짓는 도면 아님 · 비례 대략 · 점선 = 짐작';
const commons = e => `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(e.en.replace(/\(.*?\)/g, ''))}&title=Special:MediaSearch&type=image`;

const imgSlot = e => {
  const im = store.get('img:' + e.id, null);
  return im ? `<figure class="fig"><img src="${im.d}" alt="${esc(e.ko)} 복원 그림"><figcaption>복원 그림 · ${im.ai ? 'AI로 만든 그림' : '올린 그림'} · <button class="lnk" data-rmimg="${e.id}">지우기</button></figcaption></figure>`
    : `<figure class="fig none"><div class="ph"><b>복원 그림 없음</b><span>요청 글을 그림 앱에 붙여 만든 뒤 올리세요</span><button class="chip" data-copyprompt="${e.id}:복원">요청 글 복사</button><label class="chip">그림 올리기<input type="file" accept="image/*" data-up="${e.id}" hidden></label></div><figcaption>복원 그림 · 근거 · 짐작 가름은 그림 밑 한 줄로</figcaption></figure>`;
};
const photoSlot = e => `<figure class="fig none"><div class="ph"><b>사진 없음</b><span>공개 사진은 이용 조건과 함께 바깥에서 봅니다</span><a class="chip" href="${commons(e)}" target="_blank" rel="noopener">공개 사진 찾기 ↗</a></div><figcaption>사진 · 위키미디어 공용(이용 조건 사진마다 다름)</figcaption></figure>`;
const svgFig = (fn, cap, e) => fn ? `<figure class="fig"><div class="svgbox">${svgWrap(fn(), e.ko + ' ' + cap)}</div><figcaption>${cap} · ${figCap}</figcaption></figure>` : `<figure class="fig none"><div class="ph"><b>${cap} 없음</b></div></figure>`;

const renderCard = () => {
  const e = byId[S.id];
  if (!e) { $('#card').innerHTML = '<div class="empty"><b>고른 표제어 없음</b><p>왼쪽 칸이나 찾기 칸에서 고르세요.</p></div>'; return; }
  const ax = e.kind === 'b' ? '쓰임' : '기술';
  const head = `<div class="ch"><p class="crumb">${ax} › ${esc(l1Of(e))} › ${esc(l2Of(e))} › <b>${esc(e.ko)}</b></p>
    <h2>${esc(e.ko)}</h2><p class="names"><span title="그 땅 이름">${esc(e.local)}</span> · <span title="영어 이름">${esc(e.en)}</span>${e.old && e.old !== '—' ? ` · <span title="옛 이름 · 다른 이름">${esc(e.old)}</span>` : ''}</p>
    <div class="badges">${e.kind === 'b' ? `<span class="bd">남아 있음 ${tagV(remainShow(e))}</span><span class="bd">복원 <b>${esc(e.restore[0])}</b></span><span class="bd">${esc(e.form)}</span>` : `<span class="bd">무엇을 해결: <b>${esc(e.solves)}</b></span>`}
    <span class="bd">설명 세기 <b>${esc(e.strength)}</b></span>${trustChip(e)}${whsChip(e)}${(e.tags || []).map(t => `<span class="bd tag">걸친 쓰임 · ${esc(t)}</span>`).join('')}</div>${fchips(e)}
    ${e.kind === 'b' ? `<p class="note">${esc(e.remain[1])} / 복원: ${esc(e.restore[1])}</p>` : ''}</div>`;
  let figs;
  if (e.kind === 'b') {
    const views = [['four', '넷 나란히'], ['photo', '사진'], ['recon', '복원 그림'], ['plan', '평면'], ['sec', '단면']];
    const parts = { photo: photoSlot(e), recon: imgSlot(e), plan: PLAN[e.plan] ? svgFig(PLAN[e.plan], '평면', e) : autoOK(e) ? svgFig(() => AUTO_PLAN(e), '평면(자료로 그림)', e) : svgFig(null, '평면', e), sec: DRAW[e.sec] ? svgFig(DRAW[e.sec], '단면', e) : autoOK(e) ? svgFig(() => AUTO_SEC(e), '단면(자료로 그림)', e) : svgFig(null, '단면', e) };
    figs = `<div class="vchips" role="group" aria-label="그림 결">${views.map(([k, n]) => `<button class="chip ${S.view === k ? 'on' : ''}" data-view="${k}" aria-pressed="${S.view === k}">${n}</button>`).join('')}</div>
      <div class="figs ${S.view === 'four' ? 'four' : 'one'}">${S.view === 'four' ? parts.photo + parts.recon + parts.plan + parts.sec : parts[S.view]}</div>`;
  } else {
    const tf = [e.sec && DRAW[e.sec] ? svgFig(DRAW[e.sec], '원리 단면', e) : '', e.plan && PLAN[e.plan] ? svgFig(PLAN[e.plan], '평면', e) : ''].filter(Boolean).join('');
    figs = `<div class="figs tech ${e.plan && e.sec ? 'two' : ''}">${tf}<ol class="prin">${e.principle.map(p => `<li>${esc(p)}</li>`).join('')}</ol></div>`;
  }
  const rest = e.kind === 'b' ? `<dl class="fields">
      ${field('재료', e.material.join(' · '))}${field('짜임', e.structure.join(' · '))}${field('난방', e.heat)}${field('식힘', e.cool)}${field('물', e.water)}
      ${field('땅', `${e.place} (${e.region})`)}${field('시대', `${e.era}`)}${field('기후 띠', e.climate)}${field('크기', e.size)}${field('방 차례', e.rooms)}
      ${field('지금 쓰임', e.nowUse)}${field('지은 사람', e.builder)}${field('지은 값', e.cost === '확인 전' || e.cost === '모름' ? e.cost + ' · 「그때 값 → 지금 값」은 물가 대비 도감 열쇠로' : e.cost)}
      ${e.span ? fieldH('다리 짜임', `<b>${esc(e.span)}</b> · <span class="m">${esc(SPAN_SAY[e.span] || '')} · 「다리 짜임 판」</span>`) : ''}
      ${e.halls ? fieldH('궁궐 → 전각', e.halls.map(([n, u, id]) => id && byId[id] ? `${eBtn(id)} ${esc(u)}` : `<b>${esc(n)}</b> ${esc(u)}`).join(' · ') + ' · <span class="m">「궁궐 → 전각」 판</span>') : ''}
      ${e.buried ? fieldH('묻힌 사람', `${esc(e.buried)} · <span class="m">주검 · 묻은 물건은 뜻 한 줄만 · 세부 싣지 않음</span>`) : ''}${e.u1 === '무덤' && typeof DIG_LINE !== 'undefined' ? fieldH('캐 가기 0 · 알릴 곳', esc(DIG_LINE)) : ''}${(e.u1 === '무덤' || /유적|터/.test(e.ko)) && typeof DIG_SUPPORT !== 'undefined' ? fieldH('나라가 발굴을 돕는 길', esc(DIG_SUPPORT)) : ''}
      ${Array.isArray(e.rebuild) ? fieldH('다시 지어 본 기록', `${tagV(e.rebuild[0])} ${esc(e.rebuild[1])}`) : field('다시 지어 본 기록', e.rebuild)}${fieldH('위험', esc(e.risk) + (e.risk && e.risk !== '—' ? ' · <span class="m">그때 할 일은 재난 대처 길잡이</span>' : ''))}
      ${fieldH('쓴 기술', e.techs.length ? e.techs.map(t => `<button class="chip" data-id="${t}">${esc(byId[t].ko)}</button>`).join('') : '—')}</dl>`
    : `<dl class="fields">${field('쓴 땅', `${e.place} (${e.region})`)}${field('시대', e.era)}${field('기후 띠', e.climate)}${field('같은 일 다른 땅', e.other)}
      ${fieldH('쓴 건물', e.usedIn.length ? e.usedIn.map(b => `<button class="chip" data-id="${b}">${esc(byId[b].ko)}</button>`).join('') : '— (건물 표제어 아직 없음)')}
      ${field('연료', e.fuel)}${e.risk ? fieldH('위험', esc(e.risk) + ' · <span class="m">그때 할 일은 재난 대처 길잡이</span>') : ''}${field('식힘 짝', e.cool)}
      ${e.retry ? fieldH('다시 해 보기', `${esc(e.retry)} · <span class="m">실험 기록 · 옛사람이 꼭 그렇게 했다는 증거는 아님</span>`) : ''}
      ${e.pair ? fieldH('짝(공격 쪽)', `${esc(e.pair)} · <span class="m">공격 세부는 동서고금 무기 도감 · 여기는 뜻만</span>`) : ''}</dl>`;
  const ev = evList9(e);
  const memo = store.get('memo:' + e.id, '');
  $('#card').innerHTML = head + figs + rest + more9(e) +
    `<section><h4>고친 이력 <span class="m">옛 생각 → 새 근거 → 지금</span></h4>${histHTML(e.history)}</section>
     ${e.views ? `<section id="${slug('두 견해 나란히')}"><h4>두 견해 나란히 <span class="m">판정 없음 · 한쪽 편들기 없음</span></h4><div class="views"><div><b>믿는 사람의 말</b><p>${esc(e.views[0])}</p></div><div><b>학계의 말</b><p>${esc(e.views[1])}</p></div></div></section>` : ''}
     <section><h4>흔한 오해</h4>${mythHTML(e.myths)}</section>
     <section><h4>해 · 때</h4>${ev}</section>
     <section><h4>고리 <span class="m">다른 도구 열쇠</span></h4><p class="links">${e.links.map(l => `<span class="lk">${esc(l)}</span>`).join('')}</p></section>
     <section><h4>출처 줄</h4><ul class="src">${e.src.map(srcLine).join('')}</ul></section>
     ${typeof proofHTML19 === 'function' ? proofHTML19(e) : ''}
     <section><h4>내 메모 <span class="m">이 기기에만 저장</span></h4><textarea id="memo" rows="3" placeholder="예: 답사 때 볼 것 · 배경 그림에 쓸 칸">${esc(memo)}</textarea></section>
     <p class="m tagline">「짓는 도면 아님」 — 단면 · 평면 · 치수로 짓지 않습니다. 지금 건축 법 · 구조 계산은 전문가 · 관청 원문을 보세요.</p>`;
};

/* ───────── 판(패널) ───────── */
const tbl = (head, rows, cls = '') => `<div class="scroll"><table class="${cls}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const eBtn = id => id && byId[id] ? `<button class="chip" data-id="${id}">${esc(byId[id].ko)}</button>` : '';

const covReport = () => {
  const out = {};
  for (const [a, ax] of Object.entries(AXES)) {
    const miss = ax.list.filter(e => { const t = ax.tree.find(x => x[0] === l1Of(e)); return !t || !t[1].includes(l2Of(e)); });
    const c2 = countBy(ax.list, e => l1Of(e) + '/' + l2Of(e)), c1 = countBy(ax.list, l1Of);
    out[a] = { n: ax.list.length, miss: miss.map(e => e.ko), unk: ax.list.filter(e => l1Of(e) === '확인 전').length, over20: Object.values(c2).filter(v => v > 20).length + Object.values(c1).filter(v => v > 20 && !ax.tree.find(t => t[0])).length };
  }
  const side = { 재료: 'material', 짜임: 'structure', 난방: 'heat', 식힘: 'cool', 물: 'water', 크기: 'size', '지은 값': 'cost', '지금 쓰임': 'nowUse' };
  out.sideMissing = Object.fromEntries(Object.entries(side).map(([k, f]) => [k, AXES.use.list.filter(e => { const v = e[f]; return !v || v === '모름' || v === '확인 전' || v === '—' || (Array.isArray(v) && !v.length); }).length]));
  const names = ALL.map(e => norm(e.ko + e.local + e.en + e.old + e.words + e.other));
  out.ref = Object.fromEntries(Object.entries(REF_NAMES).map(([k, arr]) => { const miss = arr.filter(n => { const key = norm(n.replace(/\(.*?\)/g, '')); return !names.some(h => h.includes(key)); }); return [k, { total: arr.length, miss }]; }));
  out.pairs = AXES.tech.list.filter(e => e.t1 === '지킴 부품'); out.pairMiss = out.pairs.filter(e => !e.pair).map(e => e.ko);
  out.faith = AXES.use.list.filter(e => e.u1 === '종교'); out.faithMiss = out.faith.filter(e => !e.views || !e.views[0] || !e.views[1]).map(e => e.ko);
  out.noSubst = ALL.filter(e => !SUBST.some(r => r.v.some(v => norm(v).includes(norm(e.ko)) || norm(e.ko).includes(norm(v.replace(/\(.*?\)/g, '')))))).map(e => e.ko);
  out.boundary = [...(typeof BOUNDARY11 !== 'undefined' ? BOUNDARY11 : []), ['쓰임이 학설로 갈림(무덤 · 제단 · 표지)', 'dolmenk'], ['쓰임이 학설로 갈림(무덤 · 해 · 모임)', 'stonehenge'], ['묻힌 사람이 학설로 갈림', 'janggun'], ['쓰임이 바뀜(성당 → 모스크 → 박물관 → 모스크)', 'hagiasophia'], ['건물인가 다시 짓는 솜씨인가', 'ise'], ['쓰임이 학설로 갈림', 'greatbath'], ['쓰임이 학설로 갈림', 'temazcal'], ['건물인가 살림 기구인가', 'kotatsu'], ['한 건물인가 여럿인가', 'caracalla'], ['지은 것인가 고쳐 지은 것인가', 'gangnyeong'], ['목욕 + 다스림 겹침', 'onyang'], ['건물인가 땅 꼴인가(파서 만든 집)', 'cappadocia'], ['건물인가 땅 꼴인가(파서 만든 집)', 'yaodong'], ['건물인가 살림 기구인가(접어 옮김)', 'ger'], ['건물인가 살림 기구인가(접어 옮김)', 'blacktent'], ['쓰임이 학설로 갈림(관측대 · 제단 · 상징)', 'cheomseong'], ['건물인가 터인가(바깥 모임)', 'thingvellir'], ['지은 것인가 다시 지은 것인가(기록으로 다시 지음)', 'hwaseonghg'], ['쓰임이 학설로 갈림(서울인가 의식 도시인가)', 'persepolis'], ['물인가 다리인가(물이 건너는 다리)', 'pontdugard'], ['물인가 길인가(둑 위 큰길)', 'afsluit'], ['건물인가 해마다 다시 짓는 솜씨인가', 'qeswachaka'], ['지은 것인가 그때만 놓은 것인가(쓰고 걷음)', 'baedari'], ['길인가 지킴인가(군선 항구)', 'cothon'], ['일터(창고)인가 종교(절 안)인가', 'panjeon'], ['기념물인가 일터(무선 탑)인가', 'eiffel'], ['사는 집인가 옛 성인가', 'kowloon'], ['제단인가 무덤인가', 'moai']];
  out.homes = AXES.use.list.filter(e => e.u1 === '사는 집'); out.rebuildMiss = out.homes.filter(e => !Array.isArray(e.rebuild) || !['확인됨', '확인 전', '없음'].includes(e.rebuild[0])).map(e => e.ko);
  out.rebuild = countBy(out.homes.filter(e => Array.isArray(e.rebuild)), e => e.rebuild[0]);
  out.remain = countBy(AXES.use.list, remainOf); out.restore = countBy(AXES.use.list, restoreOf);
  return out;
};
window.__cov = covReport;

const crossTab = (list, tree, f1, f2) => {
  const cols = [...ERAS.map(e => e[0]), '확인 전'];
  const colTot = Object.fromEntries(cols.map(c => [c, 0]));
  const rows = [];
  for (const [l1, subs] of tree) {
    const in1 = list.filter(e => f1(e) === l1);
    const r = cols.map(c => in1.filter(e => eraOf(e.y) === c).length);
    rows.push(`<tr class="${in1.length ? 'l1' : 'l1 zero'}"><th>${esc(l1)}</th>${r.map(v => `<td>${v || ''}</td>`).join('')}<td><b>${in1.length}</b></td></tr>`);
    for (const l2 of subs) {
      const in2 = in1.filter(e => f2(e) === l2); if (!in2.length) continue;
      rows.push(`<tr class="l2"><th>└ ${esc(l2)}</th>${cols.map(c => `<td>${in2.filter(e => eraOf(e.y) === c).length || ''}</td>`).join('')}<td>${in2.length}</td></tr>`);
    }
    cols.forEach((c, i) => colTot[c] += r[i]);
  }
  rows.push(`<tr class="tot"><th>열 소계 · 합계</th>${cols.map(c => `<td>${colTot[c]}</td>`).join('')}<td><b>${list.length}</b></td></tr>`);
  return tbl(['', ...cols, '행 소계'], rows, 'xt');
};

/* 해 · 달 고르기 */
const EVENTS = ALL.flatMap(e => (e.events || []).map(([y, m, t]) => ({ y, m, t, id: e.id }))).sort((a, b) => a.y - b.y || (a.m || 0) - (b.m || 0));
const YEARS = [...new Set(EVENTS.map(v => v.y))];
const TODAY = new Date();
let cal = store.get('cal', { y: 1433, m: 0 });
const parseYear = s => { s = String(s).trim(); const bc = /기원전|bc|b\.c|^-/i.test(s); const n = parseInt(s.replace(/[^0-9]/g, ''), 10); return isNaN(n) ? null : bc ? -n : n; };

const PROMPT_EN = {
  hammam: 'a traditional Ottoman-style hammam bathhouse: a domed warm marble hall with small star-shaped skylights in the dome, a raised octagonal heated marble platform in the centre, side washing niches with basins, soft steam in the air',
  greatbath: 'the Great Bath of the Indus city of Mohenjo-daro around 2500 BCE: a sunken rectangular pool of fine fired brick with stairs down at both ends, a colonnaded brick courtyard around it, flat-roofed brick rooms behind',
  banya: 'a traditional wooden Russian log bathhouse (banya) beside a river in winter: small log cabin with a pitched roof, smoke from a short chimney, birch trees and snow, a wooden changing porch',
  temazcal: 'a Mesoamerican stone sweat-bath (temazcal): a low domed structure of stone and adobe with a small low doorway, a fire chamber built against its side, tropical plants around',
  onyang: 'a Joseon-dynasty royal hot-spring palace compound in Korea: wooden halls with curved tiled hip-and-gable roofs inside a low stone wall, a small bath pavilion over a hot spring with rising steam, pine trees',
  caracalla: 'the Baths of Caracalla in ancient Rome around 216 CE: vast brick-and-concrete halls with huge vaulted ceilings and domes, marble columns, a large open-air swimming pool, mosaic floors',
  pubbath: 'a 1980s Korean neighbourhood public bathhouse building: a small two-storey concrete building with a tall boiler chimney and a hot-spring symbol sign shape without letters, on a quiet street',
  jjimjil: 'the interior of a Korean jjimjilbang: a wide warm heated-floor rest hall, a dome-shaped yellow-clay kiln sauna with a small arched doorway, wooden pillows and mats',
  hanok: 'a traditional Korean hanok house in winter: wooden frame, white plaster walls, curved tiled roof, an open wooden-floored central hall (daecheong) between two heated ondol rooms, a kitchen with a stoked firebox',
  longhouse: 'a Viking-age Scandinavian longhouse around 900 CE: long timber hall with gently curved walls, a turf-covered roof, smoke rising from a roof opening, interior with a long central hearth and raised side benches',
  izba: 'a traditional Russian wooden izba log house in winter: horizontal logs, carved window frames, a steep pitched roof, inside a large whitewashed masonry stove in the corner with a sleeping shelf on top',
  gangnyeong: 'the king’s sleeping hall Gangnyeongjeon in Gyeongbokgung palace, Seoul: a long wooden hall on a raised stone platform, a tiled hip-and-gable roof without a ridge, a central open wooden hall flanked by heated ondol rooms',
  ondol: 'a traditional Korean ondol floor heating system',
  hypocaust: 'a Roman hypocaust underfloor heating system',
  gloria: 'a Castilian gloria underfloor heating system',
  pechka: 'a traditional Russian masonry stove (pechka)',
  fireplace: 'a medieval European wall fireplace with a chimney',
  hearth: 'a central open hearth in a prehistoric or Viking-age house',
  kotatsu: 'a traditional Japanese kotatsu heated table',
  steam: 'a steam bath stove with heated stones and a water ladle',
  aqueduct: 'a Roman aqueduct supplying water to a public bath'
};
const STYLE = { 복원: 'Style: architectural reconstruction illustration, watercolour washes with fine ink lines, soft overcast daylight, plain off-white paper background.', 단면: 'Style: clean architectural cutaway cross-section drawing, fine black ink lines with flat muted colour fills, even flat lighting, plain white background.', 평면: 'Style: top-down architectural floor plan drawing, fine black ink lines with flat muted colour fills, even flat lighting, plain white background.' };
Object.assign(PROMPT_EN, {
  hwaseong: 'the 18th-century Korean fortress wall of Hwaseong in Suwon: a long stone-and-brick wall with crenellated parapets following a low hill, a large two-storey wooden gate tower with curved tiled roofs, a half-moon brick enclosure in front of the gate',
  seoulwall: 'the Joseon-dynasty city wall of Hanyang (Seoul): a stone wall running along forested granite ridges, low parapets on top, a wooden gate pavilion with a curved tiled roof on a stone arch',
  namhansan: 'the Korean mountain fortress of Namhansanseong: a stone wall winding over wooded mountain ridges, a small arched gate with a wooden pavilion, a temporary palace of wooden halls inside a basin',
  naganeup: 'the Korean walled town of Nagan: a low stone wall around a village of thatched-roof houses with earthen walls, a gate pavilion, rice fields outside',
  pungnap: 'the Baekje rammed-earth city wall of Pungnap beside the Han River around the 3rd century: a very wide, gently sloping earthen rampart built of compacted layers, a timber palisade on top, reeds by the river',
  greatwall: 'a Ming-dynasty section of the Great Wall of China: a brick-faced wall with crenellations following steep mountain ridges, square watchtowers at intervals, haze over far ridges',
  theodosian: 'the 5th-century land walls of Constantinople: a wide moat, a lower outer wall and a tall inner wall with square and polygonal towers of alternating stone and brick bands',
  carcassonne: 'the medieval double-walled citadel of Carcassonne on a hill: two rings of stone walls with many round towers with pointed conical roofs, a narrow open strip between the walls',
  himeji: 'Himeji Castle in Japan: a white plastered multi-storey wooden keep with layered tiled roofs and curved gables, on steep sloping stone bases, smaller turrets around',
  changan: 'the planned Sui–Tang capital of Chang\'an seen from above: a vast rectangular rammed-earth wall enclosing a strict grid of walled wards, a very wide central avenue running north to the palace',
  baghdad: 'the 8th-century Round City of Baghdad seen from above: two concentric circular mud-brick walls with four gates, straight roads to a central palace and mosque, the Tigris river beside it',
  bongsudae: 'a Joseon-dynasty beacon station on a mountain top in Korea: five low stone chimney mounds in a row on a stone platform, pine trees, city below',
  motte: 'an 11th-century motte-and-bailey castle: a steep earthen mound with a wooden tower on top, a lower enclosed courtyard with timber buildings, a timber palisade and a ditch around',
  greekbath: 'an ancient Greek public bath of the 5th century BCE: a round domed room (tholos) with stone hip-bath tubs set around the wall, a small water-heating room beside it',
  sento: 'a traditional Japanese neighbourhood public bath (sento): a wooden building with a curved temple-like roof, inside a large tiled bath with a big mural of Mount Fuji on the back wall',
  mikveh: 'an ancient Jewish ritual immersion pool (mikveh) cut into rock: a stepped stone staircase leading down into a plaster-lined pool of still water',
  stepwell: 'the 11th-century Rani ki Vav stepwell in Gujarat, India: many levels of carved stone stairs and pillared pavilions descending deep into the ground to a well shaft'
});
if (typeof MORE_PROMPT !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT);
if (typeof MORE_PROMPT4 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT4);
if (typeof MORE_PROMPT5 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT5);
if (typeof MORE_PROMPT6 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT6);
if (typeof MORE_PROMPT7 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT7);
if (typeof MORE_PROMPT8 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT8);
if (typeof MORE_PROMPT9 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT9);
if (typeof MORE_PROMPT11 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT11);
if (typeof MORE_PROMPT12 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT12);
if (typeof MORE_PROMPT14 !== 'undefined') Object.assign(PROMPT_EN, MORE_PROMPT14);
for (let n = 15; n <= 40; n++) { try { Object.assign(PROMPT_EN, eval('MORE_PROMPT' + n)); } catch (e) { /* 그 판 요청 글 없음 */ } }
const DEFENCE = e => e.u1 === '지킴 성곽' || e.u1 === '무덤' || e.t1 === '옮기기' || ['지킴 부품', '다지기', '터 · 도시 짜기'].includes(e.t1) || e.id === 'seokchuk';
const buildPrompt = (id, kind) => {
  const e = byId[id], body = PROMPT_EN[id] || e.en;
  const how = DEFENCE(e) ? `A cutaway cross-section showing how ${body} is built, with wall layers and parts shown simply. No weapons and no fighting.` : `A cutaway cross-section showing how ${body} works, with heat, smoke and water paths shown by simple arrows.`;
  const what = kind === '복원' ? `A reconstruction view of ${body}.` : kind === '단면' ? how : `A floor plan of ${body}, showing the order of rooms.`;
  return `${what} ${STYLE[kind]} The scene shows only the building and its setting, with no people. All areas are left without lettering, numbers or logos so that the tool can add its own labels later. Aspect ratio 4:3, landscape.`;
};
const FIXES = ['글자가 나옴 → Remove all lettering, numbers and signs from the image.', '사람이 나옴 → Remove all people and figures from the image.', '꼴이 다름 → Make the building shape match the description more closely.', '너무 복잡함 → Simplify the drawing and reduce small details.', '색이 진함 → Make the colours lighter and more muted.', '비율이 틀림 → Recompose the image in a 4:3 landscape frame.'].map(s => s + ' Keep everything else exactly the same.');

const PANELS = {
  buried: { t: '묻힌 사람 → 곳', k: '무덤 묻힌 사람 왕 능 피라미드 고분 누구', r: () => {
      const ts = AXES.use.list.filter(e => e.u1 === '무덤');
      return `<p class="lede">사람 이름에서 무덤으로 갑니다. 무덤 한 장의 「묻힌 사람」 칸이 반대 방향(곳 → 사람)입니다. 누구인지 갈리는 곳은 「학설」로 적습니다.</p>
        ${tbl(['묻힌 사람', '곳', '갈래', '설명 세기'], ts.map(e => `<tr><th>${esc(e.buried || '모름')}</th><td><button class="chip" data-id="${e.id}">${esc(e.ko)}</button></td><td>${esc(e.u2)}</td><td>${esc(e.strength)}</td></tr>`), 'stack')}
        <p class="m">주검 · 묻은 물건은 뜻 한 줄만 싣습니다. 유적에서 물건을 보면 캐 가지 말고 알립니다 — 무덤 한 장의 「알릴 곳」 칸.</p>`; } },
  matclim: { t: '재료 × 기후 판', k: '재료 기후 흙 벽돌 나무 돌 얼음 털 천막 갈대 지도 띠', r: () => {
      const bs = AXES.use.list, cols = [...CLIM_BANDS.map(b => b[0]), '모름'];
      const cell = (m, b) => bs.filter(e => bandOf(e) === b && matsOf(e).includes(m));
      return `<p class="lede">어느 재료가 어느 기후 띠에 함께 나타나는지 셉니다. 함께 나타남만 보여 주고 까닭은 말하지 않습니다. 한 건물이 재료 여럿이면 줄마다 셉니다.</p>
        ${tbl(['재료', ...cols, '합계'], MAT_CLASS.map(([m]) => { const r = cols.map(b => cell(m, b)); return `<tr><th>${esc(m)}</th>${r.map(l => `<td>${l.length || ''}</td>`).join('')}<td><b>${r.reduce((a, l) => a + l.length, 0)}</b></td></tr>`; }), 'cross')}
        <h4>칸 속 건물</h4>${MAT_CLASS.map(([m]) => `<details><summary>${esc(m)}</summary><ul class="notes">${cols.map(b => { const l = cell(m, b); return l.length ? `<li>${esc(b)} — ${l.map(e => eBtn(e.id)).join(' ')}</li>` : ''; }).join('')}</ul></details>`).join('')}
        <p class="m">기후 띠는 한 장의 「기후」 칸 말을 묶은 것입니다(대략). 재료가 적힌 건물만 셉니다 · 건물 ${bs.length}.</p>`; } },
  halls: { t: '궁궐 → 전각', k: '궁궐 전각 정전 침전 행궁 궁전 의식 동선 왕', r: () => {
      const ps = AXES.use.list.filter(e => e.halls);
      return `<p class="lede">궁궐 · 행궁마다 큰 전각과 그 쓰임을 들어가는 차례로 늘어놓습니다. 의식 동선 · 예법은 궁정 예법 사전 몫입니다.</p>
        ${ps.map(e => `<h4>${eBtn(e.id)} <span class="m">${esc(e.place)} · ${esc(e.u2)}</span></h4>${tbl(['전각', '쓰임'], e.halls.map(([n, u, id]) => `<tr><th>${id && byId[id] ? eBtn(id) : esc(n)}</th><td>${esc(u)}</td></tr>`), 'stack')}`).join('')}
        <p class="m">차례는 대략 남(앞) → 북(뒤)입니다. 전각마다 지은 해 · 다시 지은 해가 다릅니다 — 한 장의 「시대」 칸.</p>`; } },
  bridge: { t: '다리 짜임 판', k: '다리 짜임 들보 아치 매달기 띄우기 배다리 줄다리 쇠다리 돌다리 나무다리 홍예 현수교', r: () => {
      const bs = AXES.use.list.filter(e => e.span);
      const spans = Object.keys(SPAN_SAY), mats = [...new Set(bs.map(e => e.mat0))];
      const cell = (sp, m) => bs.filter(e => e.span === sp && e.mat0 === m);
      return `<p class="lede">다리는 무게를 어떻게 넘기느냐로 넷으로 나눕니다. 들보는 휨, 아치는 누름, 매달기는 당김, 띄우기는 물에 뜸으로 받습니다.</p>
        <div class="board">${BRIDGE_BOARD()}</div><p class="m">짓는 도면 아님 · 비례 대략 · 화살표 = 힘이 가는 쪽(대략)</p>
        <h4>짜임 × 재료</h4>${tbl(['짜임', ...mats, '합계'], spans.map(sp => { const r = mats.map(m => cell(sp, m)); return `<tr><th>${esc(sp)}</th>${r.map(l => `<td>${l.map(e => eBtn(e.id)).join(' ') || '0'}</td>`).join('')}<td><b>${r.reduce((a, l) => a + l.length, 0)}</b></td></tr>`; }), 'stack')}
        <h4>짜임마다 — 무엇으로 버티나</h4>${tbl(['짜임', '버티는 힘', '흔한 칸 너비', '보기 기술'], spans.map(sp => `<tr><th>${esc(sp)}</th><td>${esc(SPAN_SAY[sp])}</td><td>${esc(SPAN_LEN[sp])}</td><td>${(SPAN_TECH[sp] || []).filter(id => byId[id]).map(eBtn).join(' ') || '—'}</td></tr>`), 'stack')}
        <p class="m">다리 ${bs.length} · 0인 칸도 숨기지 않습니다. 칸 너비는 흔한 폭의 대략입니다.</p>`; } },
  castle: { t: '성 단면 판', k: '성곽 성벽 옹성 해자 치 적대 성문 단면 산성 읍성', r: () => {
      const k = store.get('castleKind', 'flat');
      const parts = AXES.tech.list.filter(e => ['지킴 부품', '다지기'].includes(e.t1) || e.id === 'seokchuk');
      const forts = AXES.use.list.filter(e => e.u1 === '지킴 성곽');
      return `<p class="lede">성벽 · 성문 · 옹성 · 적대 · 치 · 해자를 한 판에 둡니다. 이름표를 누르면 그 기술 한 장이 열립니다.</p>
        <div class="vchips">${[['flat', '평지 성'], ['hill', '산성'], ['water', '물가 성']].map(([v, n]) => `<button class="chip ${k === v ? 'on' : ''}" data-ck="${v}" aria-pressed="${k === v}">${n}</button>`).join('')}</div>
        <div class="board">${CASTLE_BOARD(k)}</div><p class="m">짓는 도면 아님 · 비례 대략 · 평지 · 산 · 물가 성의 흔한 꼴을 견줌(성마다 다름)</p>
        <h4>부품 · 짝(공격 쪽은 뜻만)</h4>${tbl(['부품', '무엇을 막나', '짝(공격 쪽)', '쓴 성'], parts.map(e => `<tr><th>${eBtn(e.id)}</th><td>${esc(e.solves)}</td><td>${esc(e.pair || '—')}</td><td>${(e.usedIn || []).map(eBtn).join('') || '—'}</td></tr>`), 'stack')}
        <h4>성 견줌 — 자리 · 재료 · 남아 있음</h4>${tbl(['성', '꼴', '자리', '재료', '남아 있음', '복원'], forts.map(e => `<tr><th>${eBtn(e.id)}</th><td>${esc(e.u2)}</td><td>${esc(e.site || '—')}</td><td>${esc(e.material.join(' · '))}</td><td>${tagV(e.remain[0])}</td><td>${esc(e.restore[0])}</td></tr>`), 'stack')}`;
    } },
  compare: { t: '난방 · 식힘 견줌 판', k: '난방 견줌 식힘 비교', r: () => `<p class="lede">데우는 자리 · 연료 · 열을 품는 시간 · 불 · 연기를 한 판에 견줍니다. 식힘 줄은 더운 땅의 꼴입니다.</p>` +
      tbl(['방식', '데우는 자리', '연료', '열 품음', '불 · 연기', '쓴 땅', '기후 띠'], COMPARE.map(c => `<tr><th>${c.id ? `<button class="lnk" data-id="${c.id}">${esc(c.k)}</button>` : esc(c.k)}</th><td>${esc(c.at)}</td><td>${esc(c.fuel)}</td><td>${esc(c.keep)}</td><td>${esc(c.fire)}</td><td>${esc(c.where)}</td><td>${esc(c.band)}</td></tr>`), 'stack') +
      `<p class="m">함께 나타남만 적음 — 「기후 때문에 이 꼴」 단정 없음(기후 · 재료 · 기술 · 돈 · 믿음이 함께).</p>` },
  wash: { t: '씻는 법은 물에 따라', k: '목욕 물 사정 대입표', r: () => `<p class="lede">물 사정 × 씻는 꼴 · 건물. 칸마다 건물 수를 셉니다.</p>` +
      tbl(['물 사정', '씻는 꼴', '건물', '수', '덧붙임'], WASH.map(w => `<tr><th>${esc(w.water)}</th><td>${esc(w.how)}</td><td>${w.ex.map(eBtn).join('')}</td><td>${w.ex.length}</td><td>${esc(w.note)}</td></tr>`), 'stack') },
  myths: { t: '흔한 오해 표', k: '오해 틀림 반쯤 맞음 학설', r: () => {
      const c = countBy(MYTHS, m => m.v);
      return `<p class="lede">말 · 통설 · 판정 세 줄. 틀림 ${c['틀림'] || 0} · 반쯤 맞음 ${c['반쯤 맞음'] || 0} · 학설 갈림 ${c['학설 갈림'] || 0}.</p>` +
        tbl(['말', '통설', '판정', '걸린 표제어', '출처'], MYTHS.map(m => { const hit = ALL.filter(e => (e.myths || []).includes(m.id)); return `<tr><td>${esc(m.s)}</td><td>${esc(m.f)}</td><td>${verdict(m.v)}</td><td>${hit.map(e => eBtn(e.id)).join('') || '—'}</td><td>${m.src && SRC[m.src] ? `<a href="${esc(SRC[m.src].u)}" target="_blank" rel="noopener">${esc(SRC[m.src].t)}</a>` : '원문 확인 전'}</td></tr>`; }), 'stack');
    } },
  timeline: { t: '땅 × 시대 판', k: '지도 시대 연표 목욕 지도 땅', r: () => {
      const W = ERAS.length, xOf = y => { const i = ERAS.findIndex(e => y >= e[1] && y < e[2]); const [, a, b] = ERAS[i]; const lo = Math.max(a, -12000), hi = Math.min(b, 2030); return (i + Math.min(1, Math.max(0, (y - lo) / (hi - lo)))) / W * 100; };
      const wide = innerWidth > 760, per = wide ? 1.15 : 3.4;
      const rows = REGIONS.map(r => {
        const es = ALL.filter(e => e.region === r && e.y != null).sort((a, b) => a.y - b.y), ends = [];
        const lanes = es.map(e => { const x = xOf(e.y), w = e.ko.length * per + 3, rt = x + w > 99, s0 = rt ? x - w : x; let l = ends.findIndex(v => v <= s0); if (l < 0) { l = ends.length; ends.push(0); } ends[l] = rt ? x + 1 : x + w; return [e, x, l, rt]; });
        return `<div class="tl-row"><span class="tl-k">${esc(r)} <b>${es.length}</b></span><div class="tl-track" style="min-height:${Math.max(1, ends.length) * 26 + 22}px">${ERAS.map(() => '<i></i>').join('')}${lanes.map(([e, x, l, rt]) => `<button class="tl-dot ${e.kind}${rt ? ' rt' : ''}" style="left:${x.toFixed(1)}%;top:${20 + l * 26}px" data-id="${e.id}" title="${esc(e.ko)} · ${yearText(e.y)}">${esc(e.ko)}</button>`).join('')}</div></div>`;
      }).join('');
      return `<p class="lede">큰 땅마다 건물(●) · 기술(◆)이 처음 나타난 때. 시대 칸은 너비가 같고 칸 안에서만 해 비례입니다.</p><div class="tl"><div class="tl-row head"><span class="tl-k"></span><div class="tl-track">${ERAS.map(e => `<i>${e[0]}</i>`).join('')}</div></div>${rows}</div><p class="m">지도 겹(태초부터 지도 열쇠: 자리 · 시대 코드)은 단계 손잡이 「꺼짐」 — 이 판은 땅 × 시대로 대신 보입니다.</p>`;
    } },
  year: { t: '해로 찾기(해 · 달 고르기)', k: '달력 해 달 연도 년도 날짜', r: () => {
      const y = cal.y, m = cal.m;
      const hit = EVENTS.filter(v => v.y === y && (!m || v.m === m));
      const near = EVENTS.filter(v => Math.abs(v.y - y) <= 100 && v.y !== y);
      const prev = [...YEARS].reverse().find(v => v < y), next = YEARS.find(v => v > y);
      const yy = TODAY.getFullYear() + 1, ann = ALL.filter(e => e.kind === 'b' && e.y != null && yy - e.y > 0 && (yy - e.y) % 100 === 0).map(e => `${e.ko} ${yy - e.y}년`);
      const annLine = `<p class="m" id="ann">${yy}년에 ○백 주년: ${ann.length ? esc(ann.join(' · ')) : '해당 표제어 없음'} (지은 해 · 열린 해 기준, 어림 해 포함)</p>`;
      return annLine + `<div class="cal"><div class="calh"><button class="ib" data-cal="y-1" aria-label="지난해" title="지난해">«</button><button class="ib" data-cal="m-1" aria-label="지난달" title="지난달">‹</button>
        <select id="calY" aria-label="해">${[...new Set([...YEARS, y, TODAY.getFullYear() + 1])].sort((a, b) => a - b).map(v => `<option value="${v}" ${v === y ? 'selected' : ''}>${yearText(v)}년</option>`).join('')}</select>
        <select id="calM" aria-label="달"><option value="0">모든 달</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${m === i + 1 ? 'selected' : ''}>${i + 1}월</option>`).join('')}</select>
        <button class="ib" data-cal="m+1" aria-label="다음 달" title="다음 달">›</button><button class="ib" data-cal="y+1" aria-label="다음 해" title="다음 해">»</button><button class="chip" data-cal="today">오늘</button></div>
        <div class="calh"><label class="mini">해 넣기 <input id="calT" inputmode="text" placeholder="예: 1433 · 기원전 2500" value=""></label><button class="chip" data-cal="go">가기</button>
        ${prev != null ? `<button class="chip" data-cal="prev">◀ 앞 일 ${yearText(prev)}</button>` : ''}${next != null ? `<button class="chip" data-cal="next">다음 일 ${yearText(next)} ▶</button>` : ''}</div><p class="m" id="calMsg">아주 먼 때(선사)는 해 대신 시대 칸으로 셉니다. 일이 적힌 해 ${YEARS.length}개.</p></div>
        <h4>${yearText(y)}년${m ? ' ' + m + '월' : ''} — ${hit.length}건</h4>${hit.length ? `<ul class="ev">${hit.map(v => `<li><b>${yearText(v.y)}${v.m ? '. ' + v.m + '월' : ''}</b> ${esc(v.t)} ${eBtn(v.id)}</li>`).join('')}</ul>` : '<p class="m">이 해에 적힌 일 없음</p>'}
        <h4>앞뒤 100년</h4>${near.length ? `<ul class="ev">${near.map(v => `<li><b>${yearText(v.y)}</b> ${esc(v.t)} ${eBtn(v.id)}</li>`).join('')}</ul>` : '<p class="m">없음</p>'}`;
    } },
  tables: { t: '표 · 소계 · 합계', k: '교차표 가로 세로 통계 소계 합계', r: () => {
      const b = AXES.use.list, t = AXES.tech.list;
      const tagCells = b.reduce((n, e) => n + 1 + (e.tags || []).length, 0);
      const rem = ['확인됨', '확인 전', '없음'], cols = [...ERAS.map(e => e[0]), '확인 전'];
      const remRows = rem.map(r => `<tr><th>${r}</th>${cols.map(c => `<td>${b.filter(e => remainOf(e) === r && eraOf(e.y) === c).length || ''}</td>`).join('')}<td><b>${b.filter(e => remainOf(e) === r).length}</b></td></tr>`);
      const mats = [...new Set(b.flatMap(e => e.material))];
      const matCells = b.reduce((n, e) => n + e.material.length, 0);
      return `<h4>쓰임(1 · 2층) × 시대 <span class="m">합계 = 건물 표제어 ${b.length}</span></h4>${crossTab(b, USE_AXIS, l1Of, l2Of)}
        <p class="m">걸친 쓰임 꼬리표까지 세면 칸 합 ${tagCells} · 건 수 ${b.length}</p>
        <h4>기술(1 · 2층) × 시대 <span class="m">합계 = 기술 표제어 ${t.length}</span></h4>${crossTab(t, TECH_AXIS, l1Of, l2Of)}
        <h4>남아 있음 세 값 × 시대 <span class="m">사라진 몫 셈 — 남은 것만 보는 치우침 막기</span></h4>${tbl(['', ...cols, '행 소계'], remRows, 'xt')}
        <h4>쓰임 × 재료 <span class="m">재료 여럿 — 칸 합 ${matCells} · 건 수 ${b.length}</span></h4>${tbl(['재료', '수', '건물'], mats.map(m => { const es = b.filter(e => e.material.includes(m)); return `<tr><th>${esc(m)}</th><td>${es.length}</td><td>${es.map(e => eBtn(e.id)).join('')}</td></tr>`; }), 'stack')}`;
    } },
  subst: { t: '이름 · 단위 대입표', k: '대입 이름 단위 자 척 칸 평 변환', r: () => `<p class="lede">같은 것을 땅 · 시대마다 다른 이름으로 부릅니다.</p>` +
      tbl(['갈래', '이름들'], SUBST.map(s => `<tr><th>${esc(s.k)}</th><td>${s.v.map(v => `<span class="lk">${esc(v)}</span>`).join('')}</td></tr>`)) +
      (typeof SUBST_SRC13 !== 'undefined' ? `<p class="m">짓는 사람 이름 출처: ${SUBST_SRC13.filter(k => SRC[k]).map(k => `<a href="${esc(SRC[k].u)}" target="_blank" rel="noopener">${esc(SRC[k].t)}</a> (${esc(SRC[k].tier || '')})`).join(' · ')}</p>` : '') +
      `<h4>길이 · 넓이 바꾸기</h4><div class="conv"><input id="cvN" type="number" inputmode="decimal" value="10" aria-label="값"><select id="cvU">${UNITS.map((u, i) => `<option value="${i}">${esc(u.u)}</option>`).join('')}<option value="p">평(넓이)</option></select><output id="cvO"></output></div>
      ${tbl(['단위', '1단위 = m', '덧붙임'], UNITS.map(u => `<tr><th>${esc(u.u)}</th><td>${u.m}</td><td>${esc(u.note)}</td></tr>`).concat([`<tr><th>평</th><td>${PYEONG.toFixed(4)} m²</td><td>1평 = 400/121 m²</td></tr>`]))}` },
  narrow: { t: '이 건물 갈래 좁히기', k: '좁히기 무슨 양식 이 건물 뭐야 지붕 재료', r: () => {
      const sel = store.get('narrow', { roof: [], mat: [], region: [] });
      const keys = [['roof', '지붕 꼴', e => (e.roof || '모름').split(' · ')[0]], ['mat', '바탕 재료', e => e.mat0 || '모름'], ['region', '큰 땅', e => e.region]];
      const b = AXES.use.list, pass = (e, skip) => keys.every(([k, , fn]) => k === skip || !sel[k].length || sel[k].includes(fn(e)));
      const res = b.filter(e => pass(e));
      return `<p class="lede">본 건물의 지붕 · 재료 · 땅 칩을 고르면 후보가 바로 줄어듭니다. 칩을 안 고르면 모두 후보입니다.</p>` +
        keys.map(([k, n, fn]) => { const c = countBy(b.filter(e => pass(e, k)), fn); const vals = [...new Set(b.map(fn))]; return `<div class="nrow"><span class="nk">${n}</span>${vals.map(v => `<button class="chip ${sel[k].includes(v) ? 'on' : ''} ${c[v] ? '' : 'zero'}" data-nar="${k}|${esc(v)}" aria-pressed="${sel[k].includes(v)}">${esc(v)} <b>${c[v] || 0}</b></button>`).join('')}</div>`; }).join('') +
        `<h4>후보 ${res.length}</h4><div class="cands">${res.map(e => `<button class="item" data-id="${e.id}"><span class="nm">${esc(e.ko)}</span><span class="sub">${esc(e.u2)} · ${esc(e.place)}</span></button>`).join('')}</div><button class="chip" data-nar="clear">칩 모두 풀기</button>
        <p class="m">사진 한 장으로 바로 맞히기(Claude 부르기)는 단계 손잡이 「꺼짐」.</p>`;
    } },
  prompts: { t: '그림 요청 글 묶음', k: '그림 프롬프트 이미지 요청 글 복원 단면 평면', r: () => `<p class="lede">건물마다 복원 그림 · 단면 · 평면, 기술마다 원리 단면 요청 글. 그림 앱에 붙여 만든 뒤 한 장의 「복원 그림」 칸에 올리세요.</p>
      <ul class="notes"><li>앱의 가로세로 비율 칸에서 <b>4:3</b>을 고르세요.</li><li>같은 대화에서 이어 그리면 앞 그림을 닮습니다. 다른 꼴을 원하면 새 대화에서 그리세요.</li><li>Gemini 앱 그림에는 오른쪽 아래 ✦ 표시가 붙을 수 있습니다 · 요청 글로는 막을 수 없습니다. 숨은 표시(SynthID)는 늘 남습니다.</li><li>요청 글 본문은 영어 · 뜻 풀이는 아래 한국어 줄.</li></ul>
      <button class="chip" data-copyall="1">모든 요청 글 한꺼번에 복사</button>
      ${ALL.map(e => { const kinds = e.kind === 'b' ? ['복원', '단면', '평면'] : ['단면']; return `<details class="pr"><summary>${esc(e.ko)} <span class="m">${kinds.join(' · ')}</span></summary>${kinds.map(k => `<div class="prk"><b>${k}</b><pre>${esc(buildPrompt(e.id, k))}</pre><p class="m">뜻: ${esc(e.ko)} ${k === '복원' ? '복원 그림' : k} · 사람 없음 · 글자 없음 · 4:3 가로</p><button class="chip" data-copyprompt="${e.id}:${k}">복사</button></div>`).join('')}</details>`; }).join('')}
      <h4>그림이 이렇게 나왔으면 <span class="m">같은 대화에 붙임</span></h4>${FIXES.map(f => `<div class="fix"><span>${esc(f)}</span><button class="chip" data-copytext="${esc(f.split(' → ')[1])}">복사</button></div>`).join('')}` },
  checks: { t: '덮기 시험 · 단계 손잡이', k: '시험 덮기 단계 손잡이 설정 기능', r: () => {
      const c = covReport();
      const ok = v => v === 0 ? '<span class="ok">0 ✓</span>' : `<span class="bad">${v}</span>`;
      return `<h4>두 첫 축 덮기</h4>${tbl(['축', '표제어', '축에 안 든 것', '확인 전', '20 넘는 칸'], ['use', 'tech'].map(a => `<tr><th>${AXES[a].name}</th><td>${c[a].n}</td><td>${ok(c[a].miss.length)}</td><td>${c[a].unk}</td><td>${ok(c[a].over20)}</td></tr>`))}
        <h4>곁 축 「값 없음 · 모름 · 확인 전」 수(건물 ${c.use.n})</h4>${tbl(['곁 축', '수'], Object.entries(c.sideMissing).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`))}
        <h4>잣대 목록 맞댐 — 없는 이름 수</h4>${tbl(['갈래', '잣대 이름', '없는 수', '없는 이름'], Object.entries(c.ref).map(([k, v]) => `<tr><th>${k}</th><td>${v.total}</td><td>${v.miss.length}</td><td>${v.miss.map(esc).join(' · ')}</td></tr>`), 'stack')}
        <p class="m">잣대: 난방 · 목욕은 시범 갈래 이름 줄, 지킴 성곽은 이 도감이 고른 이름 23(공개 목록 받기 전). 세계유산 · 나라 문화유산 · 건축 용어집 맞댐은 공개 자료 받기 단계에서 합니다.</p>
        <h4>종교 건물 두 견해 — 나란히 빠짐 ${ok(c.faithMiss.length)}</h4><p>종교 ${c.faith.length} · 두 견해 있음 ${c.faith.length - c.faithMiss.length}${c.faithMiss.length ? ' · 빠짐: ' + c.faithMiss.map(esc).join(' · ') : ''}</p>
        <h4>사는 집 「다시 지어 본 기록」 세 값 — 빠짐 ${ok(c.rebuildMiss.length)}</h4><p>사는 집 ${c.homes.length} · ${Object.entries(c.rebuild).map(([k, v]) => `${esc(k)} ${v}`).join(' · ')}${c.rebuildMiss.length ? ' · 빠짐: ' + c.rebuildMiss.map(esc).join(' · ') : ''}</p>
        <h4>무기 도감 짝 — 짝 빠짐 ${ok(c.pairMiss.length)}</h4><p>지킴 부품 ${c.pairs.length} · 짝 있음 ${c.pairs.length - c.pairMiss.length}${c.pairMiss.length ? ' · 빠짐: ' + c.pairMiss.map(esc).join(' · ') : ''}</p>
        <h4>대입표에 없는 표제어 ${c.noSubst.length} / ${ALL.length}</h4><p class="m">${c.noSubst.map(esc).join(' · ')}</p>
        <h4>경계 사례</h4><ul class="notes">${c.boundary.map(([k, id]) => `<li>${esc(k)} — ${eBtn(id)}</li>`).join('')}</ul>
        <h4>남아 있음 · 복원 가름 셈</h4><p>남아 있음: ${Object.entries(c.remain).map(([k, v]) => `${esc(k)} ${v}`).join(' · ')}<br>복원: ${Object.entries(c.restore).map(([k, v]) => `${esc(k)} ${v}`).join(' · ')}</p>
        ${checks9()}
        <h4>단계 손잡이</h4>${tbl(['기능', '지금 단계', '덧붙임'], DIALS.map(([a, b, d]) => `<tr><th>${esc(a)}</th><td><span class="dial d-${b === '꺼짐' ? 0 : 1}">${esc(b)}</span></td><td>${esc(d)}</td></tr>`), 'stack')}`;
    } },
  sources: { t: '출처 모음', k: '출처 자료 근거 이용 조건', r: () => { const use = {}; ALL.forEach(e => e.src.forEach(s => (use[s] = use[s] || []).push(e.id))); MYTHS.forEach(m => m.src && (use[m.src] = use[m.src] || [])); return `<p class="lede">기록마다 출처 · 이용 조건 · 받은 날. 공개로 바꿀 때 이용 조건을 다시 셉니다.</p>` + tbl(['출처', '이용 조건', '쓴 표제어'], Object.keys(use).map(k => `<tr><td><a href="${esc(SRC[k].u)}" target="_blank" rel="noopener">${esc(SRC[k].t)}</a></td><td>${esc(SRC[k].c)} · ${GOT}</td><td>${[...new Set(use[k])].map(eBtn).join('') || '흔한 오해 표'}</td></tr>`), 'stack'); } },
  device: { t: '이 기기 · 처음 값으로', k: '처음 값으로 되돌리기 새로 시작 초기화 처음부터 지우기 비우기 메모 설정', r: () => {
      const n = store.keys().length, memos = store.keys().filter(k => k.startsWith('jsg:memo:')).length, imgs = store.keys().filter(k => k.startsWith('jsg:img:')).length;
      return `<p class="lede">이 기기(브라우저)에만 남는 것: 메모 ${memos} · 올린 그림 ${imgs} · 보기 설정 · 마지막 본 자리. 다른 기기 · 다른 사람에게는 가지 않습니다.</p>
        <div class="acts"><button class="btn primary" data-dev9="defaults">처음 값으로</button><span class="m">글자 크기 · 고대비 · 밝기 · 거르기 · 정렬 · 보기 · 달력 · 고른 칩을 처음 값으로 · 메모 · 그림은 그대로 둠 · 되돌리기 가능</span></div>
        <div class="acts"><button class="btn" data-dev="fresh">새로 시작(처음 화면 · 거르기 풀기)</button><span class="m">보기 설정 · 메모 · 그림은 그대로 둠</span></div>
        <div class="acts"><button class="btn" data-dev="memo">이 표제어 메모 비우기</button><span class="m">비운 뒤 되돌리기 가능</span></div>
        <div class="acts"><button class="btn" data-dev="export">남은 것 모두 글로 복사(.json 글)</button><button class="btn warn" data-dev="wipe">이 기기에 남은 것 모두 지우기 (${n})</button></div>
        <div id="devConfirm"></div>`;
    } }
};

/* ───────── 그리기 ───────── */
const render = () => {
  renderCols(); renderCard();
  const p = S.panel && PANELS[S.panel];
  $('#sheet').hidden = !p;
  if (p) { $('#sheetT').textContent = p.t; $('#sheetB').innerHTML = p.r(); if (S.panel === 'subst') conv(); }
  document.querySelectorAll('#tools [data-panel]').forEach(b => b.classList.toggle('on', b.dataset.panel === S.panel));
  $('#q').value !== S.q && ($('#q').value = S.q);
};
const conv = () => { const n = parseFloat($('#cvN').value) || 0, u = $('#cvU').value; $('#cvO').textContent = u === 'p' ? `= ${(n * PYEONG).toFixed(2)} m²` : `= ${(n * UNITS[+u].m).toFixed(2)} m · ${UNITS[+u].note}`; };

/* 알림 띠 */
let toastT;
const toast = (msg, undo) => {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button class="chip" id="undo">되돌리기</button>' : ''}`; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, undo ? 15000 : 3500);
  if (undo) $('#undo').onclick = () => { undo(); t.hidden = true; render(); };
};
const copy = async txt => { try { await navigator.clipboard.writeText(txt); toast('복사했습니다'); } catch (e) { const ta = $('#copyBox'); ta.hidden = false; ta.value = txt; ta.select(); toast('복사가 막혔습니다. 아래 칸 글을 길게 눌러 복사하세요'); } };

/* 그림 올리기 · 자르기 틀 */
let crop = null;
const openCrop = (id, file) => {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    crop = { id, img, z: 1, x: 50, y: 50 };
    $('#cropDlg').hidden = false; $('#cropInfo').textContent = `그림 ${img.naturalWidth}×${img.naturalHeight} · 쓰는 크기 960×720${img.naturalWidth < 960 ? ' — 작음' : ''}`;
    ['cz', 'cx', 'cy'].forEach(k => $('#' + k).value = k === 'cz' ? 1 : 50); drawCrop();
  };
  img.src = url;
};
const drawCrop = () => {
  if (!crop) return;
  const cv = $('#cropCv'), g = cv.getContext('2d'), { img } = crop;
  const z = +$('#cz').value, fx = +$('#cx').value / 100, fy = +$('#cy').value / 100;
  const base = Math.max(960 / img.naturalWidth, 720 / img.naturalHeight) * z;
  const w = img.naturalWidth * base, h = img.naturalHeight * base;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 960, 720);
  g.drawImage(img, -(w - 960) * fx, -(h - 720) * fy, w, h);
};

/* ───────── 누름 ───────── */
document.addEventListener('click', ev => {
  const b = ev.target.closest('button, [data-crumb], [data-id]'); if (!b) return;
  const d = b.dataset;
  if (d.axis) go({ axis: d.axis, l1: null, l2: null, id: null });
  else if ('l1' in d) go({ l1: d.l1 || null, l2: null, id: null });
  else if ('l2' in d) go({ l2: d.l2 || null, id: null });
  else if (d.id) openEntry(d.id);
  else if (d.view) go({ view: d.view });
  else if (d.ck) { store.set('castleKind', d.ck); render(); }
  else if (d.panel) go({ panel: S.panel === d.panel ? null : d.panel });
  else if (d.crumb) go(d.crumb === 'axis' ? { l1: null, l2: null } : d.crumb === 'l1' ? { l2: null } : {});
  else if (d.copyprompt) { const [id, k] = d.copyprompt.split(':'); copy(buildPrompt(id, k)); }
  else if (d.copyall) copy(ALL.flatMap(e => (e.kind === 'b' ? ['복원', '단면', '평면'] : ['단면']).map(k => `[${e.ko} · ${k}]\n${buildPrompt(e.id, k)}`)).join('\n\n'));
  else if (d.copytext) copy(d.copytext);
  else if (d.rmimg) { const old = store.get('img:' + d.rmimg); store.del('img:' + d.rmimg); render(); toast('그림을 지웠습니다', () => store.set('img:' + d.rmimg, old)); }
  else if (d.nar) {
    const sel = store.get('narrow', { roof: [], mat: [], region: [] });
    if (d.nar === 'clear') { sel.roof = []; sel.mat = []; sel.region = []; }
    else { const [k, v] = d.nar.split('|'); sel[k] = sel[k].includes(v) ? sel[k].filter(x => x !== v) : [...sel[k], v]; }
    store.set('narrow', sel); render();
  }
  else if (d.cal) {
    if (d.cal === 'y-1') cal.y--; else if (d.cal === 'y+1') cal.y++;
    else if (d.cal === 'm-1') { if (!cal.m) cal.y--; else if (cal.m === 1) { cal.m = 12; cal.y--; } else cal.m--; }
    else if (d.cal === 'm+1') { if (!cal.m) cal.y++; else if (cal.m === 12) { cal.m = 1; cal.y++; } else cal.m++; }
    else if (d.cal === 'today') { cal.y = TODAY.getFullYear(); cal.m = TODAY.getMonth() + 1; }
    else if (d.cal === 'prev') cal.y = [...YEARS].reverse().find(v => v < cal.y);
    else if (d.cal === 'next') cal.y = YEARS.find(v => v > cal.y);
    else if (d.cal === 'go') { const y = parseYear($('#calT').value); if (y == null) { $('#calMsg').textContent = '해를 못 읽었습니다. 예: 1433 · 기원전 2500 · -2500'; return; } cal.y = y; }
    if (cal.y === 0) cal.y = d.cal.includes('-') ? -1 : 1;
    store.set('cal', cal); render();
  }
  else if (d.dev) {
    if (d.dev === 'fresh') { go({ ...JSON.parse(JSON.stringify(DEF)) }); toast('처음 화면으로 왔습니다'); }
    else if (d.dev === 'memo') { const k = 'memo:' + S.id, old = store.get(k, ''); store.del(k); render(); toast('메모를 비웠습니다', () => store.set(k, old)); }
    else if (d.dev === 'export') { const o = {}; store.keys().forEach(k => o[k] = localStorage.getItem(k)); copy(JSON.stringify(o, null, 1)); }
    else if (d.dev === 'wipe') $('#devConfirm').innerHTML = `<div class="confirm"><p>이 기기의 메모 · 그림 · 설정을 모두 지웁니다. 먼저 「글로 복사」로 남겨 둘 수 있습니다.</p><button class="btn warn" data-dev="wipe2">모두 지우기</button><button class="btn" data-dev="cancel">그만두기</button></div>`;
    else if (d.dev === 'cancel') $('#devConfirm').innerHTML = '';
    else if (d.dev === 'wipe2') { const o = {}; store.keys().forEach(k => { o[k] = localStorage.getItem(k); try { localStorage.removeItem(k); } catch (e) { } }); render(); toast('모두 지웠습니다', () => Object.entries(o).forEach(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) { } })); }
  }
  else if (b.id === 'home') { go({ ...JSON.parse(JSON.stringify(DEF)) }); }
  else if (b.id === 'back') { if (history.length > 1) history.back(); }
  else if (b.id === 'szm' || b.id === 'szp') { const sz = [14, 16, 18, 20], i = sz.indexOf(cfg.size) + (b.id === 'szp' ? 1 : -1); cfg.size = sz[Math.max(0, Math.min(3, i))]; applyCfg(); }
  else if (b.id === 'hc') { cfg.contrast = !cfg.contrast; applyCfg(); }
  else if (b.id === 'clr') go({ q: '', f: { remain: '', restore: '', region: '', era: '' } });
  else if (b.id === 'fclr') go({ f: { remain: '', restore: '', region: '', era: '' } });
  else if (b.id === 'sheetX') go({ panel: null });
  else if (b.id === 'resumeHome') { $('#resume').hidden = true; go({ ...JSON.parse(JSON.stringify(DEF)) }); }
  else if (b.id === 'resumeX') $('#resume').hidden = true;
  else if (b.id === 'cropOk') {
    const d2 = $('#cropCv').toDataURL('image/jpeg', 0.82), ai = $('#cropAi').checked;
    if (!store.set('img:' + crop.id, { d: d2, ai })) toast('이 기기 저장 칸이 찼습니다. 다른 그림을 지우고 다시 올리세요');
    $('#cropDlg').hidden = true; crop = null; render();
  }
  else if (b.id === 'cropX') { $('#cropDlg').hidden = true; crop = null; }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'q') { S.q = t.value; S.id = null; if (S.q) { S.l1 = null; S.l2 = null; const o = S.axis === 'use' ? 'tech' : 'use'; if (!inAxis(S.axis).length && inAxis(o).length) S.axis = o; } fixState(); renderCols(); renderCard(); }
  else if (t.id === 'memo') store.set('memo:' + S.id, t.value);
  else if (t.id === 'cvN') conv();
  else if (['cz', 'cx', 'cy'].includes(t.id)) drawCrop();
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.dataset.f) go({ f: { ...S.f, [t.dataset.f]: t.value }, id: null });
  else if (t.id === 'sort') go({ sort: t.value });
  else if (t.id === 'th') { cfg.theme = t.value; applyCfg(); }
  else if (t.id === 'calY') { cal.y = +t.value; store.set('cal', cal); render(); }
  else if (t.id === 'calM') { cal.m = +t.value; store.set('cal', cal); render(); }
  else if (t.id === 'cvU') conv();
  else if (t.dataset.up && t.files[0]) openCrop(t.dataset.up, t.files[0]);
});
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.classList && ev.target.classList.contains('d-lbl')) { openEntry(ev.target.dataset.id); return; } if (ev.key === 'Escape' && S.panel) go({ panel: null }); if (ev.key === 'Enter' && ev.target.id === 'q') { const L = listNow(); if (L[0]) openEntry(L[0].id); } });

/*APP9*/
/* ───────── 시작 ───────── */
applyCfg();
const h0 = location.hash.slice(1);
if (h0.startsWith('e-') && byId[h0.slice(2)]) { const e = byId[h0.slice(2)]; Object.assign(S, { axis: e.kind === 'b' ? 'use' : 'tech', l1: l1Of(e), l2: null, id: e.id }); resumed = false; }
else if (h0.startsWith('p-') && PANELS[h0.slice(2)]) S.panel = h0.slice(2);
fixState();
snaps[hashOf()] = JSON.parse(JSON.stringify(S));
const TOOLGRP = [['견줌 판', ['buried', 'matclim', 'halls', 'bridge', 'castle', 'compare', 'wash', 'myths', 'timeline', 'year', 'narrow', 'house', 'climhome', 'fortline', 'matremain', 'badbuild', 'citypath', 'restoremap', 'height', 'remainlost', 'gojang', 'parts25']], ['자료 표', ['tables', 'cross25', 'subst', 'proofs', 'sources', 'whs', 'ruler', 'costs', 'keytab']], ['관리', ['prompts', 'checks', 'device', 'pics']]];
$('#tools').innerHTML = TOOLGRP.map(([g, ks]) => { const hit = ks.filter(k => PANELS[k]); return hit.length ? `<div class="tgrp" role="group" aria-label="${g}"><b class="tgn">${g}</b>${hit.map(k => `<button class="tool" data-panel="${k}">${esc(PANELS[k].t)}</button>`).join('')}</div>` : ''; }).join('') + (() => { const rest = Object.keys(PANELS).filter(k => !TOOLGRP.some(([, ks]) => ks.includes(k))); return rest.length ? `<div class="tgrp" role="group" aria-label="그 밖"><b class="tgn">그 밖</b>${rest.map(k => `<button class="tool" data-panel="${k}">${esc(PANELS[k].t)}</button>`).join('')}</div>` : ''; })();
if (resumed) { $('#resume').hidden = false; $('#resumeT').textContent = `지난번 본 「${byId[S.id].ko}」에서 이어서 엽니다`; }
render();
}
