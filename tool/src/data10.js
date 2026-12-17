/* 10판 — 그림 없던 20곳 · 높이 띠(15-6) · 유네스코 근거 5곳 더함 */

/* 높이 — 한 장 크기 칸 값 · 10판에 위키 · 백과로 더한 값(2차) */
const HM10 = {
  khufu: { v: 146.6, k: '처음 높이(지금 약 138.5 m)' }, djoser: { v: 62.5, k: '계단 피라미드' }, daisen: { v: 35.8, k: '봉분' }, gonbad: { v: 53, k: '탑(바닥 언덕 넣으면 약 72 m)' },
  cheonma: { v: 12.7, k: '봉분' }, janggun: { v: 13.1, k: '남은 높이(12.4 ~ 13.1)' }, cheomseong: { v: 9.2, k: '자료마다 9.17 ~ 9.51' }, jantar: { v: 27, k: '큰 해시계' },
  dongnimmun: { v: 14, k: '문(확인 전)' }, arcparis: { v: 50, k: '문' }, gwanggaeto: { v: 6.39, k: '비석(확인 전)' }, pontdugard: { v: 48.8, k: '세 층 물 다리' }, hoover: { v: 221, k: '댐' },
  pharos: { v: 103, k: '짐작 103 ~ 118(사라짐)' }, colosseum: { v: 48, k: '바깥 벽(확인 전)' }, seokbinggo: { v: 5, k: '돌방' }, yakhchal: { v: 15, k: '메이보드 돔' },
  dubrovnik: { v: 25, k: '성벽 가장 높은 곳' }, samnyeon: { v: 20, k: '성벽 13 ~ 20' }, pungnap: { v: 11, k: '토성 벽(2011 발굴)' },
  eiffel: { v: 300, a: 330, k: '뼈대 300 · 1889년 깃대 넣어 312 · 2022년 안테나 넣어 330' },
  hagiasophia: { v: 55.6, k: '돔 꼭대기(바닥에서)' }, chartres: { v: 113, k: '북쪽 뾰족탑(남쪽 105)' }, duomo: { v: 114.5, k: '돔 · 등탑 · 십자가까지' }, horyuji: { v: 32.45, k: '오층탑' },
  tajmahal: { v: 73, k: '꼭대기 장식까지' }, angkorwat: { v: 65, k: '가운데 탑(땅에서)' }, goldengate: { v: 227, k: '탑(물 위)' }, kizhi: { v: 37, k: '교회' },
  mireuksa: { v: 14.2, k: '지금 남은 6층(14.2 ~ 14.5) · 처음 9층 높이는 모름' }, palsangjeon: { v: 22.7, k: '나무 오층 건물' }, himeji: { v: 46.4, k: '큰 천수(돌 단 넣음 여부는 확인 전 · 천수만 31.5)' },
  mausoleum: { v: 45, k: '짐작(사라짐)' }, tiantan: { v: 38, k: '기년전' }, westminster: { v: 96, k: '시계탑' }
};
Object.entries(HM10).forEach(([id, h]) => { const e = BUILDINGS.find(b => b.id === id); if (e) e.hm = h; });
SRC.wkHeights = W('Wikipedia 각 표제어 쪽(높이 값 — 10판 높이 띠)', 'https://en.wikipedia.org/wiki/List_of_tallest_structures');

/* 유네스코 목록 글로 「확인됨」 근거 열을 더함(이름이 글에 나오는 곳만) */
WHS_APPLY([["angkorwat", "668", 1992, "Angkor", "They include the famous Temple of Angkor Wat and, at Angkor Thom, the Bayon Temple with its countless sculptural decorations."], ["cordoba", "313", 1984, "Historic Centre of Cordoba", "In the 13th century, under Ferdinand III, the Saint, Cordoba's Great Mosque was turned into a cathedral"], ["djenne", "116", 1988, "Old Towns of Djenné", "The reconstruction of the Mosque (1906-1907) resulted in the creation of a monument representing local religious architecture."], ["cothon", "37", 1979, "Archaeological Site of Carthage", "this metropolis and its ports have encouraged wide-scale exchanges in the Mediterranean."], ["cappadocia", "357", 1985, "Göreme National Park and the Rock Sites of Cappadocia", "The rupestral dwellings, villages, convents and churches retain the fossilized image of a province of the Byzantine Empire"]]);
/* 그림 칸 잇기 — 10판에 그린 20곳 */
[['kizhi', 'sec'], ['demak', 'sec'], ['parthenon', 'sec'], ['karnak', 'sec'], ['ise', 'sec'], ['qintomb', 'sec'], ['gonbad', 'sec'], ['mausoleum', 'sec'], ['westminster', 'sec'], ['qhapaq', 'sec'], ['nongdari', 'sec'], ['eiffel', 'sec'], ['sampoong', 'sec'], ['panama', 'sec'], ['moai', 'sec'],
 ['angkorwat', 'plan'], ['kv62', 'plan'], ['changdeok', 'plan'], ['jejumok', 'plan'], ['namhanhg', 'plan']].forEach(([id, k]) => { const e = BUILDINGS.find(b => b.id === id); if (e && !e[k]) e[k] = id; });
