/* 12판 — 밀린 「일부」 줄 채우기 · 1-12 건물 터 사람 뼈 · 1-16 발굴 지원 */
const S12 = (t, u, tier, c) => ({ t, u, c: c || (tier === '1차' ? '원문 · 짧은 인용만' : tier === '대중' ? '뉴스 · 대중 글' : '소개 글 · 백과'), tier, got: '2026-12-17' });
Object.assign(SRC, {
  termitePnas: S12('King · Ocko · Mahadevan, 「흰개미 둔덕은 하루 기온 바뀜으로 숨 쉼」 PNAS 2015', 'https://softmath.seas.harvard.edu/publication/termite-mounds-harness-diurnal-temperature-oscillations-for-ventilation/', '1차', '논문 · 짧은 인용만'),
  termiteJeb: S12('Ocko 외, 「햇볕으로 숨 쉬는 아프리카 흰개미 둔덕」 J. Exp. Biol. 2017', 'https://softmath.seas.harvard.edu/publication/solar-powered-ventilation-of-african-termite-mounds/', '1차', '논문 · 짧은 인용만'),
  pearceEast: S12('건축가 쪽 소개 — Eastgate', 'https://mickpearce.com/Eastgate.html', '2차'),
  asmeTermite: S12('학회 잡지 기사 — 「흰개미가 공학자에게 가르치는 것」(2019)', 'https://asme.org/topics-resources/content/what-termites-can-teach-engineers', '대중'),
  wkEastgate: W('Wikipedia — Eastgate Centre, Harare', 'https://en.wikipedia.org/wiki/Eastgate_Centre,_Harare'),
  alhCharles: S12('알람브라 관리 기관 — 카를 5세 궁', 'https://www.alhambra-patronato.es/en/edificios-lugares/palace-of-charles-v', '2차'),
  wkCharles: W('Wikipedia — Palace of Charles V', 'https://en.wikipedia.org/wiki/Palace_of_Charles_V'),
  wkRyugyong: W('Wikipedia — Ryugyong Hotel', 'https://en.wikipedia.org/wiki/Ryugyong_Hotel'),
  wtRyugyong: S12('워싱턴 타임스 — 손님 없는 호텔에 불빛(2018-12-29)', 'https://www.washingtontimes.com/news/2018/dec/29/worlds-tallest-empty-hotel-lit-up-with-n-korean-pr/', '대중'),
  gwrLean: S12('기네스 세계 기록 — 가장 많이 기운 사람이 지은 건물', 'https://www.guinnessworldrecords.com/world-records/farthest-manmade-leaning-building', '2차'),
  digiKarnak: S12('UCSC Digital Karnak — 아크메누', 'https://digitalkarnak.ucsc.edu/Akhmenu', '2차'),
  merer: W('Wikipedia — Diary of Merer(와디 알자르프 파피루스)', 'https://en.wikipedia.org/wiki/Diary_of_Merer'),
  aeraGiza: S12('AERA — 기자 일꾼 마을 발굴(헤이트 엘구랍)', 'https://aeraweb.org/?p=249', '1차', '발굴단 보고 · 짧은 인용만'),
  edwards2003: S12('Edwards, 「피라미드 경사로」 2003', 'https://people.smu.edu/mboulanger/files/2023/08/Edwards_2003.pdf', '1차', '논문'),
  hiroCity: S12('히로시마시 — 원폭 돔 보존의 길(시 기록)', 'https://www.city.hiroshima.lg.jp/english/peace/1029869/1009931.html', '1차', '시 공식 기록 · 짧은 인용만'),
  covRuins: S12('코번트리 대성당 — 폐허', 'https://www.coventrycathedral.org.uk/locations/the-ruins', '2차'),
  heCov: S12('잉글랜드 유산청 블로그 — 코번트리 대성당의 파괴와 다시 태어남(2019)', 'https://heritagecalling.com/2019/08/14/the-destruction-and-rebirth-of-coventry-cathedral', '2차'),
  wkTroy: W('Wikipedia — Troy', 'https://en.wikipedia.org/wiki/Troy'),
  wkFes: W('Wikipedia — Fes el Bali', 'https://en.wikipedia.org/wiki/Fes_el_Bali'),
  wkGoldenHorn: W('Wikipedia — Golden Horn', 'https://en.wikipedia.org/wiki/Golden_Horn'),
  ekGameun: S12('한국민족문화대백과 — 감은사지', 'https://encykorea.aks.ac.kr/Article/E0002819', '2차'),
  samgukMan: S12('『삼국유사』 기이 「만파식적」 조', 'https://db.history.go.kr/item/level.do?itemId=sy&levelId=sy_002r_0020_0230', '1차', '옛 글 · 짧은 인용만'),
  khanGameun: S12('경향신문 — 감은사 용혈 자리(2003-11-17)', 'https://www.khan.co.kr/article/200311171901431/amp', '대중'),
  dhWanggung: S12('문화재 위키 — 배수로(익산 왕궁리 유적)', 'https://dh.aks.ac.kr/~heritage/wiki/index.php/%EB%B0%B0%EC%88%98%EB%A1%9C(%EC%9D%B5%EC%82%B0_%EC%99%95%EA%B6%81%EB%A6%AC_%EC%9C%A0%EC%A0%81)', '2차'),
  khanWanggung: S12('경향신문 — 왕궁리 공동 뒷간(2012-09-19)', 'https://www.khan.co.kr/article/201209191101121/amp', '대중'),
  nrichWolseong: S12('국립경주문화유산연구소 보도자료 — 월성 서성벽 사람 뼈(2020-11-27)', 'https://www.nrich.go.kr/gyeongju/boardView.do?menuIdx=477&bbscd=33&bbs_idx=42314', '1차', '발굴 기관 보도자료 · 보고서 아님'),
  newsisWolseong: S12('뉴시스 — 월성 서성벽 여성 뼈 더 나옴(2021-09-07)', 'https://www.newsis.com/view/NISX20210907_0001574750', '대중'),
  lawDigFund: S12('매장유산 보호 및 조사에 관한 법률 제11조 제3항 · 시행령 제10조', 'https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291477', '2차', '법령 · 공공 누리 · 이 창에서 현행본이 열리지 않아 법령 정리 쪽으로 읽음 · 2026-10 개정본과 조 · 항 대조 전')
});

const B12 = o => B9(Object.assign({ climate: '온대', strength: '관찰됨', cost: '확인 전', rebuild: '없음' }, o));
BUILDINGS.push(
  B12({ id: 'eastgate', ko: '이스트게이트 센터', local: 'Eastgate Centre', en: 'Eastgate Centre, Harare', old: '—', u1: '일터', u2: '사무 건물', tags: ['일터(가게)'], form: '낱 건물',
    region: '사하라 남쪽 아프리카', place: '짐바브웨 하라레', y: 1996, era: '1996년 엶 · 남부 아프리카에서 기계 냉방 없이 바람으로 식히는 첫 큰 현대 건물이라는 설명(2차)', climate: '높은 땅(해발 약 1,500 m)',
    remain: ['확인 전', '지금 씀(사무 · 가게)'], restore: ['원래대로', '돌봄'], material: ['콘크리트', '구운 벽돌'], structure: ['기둥 · 판'], cool: '낮엔 두꺼운 몸이 열을 머금고 밤에 바람을 돌려 열을 뺌 · 굴뚝으로 더운 공기를 내보냄',
    size: '9층 사무 동 둘 + 가운데 유리 지붕 마당(2차)', builder: '건축가 믹 피어스', nowUse: '사무 · 가게', rooms: '사무 동 둘 · 가운데 마당 · 지붕 굴뚝 줄', mat0: '콘크리트', roof: '평지붕 · 굴뚝 줄', sec: 'eastgate', risk: '—',
    history: [['옛 생각', '흰개미 둔덕처럼 온도를 맞추는 건물'], ['새 근거', '둔덕은 온도를 「맞추지」 않음 · 하루 기온 바뀜으로 공기가 하루 두 번 방향을 바꿔 도는 느린 숨(2015 논문)'], ['지금', '둔덕은 「영감」 · 건물은 건축가 솜씨로 봄']],
    more: { '바람 · 불 · 공기와 집': '밤 동안 바깥 찬 공기를 바닥 · 벽에 돌려 몸을 식혀 두고 낮엔 그 찬 몸이 더위를 늦춤 · 더운 공기는 지붕 굴뚝으로 나감 — 에너지 아낀 비율은 글마다 10 ~ 90 %로 너무 달라 싣지 않음', '재료 · 짜맞춤': '열을 많이 머금는 콘크리트 · 벽돌 몸 · 겉에 그늘을 지우는 튀어나온 결' },
    myths: ['termitethermo'], techs: ['thickwall'], links: [], src: ['pearceEast', 'termitePnas', 'termiteJeb', 'asmeTermite', 'wkEastgate'], words: '이스트게이트 하라레 흰개미 둔덕 자연 환기 eastgate harare termite biomimicry', events: [[1996, null, '이스트게이트 센터 엶']] }),
  B12({ id: 'charlesv', ko: '카를 5세 궁', local: 'Palacio de Carlos V', en: 'Palace of Charles V, Granada', old: '새 왕궁', u1: '다스림', u2: '궁궐', form: '낱 건물',
    region: '유럽', place: '스페인 그라나다 알람브라 안', y: 1527, era: '1526년 짓기로 정함 · 1527년 착공 · 1568년 반란으로 멈춤 · 1637년 지붕 없이 손 뗌 · 1923년부터 되살리기 · 지붕은 20세기 가운데(1957 · 1967로 갈림)', climate: '지중해 · 산지',
    remain: ['확인 전', '네모 바깥 · 둥근 안마당 · 뒤에 얹은 지붕'], restore: ['고쳐 지음', '20세기에 지붕 · 안을 마무리 · 박물관'], material: ['돌'], structure: ['쌓기', '기둥 · 들보'],
    size: '네모 바깥 안에 둥근 기둥 마당(2차)', builder: '왕(카를 5세) · 감독 페드로 마추카(1533 ~ 1550)', nowUse: '박물관', rooms: '네모 몸 · 두 층 기둥 둥근 마당', mat0: '돌', roof: '평지붕(20세기에 얹음)', plan: 'charlesv', sec: null, risk: '지진',
    history: [['옛 생각', '르네상스 새 궁'], ['새 근거', '약 110년 짓다 지붕 없이 손 떼고 약 300년 비어 있음'], ['지금', '20세기에 마무리해 박물관']],
    bad: { fail: ['쓸모'], say: '짓다 만 궁: 반란 · 돈 · 왕의 발길이 끊기며 1637년 지붕 없이 손 뗌 — 「설계가 나빠서」가 아니라 짓는 까닭이 사라진 보기' },
    techs: ['roundarch'], links: ['궁정 예법 사전'], src: ['alhCharles', 'wkCharles'], words: '카를 5세 궁 알람브라 그라나다 짓다 만 궁 charles v palace', events: [[1527, null, '카를 5세 궁 착공'], [1637, null, '카를 5세 궁 지붕 없이 손 뗌']] }),
  B12({ id: 'ryugyong', ko: '류경호텔', local: '류경호텔', en: 'Ryugyong Hotel', old: '—', u1: '모임', u2: '회관', tags: ['일터(손님 집)'], form: '낱 건물',
    region: '동아시아', place: '평양', y: 1987, era: '1987년 착공 · 1992년 멈춤 · 2008년 다시 손댐 · 2011년 겉 유리 마침(보도) · 2018년 겉에 불빛 화면 · 손님을 받은 적 없음(보도)', climate: '온대 계절풍',
    remain: ['확인 전', '겉은 다 지었다는 보도 · 안 쓰임'], restore: ['해당 없음', '—'], material: ['철근 콘크리트', '유리'], structure: ['기둥 · 판'],
    size: '105층 · 약 330 m(2차)', builder: '나라', nowUse: '쓰지 않음(보도)', rooms: '세 날개 세모뿔 꼴', mat0: '콘크리트', roof: '해당 없음(뿔 꼴)', sec: 'ryugyong', risk: '—',
    history: [['옛 생각', '나라 자랑할 가장 높은 호텔'], ['새 근거', '돈 · 자재 · 전기가 모자라 16년 비었다가 겉만 마침'], ['지금', '덜 끝난 자랑거리의 보기(모두 확인 전 · 1차 기록 없음)']],
    bad: { fail: ['쓸모'], say: '과시형: 쓸 사람 · 돈보다 높이 · 크기를 먼저 정함 → 겉은 섰으나 쓰지 못함(보도 · 확인 전)' },
    techs: [], links: [], src: ['wkRyugyong', 'wtRyugyong'], words: '류경호텔 평양 덜 끝난 호텔 과시 ryugyong hotel', events: [[1987, 8, '류경호텔 착공'], [1992, null, '류경호텔 공사 멈춤']] }),
  B12({ id: 'capitalgate', ko: '캐피털 게이트', local: 'Capital Gate', en: 'Capital Gate, Abu Dhabi', old: '기운 탑', u1: '일터', u2: '사무 건물', tags: ['모임(호텔)'], form: '낱 건물',
    region: '서아시아 · 북아프리카', place: '아랍에미리트 아부다비', y: 2010, era: '2010년 겉 공사 마침 · 「가장 많이 기운 사람이 지은 건물」 기록(인정 달은 2010년 1월 · 6월로 갈림)', climate: '마름(사막)',
    remain: ['확인 전', '지금 씀'], restore: ['원래대로', '돌봄'], material: ['철근 콘크리트', '쇠(강철)', '유리'], structure: ['기둥 · 판', '쇠 격자'], cool: '기계 냉방',
    size: '높이 약 160 m · 18° 기울임 · 말뚝 490개(대중 글)', builder: '나라 전시 회사(이름 싣지 않음)', nowUse: '사무 · 호텔', rooms: '곧은 코어 · 층마다 조금씩 내민 바닥', mat0: '콘크리트 · 쇠', roof: '해당 없음', sec: 'capitalgate', risk: '바람',
    history: [['옛 생각', '피사 탑처럼 땅이 꺼져 기운 건물'], ['새 근거', '처음부터 일부러 기울게 설계'], ['지금', '「잘못 지은 건축」이 아니라 기울임을 보여 주는 건축']],
    more: { '왜 이 꼴': '곧은 콘크리트 코어 둘레로 층마다 바닥을 조금씩 내밀어 겉이 18° 기움 — 사고로 약 4° 기운 피사 탑과 갈라 봄(대중 글)' },
    techs: [], links: [], src: ['gwrLean'], words: '캐피털 게이트 아부다비 기운 건물 기울인 탑 capital gate leaning', events: [[2010, 1, '캐피털 게이트 겉 공사 마침']] }),
  B12({ id: 'gameunsa', ko: '감은사지', local: '感恩寺址', en: 'Gameunsa Temple Site, Gyeongju', old: '감은사', u1: '종교', u2: '절', tags: ['무덤(바다 왕릉 가까이)'],
    region: '동아시아', place: '경북 경주 양북면', y: 682, era: '682년(신문왕 2) 마쳤다고 전함 · 절은 사라지고 터 · 돌탑 둘이 남음 · 1959 · 1979 ~ 1980년 발굴', climate: '온대 계절풍',
    remain: ['확인 전', '금당 터 · 돌탑 둘 · 금당 밑 돌 짜임이 남음'], restore: ['해당 없음', '터 정비'], material: ['돌', '나무(사라짐)'], structure: ['쌓기', '기둥 · 들보'],
    size: '금당 밑 빈 곳 높이 약 60 cm(2차)', builder: '신라 왕실(문무왕 · 신문왕)', nowUse: '유적', rooms: '금당 터 · 동서 돌탑 · 강당 터', mat0: '돌', roof: '해당 없음(사라짐)', sec: 'gameunsa', risk: '풍화',
    history: [['옛 생각', '삼국유사 「용이 드나드는 구멍」은 이야기일 뿐'], ['새 근거', '발굴로 금당 밑에 돌을 걸쳐 띄운 빈 곳이 나옴'], ['지금', '옛 글과 맞는 짜임으로 봄 · 「용 구멍」 자리는 부서져 조심스럽게 지목']],
    more: { '숨긴 공법': '홈 난 네모 돌을 앞 6줄 · 옆 4줄로 놓고 홈에 긴 돌을 끼운 뒤 그 위에 긴 돌을 마루널처럼 깔아 금당 밑을 약 60 cm 띄움(백과) · 『삼국유사』는 「금당 섬돌 아래 동쪽으로 구멍 하나를 냄」이라 적음' },
    views: ['불교 · 옛 글 쪽: 바다의 용이 된 문무왕이 절에 드나들게 한 구멍과 빈 곳(『삼국유사』)', '고고학 쪽: 옛 글과 맞는 띄운 바닥 짜임 · 「용 구멍」 자리와 쓰임은 해석이며 바닥 습기를 막는 구실로 보는 짐작도 있음(확인 전)'],
    techs: ['seokchuk'], links: ['고을 지도(경주)'], src: ['ekGameun', 'samgukMan', 'khanGameun'], words: '감은사지 감은사 금당 용혈 만파식적 문무왕 gameunsa', events: [[682, null, '감은사 마침(전함)']] }),
  B12({ id: 'wanggungri', ko: '익산 왕궁리 유적', local: '益山 王宮里 遺蹟', en: 'Wanggung-ri Site, Iksan', old: '백제 왕궁 터', u1: '다스림', u2: '궁궐', tags: ['종교(뒤에 절 · 탑)'], form: '궁궐 터(돋운 단 위 여러 채)',
    region: '동아시아', place: '전북 익산 왕궁면', y: 630, era: '7세기 백제 무왕 때 왕궁으로 봄 · 뒤에 절이 들어서 오층 돌탑이 남음 · 1989년부터 발굴 · 2015년 세계유산(백제역사유적지구)', climate: '온대 계절풍',
    remain: ['확인됨', '궁 담 · 건물 터 · 물길 · 공동 뒷간 터 · 오층 돌탑'], restore: ['해당 없음', '터 정비'], material: ['돌', '흙', '나무(사라짐)'], structure: ['쌓기', '다지기'], water: '돌로 가장자리를 쌓은 물길이 궁 담을 뚫고 밖으로 물을 뺌',
    size: '동서 물길 남은 길이 약 28 m · 폭 0.7 ~ 0.8 m(2차) · 공동 뒷간 3기', builder: '백제 왕실', nowUse: '유적 · 박물관', rooms: '궁 담 · 계단식 터 · 물길 · 공동 뒷간 · 공방 터 · 부엌 터', mat0: '돌 · 흙', roof: '해당 없음(사라짐)', plan: 'wanggungri', sec: null, risk: '풍화',
    history: [['옛 생각', '탑만 남은 절 터'], ['새 근거', '담 · 물길 · 뒷간까지 갖춘 백제 왕궁 터'], ['지금', '백제 왕궁의 살림 짜임을 보여 주는 터']],
    more: { '숨긴 공법': '잘 다듬은 돌로 가장자리를 쌓은 물길이 남쪽 건물 터의 물을 빼 궁 담 밖으로 내보냄 · 공동 뒷간 3기는 물길과 비스듬히 이어짐 — 흙 속 회충 · 편충 알로 뒷간임을 가름(보도 · 보고서 본문은 못 읽음)' },
    techs: ['seokchuk'], links: ['고을 지도(익산)'], src: ['dhWanggung', 'khanWanggung'], words: '익산 왕궁리 백제 왕궁 물길 배수로 뒷간 wanggungri iksan', events: [[1989, null, '왕궁리 유적 발굴 시작']] }),
  B12({ id: 'hiroshimadome', ko: '원폭 돔', local: '原爆ドーム', en: 'Hiroshima Peace Memorial (Genbaku Dome)', old: '히로시마현 산업장려관', u1: '다스림', u2: '기념물', tags: ['일터(옛 산업 전시관)'], form: '낱 건물',
    region: '동아시아', place: '일본 히로시마', y: 1915, era: '1915년 엶(유네스코 요약은 1914로 적음) · 1945년 8월 6일 원폭 · 가까이서 홀로 남음 · 1966년 7월 11일 시 의회가 남기기로 정함 · 1967 · 1989 ~ 90 · 2002 ~ 03년 보존 공사 · 1996년 세계유산', climate: '온대',
    remain: ['확인됨', '부서진 그대로 둠'], restore: ['원래대로', '부서진 모습을 고치지 않고 버팀만 더함'], material: ['구운 벽돌', '돌', '쇠(돔 뼈대)'], structure: ['쌓기'],
    size: '돔 쇠 뼈대만 남음', builder: '현(뒤에 시가 맡음)', nowUse: '기념물', rooms: '무너진 벽 · 돔 쇠 뼈대', mat0: '벽돌', roof: '없음(돔 뼈대만)', sec: 'ruinkeep', risk: '무너짐 · 풍화',
    history: [['옛 생각', '헐어 내야 할 아픈 흔적'], ['새 근거', '남길지 헐지 다툰 끝에 시 의회가 남기기로 정함'], ['지금', '부서진 그대로 두는 폐허 기념물']],
    rlog: [['1966', '히로시마 시 의회', '「보존에 필요한 모든 조치」를 정함', '맞음', '고치지 않고 그대로 둠'], ['1967', '히로시마시(모금)', '첫 보존 공사 · 버팀 · 금 막기', '맞음', '부서진 모습을 바꾸지 않음'], ['1989 ~ 90 · 2002 ~ 03', '히로시마시', '다시 보존 공사', '맞음', '더한 것은 버팀뿐']],
    views: ['기억 · 평화 쪽: 핵무기의 해를 잊지 않게 하는 상징(유네스코 기준 vi)', '다른 견해: 등재 때 미국 대표가 결정과 거리를 둠 · 전쟁 앞뒤 맥락이 빠진다는 지적'],
    techs: [], links: [], src: ['hiroCity'], words: '원폭 돔 히로시마 평화 기념비 폐허 genbaku dome hiroshima', events: [[1945, 8, '히로시마 원폭'], [1966, 7, '원폭 돔 남기기로 정함']] }),
  B12({ id: 'coventry', ko: '코번트리 옛 대성당 폐허', local: 'Coventry Cathedral ruins', en: 'Ruins of St Michael\'s Cathedral, Coventry', old: '성 미카엘 성당', u1: '종교', u2: '교회', form: '낱 건물',
    region: '유럽', place: '잉글랜드 코번트리', y: 1940, era: '14 ~ 15세기 고딕 성당 · 1940년 11월 14일 공습에 불탐 · 다음 날 아침 「다시 짓는다」 정함 · 1951년 설계 공모 · 1962년 5월 25일 새 성당 봉헌 · 폐허는 옆에 그대로', climate: '서늘 · 대서양',
    remain: ['확인 전', '바깥벽 · 탑 · 첨탑이 남고 지붕 · 안은 없음'], restore: ['원래대로', '폐허를 그대로 두고 새 성당을 옆에 지음'], material: ['돌(붉은 사암)'], structure: ['쌓기'],
    size: '새 성당 공모 219안(2차)', builder: '성당 · 새 성당 설계 바질 스펜스', nowUse: '예배 · 기념', rooms: '지붕 없는 옛 신랑 · 탑 · 새 성당과 잇는 지붕 다리', mat0: '돌', roof: '없음(불탐)', sec: 'ruinkeep', risk: '풍화',
    history: [['옛 생각', '불탄 성당은 헐고 새로'], ['새 근거', '폐허를 남기고 새 성당을 붙여 지음 · 보복이 아니라 화해의 뜻'], ['지금', '폐허와 새 건물이 함께 선 보기 · 누가 남기기로 정했는지는 글마다 다름']],
    rlog: [['1940', '성당', '공습 다음 날 다시 짓기로 정함', '논란', '정한 사람은 글마다 다름(1차 기록 못 찾음)'], ['1951 ~ 1962', '건축가 바질 스펜스', '폐허를 새 성당 설계의 한 부분으로 남김', '맞음', '새것과 옛것을 가름']],
    views: ['기독교 쪽: 「아버지, 용서하소서」를 새긴 화해의 자리 · 지금도 예배', '역사 · 건축 쪽: 전쟁 폐허를 남긴 전후 보존 · 설계의 보기'],
    techs: ['flyingbuttress'], links: [], src: ['covRuins', 'heCov'], words: '코번트리 대성당 폐허 공습 화해 coventry cathedral ruins', events: [[1940, 11, '코번트리 대성당 불탐'], [1962, 5, '코번트리 새 성당 봉헌']] }),
  FORT({ id: 'troy', ko: '트로이 유적', local: 'Truva · Hisarlık', en: 'Archaeological Site of Troy', old: '일리온', u2: '성채', site: '언덕(히사를리크)', form: '층 쌓인 유적',
    region: '서아시아 · 북아프리카', place: '튀르키예 차나칼레', y: -3000, era: '기원전 3000년 무렵 ~ 서기 500년 무렵 사람이 삶 · 큰 층 9(I ~ IX) + 「0층」 · 1870년 슐리만 발굴 · 1998년 세계유산', climate: '지중해',
    remain: ['확인됨', '여러 때의 성벽 · 집 터가 층층이 겹쳐 남음'], restore: ['해당 없음', '발굴 · 지붕 덮개'], material: ['돌', '말린 벽돌', '흙'], structure: ['쌓기'],
    size: '큰 층 9 · 작은 단계 약 46(2차)', builder: '여러 때 사람들', roof: '해당 없음', mat0: '돌 · 흙', plan: null, sec: 'troylayers', rooms: '층마다 성벽 · 문 · 집 터', fall: ['헐림', '여러 때', '불 · 지진 · 싸움으로 무너지면 그 위에 다시 지음 — 그래서 층이 쌓임'],
    history: [['옛 생각', '전설 속 도시'], ['새 근거', '한 언덕에 4,000년 동안 도시가 겹겹이 쌓임'], ['지금', '층 쌓인 도시의 보기']],
    more: { '누가 언제 쌓았나': '같은 언덕 위에 무너지면 다시 짓기를 되풀이해 큰 층 9개가 쌓임 · I층 약 기원전 3000 ~ 2550 · VI층 약 1750 ~ 1300 · IX층 서기 500년 무렵(2차) · 1870년대 발굴 도랑이 층을 크게 가름' },
    techs: ['seokchuk'], links: ['동서고금 무기 도감(짝 칸)'], src: ['wkTroy'], words: '트로이 히사를리크 일리온 층 슐리만 troy hisarlik', events: [[1870, null, '트로이 첫 발굴']] }),
  B12({ id: 'brasilia', ko: '브라질리아', local: 'Brasília', en: 'Brasília', old: '플라누 필로투', u1: '다스림', u2: '관청', tags: ['사는 집(주거 구역)'], form: '낱 도시',
    region: '남아메리카', place: '브라질 가운데 높은 들', y: 1960, era: '1956년 짓기 시작 · 1960년 4월 21일 서울을 옮김(유네스코 본문 대조 전) · 1987년 세계유산', climate: '덥고 건조 · 비 철 있음',
    remain: ['확인됨', '도시 계획 · 주요 건물이 그대로 쓰임'], restore: ['원래대로', '도시 계획 지킴'], material: ['콘크리트', '유리'], structure: ['기둥 · 판'],
    size: '두 축(관청 축 · 주거 축)이 엇갈린 꼴(「나는 새」에 견줌)', builder: '도시 계획 루시우 코스타 · 건물 오스카르 니에메예르', nowUse: '서울 · 관청', rooms: '관청 축 · 주거 블록(슈퍼쿼드라) · 세 권력 광장', mat0: '콘크리트', roof: '평지붕 · 접시 꼴 지붕', plan: 'brasilia', sec: null, risk: '—',
    history: [['옛 생각', '사람이 사는 대로 자라는 도시'], ['새 근거', '빈 땅에 한 번에 그려 지은 서울'], ['지금', '계획 도시의 큰 보기 · 차 중심이라는 비판도 있음(2차)']],
    more: { '누가 언제 쌓았나': '1956년 빈 높은 들에 한 장의 계획(공모 당선)으로 시작 · 4년 만에 서울을 옮김 — 「처음부터 그린 도시」의 보기' },
    techs: ['grid'], links: ['도시가 바뀌는 길'], src: [], words: '브라질리아 계획 도시 코스타 니에메예르 brasilia planned city', events: [[1960, 4, '브라질리아로 서울 옮김']] }),
  B12({ id: 'fez', ko: '페스 옛 도시', local: 'فاس البالي', en: 'Medina of Fez (Fes el Bali)', old: '페스 엘발리', u1: '사는 집', u2: '여러 층 집', tags: ['종교(모스크 · 마드라사)', '일터(무두질 · 공방)'], form: '낱 도시',
    region: '서아시아 · 북아프리카', place: '모로코 페스', y: 789, era: '789 ~ 808년 이드리스 왕조가 세움 · 처음엔 강을 사이에 둔 두 구역 · 11세기 한 성벽으로 묶음 · 13 ~ 14세기 마리니드 때 가장 번성 · 1981년 세계유산', climate: '지중해 · 대륙',
    remain: ['확인됨', '골목 · 집 · 모스크 · 학교 · 샘이 지금도 쓰임'], restore: ['고쳐 지음', '여러 때 고침'], material: ['구운 벽돌', '흙', '나무', '타일'], structure: ['쌓기'],
    size: '확인 전', builder: '여러 왕조 · 사는 사람들', nowUse: '사는 곳 · 가게 · 관광', rooms: '막다른 골목 · 가운데 뜰 집 · 시장 길 · 모스크 · 마드라사', mat0: '벽돌 · 흙', roof: '평지붕', plan: 'fez', sec: null, risk: '무너짐 · 낡음',
    history: [['옛 생각', '계획 없이 저절로 자란 도시'], ['새 근거', '처음 두 구역 · 성벽 묶음 · 왕조마다 덧붙임 — 「무계획」은 유네스코 글에 없는 말'], ['지금', '계획 도시와 견주는 옛 골목 도시 · 표현은 확인 전(2차)']],
    more: { '누가 언제 쌓았나': '강을 사이에 둔 두 구역(9세기) → 한 성벽(11세기) → 마리니드 때 지금 크기 · 1276년 서쪽에 새 도시를 따로 지음 — 한 번에 그린 도시가 아니라 덧붙여 자람', '거리 얼굴': '막다른 골목(데르브)이 많은 미로 길 · 집은 길로 창을 적게 내고 가운데 뜰로 엶(2차)' },
    techs: ['courtcool'], links: ['도시가 바뀌는 길'], src: ['wkFes'], words: '페스 메디나 엘발리 모로코 골목 미로 fez medina', events: [[789, null, '페스 세움(무렵)']] }),
  FORT({ id: 'wolseong', ko: '경주 월성', local: '慶州 月城', en: 'Wolseong Palace Site, Gyeongju', old: '반월성', u2: '도성', site: '언덕(반달 꼴)',
    region: '동아시아', place: '경북 경주', y: 350, era: '4세기 가운데 쌓기 시작 · 5세기 초 마침(발굴 기관) · 신라 왕성 · 2014년부터 크게 발굴 · 2000년 세계유산(경주역사유적지구)', climate: '온대 계절풍',
    remain: ['확인됨', '흙 · 돌 성벽 둘레 · 해자 · 건물 터'], restore: ['해당 없음', '발굴 · 해자 정비'], material: ['흙', '돌'], structure: ['다지기', '쌓기'], water: '성 둘레 해자 · 남쪽은 강',
    size: '반달 꼴 언덕을 두른 성(2차)', builder: '신라 왕실', roof: '해당 없음', mat0: '흙', plan: null, sec: 'pansuk', rooms: '왕궁 터 · 성벽 · 문 터 · 해자', fall: ['버려짐', '935년 뒤', '신라가 끝나며 왕성으로 쓰이지 않음'],
    history: [['옛 생각', '반달 꼴 언덕 이름난 터'], ['새 근거', '4 ~ 5세기에 흙을 다져 쌓은 왕성 · 서쪽 성벽 밑에서 사람 뼈'], ['지금', '발굴이 이어지는 신라 왕성']],
    more: { '누가 언제 쌓았나': '서쪽 성벽 밑 바닥 층에서 사람 뼈 3구(2017 · 2021 발표)가 나옴 — 뜻 한 줄: 발굴 기관은 성벽을 굳히려는 제사로 해석 · 사진 · 세부는 싣지 않음' },
    views: ['발굴 기관 해석: 사람을 묻으면 성 · 둑이 무너지지 않는다는 옛 이야기(인주 설화)와 맞는 제사 흔적', '다른 견해: 처음 발표 때 사고 · 다른 까닭의 죽음일 수 있다는 말도 나옴 — 학계가 아직 하나로 정하지 않음'],
    techs: ['pansuk', 'moat'], links: ['고을 지도(경주)', '동서고금 무기 도감(짝 칸)'], src: ['nrichWolseong', 'newsisWolseong'], words: '월성 반월성 경주 신라 왕성 인주 wolseong gyeongju', events: [[2017, 5, '월성 서성벽 사람 뼈 발표']] })
);

WHS_APPLY([
  ['wanggungri', '1477', 2015, 'Baekje Historic Areas', 'the royal palace at Wanggung-ri and the Mireuksa Temple in Iksan'],
  ['hiroshimadome', '775', 1996, 'Hiroshima Peace Memorial (Genbaku Dome)', 'it has been preserved in the same state as immediately after the bombing'],
  ['troy', '849', 1998, 'Archaeological Site of Troy', 'Troy, with its 4,000 years of history, is one of the most famous archaeological sites in the world'],
  ['brasilia', '445', 1987, 'Brasilia', 'Brasilia, a capital created ex nihilo in the centre of the country in 1956, was a landmark in the history of town planning'],
  ['fez', '170', 1981, 'Medina of Fez', 'The urban fabric and the principal monuments in the medina'],
  ['wolseong', '976', 2000, 'Gyeongju Historic Areas', ''],
  ['charlesv', '314', 1984, 'Alhambra, Generalife and Albayzín, Granada', '']
]);

/* 카르나크 — 천막 기둥 꼴 돌기둥 */
(() => { const k = BUILDINGS.find(b => b.id === 'karnak'); if (!k) return; k.more = k.more || {};
  k.more['왜 이 꼴'] = '투트모세 3세 축제 전당(아크메누)은 두 줄 돌기둥이 옮겨 다니는 천막 기둥 꼴 — 왕의 군영 천막을 본떴다는 견해와 의례 천막을 본떴다는 견해가 나란함(2차) · 재위 23년쯤 시작해 7년 뒤 마침';
  k.src.push('digiKarnak'); })();

/* 켈수스 복원 이력 꼴 바로잡음(언제 · 누가 · 무엇을 · 원칙 넷 · 메모) */
(() => { const c = BUILDINGS.find(b => b.id === 'celsus'); if (!c) return;
  c.rlog = [['1903 ~ 1904', '오스트리아 발굴단', '무너진 앞면 돌 조각을 거둠(일부는 빈 박물관으로)', '논란', '조각이 나라 밖으로 감'], ['1970 ~ 1978', '오스트리아 고고학 연구소', '옛 돌을 제자리에 다시 쌓음(아나스틸로시스) · 빈 곳은 새 돌 · 조각상은 본뜬 것', '맞음', '새 돌을 가려 볼 수 있음(유네스코 글: 되돌릴 수 있게 고침)'], ['2024 ~ 2027', '오스트리아 고고학 연구소', '앞면 보존 공사', '확인 전', '끝 목표 2027년 말']]; })();

/* 지킴 부품 — 물길 막는 쇠사슬 */
TECH_AXIS.find(a => a[0] === '지킴 부품')[1].push('쇠사슬');
TECHS.push(WAYTECH({ id: 'harborchain', ko: '물길 막는 쇠사슬', local: 'Golden Horn chain', en: 'Harbour boom chain', old: '항구 쇠사슬', t1: '지킴 부품', t2: '쇠사슬', region: '서아시아 · 북아프리카', place: '콘스탄티노플 금각만 등', y: 717,
  era: '717 ~ 718년 포위 대목에 처음 보임(옛 연대기) · 1203년(1204로 적는 글도) 끊김 · 1453년엔 끊지 못하고 배를 언덕으로 끌어 넘김', solves: '항구 · 물길 들머리에 배가 들어오지 못하게 막음',
  principle: ['물길 양쪽 탑에 쇠사슬을 걺', '나무 뗏목 · 통에 얹어 물에 띄움', '양쪽 탑을 지키면 사슬도 지켜짐'], other: '물속 말뚝 · 가라앉힌 배', usedIn: ['theodosian'],
  pair: '배를 땅으로 끌어 넘기기 · 사슬 탑 치기(뜻만)',
  history: [['옛 생각', '쇠사슬 하나로 바다를 막음'], ['새 근거', '양쪽 탑을 지켜야 버팀 · 탑이 넘어가면 끊김'], ['지금', '남은 토막이 이스탄불 박물관에 있음(어느 박물관인지 갈림)']], src: ['wkGoldenHorn'], words: '쇠사슬 금각만 골든혼 콘스탄티노플 항구 사슬 boom chain golden horn', sec: 'harborchain' }));
(() => { const t = BUILDINGS.find(b => b.id === 'theodosian'); if (t && !t.techs.includes('harborchain')) t.techs.push('harborchain'); })();

/* 흔한 오해 */
MYTHS.push(
  { id: 'termitethermo', s: '흰개미 둔덕은 안 온도를 늘 같게 맞춤 · 이스트게이트도 그렇게 식힘', f: '둔덕은 온도를 맞추지 않음 · 하루 기온 바뀜으로 공기가 하루 두 번 방향을 바꿔 도는 느린 숨(2015 · 2017 논문) · 건물은 둔덕에서 「영감」을 받은 설계', v: '대체로 틀림(학계 다수)', src: 'termitePnas' },
  { id: 'cantbuild', s: '피라미드는 지금 기술로도 못 짓는다', f: '쿠푸 때 돌 나른 일지(메레르 일지) · 일꾼 마을 빵집 · 숙소가 나옴 — 나라가 꾸린 일 · 지금은 크레인 등 다른 방법 · 다른 돈으로 지을 수 있다는 공학자 셈도 있음 · 경사로 방법은 아직 논쟁', v: '틀림', src: 'aeraGiza' }
);
(() => { const k = BUILDINGS.find(b => b.id === 'khufu'); if (k) { k.myths = k.myths || []; if (!k.myths.includes('cantbuild')) k.myths.push('cantbuild'); k.src.push('merer', 'aeraGiza', 'edwards2003'); } })();

/* 도시가 바뀌는 길 */
CITY_PATH.push(
  ['층층이 쌓인 도시', '무너지면 그 위에 다시 짓기를 되풀이해 한 언덕에 큰 층 9개 · 4,000년이 겹침', ['troy'], 'whc849'],
  ['처음부터 그린 도시', '빈 높은 들에 한 장의 계획으로 4년 만에 서울을 지음 · 「나는 새」 꼴 두 축', ['brasilia'], 'whc445'],
  ['덧붙여 자란 도시', '두 구역 → 한 성벽 → 왕조마다 덧붙임 · 막다른 골목 미로 · 「저절로 자랐다」는 표현은 확인 전(2차)', ['fez'], 'wkFes']
);

/* 무너진 까닭 */
if (typeof FALL9 !== 'undefined') { FALL9.troy = BUILDINGS.find(b => b.id === 'troy').fall; FALL9.wolseong = BUILDINGS.find(b => b.id === 'wolseong').fall; }

/* 1-16 · 나라가 발굴을 돕는 길 */
const DIG_SUPPORT = '작은 공사(대지 792 m² 이하 단독주택 · 작은 농어업 시설 · 작은 가게 · 작은 공장 등)에서 매장유산이 나와 발굴하면, 그 비용을 나라나 지방자치단체가 예산 안에서 도울 수 있음(법 제11조 제3항 단서 · 시행령 제10조) · 현지 보존 · 옮겨 보존 지시를 받으면 그 비용도 도울 수 있음(제14조의3) — 2026년 10월 개정본과 조 · 항 번호를 다시 맞춰 볼 것';

/* 잣대 · 경계 */
REF_NAMES['다스림'].push('카를 5세 궁', '익산 왕궁리 유적', '원폭 돔', '브라질리아');
REF_NAMES['종교'].push('감은사지', '코번트리 옛 대성당 폐허');
REF_NAMES['지킴 성곽'].push('트로이 유적', '경주 월성');
BOUNDARY11.push(['다스림인가 사는 집인가(도시 전체)', 'brasilia'], ['기념물인가 일터인가(옛 산업 전시관)', 'hiroshimadome'], ['다스림(궁)인가 종교(절)인가', 'wanggungri']);

const MORE_PROMPT12 = {
  eastgate: 'Eastgate Centre in Harare 1996: two mid-rise concrete office blocks with a glass-roofed atrium, rows of rooftop ventilation chimneys, textured shaded facade, no people',
  charlesv: 'Palace of Charles V in the Alhambra: square Renaissance stone palace with a circular two-storey colonnaded courtyard, Doric and Ionic columns, no people',
  ryugyong: 'Ryugyong Hotel in Pyongyang: a 105-storey pyramid-shaped tower with three wings and glass cladding, no people',
  capitalgate: 'Capital Gate tower in Abu Dhabi leaning 18 degrees, diagrid glass facade, desert light, no people',
  gameunsa: 'Gameunsa temple site in Gyeongju: two three-storey stone pagodas on a terrace, stone foundation grid of the main hall with a raised hollow floor of long stone slabs, Silla period, no people',
  wanggungri: 'Wanggung-ri Baekje royal palace site in Iksan: terraced palace platforms, stone-lined drainage channel through the palace wall, five-storey stone pagoda, 7th century reconstruction, no people',
  hiroshimadome: 'Hiroshima Genbaku Dome as preserved: ruined brick exhibition hall with the bare steel skeleton of its dome, by a river, no people',
  coventry: 'Ruins of the old Coventry Cathedral: roofless red sandstone gothic walls and tall spire beside the modern 1962 cathedral, no people',
  troy: 'Archaeological site of Troy (Hisarlik): exposed layers of city walls of different periods stacked in a mound, stone ramp, excavation trenches, no people',
  brasilia: 'Brasilia aerial view: Monumental Axis with ministry blocks, National Congress twin towers and dishes, curved residential wings like a bird in flight, 1960, no people',
  fez: 'Medina of Fez: dense maze of narrow alleys and courtyard houses, minarets and green-tiled roofs, tanneries, aerial view, no people',
  wolseong: 'Wolseong palace site in Gyeongju: crescent-shaped earthen rampart on a hill with a moat, Silla royal palace reconstruction, no people',
  harborchain: 'Diagram of a harbour boom chain across the Golden Horn: iron chain floated on wooden logs between two towers, labels in Korean'
};
