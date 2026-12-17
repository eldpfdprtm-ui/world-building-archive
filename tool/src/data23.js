/* ───────── 23판 — 남은 낱 건물(카라칼라 · 두브로브니크 · 장안 · 파나마 · 금문교) · 센토 통계표 ───────── */
Object.assign(SRC, {
  sspCaracalla: R21('로마 특별 감독청 — Terme di Caracalla', 'https://soprintendenzaspecialeroma.it/luoghi/terme-di-caracalla/', '관리 기관 기록'),
  cwDubrovnik: R21('두브로브니크 옛 문화 벗 모임(성벽 관리) — The City Walls', 'https://citywallsdubrovnik.hr/the-city-walls/?lang=en', '관리 기관 기록'),
  hrRegDubrovnik: R21('크로아티아 문화재 등록부 Z-3818 — Kulturno-povijesna urbanistička cjelina Dubrovnika', 'https://registar.kulturnadobra.hr/api/kulturno-dobro/134702', '나라 문화재 등록 기록(등록부 앱이 부르는 공개 자료)'),
  ggbTraffic: R21('금문교 관리 기관 — Traffic & Toll Data', 'https://www.goldengate.org/bridge/history-research/statistics-data/traffic-toll-data/', '운영 기관 기록'),
  acpHistory: R21('파나마 운하청 — History of the Panama Canal', 'https://pancanal.com/en/history-of-the-panama-canal/', '운영 기관 기록'),
  mhlwEisei25: R21('일본 후생노동성 「衛生行政報告例」 2025년도 결과 — 표4 생활위생 시설 수', 'https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/25/dl/kekka3.pdf', '나라 통계표(각 해 말 기준)'),
  gobQeswa: R21('페루 문화부 소식 — Q\'eswachaka 무형유산 등재', 'https://www.gob.pe/institucion/cultura/noticias/46224-conocimientos-saberes-y-rituales-asociados-a-la-renovacion-anual-del-puente-q-eswachaka-son-declarados-patrimonio-cultural-inmaterial-de-la-humanidad', '정부 소식 글', '2차'),
  irciGer: R21('IRCI 무형유산 자료 — Mongol Ger', 'https://www.irci.jp/rdb/item/13439', '유네스코 협력 기관 자료집', '2차')
});
const Q23 = [
  ['caracalla', 'remain', 'sspCaracalla', 'I biglietti per l’accesso all’area archeologica sono nominativi e sono acquistabili esclusivamente sul portale ufficiale Musei Italiani', '유적 구역을 표를 사서 들어감'],
  ['caracalla', 'era', 'sspCaracalla', 'inaugurò l’edificio nel 216 d.C.', '216년 열음'],
  ['dubrovnik', 'remain', 'cwDubrovnik', 'The 1940m long walls consist of the main city wall, sixteen towers, three fortresses, six bastions', '성벽 관리 모임 기록'],
  ['dubrovnik', 'size', 'cwDubrovnik', 'The 1940m long walls', '길이 1,940 m'],
  ['dubrovnik', 'remain', 'hrRegDubrovnik', 'Do danas je zadržao svoju cjelovitost, opseg, materijalni i duhovni integritet', '옛 도시 전체가 나라 등록 문화재(2007) · 성벽만 따로 든 줄은 없음'],
  ['changan', 'remain', 'gwyb1961', '156　21　大明宫遺址　唐　陕西省西安市', '1961년 첫 명단 · 장안성 안 궁 터'],
  ['changan', 'remain', 'gwyb1961', '63　16　大雁塔　唐　陕西省西安市', '1961년 첫 명단 · 장안성 안 탑 · 「唐长安城」 이름 줄은 명단에 없음'],
  ['goldengate', 'remain', 'ggbTraffic', 'Today, 39 million vehicles cross the Golden Gate Bridge.', '지금도 차가 다님'],
  ['panama', 'remain', 'acpHistory', 'the Canal operates 24 hours a day, 365 days a year, offering transit service to ships from all nations', '지금도 배가 다님'],
  ['panama', 'size', 'acpHistory', 'The Panama Canal has a length of approximately 80 kilometers between the Atlantic and Pacific oceans.', '길이 약 80 km'],
  ['sento', 'remain', 'mhlwEisei25', '一般公衆浴場 3 120 3 000 2 847 2 730 2 614 △ 116 △ 4.2', '2025년도 말 2,614곳 · 한 해에 116곳(4.2%) 줄어듦']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  const add = (b, s) => { if (!b.src.includes(s)) b.src.push(s); };
  Q23.forEach(([id, k, s, q, n]) => { const b = by(id); if (!b) return; add(b, s); (b.proof = b.proof || []).push({ k, s, p: SRC[s].t, q, n }); });
  [['qeswachaka', 'gobQeswa'], ['ger', 'irciGer']].forEach(([id, s]) => { const b = by(id); if (b) add(b, s); });
  const set = (id, f, v) => { const b = by(id); if (b) b[f] = v; };
  set('panama', 'size', '길이 약 80 km(운하청) · 갑문 세 곳(가툰 · 페드로 미겔 · 미라플로레스)');
  set('dubrovnik', 'size', '길이 1,940 m(성벽 관리 모임) · 탑 16 · 요새 3 · 보루 6 · 높이 최대 25 m(2차)');
  set('sento', 'size', '일본 일반 공중목욕탕 2,614곳(2025년도 말 · 후생노동성 통계) · 2021년도 말 3,120곳에서 줄어듦');
  const s = by('sento'); if (s) s.events = (s.events || []).concat([[2025, null, '일본 일반 공중목욕탕 2,614곳(해 말)']]);
})();
const MORE_PROMPT23 = {};
