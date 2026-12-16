/* 동서고금 집 · 성곽 · 건축 도감 — 자료 (1판 시범 갈래: 불 · 물을 다룬 집 · 2판 더함: data2.js 성곽 · 도성)
   값 규칙: 남아 있음 = 확인됨 · 확인 전 · 없음 / 설명 세기 = 관찰됨 · 학설 · 모름
   출처 줄 = 출처 · 이용 조건 · 받은 날 */

const GOT = '2026-12-15';
const WIKI = '위키백과 · CC BY-SA 4.0';

/* 첫 축 ① 쓰임 — 1층 · 2층(코드북 2절) */
const USE_AXIS = [
  ['사는 집', ['움집', '굴집', '천막', '나무 짜기 집', '흙집', '돌집', '높은 마루 집', '물 위 집', '긴 집', '가운데 뜰 집', '얼음 집', '여러 층 집']],
  ['지킴 성곽', ['도성', '읍성', '산성', '긴 성벽', '성채', '바닷가 요새', '망루', '봉수']],
  ['종교', ['절', '탑', '교회', '모스크', '신전', '사당', '제단', '돌 둘레']],
  ['다스림', ['궁궐', '관청', '행궁', '의회', '나라 관측대', '기념물']],
  ['무덤', ['고인돌', '돌무지무덤', '계단식 돌무지', '피라미드', '능', '굴 무덤', '탑 무덤']],
  ['물', ['저수지', '둑', '댐', '물길', '물 나르는 다리', '우물', '물 저장고', '하수', '간척 둑']],
  ['길', ['길', '굴', '운하', '항구', '등대', '역참']],
  ['다리', ['돌다리', '나무다리', '배다리', '줄다리', '쇠다리']],
  ['일터', ['공방', '가마', '방앗간', '창고', '장터 가게', '공장', '광산 시설', '사무 건물', '데이터 센터']],
  ['모임', ['극장', '경기장', '광장', '장터', '학교', '도서관', '병원', '회관']],
  ['목욕', ['공중 목욕탕', '증기 목욕', '하맘', '큰 욕장', '온천 탕', '온천 행궁', '찜질방', '의례 목욕 시설']],
  ['확인 전', ['쓰임 못 가름']]
];

/* 첫 축 ② 기술 — 1층 · 2층 */
const TECH_AXIS = [
  ['쌓기', ['돌', '말린 벽돌', '구운 벽돌']],
  ['짜기', ['나무 짜임', '끼움']],
  ['다지기', ['판축']],
  ['아치', ['둥근 아치', '뾰족 아치']],
  ['둥근 지붕', ['돔']],
  ['지붕 꼴', ['박공', '우진각', '평지붕']],
  ['기초', ['돌 기초', '말뚝']],
  ['땅 높이기', ['돋운 터']],
  ['난방', ['바닥 밑 불길', '큰 난로', '벽난로', '가운데 화덕', '상 밑 열']],
  ['식힘', ['두꺼운 벽', '가운데 뜰', '바람길']],
  ['물 다루기', ['증기 내기', '물 대기']],
  ['빛', ['창', '천창']],
  ['바람길', ['바람 탑']],
  ['지킴 부품', ['옹성', '해자', '적대', '치', '성문']],
  ['터 · 도시 짜기', ['바둑판 도성', '둥근 도시']],
  ['옮기기', ['쐐기 돌 떼기', '굴림대', '흙 언덕', '뗏목']],
  ['꾸밈', ['단청', '타일']],
  ['확인 전', ['해결 못 가름']]
];

/* 시대 띠(교차표 · 땅 × 시대 판) */
const ERAS = [
  ['선사', -99999, -3000], ['고대', -3000, 500], ['중세', 500, 1500], ['근세', 1500, 1900], ['지금', 1900, 9999]
];
const eraOf = y => y == null ? '확인 전' : (ERAS.find(e => y >= e[1] && y < e[2]) || ['확인 전'])[0];

/* 큰 땅 */
const REGIONS = ['동아시아', '남아시아', '서아시아 · 북아프리카', '유럽', '북유럽 · 러시아', '메소아메리카'];

/* 출처 묶음 — 기록마다 출처 · 이용 조건 · 받은 날 */
const SRC = {
  encyOndol: { t: '한국민족문화대백과사전 「온돌」', u: 'https://encykorea.aks.ac.kr/Article/E0005703', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  encyOndolC: { t: '한국민족문화대백과사전 「온돌문화」', u: 'https://encykorea.aks.ac.kr/Article/E0077489', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  encyPub: { t: '한국민족문화대백과사전 「목욕탕」', u: 'https://encykorea.aks.ac.kr/Article/E0018658', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  encyGang: { t: '한국민족문화대백과사전 「경복궁 강녕전」', u: 'https://encykorea.aks.ac.kr/Article/E0002435', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  segyeOnyang: { t: '세계일보 2017-04-07 온양행궁 기사', u: 'https://www.segye.com/newsView/20170407002023', c: '언론 기사 · 인용만' },
  ruStove: { t: '러시아어 위키백과 「Русская печь」', u: 'https://ru.wikipedia.org/wiki/%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B0%D1%8F_%D0%BF%D0%B5%D1%87%D1%8C', c: WIKI },
  chronicle: { t: '옛 연대기(12세기 초) 사도 안드레아 이야기 원문', u: 'https://azbyka.ru/otechnik/prochee/izbornik-sbornik-proizvedenij-literatury-drevnej-rusi/1_3', c: '옛 원전 · 이용 조건 확인 전' },
  ktItaly: { t: 'Korea Times 2008-02-17 이태리타월 기사', u: 'https://www.koreatimes.co.kr/business/companies/20080217/italy-towel-enjoys-decades-of-boom', c: '언론 기사 · 인용만' },
  medBath: { t: 'Medievalists.net 「Did people in the Middle Ages take baths?」', u: 'https://www.medievalists.net/2013/04/did-people-in-the-middle-ages-take-baths/', c: '이용 조건 확인 전' },
  wkSento: { t: 'Wikipedia "Sentō"', u: 'https://en.wikipedia.org/wiki/Sent%C5%8D', c: WIKI },
  wkMikveh: { t: 'Wikipedia "Mikveh"', u: 'https://en.wikipedia.org/wiki/Mikveh', c: WIKI },
  wkStepwell: { t: 'Wikipedia "Stepwell"', u: 'https://en.wikipedia.org/wiki/Stepwell', c: WIKI },
  unRani: { t: 'UNESCO 세계유산 「Rani-ki-Vav」', u: 'https://whc.unesco.org/en/list/922', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkOndol: { t: '위키백과 「온돌」', u: 'https://ko.wikipedia.org/wiki/%EC%98%A8%EB%8F%8C', c: WIKI },
  wkHypo: { t: 'Wikipedia "Hypocaust"', u: 'https://en.wikipedia.org/wiki/Hypocaust', c: WIKI },
  vitru: { t: 'Vitruvius, De architectura 5권 10장(욕장)', u: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/5*.html', c: '옛 원전 · 번역문 이용 조건 확인 전' },
  wkGloria: { t: 'Wikipedia "Gloria (heating)"', u: 'https://en.wikipedia.org/wiki/Gloria_(heating_system)', c: WIKI },
  wkStove: { t: 'Wikipedia "Russian oven"', u: 'https://en.wikipedia.org/wiki/Russian_oven', c: WIKI },
  wkFire: { t: 'Wikipedia "Fireplace"', u: 'https://en.wikipedia.org/wiki/Fireplace', c: WIKI },
  wkChim: { t: 'Wikipedia "Chimney"', u: 'https://en.wikipedia.org/wiki/Chimney', c: WIKI },
  whoHAP: { t: 'WHO 「Household air pollution」 알림 글', u: 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health', c: 'WHO · 이용 조건 확인 전' },
  wkLong: { t: 'Wikipedia "Longhouse"', u: 'https://en.wikipedia.org/wiki/Longhouse', c: WIKI },
  wkKota: { t: 'Wikipedia "Kotatsu"', u: 'https://en.wikipedia.org/wiki/Kotatsu', c: WIKI },
  wkSauna: { t: 'Wikipedia "Sauna"', u: 'https://en.wikipedia.org/wiki/Sauna', c: WIKI },
  herod: { t: 'Herodotus, 역사 4권 73–75절(스키타이 증기)', u: 'https://www.perseus.tufts.edu/hopper/text?doc=Hdt.+4.75', c: '옛 원전 · 페르세우스 이용 조건 확인 전' },
  wkAque: { t: 'Wikipedia "Roman aqueduct"', u: 'https://en.wikipedia.org/wiki/Roman_aqueduct', c: WIKI },
  wkHammam: { t: 'Wikipedia "Hammam"', u: 'https://en.wikipedia.org/wiki/Hammam', c: WIKI },
  unAmra: { t: 'UNESCO 세계유산 「Quseir Amra」', u: 'https://whc.unesco.org/en/list/327', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkBath: { t: 'Wikipedia "Great Bath, Mohenjo-daro"', u: 'https://en.wikipedia.org/wiki/Great_Bath', c: WIKI },
  unMoen: { t: 'UNESCO 세계유산 「Archaeological Ruins at Moenjodaro」', u: 'https://whc.unesco.org/en/list/138', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkBanya: { t: 'Wikipedia "Banya (sauna)"', u: 'https://en.wikipedia.org/wiki/Banya_(sauna)', c: WIKI },
  wkTemaz: { t: 'Wikipedia "Temazcal"', u: 'https://en.wikipedia.org/wiki/Temazcal', c: WIKI },
  wkOnyang: { t: '위키백과 「온양행궁」', u: 'https://ko.wikipedia.org/wiki/%EC%98%A8%EC%96%91%ED%96%89%EA%B6%81', c: WIKI },
  encyOnyang: { t: '한국민족문화대백과사전 「온양행궁」 찾기', u: 'https://encykorea.aks.ac.kr/Search/List?keyword=%EC%98%A8%EC%96%91%ED%96%89%EA%B6%81', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  wkCara: { t: 'Wikipedia "Baths of Caracalla"', u: 'https://en.wikipedia.org/wiki/Baths_of_Caracalla', c: WIKI },
  wkPubKo: { t: '위키백과 「대중목욕탕」', u: 'https://ko.wikipedia.org/wiki/%EB%8C%80%EC%A4%91%EB%AA%A9%EC%9A%95%ED%83%95', c: WIKI },
  wkJjim: { t: 'Wikipedia "Jjimjilbang"', u: 'https://en.wikipedia.org/wiki/Jjimjilbang', c: WIKI },
  wkHanok: { t: 'Wikipedia "Hanok"', u: 'https://en.wikipedia.org/wiki/Hanok', c: WIKI },
  wkIzba: { t: 'Wikipedia "Izba"', u: 'https://en.wikipedia.org/wiki/Izba', c: WIKI },
  wkGang: { t: '위키백과 「경복궁 강녕전」', u: 'https://ko.wikipedia.org/wiki/%EA%B0%95%EB%85%95%EC%A0%84', c: WIKI },
  royal: { t: '국가유산청 궁능유적본부 경복궁 누리집', u: 'https://royal.khs.go.kr/', c: '공공누리 · 유형 확인 전' },
  wkStews: { t: 'Wikipedia "Public bathing" (중세 유럽)', u: 'https://en.wikipedia.org/wiki/Public_bathing', c: WIKI },
  wkItaly: { t: '위키백과 「이태리타월」', u: 'https://ko.wikipedia.org/wiki/%EC%9D%B4%ED%83%9C%EB%A6%AC%ED%83%80%EC%9B%94', c: WIKI },
  wkHuaqing: { t: 'Wikipedia "Huaqing Pool"', u: 'https://en.wikipedia.org/wiki/Huaqing_Pool', c: WIKI },
  wkCember: { t: 'Wikipedia "Çemberlitaş Hamam"', u: 'https://en.wikipedia.org/wiki/%C3%87emberlita%C5%9F_Hamam%C4%B1', c: WIKI },
  wkMosque: { t: 'Wikipedia "Mosque" (건축 갈래)', u: 'https://en.wikipedia.org/wiki/Mosque', c: WIKI },
  wkWall: { t: 'Wikipedia "Great Wall of China" (우주에서 보이나)', u: 'https://en.wikipedia.org/wiki/Great_Wall_of_China', c: WIKI },
  wkWindcatcher: { t: 'Wikipedia "Windcatcher"', u: 'https://en.wikipedia.org/wiki/Windcatcher', c: WIKI },
  wkCourt: { t: 'Wikipedia "Courtyard house"', u: 'https://en.wikipedia.org/wiki/Courtyard_house', c: WIKI },
  wkSulfur: { t: 'Wikipedia "Balneotherapy"', u: 'https://en.wikipedia.org/wiki/Balneotherapy', c: WIKI }
};

/* 기술 표제어 */
const TECHS = [
  {
    id: 'ondol', ko: '온돌', local: '구들', en: 'Ondol (Korean floor heating)', old: '구들 · 방구들',
    t1: '난방', t2: '바닥 밑 불길', region: '동아시아', place: '한반도 · 만주 남부', y: -300,
    era: 'ㄱ자 쪽구들(방 한쪽만 데움)은 기원전 300년 무렵 초기 철기 유적부터(수원 서둔동 등 · 만주 동부 · 연해주에 몰림) · 고구려가 이음 · 방 전체 온구들은 고려 말 ~ 조선 초 절터에 처음 → 16~17세기 양반집 → 그 뒤 백성 집',
    climate: '겨울 추운 땅(대륙 기후)', strength: '관찰됨',
    solves: '겨울 방바닥 데우기 · 밥 짓는 불의 남은 열 쓰기',
    principle: ['아궁이에서 땐 불길이 방바닥 밑 고래(불길)를 지나 구들장(얇은 돌판)을 데움', '구들장 위 흙 · 기름종이 바닥이 열을 오래 품어 밤새 따뜻함', '고래 끝 개자리에서 연기가 쉬었다가 굴뚝으로 나감'],
    other: '하이포코스트(로마) · 글로리아(카스티야) · 불 데운 침상(이웃 땅 북쪽) · 페치카 위 잠자리',
    usedIn: ['hanok', 'gangnyeong', 'jjimjil', 'onyang'], fuel: '나무 · 솔가지 · 짚 · 잎 → 지금은 기름 · 가스 보일러 물관(물 온돌)',
    risk: '연기(일산화탄소) 새어 듦 · 아궁이 불', cool: '여름엔 대청 마루(바람길)와 짝',
    history: [['옛 생각', '온돌은 처음부터 방 전체를 데움'], ['새 근거', '옛 유적은 방 한쪽 벽을 따라 고래를 낸 쪽구들 · 고려까지도 온구들 없음'], ['지금', '쪽구들 → 온구들(고려 말 ~ 조선 초 절터) → 양반집 → 백성 집 차례로 봄 · 처음 생긴 곳은 확실하지 않음']],
    myths: [], links: ['조리기구 · 식기 도감(아궁이 · 솥)', '기후 · 날씨 · 바다 도감(추운 땅)', '재난 대처 길잡이(연기 · 불)'],
    src: ['encyOndol', 'encyOndolC', 'wkOndol'], words: '바닥 데우는 옛 난방 구들장 고래 아궁이 방바닥 난방 floor heating',
    events: [[-300, null, '쪽구들 유적(수원 서둔동 등 · 대략)'], [2018, 4, '「온돌문화」 국가무형유산 지정(4월 30일 · 보유자 없음)']], sec: 'ondol'
  },
  {
    id: 'hypocaust', ko: '하이포코스트', local: 'hypocaustum', en: 'Hypocaust', old: '「밑에서 데움」 뜻의 그리스 · 라틴 낱말',
    t1: '난방', t2: '바닥 밑 불길', region: '유럽', place: '로마 세계(이탈리아 · 서유럽 · 북아프리카 · 브리타니아)', y: -80,
    era: '기원전 1세기 무렵부터 로마 욕장 · 큰 집에 퍼짐 · 서로마가 무너진 뒤 줄어듦', climate: '지중해 · 서늘한 바닷가 기후까지', strength: '관찰됨',
    solves: '욕장 뜨거운 방 · 큰 집 방바닥과 벽 데우기',
    principle: ['바깥 아궁이(프라이푸르니움)의 더운 공기가 벽돌 기둥(필라이) 사이 빈 칸을 지남', '기둥이 받친 두꺼운 바닥(서스펜수라)이 데워짐', '벽 속 네모 관(투불리)으로 더운 공기가 올라가 벽도 데움'],
    other: '온돌(한반도) · 글로리아(카스티야) · 하맘 바닥 밑 난방(이슬람 세계)',
    usedIn: ['caracalla', 'hammam'], fuel: '나무 · 숯', risk: '바닥이 너무 뜨거워 나무 신을 신었다는 기록(확인 전) · 연기 · 불',
    cool: '찬물 방(프리기다리움)과 한 짝',
    history: [['옛 생각', '세르기우스 오라타(기원전 95~90년 무렵)가 처음 만듦'], ['새 근거', '플리니우스 · 발레리우스가 오라타에게 돌린 것은 「매달린 욕조(balineae pensiles)」 — 이것이 바닥 난방인지는 학설 갈림'], ['지금', '비트루비우스 5권 10장 2절이 띄운 바닥을 적음 · 처음 만든 사람은 확인 전']],
    myths: ['medievalbath'], links: ['기후 · 날씨 · 바다 도감(지중해 기후)'], src: ['wkHypo', 'vitru'],
    words: '로마 바닥 난방 기둥 벽돌 더운 공기 hypocaust', events: [], sec: 'hypocaust'
  },
  {
    id: 'gloria', ko: '글로리아', local: 'gloria', en: 'Gloria (Castilian floor heating)', old: '—',
    t1: '난방', t2: '바닥 밑 불길', region: '유럽', place: '스페인 내륙 메세타(카스티야 · 레온)', y: 1000,
    era: '중세 카스티야부터 · 카스티야 · 레온 시골에서 지금도 일부 씀', climate: '겨울 춥고 건조한 내륙 고원', strength: '학설',
    solves: '나무가 귀한 고원에서 적은 땔감으로 방바닥 데우기',
    principle: ['집 바깥이나 부엌 쪽 아궁이에 짚 · 마른 잎 · 솔방울처럼 천천히 타는 것을 넣음', '바닥 밑 땅굴 같은 불길로 연기와 열이 지나며 바닥을 데움', '불을 세게 내지 않고 오래 뜸 들이듯 태움'],
    other: '하이포코스트(로마)에서 이어졌다는 풀이 · 온돌(한반도)과 원리가 닮음',
    usedIn: [], fuel: '짚 · 마른 잎 · 잔가지 · 솔잎 · 솔방울', risk: '연기 · 바닥 밑 불', cool: '두꺼운 흙벽',
    history: [['옛 생각', '로마 하이포코스트가 그대로 이어짐'], ['새 근거', '이슬람 시기 · 중세 기록과 견줌이 더 필요함'], ['지금', '「로마에서 이음」은 학설 · 확인 전']],
    myths: [], links: ['땅 · 돌 도감(흙벽)'], src: ['wkGloria'], words: '스페인 카스티야 바닥 난방 짚 잎 솔방울 gloria', events: [], sec: 'gloria'
  },
  {
    id: 'pechka', ko: '페치카', local: 'печь (페치)', en: 'Russian stove', old: '러시아 화덕 · 큰 난로',
    t1: '난방', t2: '큰 난로', region: '북유럽 · 러시아', place: '동유럽 · 러시아 · 우크라이나 · 벨라루스', y: 1500,
    era: '동슬라브 난로는 8~13세기부터(연기 구멍 없음) · 연기 빼는 장치는 15~16세기 무렵 · 지금 꼴은 18세기 초 · 굴뚝 없는 「검은 집」은 19세기까지 많음', climate: '긴 겨울 · 아주 추운 대륙 기후', strength: '학설',
    solves: '긴 겨울 집 전체 데우기 · 밥 · 빵 굽기 · 위에서 잠자기',
    principle: ['두꺼운 벽돌 · 흙 덩이 안 화실에서 불을 세게 땜', '굽은 연기길을 지나며 덩이가 열을 품고 하루 넘게 천천히 내놓음', '화덕 위 넓은 자리가 겨울 잠자리'],
    other: '온돌 위 잠자리(한반도) · 타일 난로(중부 유럽) · 벽난로(서유럽)',
    usedIn: ['izba', 'banya'], fuel: '나무(자작나무 등)', risk: '불 · 연기(옛 굴뚝 없는 집)', cool: '—',
    history: [['옛 생각', '러시아 화덕은 아주 옛날부터 같은 꼴'], ['새 근거', '옛 난로는 연기 구멍이 없음 · 연기 빼는 장치는 15~16세기'], ['지금', '흔히 아는 꼴은 18세기 초에 자리 잡음']],
    myths: [], links: ['조리기구 · 식기 도감(화덕 · 빵 굽기)'], src: ['wkStove', 'ruStove'], words: '러시아 난로 큰 난로 페치카 벽돌 난로 잠자리 pechka', events: [], sec: 'pechka'
  },
  {
    id: 'fireplace', ko: '벽난로', local: 'fireplace · cheminée', en: 'Fireplace', old: '—',
    t1: '난방', t2: '벽난로', region: '유럽', place: '서유럽에서 세계로', y: 1150,
    era: '벽에 붙인 굴뚝 난로는 12세기 무렵 유럽 성 · 큰 집에 나타남(확인 전)', climate: '서늘한 바닷가 · 대륙 기후', strength: '학설',
    solves: '방 가운데 화덕 연기를 벽 굴뚝으로 빼면서 방 데우기',
    principle: ['벽에 판 화로 자리에서 불을 땜', '연기는 굴뚝으로 빠지고 방은 불의 복사열로 데워짐', '굴뚝으로 더운 공기가 많이 빠져 열 효율은 낮음'],
    other: '가운데 화덕(이전 꼴) · 페치카 · 타일 난로(열을 품는 꼴)',
    usedIn: [], fuel: '나무 · 석탄', risk: '굴뚝 불(그을음) · 일산화탄소', cool: '—',
    history: [['옛 생각', '로마 때부터 굴뚝 벽난로가 있었음'], ['새 근거', '로마 집은 화로 · 바닥 난방 위주'], ['지금', '굴뚝 벽난로는 중세 유럽에서 퍼짐(때는 학설)']],
    myths: [], links: ['재난 대처 길잡이(불)'], src: ['wkFire', 'wkChim'], words: '벽난로 굴뚝 서양 난로 fireplace chimney', events: [], sec: 'fireplace'
  },
  {
    id: 'hearth', ko: '집 가운데 화덕', local: 'central hearth · 이로리(일본)', en: 'Central hearth', old: '화덕 · 노(爐)',
    t1: '난방', t2: '가운데 화덕', region: '북유럽 · 러시아', place: '세계 곳곳(움집 · 긴 집 · 천막)', y: -8000,
    era: '선사 움집부터 · 굴뚝이 퍼지기 전까지 많은 땅에서 기본', climate: '거의 모든 기후', strength: '관찰됨',
    solves: '한 불로 데우기 · 밥 짓기 · 밝히기 · 지붕 벌레 쫓기',
    principle: ['집 가운데 바닥에 돌을 둘러 불을 땜', '연기는 지붕 연기 구멍이나 틈으로 천천히 빠짐', '방 안에 연기가 머물러 숨길 병이 많았다는 기록'],
    other: '이로리(일본) · 게르 가운데 난로(초원) · 벽난로(뒤 꼴)',
    usedIn: ['longhouse'], fuel: '나무 · 이탄 · 마른 똥', risk: '집 안 연기 — 지금도 땔감 연기가 큰 건강 문제(WHO)', cool: '—',
    history: [['옛 생각', '연기는 그저 불편함'], ['새 근거', '집 안 땔감 연기가 숨길 병과 이어진다는 보건 자료'], ['지금', '집 안 연기는 세계 보건 문제로 다룸(WHO)']],
    myths: [], links: ['재난 대처 길잡이(연기)'], src: ['wkLong', 'whoHAP'], words: '화덕 연기 구멍 움집 긴 집 바이킹 이로리 hearth', events: [], sec: 'hearth'
  },
  {
    id: 'kotatsu', ko: '고타쓰', local: '炬燵 (こたつ)', en: 'Kotatsu', old: '호리고타쓰 · 오키고타쓰',
    t1: '난방', t2: '상 밑 열', region: '동아시아', place: '일본', y: 1350,
    era: '14세기 무렵 이로리 위에 틀을 얹은 꼴로 시작했다는 풀이 · 지금은 전기 고타쓰', climate: '겨울 습하고 서늘한 바닷가 기후', strength: '학설',
    solves: '집 전체를 못 데우는 나무집에서 사람 몸 둘레만 데우기',
    principle: ['낮은 상 밑에 열원(숯 → 전기 히터)을 둠', '상 위에 두꺼운 이불을 덮어 열을 가둠', '다리를 넣어 몸 아래쪽부터 데움'],
    other: '화로(한반도) · 브라세로(스페인 상 밑 화로)',
    usedIn: [], fuel: '숯 → 전기', risk: '숯 고타쓰의 일산화탄소 · 화상 · 불', cool: '—',
    history: [['옛 생각', '고타쓰는 전기 기구'], ['새 근거', '숯 · 이로리를 쓰던 옛 꼴이 먼저'], ['지금', '전기 꼴이 20세기에 퍼짐']],
    myths: [], links: ['조리기구 · 식기 도감(화로)', '가구 · 살림 기구'], src: ['wkKota'], words: '고타쓰 이불 상 일본 난방 탁자 kotatsu', events: [], sec: 'kotatsu'
  },
  {
    id: 'steam', ko: '달군 돌에 물 붓기', local: '로일리(핀란드) · 파르(러시아)', en: 'Steam from heated stones', old: '—',
    t1: '물 다루기', t2: '증기 내기', region: '북유럽 · 러시아', place: '북유럽 · 러시아 · 초원 · 메소아메리카 · 북아메리카', y: -450,
    era: '초원 사람들이 달군 돌로 증기를 냈다는 기록(기원전 5세기 헤로도토스) · 땅마다 따로 생김', climate: '추운 땅 · 더운 땅 모두', strength: '관찰됨',
    solves: '물을 적게 쓰고 땀을 내 몸 씻기 · 데우기',
    principle: ['작은 방 안 화덕 위에 돌을 쌓아 달굼', '국자로 물을 부어 뜨거운 증기를 냄', '뜨거운 공기는 위로 올라 높은 단일수록 더 뜨거움'],
    other: '반야 · 사우나 · 테마스칼 · 땀 집(북아메리카) · 하맘(물을 데워 증기)',
    usedIn: ['banya', 'temazcal', 'jjimjil'], fuel: '나무', risk: '데임 · 숨 막힘 · 탈수', cool: '찬물 · 눈 · 강에 몸 담그기와 짝',
    history: [['옛 생각', '사우나는 한 나라에서 퍼짐'], ['새 근거', '돌 증기 목욕은 여러 땅에서 따로 나타남'], ['지금', '한 곳에서 퍼졌다는 말은 근거 약함']],
    myths: ['sulfur'], links: ['건강 · 몸 일은 의사와 상의'], src: ['wkSauna', 'herod'], words: '증기 목욕 사우나 돌 물 붓기 땀 steam sauna', events: [], sec: 'steam'
  },
  {
    id: 'aqueduct', ko: '물길로 욕장 물 대기', local: 'aquaeductus', en: 'Aqueduct supply for baths', old: '수도교',
    t1: '물 다루기', t2: '물 대기', region: '유럽', place: '로마 세계', y: -312,
    era: '로마 첫 물길은 기원전 312년(아피아 물길) · 큰 욕장마다 물길 · 저수조를 둠', climate: '—', strength: '관찰됨',
    solves: '먼 산의 물을 도시 욕장까지 쉬지 않고 흘려 보내기',
    principle: ['아주 완만한 기울기로 물이 저절로 흐르게 길을 냄', '골짜기는 아치 다리로 건넘 · 대부분은 땅속 물길', '욕장 옆 저수조에 모았다가 아궁이 옆 물통에서 데움'],
    other: '하맘 물 데우는 솥 · 우물 · 빗물 받기(물이 모자란 땅)',
    usedIn: ['caracalla'], fuel: '— (물 흐름은 기울기)', risk: '납 관 · 물 오염(확인 전)', cool: '—',
    history: [['옛 생각', '로마 물길은 거의 다 아치 다리'], ['새 근거', '길 대부분은 땅속 물길'], ['지금', '아치 다리는 골짜기 건너는 몇 곳뿐']],
    myths: [], links: ['물 갈래(저수지 · 물 나르는 다리)'], src: ['wkAque'], words: '수도교 물길 아치 로마 물 저장 aqueduct', events: [[-312, null, '로마 아피아 물길 놓음']], sec: 'aqueduct'
  }
];

/* 건물 표제어 */
const BUILDINGS = [
  {
    id: 'hammam', ko: '하맘', local: 'حمّام · hamam', en: 'Hammam (Islamic bathhouse)', old: '튀르크 목욕탕',
    u1: '목욕', u2: '하맘', tags: ['종교(의례 씻기와 이어짐)'], form: '갈래 꼴', region: '서아시아 · 북아프리카', place: '서아시아 · 북아프리카 · 튀르키예 · 발칸', y: 700,
    era: '7~8세기 이슬람 세계에서 로마 · 비잔틴 욕장을 이어 지음(우마이야 왕조 사막 성의 욕장이 이른 보기) · 지금도 씀', climate: '덥고 건조한 땅 · 지중해 기후', strength: '관찰됨',
    remain: ['확인됨', '많은 곳이 남아 지금도 씀(옛 하맘 · 새 하맘)'], restore: ['고쳐 지음', '곳마다 다름'],
    material: ['돌', '구운 벽돌', '대리석'], structure: ['돔', '아치'], heat: '바닥 밑 불길(하이포코스트를 이음) · 물 데우는 솥', cool: '두꺼운 벽 · 돔', water: '물길 · 우물 · 물 저장',
    size: '곳마다 다름', nowUse: '그대로 씀 · 관광', builder: '나라 · 기부(와크프) · 공동체', cost: '확인 전',
    rebuild: '없음', risk: '데임 · 미끄러짐', roof: '돔', mat0: '돌',
    plan: 'hammam', sec: 'hammam',
    rooms: '탈의 · 쉬는 방 → 미지근한 방 → 뜨거운 방(가운데 배꼽 돌) · 그 뒤 아궁이 · 물 솥',
    history: [['옛 생각', '하맘은 이슬람이 새로 만든 꼴'], ['새 근거', '로마 · 비잔틴 욕장의 방 차례(찬 · 미지근 · 뜨거움)를 이음'], ['지금', '찬물 탕을 줄이고 증기 · 씻기 위주로 바뀐 꼴로 봄']],
    myths: ['turkishname'], techs: ['hypocaust', 'steam'], links: ['동서고금 신 · 요괴 도감 아님 — 종교 건물 갈래(믿는 사람의 말 · 학계의 말 나란히)'],
    src: ['wkHammam', 'unAmra', 'wkCember'], words: '튀르키예 목욕 증기 목욕탕 하맘 터키탕 hammam turkish bath',
    events: [[1584, null, '이스탄불 체메를리타시 하맘 지음(설계는 미마르 시난 쪽으로 전해짐 · 학설)']]
  },
  {
    id: 'greatbath', ko: '모헨조다로 큰 욕장', local: 'موئن جو دڙو (모엔조다로)', en: 'Great Bath, Mohenjo-daro', old: '—',
    u1: '목욕', u2: '큰 욕장', tags: ['종교(의례설)'], form: '낱 건물', region: '남아시아', place: '인더스강 · 지금 파키스탄 신드', y: -2500,
    era: '기원전 3천 년기(인더스 문명 전성기)', climate: '덥고 건조한 강가', strength: '학설',
    remain: ['확인됨', '터 · 벽돌 못이 남음(발굴 1920년대)'], restore: ['원래대로', '발굴 뒤 지킴 공사 · 다시 쌓지 않음'],
    material: ['구운 벽돌', '석고 회반죽', '역청(검은 기름 흙)'], structure: ['쌓기'], heat: '없음', cool: '물', water: '우물 · 하수(도시 하수 길과 이어짐)',
    size: '못 약 12 × 7 m · 깊이 약 2.4 m(자료에 따라 약 14.5 × 7 m)', nowUse: '유적 · 관광', builder: '도시 공동체(누가 다스렸는지는 모름)', cost: '모름',
    rebuild: '없음', risk: '유적 훼손(염분 · 물)', roof: '모름', mat0: '구운 벽돌',
    plan: 'greatbath', sec: 'greatbath',
    rooms: '가운데 못 · 양 끝 내려가는 계단 · 둘레 기둥 복도와 작은 방(쓰임 짐작)',
    history: [['옛 생각', '도시 사람 모두의 목욕탕'], ['새 근거', '방 둘레 · 계단 꼴이 의례를 떠올리게 함'], ['지금', '씻기 · 의례 두 학설 나란히 — 쓰임 학설 갈림']],
    myths: [], techs: ['aqueduct'], links: ['태초부터 지도(인더스 유적 점)'], src: ['wkBath', 'unMoen'],
    words: '인더스 모헨조다로 큰 욕장 목욕 의례 great bath', events: [[-2500, null, '큰 욕장 지음(대략)'], [1980, null, '모헨조다로 세계유산 지정']]
  },
  {
    id: 'banya', ko: '반야', local: 'баня', en: 'Banya (Russian steam bath)', old: '목욕 집',
    u1: '목욕', u2: '증기 목욕', tags: ['사는 집(집 옆 딴채)'], form: '갈래 꼴', region: '북유럽 · 러시아', place: '러시아 · 우크라이나 · 벨라루스 · 북유럽', y: 1100,
    era: '12세기 초 옛 연대기에 노브고로드 둘레 나무 목욕 집이 나옴(자작 가지 · 찬물) · 마을 집마다 딴채로 지음 · 지금도 씀', climate: '긴 겨울 · 추운 대륙 기후', strength: '관찰됨',
    remain: ['확인됨', '옛 꼴 · 새 꼴 모두 많음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['나무'], structure: ['짜기'], heat: '큰 난로(돌을 얹은 화덕)', cool: '찬물 · 눈 · 강', water: '강 · 우물',
    size: '작은 딴채(방 둘~셋)', nowUse: '그대로 씀', builder: '집 · 마을', cost: '확인 전',
    rebuild: '없음', risk: '불(나무 집) · 데임', roof: '박공', mat0: '나무',
    plan: 'banya', sec: 'steam',
    rooms: '바깥 문 → 탈의 방 → 씻는 방 → 땀 내는 방(돌 화덕 · 높은 단)',
    history: [['옛 생각', '반야는 씻는 곳일 뿐'], ['새 근거', '아이 낳기 · 병 다스림 · 의례 자리로도 썼다는 기록'], ['지금', '아이 낳는 곳으로 썼다는 말은 확인 전']],
    myths: [], techs: ['steam', 'pechka'], links: ['기후 · 날씨 · 바다 도감(추운 땅)'], src: ['wkBanya', 'chronicle'],
    words: '러시아 증기 목욕 반야 사우나 자작나무 banya', events: []
  },
  {
    id: 'temazcal', ko: '테마스칼', local: 'temazcalli (나와틀 말)', en: 'Temazcal', old: '「열의 집」 뜻',
    u1: '목욕', u2: '증기 목욕', tags: ['종교(의례)'], form: '갈래 꼴', region: '메소아메리카', place: '멕시코 · 과테말라 · 마야 · 아스텍 땅', y: 600,
    era: '스페인 사람이 오기 전부터 · 마야 옛 도시 피에드라스 네그라스에 고전기 증기욕 터 여럿(수는 확인 전) · 지금도 씀', climate: '더운 땅 · 고원', strength: '관찰됨',
    remain: ['확인됨', '옛 터 · 지금 쓰는 곳 모두 있음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['돌', '말린 벽돌'], structure: ['돔', '쌓기'], heat: '바깥 불 칸이 돌벽을 데움', cool: '—', water: '물 붓기(증기)',
    size: '사람 몇이 들어가는 작은 둥근 방', nowUse: '그대로 씀 · 관광', builder: '공동체', cost: '확인 전',
    rebuild: '없음', risk: '데임 · 숨 막힘', roof: '돔', mat0: '돌',
    plan: 'temazcal', sec: 'temazcal',
    rooms: '낮은 문 · 둥근 방 · 벽에 붙은 불 칸',
    history: [['옛 생각', '스페인 사람들은 이를 막으려 함(풍기 · 종교 까닭)'], ['새 근거', '아이 낳은 뒤 몸조리 · 의례에 쓴 기록'], ['지금', '전통 의례와 관광 증기욕 둘로 씀']],
    myths: [], techs: ['steam'], links: ['종교 건물 갈래(믿는 사람의 말 · 학계의 말)'], src: ['wkTemaz'],
    words: '멕시코 마야 아스텍 증기 목욕 테마스칼 temazcal', events: []
  },
  {
    id: 'onyang', ko: '온양 온천 행궁', local: '온양행궁(溫陽行宮)', en: 'Onyang Hot Spring Detached Palace', old: '온궁(溫宮)',
    u1: '목욕', u2: '온천 행궁', tags: ['다스림(행궁)'], form: '낱 건물', region: '동아시아', place: '충청남도 아산 온양', y: 1433,
    era: '1433년 세종 때 지음 · 임진 · 정유 전쟁에 무너지고 1665년 현종이 다시 지음 · 세종 · 세조 · 현종 · 숙종 · 영조와 사도세자가 머묾 · 1900년대 초 사라짐', climate: '온대 계절풍', strength: '관찰됨',
    remain: ['없음', '행궁 건물은 사라짐 · 영괴대(충남 문화유산자료 · 번호 확인 전) · 신정비 같은 돌 기념물이 남음'], restore: ['그림 · 모형만', '옛 배치 그림(온양별궁전도)이 남음'],
    material: ['나무', '돌'], structure: ['짜기'], heat: '바닥 밑 불길(온돌 방)', cool: '대청 마루', water: '온천',
    size: '확인 전', nowUse: '터 — 1967년 관광 호텔이 들어섬', builder: '나라', cost: '확인 전',
    rebuild: '없음', risk: '—', roof: '팔작 · 기와', mat0: '나무',
    plan: 'onyang', sec: 'hotspring',
    rooms: '왕이 머문 전각 · 온천 탕실 · 신하 머무는 곳 · 담장(옛 배치 그림 대조 전)',
    history: [['옛 생각', '행궁은 놀러 간 곳'], ['새 근거', '눈병 · 피부병을 다스리러 갔다는 실록 기록'], ['지금', '옛 기록은 기록으로만 · 효능 단정 없음']],
    myths: ['nobath', 'huaqing'], techs: ['ondol'], links: ['고을 지도(아산)', '궁정 예법 사전(행차)'], src: ['wkOnyang', 'segyeOnyang', 'encyOnyang'],
    words: '온양 온천 행궁 조선 왕 온천 아산 hot spring palace', events: [[1433, 1, '온양 행궁 다 지음'], [1464, null, '세조 머묾 · 신정 솟음'], [1665, null, '현종 다시 지음'], [1750, null, '영조 머묾'], [1760, null, '사도세자 머묾 · 활 쏜 자리'], [1795, null, '정조가 영괴대 세움(사도세자 기림 · 정조는 오지 않음)'], [1967, null, '행궁 터에 관광 호텔']]
  },
  {
    id: 'caracalla', ko: '카라칼라 욕장', local: 'Thermae Antoninianae', en: 'Baths of Caracalla', old: '안토니누스 욕장',
    u1: '목욕', u2: '공중 목욕탕', tags: ['모임(도서관 · 운동장 겹)'], form: '낱 건물', region: '유럽', place: '이탈리아 로마', y: 212,
    era: '212년(또는 211년) 짓기 시작 · 216년 열음 · 바깥 구역은 235년 무렵 마침 · 6세기 물길이 끊겨 멈춤 · 지금은 폐허 · 공연장으로도 씀', climate: '지중해 기후', strength: '관찰됨',
    remain: ['확인됨', '큰 벽 · 아치 · 바닥 모자이크 일부 남음'], restore: ['원래대로', '무너진 채 지킴 · 일부 바닥 옮겨 지킴'],
    material: ['구운 벽돌', '로마 콘크리트', '대리석'], structure: ['아치', '돔', '쌓기'], heat: '바닥 밑 불길(하이포코스트) · 벽 속 관', cool: '찬물 방 · 큰 수영 못', water: '물길(전용 물길) · 저수조 · 하수',
    size: '바깥 구역 약 330 m 네모 · 큰 건물 약 214 × 110 m(확인 전)', nowUse: '폐허 · 관광 · 여름 공연', builder: '황제 · 나라 일꾼', cost: '모름',
    rebuild: '없음', risk: '무너짐(유적)', roof: '돔 · 둥근 천장(사라짐)', mat0: '구운 벽돌',
    plan: 'caracalla', sec: 'hypocaust',
    rooms: '큰 수영 못 → 찬물 방 → 미지근한 방 → 뜨거운 방(둥근 돔) · 양옆 운동장 · 도서관',
    history: [['옛 생각', '욕장은 씻는 곳'], ['새 근거', '운동 · 책 읽기 · 만남이 한데 있음'], ['지금', '도시 모임 시설로 봄']],
    myths: ['medievalbath'], techs: ['hypocaust', 'aqueduct'], links: ['물가 대비 도감(그때 값)', '크기도감(넓이 자)'], src: ['wkCara'],
    words: '로마 목욕탕 욕장 로마욕장 카라칼라 테르마이 baths of caracalla thermae', events: [[212, null, '짓기 시작'], [216, null, '열음'], [235, null, '바깥 구역 마침(대략)']]
  },
  {
    id: 'pubbath', ko: '대중목욕탕', local: '목욕탕 · 공중목욕탕', en: 'Korean public bathhouse (mogyoktang)', old: '공중욕장',
    u1: '목욕', u2: '공중 목욕탕', tags: [], form: '갈래 꼴', region: '동아시아', place: '한국', y: 1921,
    era: '1921년 무렵 평양 부가 직접 연 공중목욕탕을 첫 곳으로 꼽음(그 앞에 1907년 YMCA 회원 목욕탕 · 1923년 인천 바닷물 조탕) · 서울은 1925년 · 1970~90년대 동네마다 · 지금은 줄어듦', climate: '온대 계절풍', strength: '관찰됨',
    remain: ['확인됨', '지금 쓰는 곳 많음 · 닫는 곳 늘어남'], restore: ['해당 없음', '갈래 꼴'],
    material: ['콘크리트', '타일'], structure: ['틀 + 채움'], heat: '보일러(기름 · 가스) · 물 데움', cool: '—', water: '상수도 · 지하수 · 하수',
    size: '동네 건물 한두 층', nowUse: '그대로 씀 · 다른 쓰임(문 닫은 뒤)', builder: '가게 주인', cost: '확인 전',
    rebuild: '없음', risk: '미끄러짐 · 데임 · 레지오넬라 같은 물 관리', roof: '평지붕', mat0: '콘크리트',
    plan: 'pubbath', sec: 'pubbath',
    rooms: '계산대 → 남 · 여 탈의실 → 욕실(온탕 · 열탕 · 냉탕 · 씻는 자리 · 때 미는 자리) · 뒤 보일러실',
    history: [['옛 생각', '우리나라엔 공중 목욕이 근대에 처음 들어옴'], ['새 근거', '옛 절의 큰 목욕 시설 · 왕실 온천 행차 기록'], ['지금', '「옛 목욕 문화가 없었다」는 틀림']],
    myths: ['nobath', 'italytowel'], techs: [], links: ['고을 지도(동네 목욕탕)', '매장 공사비(지금 공사)'], src: ['encyPub', 'wkPubKo', 'ktItaly'],
    words: '목욕탕 대중탕 동네 목욕탕 때밀이 public bath', events: [[1907, null, 'YMCA 회원 목욕탕'], [1921, null, '평양 공중목욕탕(첫 곳으로 꼽음 · 대략)'], [1925, null, '서울 첫 공중목욕탕'], [1962, null, '이태리타월 특허(부산)']]
  },
  {
    id: 'jjimjil', ko: '찜질방', local: '찜질방', en: 'Jjimjilbang', old: '한증막(옛 꼴)',
    u1: '목욕', u2: '찜질방', tags: ['모임(쉼터 · 밤 지냄)'], form: '갈래 꼴', region: '동아시아', place: '한국', y: 1995,
    era: '1990년대 초 생겨 1993년 무렵 새 업종이 됨 · 옛 한증막(돌 · 흙 가마에 불 때 땀 내기)을 이음', climate: '온대 계절풍', strength: '관찰됨',
    remain: ['확인됨', '지금 많음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['콘크리트', '황토', '돌'], structure: ['돔', '틀 + 채움'], heat: '불가마(장작) · 바닥 난방 · 전기', cool: '얼음방', water: '상수도 · 목욕탕',
    size: '큰 건물 여러 층', nowUse: '그대로 씀', builder: '가게 주인', cost: '확인 전',
    rebuild: '없음', risk: '데임 · 탈수 · 불', roof: '평지붕', mat0: '콘크리트',
    plan: 'jjimjil', sec: 'jjimjil',
    rooms: '계산대 → 남 · 여 목욕탕 → 찜질복 → 큰 쉼 마루 · 불가마 · 소금방 · 얼음방 · 먹는 곳',
    history: [['옛 생각', '찜질방은 1990년대 새 것'], ['새 근거', '옛 한증막 · 불가마 땀 내기를 이음'], ['지금', '목욕 + 쉼 + 밤 지냄이 한데 묶인 꼴']],
    myths: ['sulfur'], techs: ['ondol', 'steam'], links: ['매장 공사비(지금 공사)'], src: ['wkJjim'],
    words: '찜질방 불가마 한증막 사우나 황토 jjimjilbang', events: [[1993, null, '찜질방 새 업종(대략)']]
  },
  {
    id: 'hanok', ko: '온돌 한옥', local: '한옥(온돌방 · 대청)', en: 'Hanok with ondol rooms', old: '살림집',
    u1: '사는 집', u2: '나무 짜기 집', tags: [], form: '갈래 꼴', region: '동아시아', place: '한반도', y: 1400,
    era: '조선 때 온돌방 + 대청 마루 꼴이 널리 퍼짐 · 지금도 지음', climate: '온대 계절풍(덥고 추움)', strength: '관찰됨',
    remain: ['확인됨', '옛집 · 새 한옥 많음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['나무', '흙', '돌', '기와 · 짚'], structure: ['짜기'], heat: '바닥 밑 불길(온돌)', cool: '대청 마루 · 바람길 · 처마 그늘', water: '우물',
    size: '집마다 다름(칸으로 셈)', nowUse: '그대로 씀 · 관광 · 숙소', builder: '목수 · 집주인', cost: '확인 전',
    rebuild: '있음 — 옛집 다시 짓기 · 고쳐 짓기 보고 많음(세 값: 확인 전)', risk: '불(나무 집) · 연기', roof: '팔작 · 맞배 · 기와 · 짚', mat0: '나무',
    plan: 'hanok', sec: 'ondol',
    rooms: '부엌(아궁이 · 솥) → 안방(온돌) → 대청(마루) → 건넌방(온돌)',
    history: [['옛 생각', '온돌만 있는 집'], ['새 근거', '더위엔 마루 · 추위엔 온돌 — 둘을 한 집에'], ['지금', '난방 + 식힘을 함께 다룬 꼴로 봄']],
    myths: [], techs: ['ondol'], links: ['수납 모듈 짜기(붙박이 수납)', '거대 블록 설계(본보기 집)'], src: ['wkHanok', 'encyOndol'],
    words: '한옥 온돌방 대청 마루 기와집 초가 hanok', events: []
  },
  {
    id: 'longhouse', ko: '가운데 화덕 긴 집', local: 'langhús', en: 'Viking-age longhouse', old: '긴 집',
    u1: '사는 집', u2: '긴 집', tags: ['일터(가축 칸)'], form: '갈래 꼴', region: '북유럽 · 러시아', place: '스칸디나비아 · 아이슬란드 · 북해 둘레', y: 800,
    era: '8~11세기(바이킹 시대) · 그보다 앞선 긴 집도 많음', climate: '서늘한 바닷가 · 추운 땅', strength: '관찰됨',
    remain: ['확인됨', '기둥 구멍 · 벽 자리 터만 남음 — 나무 · 뗏장은 사라짐'], restore: ['새로 지음', '박물관 · 실험으로 다시 지은 집 여럿'],
    material: ['나무', '뗏장(풀흙)', '돌'], structure: ['짜기'], heat: '가운데 화덕', cool: '—', water: '우물 · 냇물',
    size: '길이 20~50 m 안팎(집마다 다름)', nowUse: '터 · 다시 지은 집(박물관)', builder: '집 · 마을', cost: '모름',
    rebuild: '있음 — 다시 지어 살아 본 실험 고고학 보고(확인 전)', risk: '불 · 연기', roof: '박공(배 바닥 꼴로 휨)', mat0: '나무',
    plan: 'longhouse', sec: 'hearth',
    rooms: '긴 방 가운데 화덕 · 양옆 마루(잠 · 일) · 한쪽 끝 가축 칸',
    history: [['옛 생각', '바이킹 집은 어둡고 지저분함'], ['새 근거', '다시 지은 집에서 연기 · 빛 · 열을 재 봄'], ['지금', '연기가 지붕 나무를 지키고 벌레를 쫓았다는 풀이도 있음(학설)']],
    myths: [], techs: ['hearth'], links: ['태초부터 지도(북유럽 유적)'], src: ['wkLong'],
    words: '바이킹 긴 집 롱하우스 가운데 화덕 뗏장 longhouse', events: []
  },
  {
    id: 'izba', ko: '이즈바', local: 'изба', en: 'Izba (Russian log house)', old: '통나무 집',
    u1: '사는 집', u2: '나무 짜기 집', tags: [], form: '갈래 꼴', region: '북유럽 · 러시아', place: '러시아 · 동유럽 숲 땅', y: 1400,
    era: '중세부터 20세기까지 시골집 기본 꼴', climate: '긴 겨울 · 추운 대륙 기후', strength: '관찰됨',
    remain: ['확인됨', '옛집 · 박물관 마을에 많음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['나무(통나무)', '이끼(틈 메움)'], structure: ['짜기'], heat: '큰 난로(페치카)', cool: '—', water: '우물',
    size: '방 하나 ~ 여럿', nowUse: '그대로 씀 · 박물관', builder: '목수 · 마을', cost: '모름',
    rebuild: '없음', risk: '불(나무 집)', roof: '박공', mat0: '나무',
    plan: 'izba', sec: 'pechka',
    rooms: '문 옆 모퉁이 큰 난로 · 맞은편 모퉁이 성화 자리 · 벽 따라 긴 의자 · 천장 밑 잠 선반',
    history: [['옛 생각', '굴뚝 달린 집'], ['새 근거', '굴뚝 없는 「검은 이즈바」가 오래 남음'], ['지금', '연기 빠지는 꼴이 시대마다 다름']],
    myths: [], techs: ['pechka'], links: ['기후 · 날씨 · 바다 도감(추운 땅)'], src: ['wkIzba', 'wkStove'],
    words: '러시아 통나무집 이즈바 페치카 izba log house', events: []
  },
  {
    id: 'gangnyeong', ko: '경복궁 강녕전', local: '강녕전(康寧殿)', en: 'Gangnyeongjeon Hall, Gyeongbokgung', old: '연침',
    u1: '다스림', u2: '궁궐', tags: ['사는 집(왕의 잠자는 전각)'], form: '낱 건물', region: '동아시아', place: '서울 경복궁', y: 1395,
    era: '1395년 지음 · 1433 고쳐 지음 · 1553 불탐 · 1554 다시 지음 · 1592 불탐 · 1865~1867 다시 지음 · 1920 헐어 창덕궁 내전 짓는 데 씀 · 1994년 12월 다시 지음', climate: '온대 계절풍', strength: '관찰됨',
    remain: ['확인됨', '지금 건물은 다시 지은 것'], restore: ['새로 지음', '1920년 헐린 뒤 1990~95년 침전 권역 복원 때 옛 자리에 다시 지음'],
    material: ['나무', '돌', '기와'], structure: ['짜기'], heat: '바닥 밑 불길(온돌 · 함실 아궁이)', cool: '가운데 대청 마루', water: '—',
    size: '정면 11칸 · 옆면 5칸(확인 전)', nowUse: '관광(궁궐)', builder: '나라 · 장인', cost: '확인 전',
    rebuild: '없음', risk: '불(옛 큰불 여러 번)', roof: '팔작 · 기와(용마루 없음)', mat0: '나무',
    plan: 'gangnyeong', sec: 'palace',
    rooms: '가운데 대청 · 양쪽 온돌방(우물 정 자 꼴로 나눔 · 학설) · 둘레 툇간 · 앞 월대',
    history: [['옛 생각', '지금 건물이 옛 그대로'], ['새 근거', '헐려 다른 궁 전각을 짓는 데 옮겨 씀'], ['지금', '지금 건물은 다시 지은 것 — 복원 가름 「새로 지음」']],
    myths: [], techs: ['ondol'], links: ['궁정 예법 사전(전각 쓰임 · 동선)', '고을 지도(서울 종로)'], src: ['encyGang', 'wkGang', 'royal'],
    words: '경복궁 강녕전 왕 침전 궁궐 온돌 gyeongbokgung', events: [[1395, null, '강녕전 처음 지음'], [1553, null, '강녕전 불탐'], [1554, null, '강녕전 다시 지음'], [1592, null, '강녕전 불탐(임진 전쟁)'], [1867, null, '강녕전 다시 지음(대략)'], [1920, null, '강녕전 헐어 창덕궁 내전에 씀'], [1994, 12, '강녕전 다시 지음 마침']]
  },
  {
    id: 'sento', ko: '센토', local: '銭湯 (せんとう)', en: 'Sentō (Japanese public bath)', old: '유야(湯屋)',
    u1: '목욕', u2: '공중 목욕탕', tags: [], form: '갈래 꼴', region: '동아시아', place: '일본 도시', y: 1600,
    era: '에도 시대 도시에 넓게 퍼짐(때 · 첫 곳은 확인 전) · 지금은 줄어듦', climate: '습한 바닷가 기후', strength: '모름',
    remain: ['확인됨', '지금 쓰는 곳 있음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['나무', '타일'], structure: ['짜기', '틀 + 채움'], heat: '물 데움(솥 → 보일러)', cool: '—', water: '우물 → 상수도',
    size: '확인 전', nowUse: '그대로 씀', builder: '가게 주인', cost: '확인 전',
    rebuild: '없음', risk: '데임 · 미끄러짐', roof: '박공', mat0: '나무',
    plan: null, sec: null, rooms: '확인 전',
    history: [['옛 생각', '확인 전'], ['새 근거', '확인 전'], ['지금', '확인 전 표제어 — 이름 · 갈래 · 출처만']],
    myths: [], techs: [], links: ['대중목욕탕과 견줌'], src: ['wkSento'], words: '일본 목욕탕 센토 대중탕 sento', events: []
  },
  {
    id: 'mikveh', ko: '미크베', local: 'מקווה', en: 'Mikveh (Jewish ritual bath)', old: '—',
    u1: '목욕', u2: '의례 목욕 시설', tags: ['종교(의례)'], form: '갈래 꼴', region: '서아시아 · 북아프리카', place: '유대 공동체가 있는 곳', y: -100,
    era: '옛 유적은 기원전 1세기 무렵부터 많음(대략 · 확인 전) · 지금도 씀', climate: '—', strength: '모름',
    remain: ['확인됨', '옛 유적 · 지금 쓰는 곳 모두 있음'], restore: ['해당 없음', '갈래 꼴'],
    material: ['돌'], structure: ['쌓기'], heat: '없음', cool: '—', water: '빗물 · 샘물',
    size: '확인 전', nowUse: '그대로 씀 · 유적', builder: '공동체', cost: '확인 전',
    rebuild: '없음', risk: '—', roof: '모름', mat0: '돌',
    plan: null, sec: null, rooms: '계단으로 내려가는 못(확인 전)',
    history: [['옛 생각', '확인 전'], ['새 근거', '확인 전'], ['지금', '확인 전 표제어 — 이름 · 갈래 · 출처만']],
    myths: [], techs: [], links: ['종교 건물 갈래'], src: ['wkMikveh'], words: '유대 의례 목욕 의례목욕시설 미크베 mikveh', events: []
  },
  {
    id: 'stepwell', ko: '계단 우물', local: 'बावड़ी (바오리) · vav', en: 'Stepwell', old: '—',
    u1: '물', u2: '우물', tags: ['목욕(씻는 자리)', '종교'], form: '갈래 꼴', region: '남아시아', place: '인도 서부(구자라트 · 라자스탄)', y: 1050,
    era: '라니 키 바브(파탄)는 11세기 · 2014년 세계유산(확인 전)', climate: '건조 · 계절풍(마른 철이 김)', strength: '모름',
    remain: ['확인됨', '여럿 남음'], restore: ['고쳐 지음', '곳마다 다름'],
    material: ['돌'], structure: ['쌓기'], heat: '없음', cool: '땅속(시원함)', water: '우물 · 물 저장',
    size: '확인 전', nowUse: '관광 · 유적', builder: '나라 · 기부', cost: '확인 전',
    rebuild: '없음', risk: '떨어짐', roof: '모름', mat0: '돌',
    plan: null, sec: null, rooms: '여러 층 계단으로 물가까지 내려감',
    history: [['옛 생각', '확인 전'], ['새 근거', '확인 전'], ['지금', '확인 전 표제어 — 이름 · 갈래 · 출처만']],
    myths: [], techs: [], links: ['물 갈래(우물 · 물 저장)'], src: ['wkStepwell', 'unRani'], words: '계단 우물 바오리 바브 stepwell', events: [[2014, null, '라니 키 바브 세계유산(확인 전)']]
  }
];

/* 흔한 오해 표(7절) — 말 · 통설 · 판정 */
const MYTHS = [
  { id: 'mosque', s: '모스크는 늘 돔과 첨탑의 아랍식 건물이다', f: '나무 짜기 · 겹지붕처럼 그 땅 건축으로 지은 곳이 많음', v: '틀림', src: 'wkMosque' },
  { id: 'medievalbath', s: '중세 유럽 사람들은 목욕을 거의 안 했다', f: '도시마다 공중목욕탕이 흔했고 16세기에 빠르게 줄어듦 — 역병 · 매독 공포 · 성매매와 엮임 · 땔감 부족 등 까닭이 여럿', v: '반쯤 맞음', src: 'medBath' },
  { id: 'nobath', s: '우리나라에는 옛 목욕 문화가 없었다', f: '자주 씻었다는 옛 사신 기록 · 왕의 온천 행차가 있음', v: '틀림', src: 'wkOnyang' },
  { id: 'doctor', s: '옛 의사의 가르침 때문에 목욕을 피했다', f: '물이 몸에 병을 들인다는 생각은 큰 역병 뒤 퍼짐 · 옛 의서는 목욕을 권함', v: '반쯤 맞음', src: 'wkStews' },
  { id: 'italytowel', s: '때밀이 수건은 로마 목욕 도구에서 왔다', f: '이름은 이탈리아에서 들여온 비스코스 레이온 옷감에서 옴(1962년 부산 특허)', v: '틀림', src: 'ktItaly' },
  { id: 'turkishname', s: '증기 목욕탕을 부르던 우리 업소 이름 = 그 나라 목욕탕', f: '그 나라 목욕탕은 하맘 · 우리 업소 이름은 항의로 바뀜(낮잡는 뜻 꼬리표)', v: '반쯤 맞음', src: 'wkHammam' },
  { id: 'sulfur', s: '유황 온천은 독성이 있어 피부병을 고친다', f: '독성이 고친다는 근거 없음 · 몸 일은 의사와 상의', v: '틀림', src: 'wkSulfur' },
  { id: 'milk', s: '옛 여왕은 쉰 우유로 목욕했다', f: '뒷날 전설 · 기록이 뚜렷한 사람은 따로 있음', v: '학설 갈림', src: null },
  { id: 'huaqing', s: '옛 왕의 온천 탕 이름은 더 옛 왕조 것이다', f: '온천 터는 더 옛 왕조부터 썼지만 발굴된 탕(이름 붙은 탕)은 뒤 왕조(당) 왕의 탕', v: '틀림', src: 'wkHuaqing' },
  { id: 'dirty', s: '어느 나라 사람은 원래 덜 씻는다', f: '물 · 기후 · 상수 시설 차이로 봐야 함 · 「천성」 탓은 편견', v: '틀림', src: null },
  { id: 'bones', s: '건물 터에 묻힌 이는 죄인이었다', f: '폭력 흔적 없이 영양 상태가 좋은 이가 많음(세부 싣지 않음)', v: '틀림', src: null },
  { id: 'carpenter', s: '옛 「목수」는 나무만 다뤘다', f: '옛 낱말은 돌 · 나무 · 건축을 두루 하는 장인', v: '반쯤 맞음', src: null },
  { id: 'wallspace', s: '긴 성벽은 우주에서 맨눈으로 보인다', f: '낮은 궤도에서도 맨눈으로 가려 보기 어렵다는 우주인 증언이 많음', v: '틀림', src: 'wkWall' }
];

/* 난방 · 식힘 견줌 판(15절 1) */
const COMPARE = [
  { k: '온돌', id: 'ondol', at: '방바닥 전체', fuel: '나무 · 짚 · 잎', keep: '김(구들장이 품음)', fire: '연기 새어 듦', where: '한반도', band: '추운 대륙' },
  { k: '하이포코스트', id: 'hypocaust', at: '바닥 · 벽', fuel: '나무 · 숯', keep: '중간', fire: '연기 · 불', where: '로마 세계', band: '지중해 ~ 서늘한 바닷가' },
  { k: '글로리아', id: 'gloria', at: '바닥', fuel: '짚 · 잎 · 가축 똥', keep: '김(뜸 들이듯 태움)', fire: '연기', where: '카스티야', band: '건조한 고원' },
  { k: '페치카', id: 'pechka', at: '난로 덩이 · 위 잠자리', fuel: '나무', keep: '김(하루 넘게)', fire: '불 · 연기', where: '러시아 · 동유럽', band: '아주 추운 대륙' },
  { k: '벽난로', id: 'fireplace', at: '불 앞(복사열)', fuel: '나무 · 석탄', keep: '짧음', fire: '굴뚝 불', where: '서유럽', band: '서늘한 바닷가' },
  { k: '가운데 화덕', id: 'hearth', at: '방 가운데', fuel: '나무 · 이탄 · 똥', keep: '짧음', fire: '집 안 연기', where: '세계 곳곳', band: '거의 모든 기후' },
  { k: '상 밑 열(고타쓰)', id: 'kotatsu', at: '상 밑 · 다리', fuel: '숯 → 전기', keep: '이불이 가둠', fire: '숯 연기 · 불', where: '일본', band: '습한 바닷가' },
  { k: '벽에 건 두꺼운 천', id: null, at: '벽 찬 기운 막음', fuel: '—', keep: '—', fire: '—', where: '유럽 성 · 큰 집', band: '서늘한 땅' },
  { k: '침대 덮개 · 바닥 깔개', id: null, at: '잠자리 · 바닥', fuel: '—', keep: '—', fire: '—', where: '세계 곳곳', band: '추운 땅' },
  { k: '두꺼운 벽 · 작은 창', id: null, at: '(식힘) 낮 열 막음', fuel: '—', keep: '벽이 열을 늦게 넘김', fire: '—', where: '사막 · 건조한 땅', band: '덥고 건조' },
  { k: '가운데 뜰', id: null, at: '(식힘) 그늘 · 바람', fuel: '—', keep: '—', fire: '—', where: '서아시아 · 지중해 · 중국 북부', band: '덥고 건조 ~ 온대' },
  { k: '바람 탑 · 바람길', id: null, at: '(식힘) 바람 끌어들임', fuel: '—', keep: '—', fire: '—', where: '페르시아 · 걸프', band: '덥고 건조' },
  { k: '대청 마루', id: 'hanok', at: '(식힘) 바닥 띄워 바람', fuel: '—', keep: '—', fire: '—', where: '한반도', band: '덥고 습한 여름' }
];

/* 씻는 법은 물에 따라(15절 2) */
const WASH = [
  { water: '물이 모자람', how: '증기 · 적은 물 · 모래 · 기름 바르고 긁기', ex: ['hammam', 'temazcal'], note: '증기는 물을 적게 씀' },
  { water: '비가 많음 · 강 · 못', how: '강 · 못에 들어가 씻기 · 물 붓기', ex: ['greatbath'], note: '큰 욕장은 우물 · 하수와 이어짐' },
  { water: '온천이 많음', how: '솟는 더운물에 몸 담그기', ex: ['onyang'], note: '효능은 기록으로만' },
  { water: '추운 초원 · 숲', how: '달군 돌에 물 붓기(증기) · 땀 낸 뒤 찬물 · 눈', ex: ['banya'], note: '불 땔 나무가 많은 땅' },
  { water: '물길이 도시로 들어옴', how: '큰 공중 욕장(찬 · 미지근 · 뜨거운 방 차례) · 기름 · 긁개', ex: ['caracalla'], note: '물길 · 저수조 · 하수가 함께' },
  { water: '상수도 · 보일러', how: '동네 목욕탕 · 찜질방 · 집 욕실', ex: ['pubbath', 'jjimjil'], note: '지금 꼴' }
];

/* 이름 대입표(13절) */
const SUBST = [
  { k: '바닥 난방', v: ['온돌 · 구들(한반도)', '하이포코스트(로마)', '글로리아(카스티야)', '불 데운 침상(이웃 땅 북쪽)', '하맘 바닥 밑 난방(이슬람 세계)'] },
  { k: '증기 목욕', v: ['하맘(이슬람 세계)', '로마 뜨거운 방', '반야(러시아)', '사우나(핀란드)', '테마스칼(메소아메리카)', '찜질방 · 한증막(한국)'] },
  { k: '큰 난로', v: ['페치카(러시아)', '타일 난로(중부 유럽)', '벽난로(서유럽)'] },
  { k: '집 가운데 불', v: ['화덕 · 노(한반도)', '이로리(일본)', '가운데 화덕(긴 집)', '천막 가운데 난로(초원)'] },
  { k: '성문 밖 겹 벽', v: ['옹성(한반도 · 중국)', '바비칸(유럽)'] },
  { k: '성벽에서 내민 부분', v: ['치 · 적대(한반도)', '마면(중국)', '탑 · 내민 보루(유럽 성벽)', '각진 보루(별 모양 요새)'] },
  { k: '성 둘레 물', v: ['해자 · 호(한반도)', '모트 · 도랑(유럽)', '호리(일본)'] },
  { k: '흙 다져 쌓기', v: ['판축(한반도 · 중국 · 항투)', '타피알(스페인 · 북아프리카)', '피제(프랑스)', '램드 어스(영어)'] },
  { k: '성벽 위 몸 가림', v: ['여장 · 성가퀴(한반도)', '흉벽 · 크레넬(유럽)'] },
  { k: '성 갈래 이름', v: ['도성 · 읍성 · 산성(한반도)', '시타델 · 캐슬(유럽)', '시로 · 조(일본)', '카스바(북아프리카)'] },
  { k: '짓는 사람', v: ['목수 · 석수 · 와공(한반도)', '옛 낱말 「목수」 = 돌 · 나무를 두루 하는 장인', '마스터 메이슨(유럽 석공)'] }
];

/* 길이 · 넓이 단위 대입(13절) — 값은 대략 · 시대마다 다름 */
const UNITS = [
  { u: '자(영조척 · 조선)', m: 0.309, note: '대략 · 시대 · 자마다 다름' },
  { u: '자(주척)', m: 0.207, note: '대략' },
  { u: '칸(한옥 기둥 사이)', m: 2.7, note: '일정하지 않음 · 대략 2.4 ~ 3.6 m' },
  { u: '로마 발(pes)', m: 0.296, note: '대략' },
  { u: '팔꿈치 자(큐빗)', m: 0.45, note: '땅 · 때마다 0.44 ~ 0.53 m' },
  { u: '발(foot · 지금)', m: 0.3048, note: '정해진 값' }
];
const PYEONG = 400 / 121; /* 1평 = 400/121 m² */

/* 단계 손잡이(14절) */
const DIALS = [
  ['그림 요청 글 일괄 만들기(복원 · 단면 · 평면)', '내부 시험', '요청 글을 만들어 복사 — 그림 앱은 사장님 손으로'],
  ['공개 자료 받기(키 드는 곳)', '꺼짐', '사장님이 켜시면 됩니다'],
  ['내부용 도면 내보내기(그림 → 도면 꼴)', '내부 시험', '단면 · 평면 SVG 글 복사'],
  ['3D 단면(돌려 보기 · 층 벗기기)', '꺼짐', '사장님이 켜시면 됩니다'],
  ['Claude 부르기(사진으로 「이 건물 뭐야」)', '꺼짐', '쓰는 사람 Claude 계정 필요 · 쓰는 양은 쓰는 사람 요금제'],
  ['손님 공개 판', '꺼짐', '공개 여부는 사장님이 정합니다']
];

/* 잣대 목록 맞댐(덮기 · 없는 이름 수) — 시범 갈래(난방 · 목욕)에서 이름만 셈 */
const REF_NAMES = {
  '목욕': ['하맘', '큰 욕장(모헨조다로)', '반야', '테마스칼', '사우나', '온천 행궁', '공중목욕탕', '찜질방', '센토(일본)', '로마 욕장', '그리스 욕장', '땀 집(북아메리카)', '한증막', '의례 목욕 시설(미크베 등)', '계단 우물(인도)'],
  '지킴 성곽': ['수원 화성', '한양도성', '남한산성', '북한산성', '낙안읍성', '해미읍성', '고창읍성', '풍납토성', '몽촌토성', '공산성', '부소산성', '삼년산성', '만리장성', '테오도시우스 성벽', '카르카손', '히메지성', '두브로브니크 성벽', '아빌라 성벽', '크락 데 슈발리에', '장안성', '바그다드 둥근 도시', '봉수대', '모트 앤 베일리'],
  '난방': ['온돌', '하이포코스트', '글로리아', '페치카', '벽난로', '가운데 화덕', '고타쓰', '불 데운 침상(캉)', '타일 난로', '화로', '이로리', '브라세로']
};
