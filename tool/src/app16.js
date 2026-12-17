/* ───────── 16판 — 지은 값 기록 판 ───────── */
Object.assign(PANELS, {
  costs: { t: '지은 값 기록(그때 돈)', k: '지은 값 공사비 돈 냥 프랑 달러 원 비용 예산 사업비 원납전 그때 값', r: () => {
      const L = AXES.use.list.filter(e => e.costY).sort((a, b) => a.costY - b.costY);
      const none = AXES.use.list.filter(e => !e.costY && (!e.cost || e.cost === '확인 전' || e.cost === '모름')).length;
      const tierOf16 = k => tierOf(k) || "—";
      return `<p class="lede">기록에 적힌 공사비를 그때 돈 그대로 모읍니다. 지금 돈으로 바꾸지 않습니다 — 물가를 견주는 일은 물가 도감 몫입니다.</p>
        ${tbl(['해', '건물', '그때 돈(기록 그대로)', '출처 층'], L.map(e => `<tr><th>${yearText(e.costY)}</th><td>${eBtn(e.id)}</td><td>${esc(e.cost)}</td><td>${tagV(tierOf16(e.costSrc))}</td></tr>`))}
        <p class="m">값이 있는 건물 ${L.length} · 값 없음 ${none} · 같은 건물이라도 「무엇까지 셈했나」(땅값 · 고친 값 · 낙찰가)가 달라 서로 견주면 잘못 읽게 됨</p>`;
    } }
});
