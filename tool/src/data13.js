/* 13판 — 남은 것 · 사라진 것 · 우리 고장 · 옛 자 대입 · 짓는 사람 옛 말 */
const S13 = (t, u, tier, c) => ({ t, u, c: c || (tier === '1차' ? '원문 · 짧은 인용만' : '소개 글 · 백과'), tier, got: '2026-12-17' });
Object.assign(SRC, {
  ekRulers: S13('한국민족문화대백과 — 척(조선 자의 길이 · 『경국대전』 비율)', 'https://encykorea.aks.ac.kr/Article/E0060270', '2차'),
  ekRulers2: S13('한국민족문화대백과 — 도량형(1446년 자 정함)', 'https://encykorea.aks.ac.kr/Article/E0037677', '2차'),
  galileoPes: S13('Museo Galileo 「Homo Faber」 — 폼페이 청동 접자(로마 자)', 'https://mostre.museogalileo.it/homofaber/en/science/2-area-measurement/2-2-measuring-unit.html', '1차', '박물관 전시 기록 · 짧은 인용만'),
  jaeaCubit: S13('Monnier · Petit · Tardy, 「이집트 왕의 큐빗」 JAEA 1', 'https://web.ujaen.es/investiga/egiptologia/journalarchitecture/downloads/JAEA1_Monnier_Petit_Tardy.pdf', '1차', '논문 · 짧은 인용만'),
  musabiShaku: S13('무사시노 미술대학 용어집 — 尺(1891년 10/33 m)', 'https://art-design-glossary.musabi.ac.jp/?p=3143', '2차'),
  ekDopyeonsu: S13('한국민족문화대백과 — 도편수', 'https://encykorea.aks.ac.kr/Contents/Item/E0071938', '2차'),
  ichDaemok: S13('UNESCO 인류무형문화유산 — Daemokjang, traditional wooden architecture(2010)', 'https://ich.unesco.org/en/RL/daemokjang-traditional-wooden-architecture-00461', '1차', 'UNESCO 목록 기록 · 짧은 인용만'),
  ekSomok: S13('한국민족문화대백과 — 소목장', 'https://encykorea.aks.ac.kr/Article/E0067129', '2차'),
  ekSeokjang: S13('한국민족문화대백과 — 석장', 'https://encykorea.aks.ac.kr/Article/E0028446', '2차'),
  ekNijang: S13('한국민족문화대백과 — 이장(미장이)', 'https://encykorea.aks.ac.kr/Contents/Item/E0019999', '2차')
});

/* 1-15 · 짓는 사람의 옛 말 */
SUBST.push(
  { k: '짓는 사람 이름(한반도 옛 말)', v: ['도편수(공사 기술 우두머리 · 17세기부터 · 지금은 현장 말)', '대목장(집 짓기 전 과정 · 2010년 UNESCO 인류무형유산)', '소목장(창 · 문 · 가구)', '석장 · 석수(돌탑 · 돌다리)', '번와장(기와 잇기 — 만드는 와공과 다름)', '니장 · 이장(미장이 — 벽 · 담 · 부뚜막 바르기)'] },
  { k: '짓는 사람 이름(바깥)', v: ['마스터 메이슨(중세 유럽 성당 석공 우두머리)', '아키텍톤(그리스 — 「으뜸 목수」)', '토료(일본 · 棟梁 — 목수 우두머리)'] }
);
const SUBST_SRC13 = ['ekDopyeonsu', 'ichDaemok', 'ekSomok', 'ekSeokjang', 'ekNijang'];

/* 옛 자 — 한 자 길이(cm) · 갈림 · 출처 */
const OLD_RULERS = [
  ['영조척(조선 · 집 짓는 자)', 30.8, '조선 집 · 성 짓는 데 씀 · 백과 30.80 · 연구마다 30.6 ~ 31.2 · 흔히 31로 반올림', 'ekRulers'],
  ['주척(조선 · 거리 · 무덤)', 20.6, '거리 · 무덤 · 해시계에 씀 · 백과 20.62(『경국대전』 비율로 낸 짐작 값)', 'ekRulers'],
  ['황종척(조선 · 음악)', 34.5, '음률 · 도량형의 바탕 · 백과 34.48 · 1446년 황종관으로 정함', 'ekRulers2'],
  ['포백척(조선 · 옷감)', 46.7, '옷감 재는 자 · 백과 46.66 · 1740년 다시 맞춘 것을 46.80으로 보는 연구', 'ekRulers'],
  ['로마 자(페스)', 29.6, '로마 집 · 길 · 물길 · 폼페이 청동 접자 펼쳐 29.5(박물관 기록)', 'galileoPes'],
  ['이집트 왕의 큐빗', 52.4, '7뼘 = 28손가락 · 남은 자 52.2 ~ 52.9(논문)', 'jaeaCubit'],
  ['일본 자(곡척 샤쿠)', 30.3, '1891년 도량형법으로 10/33 m', 'musabiShaku']
];

/* 우리 고장 — 한 장 「곳」 칸 말로 가름 */
const GOJANG = [['서울', /서울|한양/], ['경기 · 인천', /경기|인천|수원|남한산|고양|강화|하남|광주시/], ['강원', /강원|춘천/], ['충북', /충북|청주|제천|진천|보은|단양/], ['충남 · 대전', /충남|공주|부여|아산|온양|서산|해미|대전/], ['전북', /전북|김제|익산|고창|전주|부안/], ['전남 · 광주', /전남|순천|낙안|강진|화순|광주광역|해남/], ['경북 · 대구', /경북|경주|안동|영주|대구/], ['경남 · 부산 · 울산', /경남|합천|해인사|부산|울산|김해|통영|창녕/], ['제주', /제주/], ['북녘', /평양|개성|집안|지린|평안|함경/]];

/* 길이 바꾸기 단위 — 옛 자 판과 값을 맞춤 */
UNITS[0].m = 0.308; UNITS[0].note = '대략 · 백과 30.80 cm · 연구마다 30.6 ~ 31.2';
UNITS[1].m = 0.206; UNITS[1].note = '대략 · 백과 20.62 cm';
UNITS[4].note = '땅 · 때마다 0.44 ~ 0.53 m · 이집트 왕의 큐빗은 약 0.524 m';
UNITS.splice(2, 0, { u: '자(황종척)', m: 0.345, note: '대략 · 음률의 바탕' }, { u: '자(포백척)', m: 0.467, note: '대략 · 옷감' });
UNITS.push({ u: '일본 자(샤쿠)', m: 10 / 33, note: '1891년 법으로 정함' });
