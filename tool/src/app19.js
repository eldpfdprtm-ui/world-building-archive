/* ───────── 19판 — 근거 열(1차 원문 따옴)을 한 장에 보임 ───────── */
const PROOF_K19 = { remain: '남아 있음', era: '지은 때', size: '크기', cost: '지은 값', restore: '복원', rebuild: '다시 지어 본 기록', tech: '짜임 · 쓰임' };
const proofHTML19 = e => {
  const ps = (e.proof || []).filter(p => p.q && SRC[p.s]);
  if (!ps.length) return '';
  return `<section><h4>근거 열 <span class="m">1차 원문 따옴 · 원문 그대로</span></h4><ul class="src">${ps.map(p => `<li><span class="tier t-${tierOf(p.s) === '1차' ? 1 : tierOf(p.s) === '2차' ? 2 : 3}">${esc(tierOf(p.s))}</span> <b>${esc(PROOF_K19[p.k] || p.k)}</b> — 「${esc(p.q)}」 <a href="${esc(SRC[p.s].u)}" target="_blank" rel="noopener">${esc(SRC[p.s].t)}</a>${p.n ? ` <span class="m">${esc(p.n)}</span>` : ''}</li>`).join('')}</ul></section>`;
};
Object.assign(PANELS, {
  proofs: { t: '근거 열 모음(1차 따옴)', k: '근거 열 1차 원문 따옴 확인됨 실록 삼국사기 유네스코 지정 목록 논문 근거', r: () => {
      const L = ALL.filter(e => (e.proof || []).some(p => p.q)), by = {};
      L.forEach(e => e.proof.filter(p => p.q).forEach(p => { by[p.k] = (by[p.k] || 0) + 1; }));
      const b = ALL.filter(e => e.kind === 'b'), ok = b.filter(e => remainShow(e) === '확인됨').length;
      return `<p class="lede">한 장의 값을 받치는 1차 원문을 그대로 따옵니다. 「확인됨」은 이 따옴이 있을 때만 붙습니다.</p>
        <p>남아 있음 「확인됨」 ${ok} / 건물 ${b.length} · 근거 열이 있는 한 장 ${L.length}</p>
        ${tbl(['무엇을 받치나', '따옴 수'], Object.entries(by).map(([k, n]) => `<tr><th>${esc(PROOF_K19[k] || k)}</th><td>${n}</td></tr>`))}
        <h4>지은 때를 받치는 옛 글</h4>
        ${tbl(['건물', '따옴', '출처'], L.filter(e => e.proof.some(p => p.k === 'era' && p.q)).map(e => { const p = e.proof.find(x => x.k === 'era' && x.q); return `<tr><th>${eBtn(e.id)}</th><td>「${esc(p.q)}」</td><td>${esc(SRC[p.s].t)}</td></tr>`; }))}
        <p class="m">옛 글 따옴은 「그렇게 적혀 있음」을 받칠 뿐 · 적힌 해가 맞는지는 학계가 갈리기도 함(보기: 벽골제 330년)</p>`;
    } }
});
