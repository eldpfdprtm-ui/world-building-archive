/* 15판 — 밀린 「일부」 줄: 모듈러(1-13) · 외장석(11) · 숯 ↔ 장작 · 연기(7) · 직사각형 평면(2) */
Object.assign(SRC, {
  momaNakagin: { t: 'MoMA 전시 설명문 「The Many Lives of the Nakagin Capsule Tower」(2025)', u: 'https://press.moma.org/wp-content/uploads/2025/05/The-Many-Lives-of-the-Nakagin-Capsule-Tower-ExtendedLabels.pdf', c: '박물관 전시 글 · 짧은 인용만', tier: '1차', got: '2026-12-17' },
  wkNakagin: W('Wikipedia — Nakagin Capsule Tower', 'https://en.wikipedia.org/wiki/Nakagin_Capsule_Tower'),
  vamCrystal: { t: 'V&A 소장품 기록 「Model of the Crystal Palace」(O233875)', u: 'https://collections.vam.ac.uk/item/O233875', c: '박물관 기록 · 짧은 인용만', tier: '1차', got: '2026-12-17' },
  wkCrystal: W('Wikipedia — The Crystal Palace', 'https://en.wikipedia.org/wiki/The_Crystal_Palace'),
  lfbCrystal: { t: '런던 소방청 박물관 「The Crystal Palace fire」', u: 'https://www.london-fire.gov.uk/museum/london-fire-brigade-history-and-stories/fires-and-incidents-that-changed-history/the-crystal-palace-fire', c: '기관 역사 쪽', tier: '2차', got: '2026-12-17' },
  petrieGizeh: { t: 'Petrie, 『The Pyramids and Temples of Gizeh』(1883) 10장', u: 'https://gizamedia.rc.fas.harvard.edu/images/MFA-images/Giza/GizaImage/full/library/petrie_gizeh.pdf', c: '옛 측량 보고 · 공유 저작물', tier: '1차', got: '2026-12-17' },
  herod2: { t: 'Herodotus, 『Histories』 2.134(Godley 영역)', u: 'https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/2.133.4-2.134.2', c: '옛 글 · 공유 저작물', tier: '1차', got: '2026-12-17' },
  wkMenkaure: W('Wikipedia — Pyramid of Menkaure', 'https://en.wikipedia.org/wiki/Pyramid_of_Menkaure'),
  smithMenkaure: { t: 'Smithsonian Magazine 2024 「International Outcry Succeeds in Halting Egypt\'s Renovation of a Great Pyramid」', u: 'https://www.smithsonianmag.com/smart-news/international-outcry-succeeds-in-halting-egypts-renovation-of-a-great-pyramid-180983814/', c: '잡지 기사', tier: '대중', got: '2026-12-17' },
  sillokJ0: { t: '『정조실록』 1권 정조 즉위년(1776) 3월 21일 넷째 기사', u: 'https://sillok.history.go.kr/id/kva_10003021_004', c: '옛 글 · 국사편찬위원회', tier: '1차', got: '2026-12-17' },
  sillokG19: { t: '『고종실록』 19권 고종 19년(1882) 12월 29일 넷째 기사', u: 'https://sillok.history.go.kr/id/kza_11912029_004', c: '옛 글 · 국사편찬위원회', tier: '1차', got: '2026-12-17' },
  encySut: { t: '한국민족문화대백과 「숯」', u: 'https://encykorea.aks.ac.kr/Article/E0032103', c: '백과', tier: '2차', got: '2026-12-17' },
  encyBongchang: { t: '한국민족문화대백과 「봉창」', u: 'https://encykorea.aks.ac.kr/Article/E0024028', c: '백과', tier: '2차', got: '2026-12-17' },
  coKim2020: { t: 'Kim · Lim · Cheong, 「Trends of accidental carbon monoxide poisoning in Korea, 1951-2018」 Epidemiol Health 42, 2020', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7871165/', c: '논문 · CC BY-NC', tier: '1차', got: '2026-12-17' },
  coCho1985: { t: '조수헌 외, 「연탄가스중독의 발생실태에 관한 연구」 예방의학회지 18(1), 1985', u: 'https://koreascience.kr/article/JAKO198524717568590.page?lang=en', c: '논문 초록', tier: '1차', got: '2026-12-17' },
  steadman06: { t: 'Steadman, 「Why are most buildings rectangular?」 arq 10(2), 2006, 119 ~ 130쪽', u: 'https://discovery.ucl.ac.uk/id/eprint/13217/1/13217.pdf', c: '논문 · 기관 저장소 공개본', tier: '1차', got: '2026-12-17' },
  catalProj: { t: 'Çatalhöyük Research Project 소개 쪽', u: 'https://catalhoyuk.com/node/56', c: '연구단 소개 쪽', tier: '2차', got: '2026-12-17' }
});

BUILDINGS.push(
  B9({ id: 'nakagin', ko: '나카긴 캡슐 타워', local: '中銀カプセルタワービル', en: 'Nakagin Capsule Tower', old: '—', u1: '사는 집', u2: '여러 층 집', tags: ['일터(작은 사무실)'], form: '낱 건물',
    region: '동아시아', place: '일본 도쿄 긴자', y: 1972, era: '1972년 4월 5일 엶(박물관 글) · 캡슐을 한 번도 바꾸지 못함 · 2022년 4월 12일 헐기 시작(박물관 글) · 캡슐 일부는 미술관으로', climate: '온대',
    remain: ['없음', '2022년 헐림 · 콘크리트 코어는 헐리고 캡슐 몇 개 · 입구 간판만 남음'], restore: ['해당 없음', '캡슐 몇 개를 떼어 손보고 전시'], material: ['철골 철근 콘크리트(코어)', '쇠(캡슐 틀 · 강판)'], structure: ['기둥 · 판', '끼움'],
    size: '캡슐 140개 · 하나 약 2.5 × 2.5 × 4.0 m · 탑 둘 13층 · 11층(2차)', builder: '설계 구로카와 기쇼 · 캡슐은 먼 공장에서 만듦(2차)', nowUse: '없음(헐림)', rooms: '코어(계단 승강기 관) · 캡슐 방 · 둥근 창', mat0: '콘크리트 · 쇠', roof: '평지붕', sec: 'nakagin', risk: '낡음 · 석면',
    history: [['옛 생각', '코어는 오래 두고 방(캡슐)은 낡으면 떼어 새것으로 바꿈(메타볼리즘)'], ['새 근거', '캡슐을 한 번도 바꾸지 못함 · 바꾸기 어려움 · 석면 · 낡음'], ['지금', '헐림 · 떼어 낸 캡슐 몇 개가 미술관에(옮긴 수는 23 · 고친 수는 14로 갈림 · 확인 전)']],
    more: { '짜임 원리': '방 하나를 공장에서 다 만든 상자(캡슐)로 실어 와 고장력 볼트 4개로 코어에 매닮 — 하나씩 떼어 바꿀 수 있게 한 생각(2차)', '버려진 까닭': '캡슐을 바꾸는 일이 생각보다 어려워 한 번도 바꾸지 않았고, 낡음 · 석면 걱정 끝에 보존 운동이 이루지 못하고 헐림(박물관 글 · 2차)', '처음 평판': '문 열 때 첫 입주자 140명이 건물 꼴 등을 기념품으로 받음(박물관 글)' },
    proof: [{ k: 'remain', s: 'momaNakagin', p: 'MoMA 전시 설명문', q: 'Demolition began on April 12, 2022, following failed preservation efforts.' }],
    techs: ['prefab'], links: [], src: ['momaNakagin', 'wkNakagin'], words: '나카긴 캡슐 타워 캡슐 모듈러 메타볼리즘 도쿄 긴자 nakagin capsule tower modular', events: [[1972, 4, '나카긴 캡슐 타워 엶'], [2022, 4, '나카긴 캡슐 타워 헐기 시작']] }),
  B9({ id: 'crystalpalace', ko: '수정궁', local: 'The Crystal Palace', en: 'The Crystal Palace, London', old: '하이드파크 대박람회장', u1: '모임', u2: '회관', tags: ['일터(전시장)'], form: '낱 건물',
    region: '유럽', place: '잉글랜드 런던(하이드파크 → 시드넘)', y: 1851, era: '1850 ~ 51년 지음(박물관 기록) · 1851년 5월 1일 ~ 10월 15일 대박람회 · 1854년 6월 10일 시드넘에 더 크게 다시 엶 · 1936년 11월 30일 불탐', climate: '서늘 · 대서양',
    remain: ['없음', '1936년 불탐 · 공원에 테라스 · 계단 · 스핑크스 · 기초가 남음(2차 · 1차 확인 전)'], restore: ['해당 없음', '—'], material: ['쇠(주철)', '유리', '나무'], structure: ['기둥 · 판', '끼움'],
    size: '길이 약 563 m · 너비 약 139 m · 유리 약 30만 장(박물관 기록 30만 · 2차 29만 3천)', builder: '설계 조지프 팩스턴 · 부재는 공장에서 찍어 냄', nowUse: '없음(불탐) · 터는 공원', rooms: '긴 몸채 · 가운데 가로 날개(둥근 유리 지붕) · 2층 마루', mat0: '쇠 · 유리', roof: '유리 산골 지붕 · 가로 날개 둥근 지붕', sec: 'crystalpalace', risk: '불',
    history: [['옛 생각', '큰 건물은 돌 · 벽돌로 오래 쌓아 지음'], ['새 근거', '같은 크기 쇠 · 유리 부재를 공장에서 찍어 1년이 안 되어 세우고, 뜯어 옮겨 다시 지음'], ['지금', '미리 만든 부재로 짓는 건축의 앞선 보기로 봄 · 지은 주 수는 39주 · 5개월로 갈림(확인 전)']],
    more: { '짜임 원리': '24 ft(약 7.3 m) 네모 칸을 되풀이한 틀 — 같은 기둥 · 보 · 유리판을 많이 찍어 현장에서 맞춤(2차)', '처음 평판': '박람회 뒤 뜯어 옮길 만큼 쓸모를 인정받아 시드넘에 더 크게 다시 지음(2차)', '버려진 까닭': '1936년 밤 불이 나 몇 시간 만에 무너짐 · 소방차 88대가 옴(소방청 박물관 쪽 · 2차)' },
    techs: ['prefab'], links: [], src: ['vamCrystal', 'wkCrystal', 'lfbCrystal'], words: '수정궁 크리스털 팰리스 대박람회 팩스턴 유리 쇠 미리 만든 crystal palace paxton great exhibition prefab', events: [[1851, 5, '수정궁 대박람회 엶'], [1936, 11, '수정궁 불탐']] }),
  TOMB({ id: 'menkaure', ko: '멘카우레 피라미드', local: 'هرم منكاورع', en: 'Pyramid of Menkaure', old: '기자 셋째 피라미드', u2: '피라미드', myths: [],
    region: '서아시아 · 북아프리카', place: '이집트 기자', y: -2510, era: '기원전 26세기 무렵(고왕국 4왕조) · 기자 세 피라미드 가운데 가장 작음 · 1979년 세계유산(멤피스와 그 묘지)', climate: '덥고 건조',
    remain: ['확인됨', '아래쪽 화강암 겉돌 일부만 남음 · 겉면은 다 다듬지 못한 채'], restore: ['원래대로', '2024년 겉돌 다시 붙이기 계획을 위원회가 막음'], material: ['석회암', '화강암'], structure: ['쌓기'],
    size: '처음 높이 약 65 m · 지금 약 61 m(2차) · 겉돌 화강암은 아래 16켜(1883 측량)', builder: '나라 · 일꾼 무리', roof: '해당 없음', mat0: '돌', plan: null, sec: 'menkaure', rooms: '내려가는 길 · 널방', buried: '멘카우레 왕(학설)',
    history: [['옛 생각', '헤로도토스: 「높이의 절반까지 에티오피아 돌」'], ['새 근거', '1883년 측량: 화강암 겉돌은 아래 16켜까지 · 아스완에서 보낸 그대로 덜 다듬음'], ['지금', '옛 글과 실측이 갈림 · 지금 남은 켜 수(7켜라는 말)는 1차 확인 전']],
    rlog: [['2024년 1월', '이집트 유물 위원회 · 일본 대학 합동', '흩어진 화강암 겉돌을 3년에 걸쳐 다시 붙이겠다고 알림', '논란', '돌 하나하나의 원래 자리를 알 수 없음(보도)'], ['2024년 2월', '나라가 만든 검토 위원회', '다시 붙이기를 만장일치로 반대 · 측량 · 떨어진 돌 정리 · 둘레 발굴만 허락', '맞음', '원형이 확실할 때만 · 덜 손댐 원칙과 맞음 · 그 뒤 다시 살아났다는 보도는 못 찾음(확인 전)']],
    more: { '숨긴 공법': '겉돌 바깥면을 다 다듬지 않은 채 남겨, 돌을 먼저 쌓고 겉을 뒤에 깎았다는 짓는 차례가 그대로 보임(1883 측량 · 학설)' },
    techs: ['ramp'], src: ['petrieGizeh', 'herod2', 'wkMenkaure', 'smithMenkaure'], words: '멘카우레 피라미드 기자 겉돌 외장석 화강암 복원 menkaure mycerinus casing granite', events: [[2024, 1, '멘카우레 겉돌 다시 붙이기 계획 알림'], [2024, 2, '멘카우레 겉돌 다시 붙이기 위원회가 반대']] })
);

TECHS.push(WAYTECH({ id: 'prefab', ko: '미리 만든 짜맞춤', local: 'Prefabrication · 모듈러', en: 'Prefabrication and modular building', old: '조립식', t1: '짜기', t2: '끼움', region: '유럽', place: '영국 · 일본 · 세계 곳곳', y: 1851,
  era: '1851년 수정궁(쇠 · 유리 부재) · 1972년 나카긴(방 하나를 통째로 만든 캡슐)', solves: '공장에서 같은 부재 · 방을 많이 만들어 빨리 세우고, 뜯어 옮기거나 바꿈',
  principle: ['같은 치수 칸(모듈)을 되풀이함', '부재나 방을 공장에서 만들어 실어 옴', '현장에서는 맞추고 조임 — 볼트 · 끼움'], other: '현장에서 쌓기 · 짜기', usedIn: ['crystalpalace', 'nakagin'],
  history: [['옛 생각', '건물은 현장에서 하나하나 쌓음'], ['새 근거', '부재 · 방을 공장에서 찍어 맞춤'], ['지금', '바꿀 수 있게 지어도 실제로 바꾸기는 어려웠던 보기(나카긴)도 있음']], src: ['vamCrystal', 'wkNakagin'], words: '조립식 모듈러 미리 만든 공장 캡슐 prefab modular', sec: 'nakagin' }));

/* 7 — 바람 · 불 · 공기와 집: 숯 ↔ 장작 · 연기 */
(() => {
  const g = BUILDINGS.find(b => b.id === 'gangnyeong');
  if (g) { g.more = g.more || {}; g.more['바람 · 불 · 공기와 집'] = '궁궐은 땔나무와 숯을 함께(시탄 柴炭) 받아 씀 — 1776년 대전에 바치는 시탄을 바로잡음(정조실록) · 1882년 관청 물품에도 나무 · 숯이 따로 적힘(고종실록) · 숯은 고을이 구워 바침(공탄 · 백과). 「양반은 숯 · 백성은 장작」 나눔은 원문을 못 찾아 확인 전'; g.src.push('sillokJ0', 'sillokG19', 'encySut'); }
  const o = TECHS.find(t => t.id === 'ondol');
  if (o) { o.more = o.more || {}; o.more['바람 · 불 · 공기와 집'] = '1960년대 전까지 땔감은 주로 나무(논문) · 연탄을 쓰며 연기 중독이 크게 늘어 1980년 무렵 한 해 약 100만 명(논문 · 1951 ~ 2018) · 1983 ~ 84년 조사에서 불길이 바로 방 밑을 지나는 온돌 집에 가장 많음(논문). 장작 시절 수는 찾지 못함'; o.src.push('coKim2020', 'coCho1985'); }
  const c = BUILDINGS.find(b => b.id === 'catalhoyuk');
  if (c) { c.more = c.more || {}; c.more['바람 · 불 · 공기와 집'] = '벽에 문 · 창을 두지 않고 지붕 구멍으로 사다리를 타고 드나듦(연구단 쪽 · 2차) — 「창이 없다」는 낱말은 확인 전'; c.more['짜임 원리'] = '방을 촘촘히 붙여 넣으려면 네모가 맞음 — 여러 방 평면에 직각이 많은 까닭은 방 묶음 제약과 치수 고치기 쉬움(2006 논문)'; c.src.push('catalProj', 'steadman06'); }
  const h = BUILDINGS.find(b => b.id === 'hanok');
  if (h) { h.more = h.more || {}; if (!h.more['바람 · 불 · 공기와 집']) h.more['바람 · 불 · 공기와 집'] = '부엌 흙벽에 창틀 없는 구멍(봉창)을 뚫어 빛을 들이고 연기를 뺌(백과 · 2차)'; h.src.push('encyBongchang'); }
})();

MYTHS.push({ id: 'rectplan', s: '네모난 건물은 짓기 쉬워서 그냥 습관일 뿐', f: '방이 여럿이면 촘촘히 붙이고 치수를 고치기 쉬워 네모가 됨 · 방 하나짜리나 평면 가장자리에는 둥근 꼴이 흔함(2006 논문 · 레딩 시 평면 98%가 네모라는 조사 인용)', v: '반쯤 맞음', src: 'steadman06' });
(() => { const c = BUILDINGS.find(b => b.id === 'catalhoyuk'); if (c) { c.myths = c.myths || []; c.myths.push('rectplan'); } })();

REF_NAMES['사는 집'].push('나카긴 캡슐 타워');
REF_NAMES['모임'].push('수정궁');
REF_NAMES['무덤'].push('멘카우레 피라미드');
WHS_APPLY([['menkaure', '86', 1979, 'Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur', 'More than thirty-eight pyramids include the three pyramids of Giza']]);

const MORE_PROMPT15 = {
  nakagin: 'Nakagin Capsule Tower in Tokyo, 1972: two concrete cores with stacked white box capsules each with one round window, street-level view, no people',
  crystalpalace: 'The Crystal Palace, London 1851: vast cast-iron and glass exhibition hall with a barrel-vaulted glass transept, repeated grid of slender columns, no people',
  menkaure: 'Pyramid of Menkaure at Giza: smallest of the three pyramids, lower courses of rough red granite casing at the base, limestone core above, desert light, no people',
  prefab: 'Diagram-like illustration of prefabricated building parts: identical iron columns, glass panels and box-shaped room modules being bolted onto a core, clean line art'
};
