/* 14판 — 1-17 먼 북쪽 바닥 난방 · 유네스코 근거로 「확인 전」 줄이기 · 크기 빈칸 채우기 */
Object.assign(SRC, {
  kimKrounovka: { t: 'Kim Jae Youn, 「크로우노프카 구들과 한반도 남쪽 구들」 Archaeology, Ethnology & Anthropology of Eurasia 54(1), 2026', u: 'https://archaeology.nsc.ru/en/publications/jr-aeae-en/26-54-1/annot-07/', c: '논문 · 초록 · 짧은 인용만', tier: '1차', got: '2026-12-17' },
  krou23: { t: '크로우노프카-23 발굴 논문 초록(노보시비르스크 대학 학보)', u: 'https://vestnik.nsu.ru/historyphilology/files/ef6e63471a87522930580840bb171398.pdf', c: '논문 초록', tier: '1차', got: '2026-12-17' },
  wkKang: W('Wikipedia — Kang bed-stove', 'https://en.wikipedia.org/wiki/Kang_bed-stove')
});

BUILDINGS.push(B9({ id: 'krounovka', ko: '크로우노프카 구들 집터', local: 'Кроуновка · 團結', en: 'Krounovka culture dwellings with heated floors', old: '퇀제 문화 집터', u1: '사는 집', u2: '움집', form: '갈래 꼴(유적 무리)', band: '서늘 · 추움',
  region: '동아시아', place: '러시아 연해주 · 중국 동북 · 한반도 동북', y: -300, era: '기원전 3세기 무렵부터 알려짐(논문) · 문화 전체 연대 · 옥저와 잇는 말은 1차 확인 전', climate: '서늘 · 추움', strength: '학설',
  remain: ['확인 전', '집터 바닥에 판돌 고래 · ㄱ자 · ㄷ자 구들 자국'], restore: ['해당 없음', '발굴 터'], material: ['흙', '돌', '나무(사라짐)'], structure: ['파 내기', '짜기'], heat: 'ㄱ자 · ㄷ자 구들(판돌로 고래를 짬)',
  size: '확인 전', builder: '그 땅 사람들', cost: '확인 전', nowUse: '유적', rooms: '움집 바닥 · 벽 쪽을 따라 꺾인 구들 · 아궁이', mat0: '흙 · 돌', roof: '해당 없음(사라짐)', sec: 'jjokgudeul', risk: '—', rebuild: '없음',
  history: [['옛 생각', '바닥 난방은 한반도 남쪽에서 처음'], ['새 근거', '연해주 · 만주 · 한반도 동북 구들이 이르고 남쪽 늑도 등 구들이 그 영향으로 기원전 2세기 무렵 나타났다는 가설(2026 논문)'], ['지금', '「가장 이른」은 무엇을 바닥 난방이라 부르느냐에 따라 달라짐 — 중국 신석기 데운 바닥 · 1세기 캉도 따로 거론']],
  more: { '불 · 더위와 건물': '움집 벽을 따라 판돌로 불길 고래를 ㄱ자 · ㄷ자로 짜 방 한쪽 바닥을 데움 — 방 전체를 데우는 온구들보다 이른 「쪽구들」 꼴', '누가 언제 쌓았나': '같은 유적 발굴(크로우노프카-23)은 「구들과 토기가 이 문화의 정점」이라는 앞선 평가를 고쳐야 한다고 봄(논문 초록) — 연구가 이어지는 중' },
  techs: ['ondol'], links: [], src: ['kimKrounovka', 'krou23', 'wkKang'], words: '크로우노프카 퇀제 단결 구들 쪽구들 캉 연해주 옥저 krounovka tuanjie kang', events: [] }));
(() => { const o = TECHS.find(t => t.id === 'ondol'); if (o && !o.usedIn.includes('krounovka')) o.usedIn.push('krounovka'); })();
REF_NAMES['난방'].push('크로우노프카 구들 집터');

/* 「확인됨」인데 1차 근거 열이 없던 곳 — 유네스코 목록 글 따옴 */
WHS_APPLY([
  ['greatbath', '138', 1980, 'Archaeological Ruins at Moenjodaro', 'The well planned city mostly built with baked bricks and having public baths'],
  ['cheonma', '976', 2000, 'Gyeongju Historic Areas', 'The Tumuli Park Belt consists of three groups of Royal Tombs'],
  ['janggun', '1135', 2004, 'Capital Cities and Tombs of the Ancient Koguryo Kingdom', 'The site includes archaeological remains of three cities and 40 tombs'],
  ['geonwon', '1319', 2009, 'Royal Tombs of the Joseon Dynasty', 'Alongside the burial area, the royal tombs feature a ceremonial area and an entrance'],
  ['muryeong', '1477', 2015, 'Baekje Historic Areas', 'including the Gongsanseong fortress and royal tombs at Songsan-ri related to the capital, Ungjin'],
  ['yazdhouse', '1544', 2017, 'Historic City of Yazd', 'retaining its traditional districts, the qanat system, traditional houses, bazars, hammams, mosques'],
  ['cistern', '356', 1985, 'Historic Areas of Istanbul', 'fortifications, churches and palaces with mosaics and frescos, monumental cisterns'],
  ['eiffel', '600', 1991, 'Paris, Banks of the Seine', 'From the Louvre to the Eiffel Tower, from the Place de la Concorde to the Grand and Petit Palais'],
  ['namhanhg', '1439', 2014, 'Namhansanseong', 'can lead to ex nihilo reconstructions of long-disappeared buildings, notably the royal palace'],
  ['wolseong', '976', 2000, 'Gyeongju Historic Areas', 'the remains of temples and palaces from the flowering, in particular between the 7th and 10th centuries']
]);

/* 크기 빈칸 — 등재 구역 넓이(유네스코 자료 · 1차) · 건물만의 크기가 아님을 밝힘 */
const AREA14 = {
  himeji: [107, '성 · 둘레'], krak: [8.87, '두 성(크락 · 살라딘 성) 합쳐'], horyuji: [15.3, '호류지 둘레 절 묶음'], chartres: [1.06, '대성당'], kizhi: [0.57, '포고스트 울타리 안'],
  parthenon: [3.04, '아크로폴리스'], jongmyo: [19.4, '종묘 전체'], tiantan: [215, '천단 전체'], qintomb: [244, '능 구역'], forbidden: [84.96, '베이징 · 선양 두 궁 합쳐'],
  versailles: [1070, '궁 · 정원'], alhambra: [450, '알람브라 · 헤네랄리페 · 알바이신 합쳐'], westminster: [10.3, '궁 · 사원 · 성 마거릿 교회 합쳐'], fez: [280, '옛 도시'], changdeok: [57.9, '창덕궁 전체']
};
Object.entries(AREA14).forEach(([id, [ha, what]]) => { const e = BUILDINGS.find(b => b.id === id); if (!e || !(!e.size || String(e.size).startsWith('확인 전'))) return; e.size = `세계유산 등재 구역 약 ${ha} ha(${what} · 유네스코 자료 — 건물 하나의 크기 아님)`; });

const MORE_PROMPT14 = { krounovka: 'Krounovka culture pit-house interior reconstruction, Russian Far East around 300 BC: L-shaped stone-slab heated floor flue along the wall, fire mouth, earthen walls, timber roof, no people' };
