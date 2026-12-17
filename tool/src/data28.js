
/* ───────── 28판 — 기술 근거 열 +3(유네스코 목록 소개 글 · 1차) ───────── */
const TECH_WHC28 = [
  ['tilework', '1366', 'Selimiye Mosque and its Social Complex', 'The interior decoration using Iznik tiles from the peak period of their production testifies to an art form that remains unsurpassed in this material'],
  ['corbel', '787', 'The Trulli of Alberobello', 'Characteristically, they feature pyramidal, domed or conical roofs built up of corbelled limestone slabs.'],
  ['stilt', '1363', 'Prehistoric Pile Dwellings around the Alps', 'This serial property of 111 small individual sites encompasses the remains of prehistoric pile-dwelling (or stilt house) settlements in and around the Alps built from around 5000 to 500 B.C. on the edges of lakes, rivers or wetlands']
];
TECH_WHC28.forEach(([id, n, name, q]) => {
  const t = TECHS.find(x => x.id === id); if (!t) return; const k = 'whc' + n;
  if (!SRC[k]) SRC[k] = { t: 'UNESCO 세계유산 목록 — ' + name, u: 'https://whc.unesco.org/en/list/' + n, c: 'UNESCO 목록 기록 · 짧은 인용만', tier: '1차', got: '2026-12-17' };
  (t.src = t.src || []); if (!t.src.includes(k)) t.src.push(k);
  (t.proof = t.proof || []).push({ k: 'tech', s: k, p: 'UNESCO 세계유산 목록 자료의 소개 글', q, n: '목록 글' });
});
