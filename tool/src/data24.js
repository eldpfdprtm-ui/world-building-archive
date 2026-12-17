/* ───────── 24판 — 갈래 꼴 · 남은 「확인 전」을 지키는 곳 · 지정 목록 · 논문으로 ───────── */
Object.assign(SRC, {
  khs24Seongeup: { t: '국가유산청 국가유산 검색 열린 목록 — 제주 성읍마을', u: 'https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1=' + encodeURIComponent('성읍'), c: '공식 지정 등록 자료 · 「해제 N」 = 지정이 이어짐', tier: '1차', got: '2026-12-17' },
  thjodveldi24: R21('Þjóðveldisbærinn(아이슬란드 다시 지은 농가) — 공식 쪽', 'https://www.thjodveldisbaer.is/is/thjodveldisbaerinn.html', '관리 기관 기록'),
  lejreHall: R21('Sagnlandet Lejre — 다시 지은 바이킹 큰 집', 'https://sagnlandet.dk/danmarks-stoerste-vikingehal/', '관리 기관(실험 고고 마을) 기록'),
  bdpiUro: R21('페루 문화부 원주민 자료 — Uro', 'https://bdpi.cultura.gob.pe/pueblos/uro', '나라 자료 기록'),
  kizhiOshevnev: R21('키지 박물관 — 오셰브네프 집(1876)', 'https://site.kizhi.karelia.ru/architecture/russkie-zaonezhya/dom-oshevneva-iz-d-oshevnevo', '박물관 기록 · 요약 도구로만 읽어 따옴은 싣지 않음'),
  sciadvBarbegal: R21('Passchier 외 「Barbegal watermills」, Science Advances 2018(DOI 10.1126/sciadv.aar3620)', 'https://doi.org/10.1126/sciadv.aar3620', '논문 초록(PubMed)'),
  fatihBazaar: R21('파티흐 구청 소식 — Kapalıçarşı', 'https://www.fatih.bel.tr/tr/main/news/kapalicarsi-yenilenen-cehresiyle-misafirlerin/3556', '구청 소식 글', '2차'),
  cadwDE018: R21('웨일스 정부 Cadw 지정 기념물 DE018 — Tomen y Rhodwydd', 'https://cadwpublic-api.azurewebsites.net/reports/sam/FullReport?lang=en&id=2923', '나라 지정 기록'),
  inpaMasada: R21('이스라엘 자연 · 공원청 — 마사다 안내지', 'https://static.parks.org.il/wp-content/uploads/2017/08/brochureEn-16.pdf', '관리 기관 기록'),
  bjwwSiheyuan: R21('북경시 문물국 — 제7차 시급 문물 보호 단위 사합원 기록(동성구)', 'https://wwj.beijing.gov.cn/bjww/362771/362780/bjsdqpsjwwbhdw/522439/index.html', '시 지정 기록 · 번지는 싣지 않음'),
  inahXochicalco: R21('멕시코 국립 인류학 역사 연구소(INAH) — 소치칼코 유적', 'https://lugares.inah.gob.mx/es/node/4307', '관리 기관 기록'),
  aeaeKrounovka: R21('「Archaeology, Ethnology & Anthropology of Eurasia」 54(1), 2026 — 구들 논문(DOI 10.17746/1563-0110.2026.54.1.065-072)', 'https://doi.org/10.17746/1563-0110.2026.54.1.065-072', '논문 초록(출판사가 낸 초록)'),
  metuYakh: R21('METU 건축대 학술지 29(2), 2012 — 이란 얼음 집 논문(DOI 10.4305/METU.JFA.2012.2.10)', 'https://jfa.arch.metu.edu.tr/uploads/docs/sayilar/sayi-29-2/223-234.pdf', '논문 본문')
});
const Q24 = [
  ['jejuchoga', 'remain', 'khs24Seongeup', 'ccmaName=국가민속문화유산 · ccbaMnm1=제주 성읍마을 · ccbaAsno=0001880000000 · ccbaCncl=N', '초가가 남은 마을이 나라 민속유산(두 번 읽어 맞음)'],
  ['longhouse', 'rebuild', 'thjodveldi24', 'Þjóðveldisbærinn var byggður í tilefni 1100 ára afmælis Íslandsbyggðar árið 1974.', '1974년 짓기 시작 · 1977년 엶(같은 쪽)'],
  ['longhouse', 'rebuild', 'lejreHall', 'Den genskabte kongehal er en del af det rekonstruerede vikingemiljø i Sagnlandet Lejre.', '다시 지은 큰 집이 서 있음 · 옛 집 자체는 터만'],
  ['uros', 'remain', 'bdpiUro', 'habita principalmente en las islas flotantes del lago Titicaca, frente a la Península de Capachica y cerca de la isla de Amantani; dentro de la Reserva Nacional', '지금도 갈대 섬에 삶'],
  ['barbegal', 'remain', 'sciadvBarbegal', 'The 16 water wheels are no longer extant as all woodwork has decayed. However, carbonate deposits precipitated from water during operation of the mills forming casts on the woodwork.', '나무 바퀴는 없음 · 물이 남긴 석회 덩이로 연구'],
  ['motte', 'remain', 'cadwDE018', 'The monument comprises the remains of a motte and bailey castle, lying at the head of the Nant y Garth Pass', '한 곳 보기 · 1149년 쌓았다는 기록(같은 쪽)'],
  ['mikveh', 'remain', 'inpaMasada', 'constructed a synagogue and mikvehs (Jewish ritual baths).', '마사다 · 지금 걷는 길에 듦'],
  ['siheyuan', 'remain', 'bjwwSiheyuan', '院落形制保存完好，尤其是砖、石和木雕雕镂精细，独具特色。', '시 지정 사합원 한 곳 · 번지는 싣지 않음'],
  ['temazcal', 'remain', 'inahXochicalco', 'forma una unidad con el Juego de Pelota Norte, el Salón del Altar Policromado, y un Temazcal o baño de vapor', '소치칼코 유적 안 옛 김 목욕 터'],
  ['krounovka', 'remain', 'aeaeKrounovka', 'In the areas of the Krounovka (Tuanjie) culture in Primorye, Northeastern Korea and Manchuria, ondols of similar construction have been known as early as the 3rd century BC.', '집터 구들이 발굴로 알려짐'],
  ['yakhchal', 'remain', 'metuYakh', 'Some of fortunate ones are restored in the city of Kerman', '케르만 몇 곳을 고쳐 둠'],
  ['yakhchal', 'size', 'metuYakh', 'This structure with a height of 15m. is one of the tallest structures in the city', '메이보드 얼음 집 높이 15 m']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  const add = (b, s) => { if (!b.src.includes(s)) b.src.push(s); };
  Q24.forEach(([id, k, s, q, n]) => { const b = by(id); if (!b) return; add(b, s); (b.proof = b.proof || []).push({ k, s, p: SRC[s].t, q, n }); });
  [['izba', 'kizhiOshevnev'], ['grandbazaar', 'fatihBazaar']].forEach(([id, s]) => { const b = by(id); if (b) add(b, s); });
  ['barbegal', 'krounovka'].forEach(id => { const b = by(id); if (b && b.remain[0] === '확인 전') b.remain = ['확인됨', b.remain[1]]; });
})();
const MORE_PROMPT24 = {};
