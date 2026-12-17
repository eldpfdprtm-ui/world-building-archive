/* ───────── 13판 — 남은 것 · 사라진 것 판 · 우리 고장 한 장 · 옛 자 대입 ───────── */
const gojangOf = e => (GOJANG.find(([, r]) => r.test(e.place || '')) || [null])[0];
const tierChip13 = k => { const t = (SRC[k] && SRC[k].tier) || ''; return t ? `<span class="m">(${esc(t)})</span>` : ''; };
const oldSized13 = () => ALL.filter(e => /척|큐빗|로마 자|[0-9]\s?자\b|칸\b|[0-9]칸/.test(e.size || ''));
Object.assign(PANELS, {
  remainlost: { t: '남은 것 · 사라진 것 판', k: '남은 것 사라진 것 남아 있음 없음 사라짐 무너짐 헐림 치우침 시대 재료', r: () => {
      const L = AXES.use.list, vals = ['확인됨', '확인 전', '없음'], eras = [...ERAS.map(e => e[0]), '확인 전'], mats = MAT_CLASS.map(m => m[0]);
      const gone = L.filter(e => remainBucket(e) === '없음');
      return `<p class="lede">이 도감의 건물 가운데 지금 남은 것과 사라진 것을 셉니다. 남은 것만 보면 옛사람이 돌로만 지은 듯 보이는 치우침이 생겨 사라진 건물도 한 장으로 둡니다.</p>
        <h4>시대 × 남아 있음(0인 칸도 보임)</h4>
        ${tbl(['시대', ...vals, '소계'], [...eras.map(er => { const r = vals.map(v => L.filter(e => eraOf(e.y) === er && remainBucket(e) === v).length); return `<tr class="${r.every(x => !x) ? 'zero' : ''}"><th>${er}</th>${r.map(x => `<td>${x}</td>`).join('')}<td><b>${r.reduce((a, b) => a + b, 0)}</b></td></tr>`; }),
          `<tr><th>합계</th>${vals.map(v => `<td><b>${L.filter(e => remainBucket(e) === v).length}</b></td>`).join('')}<td><b>${L.length}</b></td></tr>`], 'stack')}
        <h4>재료 × 남아 있음</h4>
        ${tbl(['재료', ...vals], mats.map(m => { const l = L.filter(e => matsOf(e).includes(m)), r = vals.map(v => l.filter(e => remainBucket(e) === v).length); return `<tr class="${r.every(x => !x) ? 'zero' : ''}"><th>${m}</th>${r.map(x => `<td>${x}</td>`).join('')}</tr>`; }), 'stack')}
        <p class="m">한 건물이 재료 여럿이면 줄마다 셈 · 「확인 전」은 남았다는 말이 1차 원문으로 아직 확인되지 않은 것</p>
        <h4>사라진 건물 ${gone.length}</h4>
        ${tbl(['건물', '시대', '사라진 까닭(한 장 값)'], gone.map(e => `<tr><th>${eBtn(e.id)}</th><td>${eraOf(e.y)}</td><td>${esc((e.fall ? e.fall[0] + ' · ' + e.fall[2] : '') || e.remain[1] || '확인 전')}</td></tr>`))}`;
    } },
  gojang: { t: '우리 고장 한 장', k: '우리 고장 고을 지역 서울 경기 경북 경주 충남 전북 제주 시도 한 장', r: () => {
      const L = ALL.filter(e => e.kind === 'b'), has = GOJANG.map(([g]) => [g, L.filter(e => gojangOf(e) === g)]), g = store.get('gojang', has.find(([, l]) => l.length)[0]), l = (has.find(([n]) => n === g) || [g, []])[1].slice().sort((a, b) => (a.y ?? 9999) - (b.y ?? 9999));
      return `<p class="lede">한 고장에 있는 건물을 해 차례로 모읍니다. 고장은 한 장의 「곳」 칸 말로 가릅니다. 고을 지도 도구와는 이름으로만 잇습니다.</p>
        <div class="vchips" role="group" aria-label="고장 고르기">${has.map(([n, x]) => `<button class="chip ${n === g ? 'on' : ''}" data-gojang="${n}" aria-pressed="${n === g}">${n} ${x.length}</button>`).join('')}</div>
        ${l.length ? tbl(['해', '건물', '쓰임', '남아 있음'], l.map(e => `<tr><th>${yearText(e.y)}</th><td>${eBtn(e.id)}</td><td>${esc(e.u1)} · ${esc(e.u2)}</td><td>${tagV(remainShow(e))}</td></tr>`)) : '<p class="empty">이 고장의 건물 0 — 다른 고장을 고르면 됩니다</p>'}
        <p class="m">한반도 밖 건물은 셈하지 않음 · 고장 가름은 대략(행정 구역이 바뀐 곳은 지금 이름으로)</p>`;
    } },
  ruler: { t: '옛 자 대입 · 치수 읽기', k: '옛 자 척 영조척 주척 황종척 포백척 로마 자 큐빗 샤쿠 치수 길이 단위 m cm 대입', r: () => {
      const v = Number(store.get('rulerv', 10)) || 10;
      return `<p class="lede">옛 기록의 길이를 m로 읽습니다. 자 하나의 길이는 때 · 곳 · 자료마다 조금씩 달라 대략으로만 씁니다.</p>
        <label class="mini">자 수 <input id="ruler12" type="number" min="0" step="0.5" value="${v}" inputmode="decimal"></label>
        ${tbl(['자', '한 자(cm)', `${v} 자 = m`, '쓰임 · 갈림'], OLD_RULERS.map(([n, cm, note, sk]) => `<tr><th>${esc(n)}</th><td>${cm}</td><td><b>${(v * cm / 100).toFixed(2)}</b></td><td>${esc(note)}${sk && SRC[sk] ? ` <a class="m" href="${esc(SRC[sk].u)}" target="_blank" rel="noopener">출처 ↗</a> ${tierChip13(sk)}` : ''}</td></tr>`))}
        <p class="m">보기: 인술라 높이 제한 70 로마 자 ≈ ${(70 * 29.6 / 100).toFixed(1)} m</p>
        <h4>크기 칸에 옛 자 · 칸이 나온 한 장 ${oldSized13().length}</h4>${oldSized13().length ? `<ul class="notes">${oldSized13().map(e => `<li>${eBtn(e.id)} — ${esc(String(e.size).slice(0, 90))}</li>`).join('')}</ul>` : '<p class="empty">0</p>'}
        <p class="m">단면 그림에 치수 줄을 따로 긋지 않음 — 그림은 모두 「비례 대략」이라 치수를 읽으면 잘못 읽게 됨</p>`;
    } }
});
document.addEventListener('click', ev => { const b = ev.target.closest('[data-gojang]'); if (b) { store.set('gojang', b.dataset.gojang); render(); } });
document.addEventListener('change', ev => { if (ev.target.id === 'ruler12') { store.set('rulerv', ev.target.value); render(); } });
