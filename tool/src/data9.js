/* 9판 — 세계유산 열쇠 · 등재 해 · 1차 근거 열(UNESCO 세계유산 목록 기록) */
const WHS9 = [
  ["greatbath", "138", 1980, "Archaeological Ruins at Moenjodaro", ""],
  ["caracalla", "91", 1980, "Historic Centre of Rome, the Properties of the Holy See in that City Enjoying Extraterritorial Rights and San Paolo Fuori le Mura", ""],
  ["hwaseong", "817", 1997, "Hwaseong Fortress", "Hwaseong is a piled-stone and brick fortress of the Joseon Dynasty that surrounds the centre of Suwon City"],
  ["namhansan", "1439", 2014, "Namhansanseong", "Namhansanseong was designed as an emergency capital for the Joseon dynasty"],
  ["greatwall", "438", 1987, "The Great Wall", "the Great Wall became the world's largest military structure"],
  ["theodosian", "356", 1985, "Historic Areas of Istanbul", "surrounded by ancient walls, built initially by Theodosius in the early fifth century"],
  ["carcassonne", "345", 1997, "Historic Fortified City of Carcassonne", "an outstanding example of a medieval fortified town, with its massive defences"],
  ["himeji", "661", 1993, "Himeji-jo", "Himeji-jo is the finest surviving example of early 17th-century Japanese castle architecture"],
  ["dubrovnik", "95", 1979, "Old City of Dubrovnik", ""],
  ["avila", "348", 1985, "Old Town of Ávila with its Extra-Muros Churches", "Its walls, which consist in part of stones already used in earlier constructions, have an average thickness of 3 m"],
  ["krak", "1229", 2006, "Crac des Chevaliers and Qal’at Salah El-Din", "The Crac des Chevaliers was built by the Hospitaller Order of Saint John of Jerusalem from 1142 to 1271"],
  ["gongsan", "1477", 2015, "Baekje Historic Areas", "including the Gongsanseong fortress and royal tombs at Songsan-ri related to the capital, Ungjin"],
  ["buso", "1477", 2015, "Baekje Historic Areas", "the Busosanseong Fortress and Gwanbuk-ri administrative buildings"],
  ["bulguksa", "736", 1995, "Seokguram Grotto and Bulguksa Temple", "The Temple of Bulguksa (built in 774) and the Seokguram Grotto form a religious architectural complex"],
  ["mireuksa", "1477", 2015, "Baekje Historic Areas", "the royal palace at Wanggung-ri and the Mireuksa Temple in Iksan"],
  ["horyuji", "660", 1993, "Buddhist Monuments in the Horyu-ji Area", "There are around 48 Buddhist monuments in the Horyu-ji area"],
  ["hagiasophia", "356", 1985, "Historic Areas of Istanbul", "the 6th-century Hagia Sophia and the 16th-century Süleymaniye Mosque"],
  ["chartres", "81", 1979, "Chartres Cathedral", "Chartres Cathedral marks the high point of French Gothic art"],
  ["kizhi", "544", 1990, "Kizhi Pogost", "The pogost of Kizhi (i.e. the Kizhi enclosure) is located on one of the many islands in Lake Onega"],
  ["djenne", "116", 1988, "Old Towns of Djenné", ""],
  ["cordoba", "313", 1984, "Historic Centre of Cordoba", ""],
  ["parthenon", "404", 1987, "Acropolis, Athens", "the Parthenon, built by Ictinus, the Erechtheon, the Propylaea"],
  ["angkorwat", "668", 1992, "Angkor", ""],
  ["jongmyo", "738", 1995, "Jongmyo Shrine", "Jongmyo is the oldest and most authentic of the Confucian royal shrines to have been preserved"],
  ["tiantan", "881", 1998, "Temple of Heaven: an Imperial Sacrificial Altar in Beijing", "The Temple of Heaven, founded in the first half of the 15th century, is a dignified complex of fine cult buildings"],
  ["stonehenge", "373", 1986, "Stonehenge, Avebury and Associated Sites", "Stonehenge and Avebury, in Wiltshire, are among the most famous groups of megaliths in the world"],
  ["dolmenk", "977", 2000, "Gochang, Hwasun and Ganghwa Dolmen Sites", "The prehistoric cemeteries at Gochang, Hwasun, and Ganghwa contain many hundreds of examples of dolmens"],
  ["djoser", "86", 1979, "Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur", "the first pyramid ever built (the Pyramid of Djoser, or the Step Pyramid)"],
  ["khufu", "86", 1979, "Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur", "the three pyramids of Giza, of which the Great Pyramid of Khufu is the only surviving wonder"],
  ["geonwon", "1319", 2009, "Royal Tombs of the Joseon Dynasty", ""],
  ["qintomb", "441", 1987, "Mausoleum of the First Qin Emperor", "Qin (d. 210 B.C.), the first unifier of China, is buried, surrounded by the famous terracotta warriors"],
  ["daisen", "1593", 2019, "Mozu-Furuichi Kofun Group: Mounded Tombs of Ancient Japan", ""],
  ["tajmahal", "252", 1983, "Taj Mahal", "the Taj Mahal is the jewel of Muslim art in India"],
  ["muryeong", "1477", 2015, "Baekje Historic Areas", ""],
  ["kv62", "87", 1979, "Ancient Thebes with its Necropolis", "the tombs of the Valley of the Kings (1500 – 1000 BCE), among which is that of Tutankhamun"],
  ["newgrange", "659", 1993, "Brú na Bóinne - Archaeological Ensemble of the Bend of the Boyne", "The three main prehistoric sites of the Brú na Bóinne Complex, Newgrange, Knowth and Dowth"],
  ["gonbad", "1398", 2012, "Gonbad-e Qābus", "the 53-metre high Gonbad-e Qābus tower dominates the town"],
  ["cheonma", "976", 2000, "Gyeongju Historic Areas", ""],
  ["cappadocia", "357", 1985, "Göreme National Park and the Rock Sites of Cappadocia", ""],
  ["gassho", "734", 1995, "Historic Villages of Shirakawa-go and Gokayama", "The Gassho-style houses found in the Historic Villages of Shirakawa-go and Gokayama are rare examples of their kind in Japan"],
  ["taos", "492", 1992, "Taos Pueblo", "the living culture of a group of present-day Pueblo Indian people at Taos Pueblo"],
  ["trulli", "787", 1996, "The Trulli of Alberobello", "The trulli , limestone dwellings found in the southern region of Puglia"],
  ["tulou", "1113", 2008, "Fujian Tulou", "Fujian Tulou is a property of 46 buildings constructed between the 15th and 20th centuries"],
  ["shibam", "192", 1982, "Old Walled City of Shibam", "Surrounded by a fortified wall, the 16th-century city of Shibam"],
  ["yazdhouse", "1544", 2017, "Historic City of Yazd", ""],
  ["changdeok", "816", 1997, "Changdeokgung Palace Complex", "Constructed in the 15th century during the Joseon Dynasty, the Changdeokgung Palace Complex occupies a 57.9 ha site"],
  ["forbidden", "439", 1987, "Imperial Palaces of the Ming and Qing Dynasties in Beijing and Shenyang", "Seat of supreme power for over five centuries (1416-1911), the Forbidden City in Beijing"],
  ["versailles", "83", 1979, "Palace and Park of Versailles", "The Palace of Versailles was the principal residence of the French kings from the time of Louis XIV to Louis XVI"],
  ["alhambra", "314", 1984, "Alhambra, Generalife and Albayzín, Granada", "the Alhambra and the Albaycín, situated on two adjacent hills, form the medieval part of Granada"],
  ["persepolis", "114", 1979, "Persepolis", "Founded by Darius I in 518 B.C., Persepolis was the capital of the Achaemenid Empire"],
  ["vecchio", "174", 1982, "Historic Centre of Florence", "Piazza della Signoria dominated by Palazzo Vecchio and the Palazzo Uffizi"],
  ["westminster", "426", 1987, "Palace of Westminster and Westminster Abbey including Saint Margaret’s Church", "Westminster Palace, rebuilt from the year 1840 on the site of important medieval remains"],
  ["thingvellir", "1152", 2004, "Þingvellir National Park", "Þingvellir (Thingvellir) is the National Park where the Althing, an open-air assembly"],
  ["cheomseong", "976", 2000, "Gyeongju Historic Areas", "Anapji Pond, on the site of the ruined Imhaejeon Palace, and the Cheomseongdae Observatory"],
  ["jantar", "1338", 2010, "The Jantar Mantar, Jaipur", "The Jantar Mantar, in Jaipur, is an astronomical observation site built in the early 18th century"],
  ["gwanggaeto", "1135", 2004, "Capital Cities and Tombs of the Ancient Koguryo Kingdom", "The stele of King Haotaiwang dating from 414CE, tells the story of the founding of the Koguryo kingdom"],
  ["janggun", "1135", 2004, "Capital Cities and Tombs of the Ancient Koguryo Kingdom", ""],
  ["dujiang", "1001", 2000, "Mount Qingcheng and the Dujiangyan Irrigation System", "Construction of the Dujiangyan irrigation system began in the 3rd century B.C."],
  ["qanatir", "1506", 2016, "The Persian Qanat", "the ancient qanat system of tapping alluvial aquifers at the heads of valleys"],
  ["pontdugard", "344", 1985, "Pont du Gard (Roman Aqueduct)", "The Pont du Gard was built shortly before the Christian era to allow the aqueduct of Nîmes"],
  ["cistern", "356", 1985, "Historic Areas of Istanbul", ""],
  ["appia", "1708", 2024, "Via Appia. Regina Viarum", "the Via Appia is the oldest and most important of the great roads built by the Ancient Romans"],
  ["qhapaq", "1459", 2014, "Qhapaq Ñan, Andean Road System", "Qhapaq Ñan, Andean Road System is an extensive Inca communication, trade and defence network"],
  ["eupalinos", "595", 1992, "Pythagoreion and Heraion of Samos", "the Eupalinus’ tunnel dating from the 6th century BC, which runs 1036 m through the mountainside"],
  ["grandcanal", "1443", 2014, "The Grand Canal", "The Grand Canal is a vast waterway system in the north-eastern and central-eastern plains of China"],
  ["cothon", "37", 1979, "Archaeological Site of Carthage", ""],
  ["caravan", "1668", 2023, "The Persian Caravanserai", "Caravanserais were roadside inns, providing shelter, food and water for caravans, pilgrims"],
  ["ironbridge", "371", 1986, "Ironbridge Gorge", "the famous Iron Bridge erected in 1779 by Abraham Darby III"],
  ["stepwell", "922", 2014, "Rani-ki-Vav (the Queen’s Stepwell) at Patan, Gujarat", "Rani-ki-Vav, on the banks of the Saraswati River, was initially built as a memorial to a king"],
  ["changan", "1442", 2014, "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor", ""],
];
const WHS_APPLY = L => L.forEach(([id, n, y, name, q]) => {
  const e = BUILDINGS.find(b => b.id === id); if (!e) return;
  const k = 'whc' + n;
  if (!SRC[k]) SRC[k] = { t: 'UNESCO 세계유산 목록 — ' + name, u: 'https://whc.unesco.org/en/list/' + n, c: 'UNESCO 목록 기록 · 짧은 인용만', tier: '1차', got: '2026-12-17' };
  e.whs = { n, y, name };
  if (!e.src.includes(k)) e.src.push(k);
  if (q && e.remain[0] === '확인됨') (e.proof = e.proof || []).push({ k: 'remain', s: k, p: 'UNESCO 세계유산 목록 자료(data.unesco.org whc001)의 소개 글 — 목록 쪽과 같은 글', q });
});
WHS_APPLY(WHS9);

/* 9판 출처 — 층은 주소로 가름(1차 · 2차 · 대중) · 따로 적은 것은 tier */
Object.assign(SRC, {
  venice: { t: 'ICOMOS 「베니스 헌장」(1964) 원문', u: 'https://www.icomos.org/images/DOCUMENTS/Charters/venice_e.pdf', c: 'ICOMOS 원문 · 짧은 인용만', tier: '1차', got: '2026-12-17' },
  coEpi: { t: 'Kim · Lim · Cheong, 「연탄 일산화탄소 중독 사망」 Epidemiology and Health 2020', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7871165/', c: 'CC BY 논문', tier: '1차', got: '2026-12-17' },
  angkorPnas: { t: 'Penny 외, 「앙코르의 쇠퇴」 PNAS 2019', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6589680/', c: 'CC BY 논문', tier: '1차', got: '2026-12-17' },
  khaemMdpi: { t: '「카엠와세트의 옛 무덤 글」 Heritage 2022', u: 'https://www.mdpi.com/2571-9408/5/3/115', c: 'CC BY 논문', tier: '1차', got: '2026-12-17' },
  dio55: { t: '카시우스 디오 「로마사」 55권 26장(영역)', u: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/55*.html', c: '옛 글 · 퍼블릭 도메인 번역', tier: '1차', got: '2026-12-17' },
  catalWhc: { t: 'UNESCO 세계유산 목록 — Neolithic Site of Çatalhöyük', u: 'https://whc.unesco.org/en/list/1405', c: 'UNESCO 목록 기록 · 짧은 인용만', tier: '1차', got: '2026-12-17' },
  rapanuiWhc: { t: 'UNESCO 세계유산 목록 — Rapa Nui National Park', u: 'https://whc.unesco.org/en/list/715', c: 'UNESCO 목록 기록', tier: '1차', got: '2026-12-17' },
  catalDate: { t: 'Bayliss 외, 차탈회위크 연대(Journal of World Prehistory 2015)', u: 'https://link.springer.com/doi/10.1007/s10963-015-9083-7', c: '논문', tier: '1차', got: '2026-12-17' },
  rapaSci: { t: '「라파누이 돌 텃밭과 사람 수」 Science Advances 2024 소개(애리조나 대학)', u: 'https://news.arizona.edu/news/study-challenges-popular-idea-easter-islanders-committed-ecocide', c: '대학 소식', tier: '대중', got: '2026-12-17' },
  wkSampoong: W('Wikipedia "Sampoong Department Store collapse"', 'https://en.wikipedia.org/wiki/Sampoong_Department_Store_collapse'),
  snSampoong: { t: '서울신문 1995-07-14 삼풍 무너짐 조사 보도', u: 'https://www.seoul.co.kr/news/1995/07/14/19950714021001', c: '신문 기사 · 링크만', got: '2026-12-17' },
  acpFrench: { t: '파나마 운하청 「프랑스 운하 공사」', u: 'https://pancanal.com/en/the-french-canal-construction/', c: '운하청 소개 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  acpLocks: { t: '파나마 운하청 「갑문 설계」', u: 'https://pancanal.com/en/design-of-the-locks/', c: '운하청 소개 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  wkFraming: W('Wikipedia "Framing (construction)"', 'https://en.wikipedia.org/wiki/Framing_(construction)'),
  segyeMireuk: { t: '세계일보 2019-04-30 미륵사지 석탑 보수 마침', u: 'https://www.segye.com/newsView/20190430512489', c: '신문 기사 · 링크만', got: '2026-12-17' },
  wkCarcassonne: W('Wikipedia "Cité de Carcassonne"', 'https://en.wikipedia.org/wiki/Cit%C3%A9_de_Carcassonne'),
  cbcWall: { t: 'CBC 2012 「만리장성 길이 21,196 km 조사」', u: 'https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111', c: '방송사 기사 · 링크만', got: '2026-12-17' },
  seoulWallNews: { t: '서울시 「한양도성 성돌 이야기」', u: 'https://news.seoul.go.kr/culture/archives/33932', c: '서울시 소개 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  ekGeumhwa: W('한국민족문화대백과 「금화도감」', 'https://encykorea.aks.ac.kr/Article/E0008050'),
  wkAngkor: W('Wikipedia "Angkor Wat"', 'https://en.wikipedia.org/wiki/Angkor_Wat'),
  dezeenPI: { t: 'Dezeen 2022 「프루이트 아이고와 모던 건축의 죽음」', u: 'https://www.dezeen.com/2022/07/15/modernisms-death-greatly-exaggerated-opinion/', c: '잡지 기사 · 링크만', got: '2026-12-17' },
  wkGhetto: W('Wikipedia "Venetian Ghetto"', 'https://en.wikipedia.org/wiki/Venetian_Ghetto'),
  wkChartresGlass: W('Wikipedia "Stained glass windows of Chartres Cathedral"', 'https://en.wikipedia.org/wiki/Stained_glass_windows_of_Chartres_Cathedral')
});

/* 복원 원칙 넷 */
const RESTORE_RULES = [
  ['① 원형이 확실할 때만', '베니스 헌장(1964) 제9조 — 복원은 「짐작이 시작되는 곳에서 멈춤」 · 더하는 일은 지금 때의 표시를 남김'],
  ['② 옛것과 새것을 가름', '같은 헌장 제12조 — 바꾼 부분은 원래 것과 가려 보이게 · 제11조 「양식을 하나로 맞추는 것이 목표가 아님」'],
  ['③ 되돌릴 수 있게', '베니스 헌장에는 없는 말 · 뒤에 나온 원칙들에서 씀(어느 헌장 몇 조인지 확인 전)'],
  ['④ 덜 손댐', '베니스 헌장에는 없는 말 · 「꼭 필요한 만큼, 되도록 적게」는 뒤의 헌장 말(확인 전)']
];
/* 재료로 남는 것 */
const MAT_NOTES = [
  ['진흙벽돌', '비 · 물에 녹아 무너지면 흙더미가 되고, 그 위에 다시 지으면 사람이 쌓은 언덕(텔)이 됨 · 해마다 고쳐 바르면 오래 감', ['catalhoyuk', 'djenne', 'shibam']],
  ['돌', '무너져도 돌이 남음 · 옛 성벽 돌을 새 건물에 가져다 쓰는 일도 흔함', ['avila', 'khufu', 'parthenon']],
  ['나무', '불 · 썩음 · 벌레로 사라지기 쉬움 · 다시 지어 솜씨를 이어 감', ['ise', 'kintai', 'horyuji']],
  ['옛 이집트', '신전 · 무덤은 돌로, 궁 · 집은 진흙벽돌로 지음 → 궁은 거의 남지 않아 신전 · 무덤만 남은 듯 보임', ['khufu', 'djoser', 'kv62']],
  ['불이 남긴 것', '불에 탄 층에서 그릇 · 곡식 · 흙판이 구워지거나 숯이 되어 오히려 남기도 함(불이 남긴 고고 자료)', []],
  ['남은 것만 보는 치우침', '남아 있음 「없음」 건물도 기록으로 셈 — 사라진 것을 빼면 옛사람이 돌로만 지은 듯 보임', ['pharos', 'baedari', 'mausoleum']]
];
/* 성 꼴 — 꼴로 시대 맞히기(위에서부터 먼저 맞는 꼴 하나) */
const FORT_FORM = [
  ['별 꼴 성(대포 뒤 · 낮고 두꺼움)', e => (e.techs || []).includes('bastion') && e.y >= 1450, '15세기 말 ~ 18세기(유럽에서 퍼짐)'],
  ['겹 성(안팎 두 겹)', e => (e.techs || []).includes('concentric'), '12 ~ 13세기(십자군 · 유럽) · 삼중 성벽은 5세기'],
  ['흙 언덕 성(모트)', e => e.u2 === '흙 언덕 성', '10 ~ 12세기 유럽'],
  ['긴 성벽', e => e.u2 === '긴 성벽', '기원전 7세기 ~ 17세기'],
  ['다진 흙 성(토성)', e => /토성/.test(e.ko) || (e.techs || []).includes('pansuk') && e.y < 600, '기원전 ~ 5세기 무렵(한반도 · 옛 중국)'],
  ['산성(테뫼 · 포곡)', e => e.u2 === '산성' || (e.techs || []).some(t => ['temoe', 'pogok'].includes(t)), '삼국 ~ 조선(한반도)'],
  ['계획 도성(바둑판 · 둥근)', e => (e.techs || []).some(t => ['grid', 'round'].includes(t)), '6 ~ 8세기(장안 · 바그다드)'],
  ['돌 · 벽돌 성벽 도성 · 읍성', e => ['도성', '읍성'].includes(e.u2), '여러 때'],
  ['성채 · 바닷가 요새 · 봉수', e => ['성채', '바닷가 요새', '봉수'].includes(e.u2), '여러 때']
];

/* 도시가 바뀌는 길 */
const CITY_PATH = [
  ['층마다 계층', '옛 공동 주택은 아래층이 넓고 비싸며 위층으로 갈수록 좁고 쌌다는 서술이 흔함(확인 전) · 높은 나무 집은 불에 약함', ['insula'], null],
  ['따로 살게 한 구역', '1516년 3월 베네치아 의회가 유대인을 한 구역에 살게 함 · 「게토」 말 뿌리는 쇠 붓는 곳(geto)이라는 설이 흔하나 갈림', [], 'wkGhetto'],
  ['빈민가가 되는 길', '살 만한 사람이 교외로 빠져나가고 남은 집이 낡아 감(흔한 꼴 · 도시마다 다름 · 확인 전)', [], null],
  ['공공 주택 짓고 허묾', '미국 세인트루이스 프루이트 아이고 — 1954 ~ 56년 들어옴 · 1972년 3월 16일 첫 동 허묾 · 「모던 건축이 죽은 날」이라는 말(1977)은 비유', [], 'dezeenPI'],
  ['법이 닿지 않는 고밀 구역', '좁은 땅에 법이 닿지 않아 집이 위로 쌓임 → 뒤에 헐고 공원으로', ['kowloon'], null],
  ['거리 얼굴', '간판이 큰 까닭: 한 건물에 작은 가게가 여럿 · 가게마다 알리려 함 · 규제가 느슨했던 때(흔한 서술 · 확인 전)', [], null],
  ['옛 도심을 지킴', '역사 도시는 바깥에 보이는 기계(냉방 실외기) · 간판을 가리거나 줄이게 하는 규정을 두는 곳이 있음(도시마다 다름 · 확인 전)', ['dubrovnik'], null]
];
MYTHS.push({ id: 'wallming', s: '만리장성은 거의 다 명나라가 쌓았다', f: '2012년 중국 조사의 성벽 21,196 km 가운데 명 성벽은 약 8,852 km(약 42%) · 벽돌 · 돌로 쌓은 이름난 토막은 대부분 명나라', v: '반쯤 맞음', src: 'cbcWall' });

/* 지킴 성곽 — 무너진 까닭 세 값(공성 · 지진 · 불 · 버려짐 · 헐림 · 남음) */
const FALL9 = {
  hwaseong: ['남음', '1950년대', '전쟁 때 일부 부서져 1975 ~ 79년 다시 쌓음'],
  seoulwall: ['헐림', '1899 ~ 1910년대', '길 · 전차 길을 내며 성벽 · 문 일부를 헐어 냄(해는 확인 전)'],
  namhansan: ['남음', '1637', '에워싸였으나 함락되지 않고 화친으로 끝남'],
  naganeup: ['남음', '—', '읍성과 마을이 이어 남음'],
  pungnap: ['공성', '475', '고구려가 한성을 무너뜨림 — 풍납토성이 한성의 북성이라는 학설'],
  mongchon: ['공성', '475', '고구려가 한성을 무너뜨림 — 몽촌토성이 남성이라는 학설'],
  greatwall: ['버려짐', '17세기 뒤', '나라 끝이 바뀌어 지킬 까닭이 줄고 돌 · 벽돌을 가져다 씀'],
  theodosian: ['공성', '1453', '오스만이 에워싸 함락(공격 세부는 무기 도감)'],
  carcassonne: ['버려짐', '17세기 뒤', '나라 끝이 남쪽으로 옮겨 성의 구실이 줄고 낡음(확인 전) · 1853년부터 다시 쌓음'],
  himeji: ['남음', '1945', '공습 때 둘레 시가지는 탔으나 성은 남음(확인 전)'],
  changan: ['헐림', '904', '궁 · 집을 헐어 재목을 낙양으로 옮김(확인 전)'],
  baghdad: ['헐림', '9 ~ 10세기', '도시가 둥근 성 밖으로 커지며 둥근 성은 헐리고 사라짐(학설)'],
  bongsudae: ['버려짐', '1895', '봉수 제도를 그만둠(해는 확인 전)'],
  motte: ['버려짐', '12세기 뒤', '돌 성채로 바뀌며 흙 언덕만 남은 곳이 많음'],
  haemi: ['남음', '—', '성벽이 거의 그대로 남음'],
  gochang: ['남음', '—', '성벽이 거의 그대로 남음'],
  gongsan: ['남음', '—', '돌 성벽이 남음'],
  buso: ['공성', '660', '나당 연합군이 사비를 무너뜨림'],
  samnyeon: ['남음', '—', '돌 성벽이 남음'],
  dubrovnik: ['남음', '1667 · 1991', '1667년 땅 흔들림에 도시는 무너졌으나 성벽은 거의 남음 · 1991년 포격 피해 뒤 고침'],
  avila: ['남음', '—', '성벽 둘레가 거의 그대로 남음'],
  krak: ['공성', '1271', '맘루크가 에워싸 넘겨받음(공격 세부는 무기 도감)']
};
Object.entries(FALL9).forEach(([id, v]) => { const e = BUILDINGS.find(b => b.id === id); if (e) e.fall = v; });

/* 9판 새 표제어 14 — 일터 · 모임 첫 칸 · 밀린 지시에 나온 이름 */
Object.assign(SRC, {
  wkColosseum: W('Wikipedia "Colosseum"', 'https://en.wikipedia.org/wiki/Colosseum'),
  colLifts: { t: '콜로세움 고고 공원 「땅밑 승강기」 소개', u: 'https://colosseo.it/en/?p=20446', c: '박물관 기관 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  hypostyle: { t: '멤피스 대학 카르나크 큰 기둥 홀 연구 사업', u: 'https://www.memphis.edu/hypostyle/welcome/index.php', c: '연구 사업 쪽 · 링크만', tier: '1차', got: '2026-12-17' },
  galileoDome: { t: '갈릴레오 박물관 「브루넬레스키 돔의 짜임」', u: 'https://brunelleschi.imss.fi.it/itineraries/multimedia/TheDomeStructure.html', c: '박물관 기록 · 링크만', tier: '1차', got: '2026-12-17' },
  disegnarecon: { t: '「피렌체 돔 실측」 Disegnarecon 논문', u: 'https://disegnarecon.unibo.it/article/view/3156/2551', c: '논문', tier: '1차', got: '2026-12-17' },
  ekPanjeon: W('한국민족문화대백과 「합천 해인사 장경판전」', 'https://encykorea.aks.ac.kr/Article/E0080168'),
  ekSeokbing: W('한국민족문화대백과 「경주 석빙고」', 'https://encykorea.aks.ac.kr/Article/E0002894'),
  wkSeokbing: W('위키백과 「경주 석빙고」', 'https://ko.wikipedia.org/wiki/%EA%B2%BD%EC%A3%BC_%EC%84%9D%EB%B9%99%EA%B3%A0'),
  plea2017: { t: 'Pochee · Gunstone · Wilton, 「얼음 곳간(야크찰) 밤 식힘」 PLEA 2017 학회 논문', u: 'https://discovery-pp.ucl.ac.uk/10087896/1/PLEA%202017%20paper%20Pochee%20Gunstone%20Wilton.pdf', c: '논문', tier: '1차', got: '2026-12-17' },
  iranicaYakh: { t: 'Encyclopaedia Iranica 「YAKČĀL」', u: 'https://iranicaonline.org/articles/yakcal', c: '백과 · 링크만', tier: '2차', got: '2026-12-17' },
  wkYakh: W('Wikipedia "Yakhchāl"', 'https://en.wikipedia.org/wiki/Yakhch%C4%81l'),
  eiffelProtest: { t: '「에펠탑에 맞선 예술가 항의」 르 탕 1887-02-14(위키문헌 원문)', u: 'https://fr.wikisource.org/wiki/Protestation_des_artistes_contre_la_tour_de_M._Eiffel_du_14_f%C3%A9vrier_1887', c: '옛 글 · 퍼블릭 도메인', tier: '1차', got: '2026-12-17' },
  eiffelRadio: { t: '에펠탑 운영사 「무선이 탑을 살린 길」', u: 'https://www.toureiffel.paris/en/news/130-years/how-did-radio-save-tower', c: '운영사 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  wkEiffel: W('Wikipedia "Eiffel Tower"', 'https://en.wikipedia.org/wiki/Eiffel_Tower'),
  lcsdKowloon: { t: '홍콩 레저문화서비스부 「구룡채성 공원 — 역사」', u: 'https://lcsd.gov.hk/en/parks/kwcp/historical.html', c: '정부 기관 기록 · 링크만', tier: '1차', got: '2026-12-17' },
  wkKowloon: W('Wikipedia "Kowloon Walled City"', 'https://en.wikipedia.org/wiki/Kowloon_Walled_City'),
  wkPalmanova: W('Wikipedia "Palmanova"', 'https://en.wikipedia.org/wiki/Palmanova'),
  cairoAbdeen: { t: '카이로 주 「압딘 궁」', u: 'https://cairo.gov.eg/en/culture/cultural-destinations/cairo-palaces/abdeen-palace/', c: '정부 쪽 · 링크만', tier: '2차', got: '2026-12-17' },
  wkPanama: W('Wikipedia "Panama Canal"', 'https://en.wikipedia.org/wiki/Panama_Canal'),
  wkRapanui: W('Wikipedia "Moai"', 'https://en.wikipedia.org/wiki/Moai'),
  wkCatal: W('Wikipedia "Çatalhöyük"', 'https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk')
});
REGIONS.push('오세아니아');
REF_NAMES['일터'] = ['장경판전', '석빙고', '야크찰', '삼풍백화점'];
REF_NAMES['모임'] = ['콜로세움'];
TECH_AXIS.find(a => a[0] === '짜기')[1].push('가벼운 나무 뼈대', '쇠 격자');
TECH_AXIS.find(a => a[0] === '둥근 지붕')[1].push('빗살 쌓기');
TECH_AXIS.find(a => a[0] === '식힘')[1].push('얼음 갈무리');

const B9 = o => WAY(Object.assign({ form: '낱 건물', risk: '무너짐 · 풍화', roof: '해당 없음', climate: '—' }, o));
BUILDINGS.push(
  B9({ id: 'colosseum', ko: '콜로세움', local: 'Amphitheatrum Flavium', en: 'Colosseum', old: '플라비우스 원형 경기장', u1: '모임', u2: '경기장',
    region: '유럽', place: '이탈리아 로마', y: 80, era: '베스파시아누스 때 70 ~ 72년 무렵 짓기 시작(73 ~ 75년이라는 자료도) · 80년 티투스가 엶 · 도미티아누스가 땅밑 칸 · 맨 위 자리를 더함', climate: '지중해',
    remain: ['확인됨', '바깥 고리 절반쯤 · 안쪽 칸 · 땅밑 칸이 남음'], restore: ['고쳐 지음', '무너진 벽 받침 · 바닥 일부를 새로 깖'], material: ['석회암(트래버틴)', '응회암', '벽돌', '로마 콘크리트'], structure: ['쌓기', '아치'],
    size: '긴 지름 약 188 m · 짧은 지름 약 156 m · 높이 약 48 m(확인 전) · 기초는 두께 약 12 m의 콘크리트 고리', builder: '황제 · 나라', cost: '확인 전', nowUse: '유적 · 관광',
    rooms: '바닥 들어가는 문 80(76은 보통 구경꾼 · 4은 귀한 손님) · 신분 따라 층을 가른 자리 · 땅밑 칸(승강기)', mat0: '돌 · 콘크리트', sec: 'arena', risk: '땅 흔들림 · 돌 빼 가기',
    history: [['옛 생각', '8만 명이 들었다는 말(354년 기록 87,000)'], ['새 근거', '자리 수로 셈하면 약 5만(5 ~ 8만 학설)'], ['지금', '로마 원형 경기장의 대표 · 오늘 경기장 자리 짜임의 본보기']],
    more: { '짜임 원리': '돌 기둥 · 아치를 고리 꼴로 여러 겹 둘러 세워 무게를 나눔 · 아래는 무거운 돌, 위로 갈수록 가벼운 재료', '지금 이어짐': '번호 붙인 문 · 계단 자리 · 신분(값)마다 다른 층 · 해 가리개(돛대 240개에 걸친 천, 뱃사람이 다룸) — 오늘 경기장으로 이어지는 짜임' },
    techs: ['roundarch'], links: ['동서고금 무기 도감(검투 · 뜻만)'], src: ['wkColosseum', 'colLifts'], words: '콜로세움 로마 원형 경기장 콜로세오 검투 colosseum amphitheatre', events: [[80, null, '콜로세움 엶']] }),
  B9({ id: 'karnak', ko: '카르나크 신전', local: 'Ipet-isut', en: 'Karnak Temple Complex', old: '이페트 이수트', u1: '종교', u2: '신전',
    region: '서아시아 · 북아프리카', place: '이집트 룩소르', y: -1971, era: '중왕국 세누스레트 1세(기원전 1971년 무렵)부터 프톨레마이오스 왕조까지 약 2,000년 동안 왕 약 30명이 더 지음', climate: '마름(사막)',
    remain: ['확인됨', '탑문 · 큰 기둥 홀 · 오벨리스크 일부'], restore: ['고쳐 지음', '쓰러진 기둥 · 탑문을 다시 세움'], material: ['사암', '진흙벽돌'], structure: ['쌓기'],
    size: '큰 기둥 홀 기둥 134개 · 16줄(세티 1세가 짓고 람세스 2세가 마침)', builder: '왕(파라오)', nowUse: '유적 · 관광', rooms: '탑문 여럿 · 큰 기둥 홀 · 성스러운 못 · 작은 신전들', mat0: '돌', strength: '관찰됨',
    history: [['옛 생각', '한 왕이 지은 큰 신전'], ['새 근거', '약 2,000년 동안 잇달아 더 지은 신전 무리'], ['지금', '「끝나지 않는 증축」의 보기']],
    views: ['믿는 사람의 말(옛 이집트): 아문 신이 사는 집 · 왕이 신을 섬기는 곳', '학계의 말: 왕마다 더 지어 자기 이름을 새긴 정치 · 종교의 중심 — 약 2,000년 동안 커짐'],
    more: { '누가 언제 쌓았나': '세누스레트 1세 때 시작 · 신왕국 왕들이 크게 더함 · 프톨레마이오스 왕조 · 로마 황제까지 작은 건물을 보탬(「2,000년 넘게 고치고 넓힘」 — 연구 사업 쪽)' },
    techs: [], links: [], src: ['hypostyle'], words: '카르나크 룩소르 테베 아문 신전 큰 기둥 홀 karnak hypostyle', events: [] }),
  B9({ id: 'duomo', ko: '피렌체 대성당 돔', local: 'Cupola di Santa Maria del Fiore', en: 'Florence Cathedral dome', old: '산타 마리아 델 피오레 큰 지붕', u1: '종교', u2: '교회',
    region: '유럽', place: '이탈리아 피렌체', y: 1436, era: '성당은 13세기 말 시작 · 돔은 1420년 8월 7일 ~ 1436년 브루넬레스키 · 꼭대기 등탑은 1446 ~ 1461년', climate: '지중해',
    remain: ['확인됨', '지금도 성당으로 씀'], restore: ['원래대로', '돌봄 · 고침'], material: ['구운 벽돌', '돌', '나무 · 쇠 띠'], structure: ['쌓기', '돔'], roof: '팔각 돔(두 겹)',
    size: '안 지름 약 45 m · 바깥 지름 약 54 m · 두 겹 사이 약 1.2 m(실측 논문)', builder: '도시 · 양모 조합(오페라)', nowUse: '종교 · 관광', rooms: '팔각 안 돔 · 바깥 돔 · 사이 계단 · 등탑', mat0: '벽돌', sec: 'dome2',
    history: [['옛 생각', '이렇게 넓은 돔은 나무 받침틀 없이는 못 지음'], ['새 근거', '받침틀 없이 빗살 벽돌 · 두 겹으로 지음'], ['지금', '르네상스 건축 첫 걸작으로 봄(평가)']],
    views: ['믿는 사람의 말(가톨릭): 성모께 바친 대성당 · 지금도 미사를 드리는 곳', '학계의 말: 도시 · 조합이 자랑으로 지은 건물 — 기술 · 예술사의 이정표'],
    more: { '숨긴 공법': '공모 때 브루넬레스키가 방법을 밝히지 않았다는 이야기가 전하고 그의 도면은 남지 않음 · 다만 1420년에 쓴 공사 계획 글은 성당 기록에 남음 — 「아무것도 남기지 않음」은 지나친 말', '짜임 원리': '안 돔이 무게를 받고 바깥 돔은 비바람을 막음 · 벽돌을 빗살(물고기 뼈) 꼴로 끼워 쌓아 굳기 전에도 미끄러지지 않게 함' },
    techs: ['herringbone'], links: [], src: ['galileoDome', 'disegnarecon'], words: '피렌체 두오모 대성당 돔 브루넬레스키 florence duomo dome brunelleschi', events: [[1420, 8, '피렌체 돔 공사 시작'], [1436, null, '피렌체 돔 마침']] }),
  B9({ id: 'panjeon', ko: '해인사 장경판전', local: '海印寺 藏經板殿', en: 'Janggyeong Panjeon, Haeinsa', old: '보안당(1488년 이름)', u1: '일터', u2: '창고', tags: ['종교(절 안 건물)'],
    region: '동아시아', place: '경남 합천 해인사', y: 1488, era: '처음 지은 해 모름 · 1457년 크게 다시 지음 · 1488년 학조 대사가 왕실 도움으로 다시 지어 「보안당」 · 1995년 세계유산', climate: '온대 · 산골',
    remain: ['확인됨', '판전 두 채가 지금도 목판을 지킴'], restore: ['원래대로', '돌봄'], material: ['나무', '기와', '흙'], structure: ['나무 짜임'], cool: '바람길 · 바닥 습기 다룸', roof: '맞배',
    size: '목판 81,258장으로 흔히 셈(셈법 따라 81,352 · 81,316 · 세계유산 기록 「8만」)', builder: '왕실 · 절', nowUse: '절 · 유산(목판 창고)', rooms: '수다라장 · 법보전 두 채 · 목판 꽂이', mat0: '나무', sec: 'panjeon', risk: '불 · 습기',
    history: [['옛 생각', '1488년에 처음 지음'], ['새 근거', '1457 · 1488년은 다시 지은 해 · 처음 해는 모름'], ['지금', '바람 · 습기를 다룬 옛 창고의 본보기']],
    more: { '바람 · 불 · 공기와 집': '칸마다 남쪽 · 북쪽 창 크기를 다르게, 위아래 창 크기도 다르게 내어 바람이 판전 안을 돌아 나가게 함(백과 서술 · 크기 비율은 원문 확인 전) · 바닥에 숯 · 횟가루 · 소금 · 모래를 켜켜이 깔아 습기를 다룬다는 서술(전해 오는 설명 · 발굴 확인 전)' },
    techs: ['windpath9'], links: [], src: ['ekPanjeon'], words: '해인사 장경판전 팔만대장경 목판 창고 판전 janggyeong panjeon tripitaka', events: [[1488, null, '장경판전 다시 지음(보안당)']] }),
  B9({ id: 'seokbinggo', ko: '경주 석빙고', local: '慶州 石氷庫', en: 'Seokbinggo (stone ice house), Gyeongju', old: '얼음 곳간', u1: '일터', u2: '창고',
    region: '동아시아', place: '경북 경주 월성', y: 1738, era: '1738년(영조 14) 나무 얼음 곳간을 돌로 고쳐 지음(비석) · 1741년 신유년에 자리를 옮김(문 위 글) — 백과의 「4년 뒤」와 맞지 않음 · 옛 자리는 서쪽 약 100 m', climate: '온대',
    remain: ['확인됨', '돌 아치 곳간이 남음 · 바람 구멍 덮개돌은 뒤에 바꿈'], restore: ['고쳐 지음', '덮개돌 · 둘레 정비'], material: ['화강암', '흙'], structure: ['쌓기', '아치'], cool: '땅에 묻은 돌방 · 바람 구멍',
    size: '길이 약 18.8 m · 너비 약 5.9 m · 높이 약 5 m · 들어가는 문 약 1.8 × 2.0 m', builder: '고을(부윤 조명겸)', nowUse: '유적 · 관광', rooms: '들어가는 문 · 돌 아치 방 · 천장 바람 구멍 셋', mat0: '돌', sec: 'icevault', risk: '물 스밈',
    history: [['옛 생각', '신라 때 얼음 곳간'], ['새 근거', '지금 것은 조선 18세기 돌 곳간'], ['지금', '돌 얼음 곳간의 대표']],
    more: { '바람 · 불 · 공기와 집': '흙으로 덮은 돌방 · 천장 바람 구멍 셋으로 더운 공기를 뺌 · 녹은 물은 바닥으로 빠지게 함(확인 전)' },
    techs: ['icehouse', 'roundarch'], links: ['고을 지도(경주)'], src: ['ekSeokbing', 'wkSeokbing'], words: '석빙고 얼음 곳간 경주 빙고 seokbinggo ice house', events: [[1738, null, '경주 석빙고 돌로 고쳐 지음'], [1741, null, '경주 석빙고 자리 옮김']] }),
  B9({ id: 'yakhchal', ko: '야크찰', local: 'یخچال', en: 'Yakhchāl (ice house)', old: '얼음 곳간', u1: '일터', u2: '창고',
    region: '서아시아 · 북아프리카', place: '이란(메이보드 · 케르만 등)', y: 1600, era: '대부분 지은 해 모름 · 메이보드 것은 사파비 왕조 때로 흔히 말함(확인 전)', climate: '마름(사막)', strength: '관찰됨',
    remain: ['확인됨', '여러 곳에 흙 돔이 남음'], restore: ['고쳐 지음', '흙 다시 바름'], material: ['말린 벽돌', '흙 · 짚 · 석회 바름'], structure: ['쌓기', '돔'], cool: '밤 하늘로 열 내보냄 · 그늘 벽 · 땅밑 구덩이', water: '카나트 물을 얕은 못에 댐',
    size: '메이보드 돔 높이 약 15 m · 그늘 벽 약 8 m(다른 곳 10 ~ 15 m) · 「18 m」는 케르만 얼음 곳간 이야기', builder: '마을 · 고을', nowUse: '유적 · 관광', rooms: '얕은 얼음 못 · 동서로 긴 그늘 벽 · 돔 밑 깊은 구덩이', mat0: '흙', sec: 'yakhchal', risk: '비 · 허물어짐',
    history: [['옛 생각', '사막에서 얼음은 못 만듦'], ['새 근거', '겨울밤 얕은 물이 밤하늘로 열을 빼앗겨 얼음'], ['지금', '전기 없이 식히는 지혜로 다시 봄']],
    more: { '바람 · 불 · 공기와 집': '겨울밤 깊이 40 ~ 50 cm의 얕은 못에 물을 대면 맑은 밤하늘로 열이 빠져 얼음 · 높은 그늘 벽이 낮 해를 막음 · 아침마다 얼음을 깨 돔 밑 구덩이에 쌓아 여름까지 둠(학회 논문)' },
    techs: ['icehouse', 'qanat'], links: [], src: ['plea2017', 'iranicaYakh', 'wkYakh'], words: '야크찰 얼음 곳간 이란 사막 돔 yakhchal ice house', events: [] }),
  B9({ id: 'eiffel', ko: '에펠탑', local: 'Tour Eiffel', en: 'Eiffel Tower', old: '300 m 탑', u1: '다스림', u2: '기념물', tags: ['일터(무선 탑)'],
    region: '유럽', place: '프랑스 파리', y: 1889, era: '1887년 1월 말 땅 파기 시작 · 1889년 3월 31일 마침(만국 박람회) · 20년 허가가 1909년 끝날 참에 무선에 쓰여 1910년부터 70년 더', climate: '서늘 · 대서양',
    remain: ['확인됨', '지금도 씀'], restore: ['원래대로', '7년마다 칠 · 돌봄(확인 전)'], material: ['쇠(연철)'], structure: ['쇠 격자'],
    size: '1889년 312 m(깃대 포함 · 뼈대 300 m) · 2022년 안테나로 330 m · 쇠 부품 18,038개 · 리벳 약 250만', builder: '에펠 회사', nowUse: '관광 · 방송 탑', rooms: '네 다리 · 층 셋 · 승강기', mat0: '쇠', risk: '녹 · 바람',
    history: [['옛 생각', '쓸모없고 흉한 탑'], ['새 근거', '무선 · 관측에 쓰여 살아남음'], ['지금', '도시를 대표하는 탑']],
    more: { '처음 평판': '1887년 2월 14일 「르 탕」에 실린 예술가 항의 글이 「쓸모없고 괴물 같은 에펠탑」이라 부름(구노 · 가르니에 · 모파상 등 이름)', '짜임 원리': '에펠 회사가 앞서 지은 쇠 다리(포르투 마리아 피아 다리 1877 · 가라비 다리 1884)와 같은 쇠 격자 짜임 — 바람을 흘려보내는 열린 뼈대', '지금 이어짐': '무선 전신 실험(1898) · 군 무선소(1909)로 쓸모가 생겨 헐리지 않음' },
    techs: ['ironlattice'], links: [], src: ['eiffelProtest', 'eiffelRadio', 'wkEiffel'], words: '에펠탑 파리 철탑 박람회 eiffel tower', events: [[1889, 3, '에펠탑 마침'], [1887, 2, '에펠탑 반대 예술가 글']] }),
  B9({ id: 'kowloon', ko: '구룡채성', local: '九龍寨城', en: 'Kowloon Walled City', old: '구룡성채', u1: '사는 집', u2: '여러 층 집', tags: ['지킴 성곽(옛 청나라 진지)'], auto9: true,
    region: '동아시아', place: '홍콩 구룡', y: 1950, era: '청나라 진지(1847년 성벽) · 1898년 조차 때 빠짐 · 1899년 영국이 청 관리를 내보냈으나 중국이 관할을 주장해 홍콩 당국이 손을 거의 대지 않음 · 1987년 1월 14일 허물기 발표 · 1993년 3월 23일 ~ 1994년 4월 허묾 · 1995년 12월 22일 공원', climate: '덥고 습함(아열대)',
    remain: ['없음', '1994년 허물고 공원'], restore: ['해당 없음', '옛 관아 건물 · 성문 터만 공원에 남김'], material: ['철근 콘크리트', '벽돌'], structure: ['쌓기'], heat: '—', cool: '창 · 선풍기(확인 전)', water: '땅밑 우물 · 펌프(확인 전)',
    size: '약 2.6 ha(6.5 에이커) · 1987년 정부 조사 약 33,000명(「5만」은 어림)', builder: '살던 사람 · 집주인(허가 없이)', cost: '확인 전', nowUse: '공원', rooms: '10층 넘는 건물 수백 채가 붙어 하나처럼 · 골목 · 가게 · 작은 공장', mat0: '콘크리트', roof: '평지붕', risk: '불 · 무너짐 · 위생',
    rebuild: ['없음', '헐고 공원으로 바꿈 · 다시 지은 일 없음'],
    history: [['옛 생각', '법 밖의 무서운 곳'], ['새 근거', '법이 닿지 않아 집이 위로 쌓인 땅 — 살림 · 가게 · 공장이 섞인 마을'], ['지금', '고밀 도시를 말할 때 드는 보기']],
    techs: [], links: ['도시가 바뀌는 길'], src: ['lcsdKowloon', 'wkKowloon'], words: '구룡채성 구룡성채 홍콩 고밀 kowloon walled city', events: [[1987, 1, '구룡채성 허물기 발표'], [1993, 3, '구룡채성 허물기 시작'], [1995, 12, '구룡채성 공원 엶']] }),
  FORT({ id: 'palmanova', ko: '팔마노바', local: 'Palmanova', en: 'Palmanova', old: '팔마 노바', u2: '도성', site: '평지',
    region: '유럽', place: '이탈리아 북동부', y: 1593, era: '1593년 10월 7일 베네치아가 터를 잡음 · 1658 ~ 1690년 둘째 고리 · 1806 ~ 1813년 나폴레옹 때 바깥 고리 · 2017년 세계유산(베네치아 방어 시설 묶음)', climate: '온대',
    remain: ['확인됨', '아홉 뿔 별 꼴 성벽 · 해자 · 도시가 남음'], restore: ['원래대로', '돌봄'], material: ['흙', '벽돌', '돌'], structure: ['쌓기', '다지기'], water: '마른 해자 · 물 해자',
    size: '아홉 뿔 별 꼴 · 둘레 고리 셋', builder: '베네치아 공화국', roof: '해당 없음', mat0: '흙 · 벽돌', plan: 'star9', sec: null, rooms: '가운데 육각 광장 · 부채살 길 · 성문 셋 · 뿔 보루 아홉',
    history: [['옛 생각', '한 사람이 그린 이상 도시'], ['새 근거', '설계한 사람이 갈림(스카모치 · 사보르냔 · 로리니 11각 안)'], ['지금', '별 꼴 성 도시가 거의 그대로 남은 보기']],
    techs: ['bastion', 'moat'], links: ['동서고금 무기 도감(대포 · 짝 칸)'], src: ['wkPalmanova'], words: '팔마노바 별 꼴 성 이상 도시 베네치아 palmanova star fort', events: [[1593, 10, '팔마노바 터 잡음']] }),
  FORT({ id: 'cairocitadel', ko: '카이로 성채', local: 'قلعة صلاح الدين', en: 'Cairo Citadel (Citadel of Saladin)', old: '살라딘 성채', u2: '성채', site: '언덕(무카탐 끝자락)',
    region: '서아시아 · 북아프리카', place: '이집트 카이로', y: 1176, era: '1176년 살라딘이 짓기 시작 · 알카밀 때 마치고 1207년 무렵 들어옴 · 1870년대 압딘 궁으로 옮길 때까지 약 700년 다스림 자리 · 1979년 세계유산(역사 도시 카이로)', climate: '마름(사막)',
    remain: ['확인됨', '성벽 · 탑 · 모스크가 남음'], restore: ['고쳐 지음', '여러 때 더 짓고 고침'], material: ['돌'], structure: ['쌓기'],
    size: '확인 전', builder: '왕조(아이유브 · 맘루크 · 오스만)', roof: '해당 없음', mat0: '돌', plan: null, sec: 'wall', rooms: '성벽 · 탑 · 궁 · 무함마드 알리 모스크(1830 ~ 1848년 무렵)',
    history: [['옛 생각', '살라딘 한 사람의 성'], ['새 근거', '여러 왕조가 약 700년 다스림 자리로 고쳐 씀'], ['지금', '박물관 · 모스크 · 관광']],
    more: { '지금 이어짐': '다스림 자리 → 군 · 박물관 · 관광 — 쓰임이 바뀌며 남음' },
    techs: ['gate'], links: [], src: ['cairoAbdeen'], words: '카이로 성채 살라딘 무함마드 알리 cairo citadel saladin', events: [[1176, null, '카이로 성채 짓기 시작']] }),
  B9({ id: 'sampoong', ko: '삼풍백화점', local: '三豊百貨店', en: 'Sampoong Department Store', old: '—', u1: '일터', u2: '장터 가게',
    region: '동아시아', place: '서울 서초', y: 1989, era: '1989년 엶 · 1995년 6월 29일 무너짐(502명 죽음) · 지금 그 자리에 다른 건물', climate: '온대',
    remain: ['없음', '1995년 무너진 뒤 치움'], restore: ['해당 없음', '다시 짓지 않음'], material: ['철근 콘크리트'], structure: ['기둥 · 판'], heat: '확인 전', cool: '확인 전',
    size: '땅위 5층 · 땅밑 4층(확인 전)', builder: '회사', cost: '확인 전', nowUse: '없음(자리에 다른 건물)', rooms: '두 동 · 가게 층', mat0: '콘크리트', roof: '평지붕', risk: '무너짐',
    history: [['옛 생각', '큰 건물은 저절로 튼튼함'], ['새 근거', '설계 바꿈 · 짐 · 관리가 겹쳐 무너짐'], ['지금', '짓는 법 · 안전 점검을 바꾼 계기로 봄']],
    bad: { fail: ['튼튼함'], say: '처음 설계보다 층을 늘리고 기둥을 가늘게 하는 등 설계를 바꿈 · 무거운 것을 위에 올리고 옮김 · 금이 간 것을 보고도 문을 열어 둠 — 조사 보도가 든 까닭들(하나로 정하지 않음) · 「처음엔 사무 건물로 설계」라는 말은 확인 전' },
    techs: [], links: [], src: ['wkSampoong', 'snSampoong'], words: '삼풍백화점 무너짐 붕괴 서초 sampoong', events: [[1995, 6, '삼풍백화점 무너짐']] }),
  B9({ id: 'panama', ko: '파나마 운하', local: 'Canal de Panamá', en: 'Panama Canal', old: '—', u1: '길', u2: '운하', form: '물 다루기 한 벌',
    region: '메소아메리카', place: '파나마(중앙아메리카)', y: 1914, era: '1881 ~ 1889년 프랑스가 물높이 같은 운하로 파다 그만둠 · 1904 ~ 1914년 미국이 갑문 운하로 바꿔 마침', climate: '덥고 습함',
    remain: ['확인됨', '지금도 배가 다님'], restore: ['고쳐 지음', '2016년 큰 갑문 새로 더함(확인 전)'], material: ['콘크리트', '흙', '쇠 문'], structure: ['쌓기', '물 다루기'], water: '호수 물로 갑문을 채움',
    size: '길이 약 82 km(확인 전) · 갑문 세 곳(가툰 · 페드로 미겔 · 미라플로레스)', builder: '나라(프랑스 회사 → 미국)', nowUse: '배 길', rooms: '갑문 · 사람이 만든 호수(가툰) · 깎은 산길(쿨레브라)', mat0: '콘크리트', risk: '산사태 · 가뭄',
    history: [['옛 생각', '바다와 바다를 곧게 이음'], ['새 근거', '물높이 같은 운하는 실패 · 갑문으로 산을 넘어감'], ['지금', '갑문 운하의 대표']],
    bad: { fail: ['쓸모'], say: '프랑스 첫 공사(1881 ~ 1889)는 물높이 같은 운하를 고집해 산 · 큰물 · 병 · 돈 문제로 그만둠 — 땅에 맞지 않는 설계의 보기' },
    techs: ['canallock'], links: [], src: ['acpFrench', 'acpLocks', 'wkPanama'], words: '파나마 운하 갑문 panama canal locks', events: [[1914, 8, '파나마 운하 엶']] }),
  B9({ id: 'moai', ko: '라파누이 모아이 · 아후', local: 'Moai · Ahu', en: 'Moai and Ahu, Rapa Nui', old: '이스터섬 석상', u1: '종교', u2: '제단', tags: ['무덤(아후 안에 묻음 · 학설)'],
    region: '오세아니아', place: '칠레 라파누이(이스터섬)', y: 1200, era: '10 ~ 16세기에 아후(돌 단)를 쌓고 모아이를 세움 · 1995년 세계유산', climate: '덥고 습함(바다 섬)',
    remain: ['확인됨', '모아이 수백 개 · 아후 여럿(쓰러졌다 다시 세운 것 있음)'], restore: ['고쳐 지음', '20세기에 쓰러진 상을 다시 세운 곳(확인 전)'], material: ['응회암', '현무암'], structure: ['쌓기'],
    size: '모아이 약 900개 안팎(확인 전)', builder: '섬 사람(씨족)', nowUse: '유적 · 관광 · 섬 사람의 성스러운 곳', rooms: '돌 단(아후) · 그 위 상 · 앞 마당', mat0: '돌', strength: '학설', risk: '풍화 · 바닷물',
    history: [['옛 생각', '섬 사람이 숲을 다 베어 스스로 무너짐'], ['새 근거', '돌 텃밭 조사 · 유럽 사람이 온 뒤 병 · 노예 사냥이 컸다는 연구'], ['지금', '두 학설이 갈림']],
    views: ['믿는 사람의 말(라파누이 전통): 조상을 기리고 마을을 지켜 준다는 말이 전함 · 지금도 섬 사람에게 성스러운 곳', '학계의 말: 씨족마다 조상 상을 세운 의례 터로 봄 · 옮긴 법은 세운 채 흔들며 걷게 했다는 실험 · 학설'],
    more: { '버려진 까닭': '두 학설 나란히 — ① 숲을 다 베어 사람 수가 무너졌다(다이아몬드 2005) ② 사람 수는 크게 줄지 않았고 유럽 사람이 온 뒤 병 · 노예 사냥으로 줄었다(헌트 · 리포 · 2024년 돌 텃밭 조사) · 판정 없음' },
    techs: ['roller'], links: [], src: ['rapaSci', 'wkRapanui'], words: '모아이 아후 라파누이 이스터섬 석상 moai ahu rapa nui easter island', events: [] }),
  B9({ id: 'catalhoyuk', ko: '차탈회위크', local: 'Çatalhöyük', en: 'Çatalhöyük', old: '차탈휘위크', u1: '사는 집', u2: '흙집', auto9: true,
    region: '서아시아 · 북아프리카', place: '튀르키예 코니아', y: -7400, era: '동쪽 언덕에 기원전 7400 ~ 6200년 신석기 18층 · 2012년 세계유산', climate: '마름(높은 들)',
    remain: ['확인됨', '발굴한 집터 · 벽화 · 언덕(높이 최대 약 20 m)'], restore: ['그림 · 모형만', '발굴 터에 지붕을 씌워 지킴'], material: ['진흙벽돌', '흙', '나무'], structure: ['쌓기'], heat: '집 안 화덕 · 화로', cool: '두꺼운 흙벽',
    size: '언덕 높이 최대 약 20 m(확인 전)', builder: '마을 사람', nowUse: '유적 · 관광', rooms: '길 없이 등을 맞댄 집 · 지붕으로 드나드는 사다리 · 큰 방 · 곳간', mat0: '흙', roof: '평지붕', risk: '비 · 허물어짐',
    rebuild: ['확인 전', '발굴 터 옆에 본뜬 집을 지어 보여 준다는 소개가 있음(원문 확인 전)'],
    history: [['옛 생각', '가장 이른 도시'], ['새 근거', '길 · 큰 건물 없이 집이 붙은 큰 마을'], ['지금', '「도시」인지 「큰 마을」인지 갈림']],
    more: { '왜 이 꼴': '길 없이 집이 등을 맞대고 붙고 지붕으로 드나듦 — 지붕이 곧 길 · 마당(세계유산 기록)' },
    techs: [], links: [], src: ['catalDate'], words: '차탈회위크 신석기 흙집 언덕 catalhoyuk neolithic', events: [] })
);
WHS_APPLY([
  ['colosseum', '91', 1980, 'Historic Centre of Rome', 'monuments of antiquity (like the Colosseum, the Pantheon, the complex of the Roman and the Imperial Forums)'],
  ['karnak', '87', 1979, 'Ancient Thebes with its Necropolis', 'With the temples and palaces at Karnak and Luxor, and the necropolises of the Valley of the Kings and the Valley of the Queens, Thebes is a striking testimony to Egyptian civilization at its height.'],
  ['duomo', '174', 1982, 'Historic Centre of Florence', 'Its 600 years of extraordinary artistic activity can be seen above all in the 13th-century cathedral (Santa Maria del Fiore)'],
  ['panjeon', '737', 1995, 'Haeinsa Temple Janggyeong Panjeon, the Depositories for the Tripitaka Koreana Woodblocks', 'The buildings of Janggyeong Panjeon, which date from the 15th century, were constructed to house the woodblocks'],
  ['palmanova', '1533', 2017, 'Venetian Works of Defence between the 16th and 17th Centuries', ''],
  ['cairocitadel', '89', 1979, 'Historic Cairo', 'During the Ayyubid state (1176 AD), the citadel was established as the headquarters of government.'],
  ['moai', '715', 1995, 'Rapa Nui National Park', 'From the 10th to the 16th century this society built shrines and erected enormous stone figures known as moai'],
  ['catalhoyuk', '1405', 2012, 'Neolithic Site of Çatalhöyük', 'It features a unique streetless settlement of houses clustered back to back with roof access into the buildings.']
]);
BUILDINGS.find(e => e.id === 'cairocitadel').fall = ['남음', '—', '여러 왕조가 고쳐 쓰며 남음'];
BUILDINGS.find(e => e.id === 'palmanova').fall = ['남음', '—', '별 꼴 성벽 · 해자가 거의 그대로 남음'];

/* 새 기술 넷 */
TECHS.push(
  WAYTECH({ id: 'balloonframe', ko: '가벼운 나무 뼈대(벌룬 프레임)', local: 'Balloon frame', en: 'Balloon framing', old: '샛기둥 짜기', t1: '짜기', t2: '가벼운 나무 뼈대', region: '북아메리카', place: '미국 시카고에서 퍼짐', y: 1832,
    era: '1832 ~ 1833년 무렵 시카고에서 퍼짐 · 누가 처음 했는지는 갈림', solves: '굵은 나무 · 짜맞춤 솜씨 없이 공장 못 · 켠 나무로 집을 빨리 지음',
    principle: ['가는 켠 나무(샛기둥)를 촘촘히 세움', '이음을 못으로 박음', '겉에 판자를 대어 버팀'], other: '굵은 나무 짜맞춤', usedIn: [],
    history: [['옛 생각', '굵은 나무를 장부로 짜 맞춤'], ['새 근거', '못 · 켠 나무가 싸지며 가는 나무 뼈대로'], ['지금', '나무 집 짓기의 바탕(뒤에 층마다 끊는 짜기로 바뀜)']], src: ['wkFraming'], words: '벌룬 프레임 경골 목조 샛기둥 balloon frame stud' }),
  WAYTECH({ id: 'herringbone', ko: '빗살 쌓기(물고기 뼈 쌓기)', local: 'Spina pesce', en: 'Herringbone brickwork', old: '—', t1: '둥근 지붕', t2: '빗살 쌓기', region: '유럽', place: '이탈리아 피렌체', y: 1420,
    era: '1420 ~ 1436년 피렌체 돔', solves: '받침틀 없이 쌓는 동안 벽돌이 안으로 미끄러지지 않게 함',
    principle: ['눕힌 벽돌 사이사이에 세운 벽돌을 끼움', '세운 벽돌이 빗살 꼴로 돌아 올라감', '한 줄씩 굳으며 스스로 버팀'], other: '나무 받침틀(센터링)', usedIn: ['duomo'],
    history: [['옛 생각', '넓은 돔은 받침틀이 꼭 있어야 함'], ['새 근거', '빗살로 끼워 받침틀 없이 쌓음'], ['지금', '어떻게 버티는지 지금도 연구']], src: ['galileoDome'], words: '빗살 쌓기 헤링본 물고기 뼈 벽돌 herringbone spina pesce', sec: 'herringbone' }),
  WAYTECH({ id: 'icehouse', ko: '얼음 갈무리', local: '氷庫', en: 'Ice house', old: '빙고', t1: '식힘', t2: '얼음 갈무리', region: '동아시아', place: '세계 곳곳', y: -1000,
    era: '오래전부터(한반도 신라 기록 · 이란 야크찰 · 유럽 얼음 곳간)', solves: '겨울 얼음을 여름까지 남김',
    principle: ['땅에 묻거나 두꺼운 벽으로 바깥 열을 막음', '위로 더운 공기를 빼고 녹은 물을 아래로 뺌', '얼음 사이에 짚 · 왕겨를 채움(확인 전)'], other: '냉장고', usedIn: ['seokbinggo', 'yakhchal'],
    history: [['옛 생각', '여름 얼음은 귀한 것'], ['새 근거', '흙 · 돌 · 바람으로 얼음을 오래 둠'], ['지금', '전기 냉장으로 바뀜']], src: ['ekSeokbing', 'plea2017'], words: '얼음 곳간 빙고 석빙고 ice house', sec: 'icevault' }),
  WAYTECH({ id: 'ironlattice', ko: '쇠 격자', local: 'Treillis métallique', en: 'Wrought-iron lattice', old: '—', t1: '짜기', t2: '쇠 격자', region: '유럽', place: '프랑스 · 포르투갈 다리 · 탑', y: 1877,
    era: '19세기 후반 쇠 다리에서 다듬어져 탑으로', solves: '가벼운 쇠로 높고 길게 · 바람을 흘려보냄',
    principle: ['짧은 쇠 막대를 세모로 엮음', '리벳으로 이음', '열린 뼈대라 바람을 덜 받음'], other: '돌 · 벽돌 탑', usedIn: ['eiffel'],
    history: [['옛 생각', '높은 탑은 돌로'], ['새 근거', '쇠 격자로 300 m'], ['지금', '송전탑 · 방송 탑으로 이어짐']], src: ['wkEiffel'], words: '쇠 격자 트러스 리벳 연철 lattice truss' }),
  WAYTECH({ id: 'windpath9', ko: '창 크기 바람길', local: '—', en: 'Cross ventilation by window size', old: '—', t1: '바람길', t2: '창 크기 바람길', region: '동아시아', place: '해인사 장경판전', y: 1488,
    era: '15세기 판전', solves: '습기를 빼고 바람을 고르게 돌림',
    principle: ['앞뒤 창 크기를 다르게 냄', '위아래 창 크기도 다르게 냄', '들어온 바람이 방 안을 돌아 나감'], other: '기계 환기', usedIn: ['panjeon'],
    history: [['옛 생각', '창은 크면 좋음'], ['새 근거', '크기를 다르게 해 바람을 돌림'], ['지금', '옛 창고 숨쉬기 연구로 이어짐(확인 전)']], src: ['ekPanjeon'], words: '판전 창 바람길 환기 ventilation', sec: 'panjeon' })
);
TECH_AXIS.find(a => a[0] === '바람길')[1].push('창 크기 바람길');
[['roundarch', ['colosseum', 'seokbinggo']], ['qanat', ['yakhchal']], ['canallock', ['panama']], ['bastion', ['palmanova']], ['moat', ['palmanova']], ['gate', ['cairocitadel']], ['roller', ['moai']]]
  .forEach(([t, ids]) => { const x = TECHS.find(e => e.id === t); if (x) ids.forEach(i => { if (!x.usedIn.includes(i)) x.usedIn.push(i); }); });

/* 이미 있는 표제어에 새 칸 */
const MORE9 = {
  greatwall: { '누가 언제 쌓았나': '기원전 7세기 무렵부터 여러 나라 · 왕조가 쌓음 · 2012년 중국 조사 성벽 21,196 km 가운데 명 성벽 약 8,852 km(약 42%)', '왜 이 꼴': '북쪽 경계를 따라 산마루를 타고 길게 이어짐 — 한 번에 쌓은 한 벽이 아님' },
  seoulwall: { '누가 언제 쌓았나': '1396년 태조 때 흙 · 돌로 처음 쌓음 · 1422년 세종 때 돌로 고쳐 쌓음 · 1704년 숙종 때 크게 고침 — 성돌 꼴 · 크기로 때를 가름', '불 · 더위와 건물': '1426년 2월 한양 큰불(집 약 2,170채)로 금화도감을 둠 — 불을 막는 관청' },
  insula: { '불 · 더위와 건물': '서기 6년 로마에 불 끄는 부대(비길레스)를 둠(카시우스 디오 55권 26장) · 높은 나무 · 벽돌 공동 주택은 불에 약했음' },
  ondol: { '바람 · 불 · 공기와 집': '구들 틈으로 연기 · 일산화탄소가 샐 수 있음 · 연탄을 때던 1964 ~ 1993년 한국에서 해마다 1,000명 넘게 죽음(1980년 약 2,400명 — Epidemiology and Health 2020)' },
  chartres: { '짜임 원리': '공중 버팀벽이 벽을 밖에서 받쳐 벽을 얇게 하고 창을 크게 냄 · 색유리 약 2,600 m²(1205 ~ 1240년 무렵) · 창 수는 셈법 따라 167 ~ 176' },
  angkorwat: { '왜 이 꼴': '드물게 서쪽을 봄 · 가운데 다섯 탑은 메루산 · 둘레 해자(너비 약 190 m)는 바다를 본뜸(학계 해석)', '버려진 까닭': '한꺼번에 버려지지 않고 15세기 무렵 서서히 사람이 줄었다는 연구(PNAS 2019) · 물길 고장 · 큰물 · 가뭄 학설' },
  hanok: { '재료 · 짜맞춤': '나무를 장부 · 촉으로 짜 맞추고 못을 거의 쓰지 않음 · 흙벽 · 기와 · 한지 — 고칠 때 풀어 바꿀 수 있음' }
};
Object.entries(MORE9).forEach(([id, m]) => { const e = ALL9(id); if (e) e.more = Object.assign(e.more || {}, m); });
function ALL9(id) { return BUILDINGS.find(b => b.id === id) || TECHS.find(t => t.id === id); }
ALL9('greatwall').myths.push('wallming');
ALL9('greatwall').src.push('cbcWall'); ALL9('seoulwall').src.push('seoulWallNews', 'ekGeumhwa'); ALL9('insula').src.push('dio55'); ALL9('ondol').src.push('coEpi'); ALL9('chartres').src.push('wkChartresGlass'); ALL9('angkorwat').src.push('angkorPnas', 'wkAngkor');

/* 복원 이력 — 언제 · 누가 · 무엇을 · 원칙 넷에 맞나 */
const RLOG9 = {
  mireuksa: [['1915', '일제 총독부', '무너질 듯한 서쪽 면을 콘크리트로 덧발라 막음', '논란', '원형을 가리고 되돌리기 어려움'], ['2001 ~ 2019', '나라 연구소', '풀어 다시 쌓음 · 남아 있던 6층까지만 · 옛 돌 약 80% 다시 씀', '논란', '짐작으로 9층을 다 쌓지 않음(제9조에 맞음) · 공사 관리 지적은 확인 전']],
  djoser: [['기원전 13세기', '카엠와세트(람세스 2세의 아들)', '옛 왕 피라미드 · 무덤에 이름 · 고친 글을 새김', '논란', '「옛것을 고친 첫 사람」이라 부르기도 하나 실제로 얼마나 고쳤는지는 의문 — 이름을 되살린 일로 보는 쪽(Heritage 2022)']],
  carcassonne: [['1853 ~ 1879', '비올레르뒤크', '두 겹 성벽 · 탑을 크게 다시 쌓음 · 원뿔 슬레이트 지붕', '논란', '짐작으로 더한 부분 — 제9조 「짐작에서 멈춤」과 어긋난다는 비판']],
  sungnyemun: [['2008 ~ 2013', '나라', '불탄 문루를 다시 지음 · 옛 부재를 되도록 다시 씀', '논란', '단청 · 재료 문제 지적(확인 전)']],
  parthenon: [['1975 ~ 지금', '아크로폴리스 복원 사업', '녹슨 쇠 꺾쇠를 바꾸고 흩어진 돌을 제자리에 · 새 돌은 색으로 가름', '확인 전', '옛것 · 새것을 가름(제12조)에 맞춘다는 소개(원문 확인 전)']],
  gyeongbok: [['1990 ~ 지금', '나라', '헐린 전각을 차례로 다시 지음', '확인 전', '옛 그림 · 발굴로 자리를 찾음 — 원칙 넷 맞춤은 전각마다 다름']]
};
Object.entries(RLOG9).forEach(([id, r]) => { const e = ALL9(id); if (e) e.rlog = r; });
ALL9('mireuksa').src.push('segyeMireuk'); ALL9('djoser').src.push('khaemMdpi'); ALL9('carcassonne').src.push('wkCarcassonne', 'venice');

/* 분류 일치도(κ) — 따로 두 번 잼 · 아래 값은 9판 시험 때 채움 */
const KAPPA = [
  { no: '1번째(코드북 v1)', n: 40, hard: 15, k: '두 코더 0.94 · 0.94(표제어 값과) · 코더끼리 1.00', fix: '갈린 2줄: 온양 행궁(코더 「다스림」) · 구룡채성(코더 「지킴 성곽」) → 규칙 더함: ① 지은 까닭으로 가름(누가 썼는지 아님) ③ 처음 건물이 거의 없어지고 새 건물로 이름난 곳은 새 쓰임 ④ 물이 건너는 다리 · 둑 위 길은 물' },
  { no: '2번째(코드북 v2 · 새 표본)', n: 40, hard: 13, k: '두 코더 0.92 · 0.94(표제어 값과) · 코더끼리 0.97 · 경계 줄만 0.91', fix: '표제어 쪽 잘못 2 고침: 에우팔리노스 굴 길 → 물(물을 나르려 판 굴) · 숭례문 다스림 → 지킴 성곽(도성 문). 고치기 전 표제어 값과 0.86 · 0.89 · 남은 갈림: 바그다드 둥근 도시(지킴 성곽 ↔ 다스림)' }
];
const KAPPA_NOTE = '표본은 도감의 실제 표제어(만든 보기 0) · 1번째와 2번째는 다른 표본(경계 사례 1줄만 겹침) · 코더는 사람이 아니라 AI 코더 둘씩(서로 보지 않고 따로) — 같은 계열 모델이라 높게 나올 수 있어 사람 코더 재기가 남음 · 경계 사례 지정 28줄 가운데 기술 1(고타쓰)은 쓰임 축이 아니라 빼고 뽑음';

const MORE_PROMPT9 = {
  colosseum: 'Roman Colosseum as built around 80 AD: elliptical stone amphitheatre with three tiers of arches and an attic, canvas awning on masts, empty arena, no people',
  karnak: 'Karnak temple complex in ancient Thebes: massive pylon gateways and a hall of 134 giant papyrus columns, painted reliefs, desert light, no people',
  duomo: 'Florence Cathedral dome by Brunelleschi: octagonal red-brick double-shell dome with white ribs above the city roofs, 15th century, no people',
  panjeon: 'Janggyeong Panjeon at Haeinsa temple: two long plain wooden halls with lattice windows of different sizes, rows of wooden printing blocks inside, mountain forest, no people',
  seokbinggo: 'Gyeongju Seokbinggo: a stone ice house half buried under a grass mound, arched stone entrance and three small vent caps on top, no people',
  yakhchal: 'Persian yakhchal ice house: tall conical mud-brick dome beside a long high shade wall and shallow freezing pools, desert, no people',
  eiffel: 'Eiffel Tower newly finished in 1889: wrought-iron lattice tower over the Paris exhibition grounds, no people',
  kowloon: 'Kowloon Walled City as a dense block of attached concrete residential towers seen from far away, around 1980s, no people visible',
  palmanova: 'Aerial view of Palmanova: a nine-pointed star fortress town with radial streets meeting at a hexagonal square, moats and earthworks, no people',
  cairocitadel: 'Cairo Citadel on a hill: medieval stone walls and towers with the domes and minarets of the Muhammad Ali mosque above the city, no people',
  sampoong: 'Simple neutral diagram-like illustration of a five-storey department store building in Seoul in the early 1990s, plain style, no people, no disaster scene',
  panama: 'Panama Canal locks: a ship rising in a concrete lock chamber between steel gates, tropical forest and lake behind, no people',
  moai: 'Rapa Nui ahu platform with a row of standing moai statues facing inland, grass and sea, no people',
  catalhoyuk: 'Reconstruction of Neolithic Catalhoyuk: mud-brick houses packed together without streets, ladders on flat roofs as entrances, no people',
  balloonframe: 'Diagram of a 19th-century balloon frame house: thin sawn studs nailed together before sheathing, labeled simply, no people',
  herringbone: 'Diagram of herringbone brickwork in a dome: courses of flat bricks interrupted by upright bricks in a spiral pattern, no people',
  icehouse: 'Cross-section diagram of a traditional ice house: underground stone chamber, ice blocks with straw, vent on top, drain below, no people',
  ironlattice: 'Diagram of a wrought-iron lattice tower leg: triangulated iron bars joined with rivets, no people',
  windpath9: 'Diagram of a wooden storage hall with different sized front and back windows and arrows showing air moving through, no people'
};

/* 첫 쪽 주소 둘 → 쪽 주소(이 창에서 두 누리집이 열리지 않아 원문 대조 전 · 층은 2차로 둠) */
SRC.lawBuried.u = 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EB%A7%A4%EC%9E%A5%EC%9C%A0%EC%82%B0%EB%B3%B4%ED%98%B8%EB%B0%8F%EC%A1%B0%EC%82%AC%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0';
SRC.lawBuried.tier = '2차'; SRC.lawBuried.c = '법령 · 공공 누리 · 이 창에서 열리지 않아 조문 대조 전';
SRC.royal.u = 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?VdkVgwKey=13,01170000,11';
SRC.royal.t = '국가유산포털 「서울 경복궁」 기록 쪽'; SRC.royal.tier = '2차'; SRC.royal.c = '공공누리 · 유형 확인 전 · 이 창에서 열리지 않아 원문 대조 전';

/* 짝 맞춤 — 건물 「쓴 기술」과 기술 「쓴 건물」을 서로 채움(9판 시험에서 빠짐 70을 찾음) */
const PAIR_FIX = { before: [0, 0] };
(() => {
  const B = Object.fromEntries(BUILDINGS.map(b => [b.id, b])), T = Object.fromEntries(TECHS.map(t => [t.id, t]));
  BUILDINGS.forEach(b => (b.techs || []).forEach(t => { if (T[t] && !T[t].usedIn.includes(b.id)) { T[t].usedIn.push(b.id); PAIR_FIX.before[1]++; } }));
  TECHS.forEach(t => (t.usedIn || []).forEach(id => { if (B[id] && !B[id].techs.includes(t.id)) { B[id].techs.push(t.id); PAIR_FIX.before[0]++; } }));
})();

/* κ 두 번째 재기에서 찾은 갈래 잘못 둘 — 코드북 v2 규칙 1(지은 까닭)로 고침 */
(() => {
  const ep = BUILDINGS.find(b => b.id === 'eupalinos'); if (ep) { ep.u1 = '물'; ep.u2 = '물길'; ep.tags = [...(ep.tags || []), '길(굴)']; }
  const sn = BUILDINGS.find(b => b.id === 'sungnyemun'); if (sn) { sn.u1 = '지킴 성곽'; sn.u2 = '도성'; sn.tags = [...(sn.tags || []), '다스림(나라 문 · 기념물)']; sn.fall = ['불', '2008', '2008년 2월 불로 문루 대부분이 탐 · 2013년 다시 지음']; }
  REF_NAMES['길'] = REF_NAMES['길'].filter(n => n !== '에우팔리노스 굴'); REF_NAMES['물'].push('에우팔리노스 굴');
})();

/* 밀린 줄 1 · 2 — 화산재 콘크리트 · 쐐기돌 */
ALL9('colosseum').more['짜임 원리'] += ' · 기초 · 천장에 로마 콘크리트(석회에 화산재를 섞었다는 설명이 흔함 · 이 건물만 잰 연구는 확인 전)';
ALL9('roundarch').more = Object.assign(ALL9('roundarch').more || {}, { '짜임 원리': '맨 위 쐐기돌(이맛돌)이 양쪽 돌을 눌러 잠그면 무게가 아치를 따라 옆 · 아래로 흐름 · 쌓는 동안은 나무 받침틀로 받치고 쐐기돌을 넣은 뒤 뗌' });
