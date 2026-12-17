/* ───────── 21판 — 바깥 나라 「확인 전」을 나라별 공공 목록 · 관리 기관 기록으로 ───────── */
const R21 = (t, u, c, tier = '1차') => ({ t, u, c, tier, got: '2026-12-17' });
Object.assign(SRC, {
  meriArc: R21('프랑스 문화부 POP · 메리메 PA00088804 — Arc de triomphe de l\'Étoile', 'https://pop.culture.gouv.fr/notice/merimee/PA00088804', '나라 문화재 등록 기록'),
  rmAfsluit: R21('네덜란드 국가 기념물 등록부 510382 — Stevinsluizen', 'https://monumentenregister.cultureelerfgoed.nl/monumenten/510382', '나라 기념물 등록 기록 · 둑 끝 수문 몫'),
  ggbKeyDates: R21('금문교 관리 기관 — Key Dates', 'https://www.goldengate.org/bridge/history-research/moments-events/key-dates/', '운영 기관 기록'),
  usbrHooverStory: R21('미국 개척국 — Hoover Dam 이야기', 'https://www.usbr.gov/lc/hooverdam/history/storymain.html', '소유 · 운영 기관 기록'),
  usbrHooverFaq: R21('미국 개척국 — Hoover Dam 자주 묻는 것', 'https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html', '소유 · 운영 기관 기록'),
  sovCloaca: R21('로마시 문화유산 감독청 — Cloaca Massima', 'https://www.sovraintendenzaroma.it/i_luoghi/roma_antica/monumenti/cloaca_massima', '관리 기관 기록'),
  ostiaGiove: R21('오스티아 안티카 고고 공원 — Insula di Giove e Ganimede 안내판 글', 'https://ostiaantica.cultura.gov.it/en/educational-panels-and-maps/the-central-area-and-the-official-complexes/insula-di-giove-e-ganimede/', '유적 관리 기관 기록'),
  bunkaKintai: R21('일본 문화청 문화유산 온라인 — 錦帯橋(名勝)', 'https://online.bunka.go.jp/heritages/detail/202626', '나라 지정 기록'),
  gwyb1961: R21('『国务院公报』 1961년 4호 — 제1차 全国重点文物保护单位 명단(83쪽)', 'https://www.gov.cn/gongbao/shuju/1961/gwyb196104.pdf', '나라 지정 공보 · 쪽 그림을 읽음'),
  gwyb1988: R21('『国务院公报』 1988년 4호 — 제3차 全国重点文物保护单位 명단(110쪽)', 'https://www.gov.cn/gongbao/shuju/1988/gwyb198804.pdf', '나라 지정 공보 · 쪽 그림을 읽음'),
  ichQeswa: R21('UNESCO 무형유산 — Q\'eswachaka 다리 해마다 새로 엮기(00594 · 2013)', 'https://ich.unesco.org/en/RL/knowledge-practices-and-rituals-associated-with-the-annual-renewal-of-the-q-eswachaka-bridge-00594', '무형유산 등재 기록 · 요약 도구로만 읽어 따옴은 싣지 않음'),
  ichGer872: R21('UNESCO 무형유산 — 몽골 게르 짓는 솜씨와 풍습(00872 · 2013)', 'https://ich.unesco.org/en/RL/traditional-craftsmanship-of-the-mongol-ger-and-its-associated-customs-00872', '무형유산 등재 기록 · 요약 도구로만 읽어 따옴은 싣지 않음'),
  covList: R21('코번트리 시 — 법정 보존 건물 목록(2018년 9월 기준)', 'https://coventry.gov.uk/downloads/file/7295/statutory-list-of-buildings-of-architectural-or-historic-interest', '나라 보존 목록의 시 사본 · 잉글랜드 유산청 쪽은 막힘'),
  lpcSeagram: R21('뉴욕시 보존위원회 지정 보고서 LP-1664(1989) 13쪽', 'https://s-media.nyc.gov/agencies/lpc/lp/1664.pdf', '지정 기록 · 쪽 그림을 읽음'),
  mtTraiano: R21('트라야누스 시장 · 황제 광장 박물관 — Il monumento', 'https://www.mercatiditraiano.it/it/sede/il_monumento', '박물관 기록'),
  panathOfficial: R21('파나티나이코 경기장 공식 쪽', 'https://www.panathenaicstadium.gr/en/', '관리 기관 기록'),
  alhCharlesV: R21('알람브라 관리청 — Palace of Charles V', 'https://www.alhambra-patronato.es/en/edificios-lugares/palace-of-charles-v', '관리 기관 기록'),
  ktbBazaar: R21('튀르키예 문화관광부 문화 누리집 — Kapalıçarşı', 'https://www.kulturportali.gov.tr/turkiye/istanbul/gezilecekyer/kapalicarsi', '관광 안내 쪽', '2차'),
  meriBarbegal: R21('프랑스 문화부 POP · 메리메 PA00081120 — Aqueduc de Barbegal', 'https://pop.culture.gouv.fr/notice/merimee/PA00081120', '나라 문화재 등록 기록 · 물길 몫(방앗간 몫은 확인 전)'),
  cvuBurj: R21('Council on Vertical Urbanism(옛 CTBUH) 높은 건물 자료 — Burj Khalifa', 'https://www.skyscrapercenter.com/building/burj-khalifa/3', '높이 재는 기준 기관의 기록'),
  gwrCapital: R21('기네스 세계 기록 — Farthest manmade leaning building', 'https://www.guinnessworldrecords.com/world-records/farthest-manmade-leaning-building', '기록 인증 기관의 기록'),
  pearceSite: R21('설계자 믹 피어스 누리집 — Eastgate Centre', 'https://mickpearce.com/works/eastgate-centre', '설계자 기록 · 지은 것만 받침'),
  isejinguSengu: R21('이세 신궁 — 式年遷宮', 'https://www.isejingu.or.jp/sengu/', '신궁 스스로의 기록'),
  idTravelKetekesu: R21('인도네시아 관광부 — Ke\'te Kesu\'', 'https://www.indonesia.travel/gb/en/destination/sulawesi/south-sulawesi/tana-toraja---ke-te-kesu-village/', '관광 안내 쪽', '2차'),
  idTravelDemak: R21('인도네시아 관광부 — Masjid Agung Demak', 'https://www.indonesia.travel/gb/en/muslim-friendly-travel/attraction/masjid-agung-demak', '관광 안내 쪽', '2차')
});
/* [id, k, src, 따옴, 덧말] */
const Q21 = [
  ['arcparis', 'remain', 'meriArc', 'L\'arc de triomphe : classement par arrêté du 6 février 1896', '1896년 나라 문화재로 지정'],
  ['afsluit', 'remain', 'rmAfsluit', 'De sluizen zijn gesitueerd tussen twee militaire plateaus uit de Stelling bij Den Oever, aan het begin van de Afsluitdijk.', '둑 끝 수문이 국가 기념물 · 둑 자체는 기념물 아님(2차 이야기)'],
  ['goldengate', 'era', 'ggbKeyDates', 'May 28, 1937: Golden Gate Bridge opens to vehicular traffic at twelve o\'clock noon', '1937년 5월 28일 차 다니기 시작'],
  ['hoover', 'remain', 'usbrHooverStory', 'Now, years later, Hoover Dam still stands as a world-renowned structure. The Dam is a National Historic Landmark', '서 있음 · 나라 역사 기념물'],
  ['hoover', 'size', 'usbrHooverFaq', 'It is 726.4 feet from foundation rock to the roadway on the crest of the dam.', '바닥 바위에서 꼭대기 길까지 약 221 m'],
  ['cloaca', 'remain', 'sovCloaca', 'Il più grande collettore fognario romano ancora funzionante, la “Cloaca Maxima”', '아직 물을 빼는 하수 도랑'],
  ['insula', 'remain', 'ostiaGiove', 'The insula (apartment building) occupies part of the residential area known as the Caseggiato dei Dipinti of the Hadrianic period (AD 117-138)', '유적 공원 안에 남음(한 채 보기)'],
  ['kintai', 'remain', 'bunkaKintai', '錦帯橋 きんたいきょう 名勝 … 指定年月日:19220308 管理団体名:岩国市', '1922년 나라 명승 지정'],
  ['zhaozhou', 'remain', 'gwyb1961', '58　11　安济桥（大石桥）　隋　河北省宁晋县', '1961년 첫 명단 · 명단에는 「宁晋县」으로 적힘'],
  ['xianmosque', 'remain', 'gwyb1988', '135　83　西安清真寺　明至清　陕西省西安市', '1988년 셋째 명단 · 명단 이름은 「西安清真寺」(화각항 모스크로 읽는 것이 보통)'],
  ['coventry', 'remain', 'covList', 'Ruined Cathedral Church of St Michael (formerly Grade A)', '보존 등급 I'],
  ['seagram', 'remain', 'lpcSeagram', 'the Landmarks Preservation Commission designates as a Landmark the Seagram Building, including the plaza, 375 Park Avenue, Borough of Manhattan', '1989년 뉴욕시 지정'],
  ['trajanmkt', 'remain', 'mtTraiano', 'conosciuto col nome convenzionale di Mercati di Traiano, è miracolosamente giunto fino a noi dal cuore della città antica', '지금 박물관으로 씀'],
  ['panathenaic', 'remain', 'panathOfficial', 'Panathenaic Stadium A unique archaeological monument, a living symbol of the ancient and modern heritage of sport and the Olympic Games.', '날마다 엶'],
  ['charlesv', 'remain', 'alhCharlesV', 'The Palace remained unfinished until Leopoldo Torres Balbas devised a plan to recover the building in 1923.', '1923년부터 되살림'],
  ['burj', 'remain', 'cvuBurj', 'Height 828 m / 2,717 ft Floors 163 Official Name The current legal building name. Burj Khalifa', '건축 높이 828 m · 163층'],
  ['burj', 'size', 'cvuBurj', 'Height 828 m / 2,717 ft Floors 163', '건축 높이(꼭대기 끝까지는 829.8 m)'],
  ['capitalgate', 'remain', 'gwrCapital', 'The farthest manmade leaning building is ‘Capital Gate´ which has an inclination of 18 degrees and is 160 m (524.93 ft) high.', '2010년 1월 기록 · 18도 기울임'],
  ['capitalgate', 'size', 'gwrCapital', 'which has an inclination of 18 degrees and is 160 m (524.93 ft) high.', '높이 160 m'],
  ['ise', 'remain', 'isejinguSengu', '20年に一度造り替えられる常に瑞々しいご社殿', '20년마다 다시 지음 · 2013년 62번째'],
  ['eastgate', 'era', 'pearceSite', 'Lead architect for a 55,000 m² mixed-use city centre using passive environmental systems', '1991 ~ 1996년 하라레 · 지금 서 있는지는 이 쪽이 말하지 않음']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  const add = (b, s) => { if (!b.src.includes(s)) b.src.push(s); };
  Q21.forEach(([id, k, s, q, n]) => { const b = by(id); if (!b) return; add(b, s); (b.proof = b.proof || []).push({ k, s, p: SRC[s].t, q, n }); });
  [['qeswachaka', 'ichQeswa'], ['ger', 'ichGer872'], ['grandbazaar', 'ktbBazaar'], ['barbegal', 'meriBarbegal'], ['tongkonan', 'idTravelKetekesu'], ['demak', 'idTravelDemak']].forEach(([id, s]) => { const b = by(id); if (b) add(b, s); });
  /* 「확인 전」이던 일곱 — 1차 기록이 생겨 남아 있음 확인됨으로(남은 것 설명은 그대로) */
  ['burj', 'capitalgate', 'charlesv', 'coventry', 'panathenaic', 'seagram', 'trajanmkt'].forEach(id => { const b = by(id); if (b && b.remain[0] === '확인 전') b.remain = ['확인됨', b.remain[1]]; });
})();
const MORE_PROMPT21 = {};
