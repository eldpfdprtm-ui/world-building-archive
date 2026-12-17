/* ───────── 25판 — 큰 땅 얕은 칸 +28(남아시아 · 아프리카 · 메소아메리카 · 남아메리카 · 동남아시아 · 오세아니아) ─────────
   값은 유네스코 세계유산 목록 소개 글(1차 · 목록 자료)에 적힌 것만 씀 · 글에 없는 것은 「확인 전」 */
const C25 = o => B9(Object.assign({ strength: '관찰됨', nowUse: '유적 · 관광', builder: '확인 전', events: [], links: [], techs: [], restore: ['해당 없음', '이 쪽 글에 고친 이야기가 없음(확인 전)'], more: {}, risk: '풍화 · 무너짐' }, o));
const NOTE25 = '그림은 같은 갈래의 대표 그림 · 이곳을 그대로 그린 것이 아님';
BUILDINGS.push(
  /* 남아시아 */
  C25({ id: 'redfort', ko: '델리 붉은 성', local: 'Red Fort · लाल क़िला', en: 'Red Fort Complex', old: '—', u1: '지킴 성곽', u2: '성채', region: '남아시아', place: '인도 델리', y: 1648, era: '무굴 다섯째 황제 샤 자한이 새 수도 샤자하나바드의 궁성으로 지음 · 옆 옛 성 살리마가르는 1546년 이슬람 샤 수리가 지음(유네스코 글)', climate: '덥고 계절풍',
    remain: ['확인됨', '붉은 사암 바깥 성벽 · 물길로 이은 안채 정자 줄이 남음'], material: ['돌(붉은 사암)'], structure: ['쌓기'], size: '확인 전', builder: '무굴 황제 샤 자한', rooms: '궁궐 + 성벽 · 안채는 정자 줄을 물길(낙원의 개울)로 이음', mat0: '돌', sec: 'wall',
    history: [['옛 생각', '무굴 솜씨의 절정이라는 평(유네스코 글)'], ['새 근거', '궁 짜임은 이슬람 본보기에 바탕하되 페르시아 · 티무르 · 힌두 요소가 섞임(유네스코 글)'], ['지금', '정원 설계가 뒤의 건축 · 정원에 큰 영향을 줌(유네스코 글)']], more: { '그림': NOTE25 }, techs: ['seokchuk'], src: [], words: '붉은 성 레드 포트 델리 red fort delhi mughal', events: [[1546, null, '살리마가르 옛 성']],
    q: ['231', 2007, 'Red Fort Complex', 'The Red Fort Complex was built as the palace fort of Shahjahanabad – the new capital of the fifth Mughal Emperor of India, Shah Jahan.'] }),
  C25({ id: 'hillforts', ko: '라자스탄 산성 여섯', local: 'Hill Forts of Rajasthan', en: 'Hill Forts of Rajasthan', old: '—', u1: '지킴 성곽', u2: '산성', region: '남아시아', place: '인도 라자스탄(치토르가르 · 쿰발가르 · 사와이 마도푸르 · 잘라와르 · 자이푸르 · 자이살메르)', y: 1200, era: '8~18세기 라자스탄 왕국들의 힘을 보여 주는 성(유네스코 글)', climate: '건조', form: '갈래 꼴(성 여섯 묶음)',
    remain: ['확인됨', '성벽 안 도시 · 궁 · 절이 일부 남아 이어짐'], material: ['돌'], structure: ['쌓기'], size: '둘레 최대 약 20 km(유네스코 글)', builder: '라지푸트 왕국들', rooms: '성벽 안에 도시 · 궁 · 장터 · 절 · 물 모으는 시설', mat0: '돌', sec: 'wall',
    history: [['옛 생각', '성은 싸움만을 위한 곳'], ['새 근거', '성벽 안에 도시 · 궁 · 장터 · 절이 있었고 배움 · 음악 · 예술이 이어짐(유네스코 글)'], ['지금', '산 · 사막 · 강 · 숲 같은 땅 꼴을 지킴으로 씀(유네스코 글)']], more: { '그림': NOTE25, '왜 이 꼴': '산 · 사막 · 강 · 빽빽한 숲이 주는 자연 방어를 씀(유네스코 글)' }, techs: ['seokchuk'], src: [], words: '라자스탄 산성 치토르가르 자이살메르 hill forts rajasthan',
    q: ['247', 2013, 'Hill Forts of Rajasthan', 'The forts use the natural defenses offered by the landscape: hills, deserts, rivers, and dense forests.'] }),
  C25({ id: 'fatehpur', ko: '파테푸르 시크리', local: 'Fatehpur Sikri', en: 'Fatehpur Sikri', old: '승리의 도시', u1: '다스림', u2: '궁궐', region: '남아시아', place: '인도 우타르프라데시', y: 1571, era: '16세기 후반 악바르 황제가 지음 · 무굴 수도는 약 10년뿐(유네스코 글)', climate: '덥고 계절풍',
    remain: ['확인됨', '궁 · 절 · 인도에서 가장 큰 모스크의 하나(자마 마스지드)가 남음'], material: ['돌(붉은 사암)'], structure: ['쌓기'], size: '확인 전', builder: '무굴 황제 악바르', rooms: '건물 무리가 같은 꼴로 지어짐 · 큰 모스크 포함(유네스코 글)', mat0: '돌', sec: 'palace',
    history: [['옛 생각', '승리의 도시'], ['새 근거', '수도였던 때가 약 10년뿐(유네스코 글)'], ['지금', '같은 꼴로 지은 건물 무리가 그대로 남은 보기']], more: { '그림': NOTE25 }, techs: [], src: [], words: '파테푸르 시크리 악바르 fatehpur sikri akbar',
    q: ['255', 1986, 'Fatehpur Sikri', 'The complex of monuments and temples, all in a uniform architectural style, includes one of the largest mosques in India, the Jama Masjid.'] }),
  C25({ id: 'sigiriya', ko: '시기리야', local: 'Sigiriya · සීගිරිය', en: 'Ancient City of Sigiriya', old: '사자 바위', u1: '지킴 성곽', u2: '성채', region: '남아시아', place: '스리랑카 중부', y: 480, era: '카사파 1세(477~495년)가 지은 수도(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '바위 비탈과 꼭대기에 터가 남음 · 사자 입에서 나오는 회랑과 계단'], material: ['벽돌', '회반죽', '돌'], structure: ['쌓기'], size: '화강암 봉우리 높이 약 180 m(유네스코 글)', builder: '왕 카사파 1세', rooms: '비탈과 꼭대기에 궁터 · 벽돌과 회반죽으로 만든 거대한 사자에서 나오는 회랑과 계단으로 오름', mat0: '돌', sec: 'ramp',
    history: [['옛 생각', '정글을 내려다보는 바위 위 수도'], ['새 근거', '벽돌과 회반죽으로 만든 거대한 사자 입에서 나오는 회랑 · 계단으로 닿음(유네스코 글)'], ['지금', '터와 길이 남은 유적']], more: { '그림': NOTE25 }, techs: [], src: [], words: '시기리야 사자 바위 카사파 sigiriya lion rock',
    q: ['202', 1982, 'Ancient City of Sigiriya', 'A series of galleries and staircases emerging from the mouth of a gigantic lion constructed of bricks and plaster provide access to the site.'] }),
  C25({ id: 'galle', ko: '갈레 옛 도시와 성벽', local: 'Galle Fort', en: 'Old Town of Galle and its Fortifications', old: '—', u1: '지킴 성곽', u2: '바닷가 요새', region: '남아시아', place: '스리랑카 남쪽 갈레', y: 1600, era: '16세기 포르투갈이 세움 · 18세기에 가장 번성(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '성벽 안 옛 도시가 이어짐'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '포르투갈', rooms: '성벽 둘레 도시', mat0: '돌', sec: 'wall', plan: 'bastion',
    history: [['옛 생각', '유럽 사람이 지은 성'], ['새 근거', '남아시아 · 동남아시아에서 유럽 사람이 지은 성곽 도시의 가장 좋은 보기(유네스코 글)'], ['지금', '유럽 양식과 남아시아 전통이 만난 모습(유네스코 글)']], more: { '그림': NOTE25 }, techs: ['bastion'], src: [], words: '갈레 성 포르투갈 스리랑카 galle fort',
    q: ['451', 1988, 'Old Town of Galle and its Fortifications', 'It is the best example of a fortified city built by Europeans in South and South-East Asia, showing the interaction between European architectural styles and South Asian traditions.'] }),
  /* 사하라 남쪽 아프리카 */
  C25({ id: 'zimbabwe', ko: '그레이트 짐바브웨', local: 'Great Zimbabwe', en: 'Great Zimbabwe National Monument', old: '—', u1: '지킴 성곽', u2: '도성', region: '사하라 남쪽 아프리카', place: '짐바브웨', y: 1300, era: '11~15세기 쇼나 사람의 도시(유네스코 글)', climate: '덥고 건조',
    remain: ['확인됨', '돌 성벽 터가 남음(폐허)'], material: ['돌'], structure: ['쌓기'], size: '도시 넓이 약 80 ha(유네스코 글)', builder: '쇼나 사람', rooms: '무역 중심 도시', mat0: '돌', sec: 'wall',
    history: [['옛 생각', '시바 여왕의 수도라는 오랜 전설(유네스코 글)'], ['새 근거', '반투 문명인 쇼나의 11~15세기 증거(유네스코 글)'], ['지금', '중세부터 이름난 무역 도시의 폐허']], more: { '그림': NOTE25 }, techs: ['seokchuk'], src: [], words: '그레이트 짐바브웨 쇼나 great zimbabwe shona',
    q: ['364', 1986, 'Great Zimbabwe National Monument', 'The city, which covers an area of nearly 80 ha, was an important trading centre and was renowned from the Middle Ages onwards.'] }),
  C25({ id: 'fortjesus', ko: '몸바사 예수 요새', local: 'Fort Jesus', en: 'Fort Jesus, Mombasa', old: '—', u1: '지킴 성곽', u2: '바닷가 요새', region: '사하라 남쪽 아프리카', place: '케냐 몸바사', y: 1595, era: '1593~1596년 포르투갈이 지음(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '잘 보존된 16세기 포르투갈 군사 건물'], material: ['돌'], structure: ['쌓기'], size: '유산 구역 2.36 ha · 해자와 둘레 포함(유네스코 글)', builder: '포르투갈(설계 조반니 바티스타 카이라티)', rooms: '몸바사 항구를 지키는 요새 · 해자', mat0: '돌', sec: 'moat', plan: 'bastion',
    history: [['옛 생각', '항구를 지키는 요새'], ['새 근거', '배치와 꼴이 사람 몸에 완전한 비례와 기하 조화가 있다는 르네상스 이상을 비춤(유네스코 글)'], ['지금', '16세기 포르투갈 군사 건축의 가장 뛰어난 보기의 하나(유네스코 글)']], more: { '그림': NOTE25 }, techs: ['moat', 'bastion'], src: [], words: '예수 요새 몸바사 케냐 fort jesus mombasa',
    q: ['1295', 2011, 'Fort Jesus, Mombasa', 'The Fort, built by the Portuguese in 1593-1596 to the designs of Giovanni Battista Cairati to protect the port of Mombasa'] }),
  C25({ id: 'djenneold', ko: '젠네 옛 마을', local: 'Djenné', en: 'Old Towns of Djenné', old: '—', u1: '사는 집', u2: '흙집', region: '사하라 남쪽 아프리카', place: '말리 젠네', y: -250, era: '기원전 250년부터 사람이 삶(유네스코 글) · 15~16세기 이슬람 전파 중심의 하나', climate: '건조', form: '갈래 꼴(옛 마을)',
    remain: ['확인됨', '전통 집 약 2,000채가 남음(유네스코 글)'], material: ['흙'], structure: ['쌓기'], size: '전통 집 약 2,000채가 남음(유네스코 글)', builder: '마을 사람', rooms: '집은 철마다 오는 큰물을 피해 둔덕(투게레) 위에 지음', mat0: '흙', sec: 'thickwall',
    history: [['옛 생각', '장사 도시'], ['새 근거', '사하라 가로지르는 금 무역의 중요한 고리(유네스코 글)'], ['지금', '둔덕 위 흙집 약 2,000채가 이어짐']], more: { '그림': NOTE25, '왜 이 꼴': '철마다 오는 큰물을 피해 둔덕 위에 지음(유네스코 글)' }, techs: [], src: [], words: '젠네 옛 마을 말리 흙집 djenne old towns mali',
    q: ['116', 1988, 'Old Towns of Djenné', 'Its traditional houses, of which nearly 2,000 have survived, are built on hillocks (toguere) as protection from the seasonal floods.'] }),
  C25({ id: 'aitbenhaddou', ko: '아이트벤하두 크사르', local: 'Aït Benhaddou · ksar', en: 'Ksar of Ait-Ben-Haddou', old: '—', u1: '사는 집', u2: '흙집', region: '서아시아 · 북아프리카', place: '모로코 와르자자트', y: 1600, era: '언제 지었는지는 이 쪽 글에 없음(확인 전)', climate: '건조',
    remain: ['확인됨', '높은 성벽에 둘러싸인 흙 건물 무리가 남음'], material: ['흙'], structure: ['쌓기'], size: '확인 전', builder: '마을 사람', rooms: '집들이 성벽 안에 빽빽이 모이고 성벽은 모서리 탑으로 보강', mat0: '흙', sec: 'thickwall',
    history: [['옛 생각', '사하라 앞 전통 마을'], ['새 근거', '집들이 방어 성벽 안에 빽빽이 모임 · 성벽은 모서리 탑이 보강(유네스코 글)'], ['지금', '모로코 남부 건축의 뛰어난 보기(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '아이트벤하두 크사르 모로코 흙집 ait ben haddou ksar',
    q: ['444', 1987, 'Ksar of Ait-Ben-Haddou', 'The houses crowd together within the defensive walls, which are reinforced by corner towers.'] }),
  C25({ id: 'lalibela', ko: '랄리벨라 바위 교회', local: 'Lalibela · ላሊበላ', en: 'Rock-Hewn Churches, Lalibela', old: '새 예루살렘', u1: '종교', u2: '교회', region: '사하라 남쪽 아프리카', place: '에티오피아 북부 산지', y: 1200, era: '13세기 「새 예루살렘」(유네스코 글)', climate: '높은 땅',
    remain: ['확인됨', '중세 통돌 동굴 교회 11곳이 남아 순례에 씀'], material: ['돌(바위)'], structure: ['깎아 내기'], size: '교회 11곳(유네스코 글)', builder: '확인 전', nowUse: '예배 · 순례', rooms: '바위를 깎아 만든 교회 11곳 · 둘레에 둥근 집 마을', mat0: '돌', sec: 'cistern',
    history: [['옛 생각', '새 예루살렘이라 불림'], ['새 근거', '에티오피아 기독교의 높은 곳으로 오늘도 순례와 믿음의 자리(유네스코 글)'], ['지금', '믿는 사람의 말과 학계의 말은 이 쪽 글에 따로 적혀 있지 않음(확인 전)']], views: ['믿는 사람의 말: 오늘도 순례와 믿음의 자리(유네스코 글)', '학계의 말: 이 쪽 글에 없음(확인 전)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '랄리벨라 바위 교회 에티오피아 lalibela rock hewn',
    q: ['18', 1978, 'Rock-Hewn Churches, Lalibela', 'The 11 medieval monolithic cave churches of this 13th-century \'New Jerusalem\''] }),
  C25({ id: 'kasubi', ko: '카수비 부간다 왕릉', local: 'Kasubi Tombs', en: 'Tombs of Buganda Kings at Kasubi', old: '—', u1: '무덤', u2: '능', region: '사하라 남쪽 아프리카', place: '우간다 캄팔라', y: 1884, era: '1882년 지은 왕궁을 1884년 왕들의 무덤으로 바꿈(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '둥근 지붕 주건물(무지부 아잘라 음팡가) 안에 왕릉 넷'], material: ['나무', '억새 · 갈대', '흙 바른 얽은 벽'], structure: ['짜임'], size: '구역 약 30 ha(유네스코 글)', builder: '부간다 왕국', rooms: '언덕 꼭대기 옛 왕궁 · 지금 주건물 안에 왕릉 넷 · 둥글고 둥근 지붕', mat0: '나무 · 억새', sec: 'dome2',
    history: [['옛 생각', '왕궁'], ['새 근거', '1882년 왕궁 · 1884년 왕들의 무덤으로 바뀜(유네스코 글)'], ['지금', '믿음 · 영성 같은 무형 가치가 핵심(유네스코 글)']], buried: '부간다 왕들(카바카)', more: { '그림': NOTE25, '짜임 원리': '나무 · 억새 · 갈대 · 흙 바른 얽은 벽 같은 자연 재료로 지은 건축의 대표 보기(유네스코 글)' }, techs: [], src: [], words: '카수비 부간다 왕릉 우간다 kasubi buganda tombs',
    q: ['1022', 2001, 'Tombs of Buganda Kings at Kasubi', 'At its core on the hilltop is the former palace of the Kabakas of Buganda, built in 1882 and converted into the royal burial ground in 1884.'] }),
  C25({ id: 'koutammakou', ko: '쿠탐마쿠 흙 탑집', local: 'Koutammakou · takienta', en: 'Koutammakou, the Land of the Batammariba', old: '타키엔타', u1: '사는 집', u2: '흙집', region: '사하라 남쪽 아프리카', place: '토고 북동부 · 베냉', y: 1700, era: '언제부터인지는 이 쪽 글에 없음(확인 전)', climate: '덥고 건조', form: '갈래 꼴(마을 무리)',
    remain: ['확인됨', '흙 탑집(타키엔타) 마을이 이어짐'], material: ['흙'], structure: ['쌓기'], size: '확인 전', builder: '바탐마리바 사람', rooms: '탑집 · 마을 안에 의식 마당 · 샘 · 성스러운 바위 · 입문식 터', mat0: '흙', sec: 'thickwall',
    history: [['옛 생각', '자연과 의례가 이어진 마을'], ['새 근거', '탑집이 사회 짜임을 비춤(유네스코 글)'], ['지금', '마을 · 밭 · 숲이 어울린 경관(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '쿠탐마쿠 타키엔타 흙 탑집 토고 koutammakou takienta batammariba',
    q: ['1140', 2004, 'Koutammakou, the Land of the Batammariba', 'The Koutammakou landscape in north-eastern Togo and neighbouring Benin is home to the Batammariba, whose remarkable mud tower-houses are known as takienta (sikien in the plural).'] }),
  C25({ id: 'timbuktu', ko: '팀북투 세 모스크', local: 'Timbuktu', en: 'Timbuktu', old: '—', u1: '종교', u2: '모스크', region: '사하라 남쪽 아프리카', place: '말리 팀북투', y: 1400, era: '15~16세기 배움과 믿음의 중심 · 황금기(유네스코 글)', climate: '건조',
    remain: ['확인됨', '세 큰 모스크(징가레베르 · 상코레 · 시디 야히아)가 이어져 옴 · 사막이 번져 위협받음'], restore: ['고쳐 지음', '계속 고쳐 옴(유네스코 글)'], material: ['흙'], structure: ['쌓기'], size: '확인 전', builder: '확인 전', nowUse: '예배 · 관광', rooms: '큰 모스크 셋 · 마드라사', mat0: '흙', sec: 'thickwall', risk: '사막이 번짐',
    history: [['옛 생각', '배움과 믿음의 서아프리카 도시'], ['새 근거', '유명한 상코레 대학과 마드라사 · 이슬람 전파의 중심(유네스코 글)'], ['지금', '계속 고쳐 왔지만 사막이 번져 위협받음(유네스코 글)']], views: ['믿는 사람의 말: 이 쪽 글에 따로 없음(확인 전)', '학계의 말: 황금기를 되새기는 세 큰 모스크(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '팀북투 모스크 상코레 말리 timbuktu mosque sankore',
    q: ['119', 1988, 'Timbuktu', 'Its three great mosques, Djingareyber, Sankore and Sidi Yahia, recall Timbuktu\'s golden age.'] }),
  /* 메소아메리카 */
  C25({ id: 'chichen', ko: '치첸이트사', local: 'Chichén Itzá', en: 'Pre-Hispanic City of Chichen-Itza', old: '—', u1: '종교', u2: '신전', region: '메소아메리카', place: '멕시코 유카탄', y: 900, era: '거의 1,000년의 역사 · 마야와 톨텍의 세계관이 돌 건물에 드러남(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '전사의 신전 · 엘 카스티요 · 둥근 관측대(엘 카라콜)가 남음'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '마야 · 톨텍', rooms: '신전 · 계단 피라미드 · 둥근 관측대', mat0: '돌', sec: 'pyramid',
    history: [['옛 생각', '마야의 큰 중심의 하나'], ['새 근거', '마야 짓는 법에 멕시코 가운데 쪽 새 요소가 섞임(유네스코 글)'], ['지금', '마야 · 톨텍 문명의 가장 중요한 보기의 하나(유네스코 글)']], views: ['믿는 사람의 말: 이 쪽 글에 따로 없음(확인 전)', '학계의 말: 마야 · 톨텍 세계관이 돌 건물에 드러남(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '치첸이트사 엘 카스티요 마야 chichen itza el castillo',
    q: ['483', 1988, 'Pre-Hispanic City of Chichen-Itza', 'Several buildings have survived, such as the Warriors’ Temple, El Castillo and the circular observatory known as El Caracol.'] }),
  C25({ id: 'teotihuacan', ko: '테오티와칸', local: 'Teotihuacán', en: 'Pre-Hispanic City of Teotihuacan', old: '신들이 만들어진 곳', u1: '종교', u2: '신전', region: '메소아메리카', place: '멕시코 멕시코시티 북동 약 50 km', y: 400, era: '1~7세기에 지음(유네스코 글)', climate: '온대',
    remain: ['확인됨', '케찰코아틀 신전 · 해와 달의 피라미드가 남음'], material: ['돌'], structure: ['쌓기'], size: '모든 기념물이 매우 큼(유네스코 글)', builder: '확인 전', rooms: '큰 신전 · 두 피라미드 · 기하와 상징 원리로 놓은 배치', mat0: '돌', sec: 'pyramid',
    history: [['옛 생각', '신들이 만들어진 곳'], ['새 근거', '기하와 상징의 원리로 놓음(유네스코 글)'], ['지금', '메소아메리카의 가장 강한 문화 중심의 하나(유네스코 글)']], views: ['믿는 사람의 말: 「신들이 만들어진 곳」이라는 이름(유네스코 글)', '학계의 말: 기하와 상징 원리로 놓은 큰 도시(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '테오티와칸 해의 피라미드 달의 피라미드 teotihuacan pyramid sun moon',
    q: ['414', 1987, 'Pre-Hispanic City of Teotihuacan', 'Built between the 1st and 7th centuries A.D., it is characterized by the vast size of its monuments – in particular, the Temple of Quetzalcoatl and the Pyramids of the Sun and the Moon, laid out on geometric and symbolic principles.'] }),
  C25({ id: 'uxmal', ko: '욱스말', local: 'Uxmal', en: 'Pre-Hispanic Town of Uxmal', old: '—', u1: '종교', u2: '신전', region: '메소아메리카', place: '멕시코 유카탄', y: 850, era: '700년 무렵 세움 · 건물은 700~1000년 사이(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '점쟁이의 피라미드가 의식 중심을 내려다봄'], material: ['돌'], structure: ['쌓기'], size: '한때 약 2만 5천 명이 삶(유네스코 글)', builder: '마야', rooms: '의식 중심 · 비의 신 차크 조각으로 꾸민 건물', mat0: '돌', sec: 'pyramid',
    history: [['옛 생각', '비의 신을 모신 마야 도시'], ['새 근거', '건물 배치가 천문 지식을 보여 줌(유네스코 글)'], ['지금', '욱스말 · 카바 · 라브나 · 사일 의식 터는 마야 예술 · 건축의 절정으로 꼽힘(유네스코 글)']], views: ['믿는 사람의 말: 비의 신 차크를 새긴 상징 장식(유네스코 글)', '학계의 말: 건물 배치가 천문 지식을 보여 줌(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '욱스말 점쟁이의 피라미드 마야 uxmal pyramid magician',
    q: ['791', 1996, 'Pre-Hispanic Town of Uxmal', 'The layout of the buildings, which date from between 700 and 1000, reveals a knowledge of astronomy.'] }),
  C25({ id: 'tikal', ko: '티칼', local: 'Tikal', en: 'Tikal National Park', old: '—', u1: '종교', u2: '신전', region: '메소아메리카', place: '과테말라 정글', y: 700, era: '기원전 6세기부터 기원후 10세기까지 사람이 삶(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '신전 · 궁 · 경사로로 닿는 광장이 정글 속에 남음'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '마야', rooms: '의식 중심의 신전 · 궁 · 경사로로 닿는 광장 · 둘레에 집터가 흩어짐', mat0: '돌', sec: 'pyramid',
    history: [['옛 생각', '정글 한가운데 마야 중심'], ['새 근거', '신전 · 궁 · 경사로로 닿는 광장(유네스코 글)'], ['지금', '둘레 시골 곳곳에 집터가 흩어져 남음(유네스코 글)']], views: ['믿는 사람의 말: 이 쪽 글에 따로 없음(확인 전)', '학계의 말: 마야 문명의 큰 중심의 하나(유네스코 글)'], more: { '그림': NOTE25 }, techs: ['ramp'], src: [], words: '티칼 마야 과테말라 신전 tikal maya temple',
    q: ['64', 1979, 'Tikal National Park', 'The ceremonial centre contains superb temples and palaces, and public squares accessed by means of ramps.'] }),
  /* 남아메리카 */
  C25({ id: 'cartagena', ko: '카르타헤나 요새 · 항구', local: 'Cartagena de Indias', en: 'Port, Fortresses and Group of Monuments, Cartagena', old: '—', u1: '지킴 성곽', u2: '바닷가 요새', region: '남아메리카', place: '콜롬비아 카리브해', y: 1600, era: '언제 지었는지는 이 쪽 글에 없음(확인 전)', climate: '덥고 습함',
    remain: ['확인됨', '남아메리카에서 가장 넓은 성곽이 남음'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '확인 전', rooms: '구역 셋으로 나눈 도시 · 성당과 안달루시아식 저택 · 상인과 중산층 동네 · 서민 동네', mat0: '돌', sec: 'wall', plan: 'bastion',
    history: [['옛 생각', '카리브해 항구 요새'], ['새 근거', '남아메리카에서 가장 넓은 성곽(유네스코 글)'], ['지금', '세 동네로 나뉜 옛 도시가 남음(유네스코 글)']], more: { '그림': NOTE25 }, techs: ['bastion'], src: [], words: '카르타헤나 콜롬비아 요새 성곽 cartagena fortress colombia',
    q: ['285', 1984, 'Port, Fortresses and Group of Monuments, Cartagena', 'Situated in a bay in the Caribbean Sea, Cartagena has the most extensive fortifications in South America.'] }),
  C25({ id: 'machupicchu', ko: '마추픽추', local: 'Machu Picchu', en: 'Historic Sanctuary of Machu Picchu', old: '—', u1: '사는 집', u2: '돌집', region: '남아메리카', place: '페루 안데스 동쪽 비탈', y: 1450, era: '잉카 제국이 가장 번성한 때의 도시(유네스코 글 · 해는 이 쪽 글에 없음)', climate: '높은 땅', form: '낱 마을',
    remain: ['확인됨', '큰 벽 · 계단밭 · 경사로가 남음'], material: ['돌'], structure: ['쌓기'], size: '바다 위 2,430 m(유네스코 글)', builder: '잉카', rooms: '큰 벽 · 계단밭 · 경사로가 바위 벼랑에 자연스럽게 붙음', mat0: '돌', sec: 'terraceh',
    history: [['옛 생각', '잉카 도시 만듦의 가장 놀라운 보기'], ['새 근거', '큰 벽 · 계단밭 · 경사로가 이어진 바위 벼랑을 깎은 듯함(유네스코 글)'], ['지금', '열대 산림 한가운데 해발 2,430 m(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '마추픽추 잉카 페루 machu picchu inca',
    q: ['274', 1983, 'Historic Sanctuary of Machu Picchu', 'Machu Picchu stands 2,430 m above sea-level, in the middle of a tropical mountain forest, in an extraordinarily beautiful setting.'] }),
  C25({ id: 'cuzco', ko: '쿠스코', local: 'Cuzco · Qosqo', en: 'City of Cuzco', old: '—', u1: '지킴 성곽', u2: '도성', region: '남아메리카', place: '페루 안데스', y: 1450, era: '잉카 왕 파차쿠텍 때 복잡한 도시 중심으로 자람 · 16세기 스페인이 정복(유네스코 글)', climate: '높은 땅',
    remain: ['확인됨', '잉카 도시 짜임이 이어지고 그 위에 바로크 성당 · 궁이 얹힘'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '잉카 왕 파차쿠텍', rooms: '종교와 행정이 나뉜 구역 · 둘레에 농사 · 공예 · 산업 구역', mat0: '돌', sec: 'wall',
    history: [['옛 생각', '잉카의 도읍'], ['새 근거', '스페인이 기본 짜임을 지키며 잉카 폐허 위에 바로크 성당 · 궁을 지음(유네스코 글)'], ['지금', '잉카 짜임과 스페인 건물이 겹친 도시']], more: { '그림': NOTE25 }, techs: [], src: [], words: '쿠스코 잉카 파차쿠텍 cuzco inca pachacutec',
    q: ['273', 1983, 'City of Cuzco', 'When the Spaniards conquered it in the 16th century, they preserved the basic structure but built Baroque churches and palaces over the ruins of the Inca city.'] }),
  /* 동남아시아 */
  C25({ id: 'hue', ko: '후에 궁성', local: 'Huế · Đại Nội', en: 'Complex of Hué Monuments', old: '—', u1: '다스림', u2: '궁궐', region: '동남아시아', place: '베트남 후에', y: 1802, era: '1802년 통일 베트남의 수도로 세워짐 · 응우옌 왕조 아래 1945년까지(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '수도 · 황성 · 자금성 · 내성이 향강 둘레에 이어짐'], material: ['확인 전'], structure: ['확인 전'], size: '확인 전', builder: '응우옌 왕조', rooms: '수도 성 · 황성 · 자금성 · 내성 네 겹', mat0: '확인 전', plan: 'forbidden',
    history: [['옛 생각', '응우옌 왕조의 수도'], ['새 근거', '정치 · 문화 · 종교의 중심이었음(유네스코 글)'], ['지금', '향강이 감돌아 흐르는 봉건 수도의 경관(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '후에 궁성 응우옌 베트남 hue imperial city nguyen',
    q: ['678', 1993, 'Complex of Hué Monuments', 'Established as the capital of unified Viet Nam in 1802, Hué was not only the political but also the cultural and religious centre under the Nguyen dynasty until 1945.'] }),
  C25({ id: 'vigan', ko: '비간 옛 도시', local: 'Vigan', en: 'Historic City of Vigan', old: '—', u1: '사는 집', u2: '여러 층 집', region: '동남아시아', place: '필리핀', y: 1600, era: '16세기에 세워짐(유네스코 글)', climate: '덥고 습함', form: '갈래 꼴(옛 도시)',
    remain: ['확인됨', '계획해서 세운 스페인 식민 도시가 아시아에서 가장 잘 남음'], material: ['확인 전'], structure: ['확인 전'], size: '확인 전', builder: '스페인 식민', rooms: '계획한 도시 거리', mat0: '확인 전', sec: 'thickwall',
    history: [['옛 생각', '스페인 식민 도시'], ['새 근거', '필리핀 · 중국 · 유럽 문화 요소가 합쳐진 건축(유네스코 글)'], ['지금', '동아시아 · 동남아시아 어디에도 견줄 곳이 없는 문화와 도시 풍경(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '비간 필리핀 스페인 식민 도시 vigan philippines',
    q: ['502', 1999, 'Historic City of Vigan', 'Established in the 16th century, Vigan is the best-preserved example of a planned Spanish colonial town in Asia.'] }),
  C25({ id: 'hoian', ko: '호이안 옛 도시', local: 'Hội An', en: 'Hoi An Ancient Town', old: '—', u1: '사는 집', u2: '나무 짜기 집', region: '동남아시아', place: '베트남 중부', y: 1700, era: '15~19세기 무역 항구(유네스코 글)', climate: '덥고 습함', form: '갈래 꼴(옛 도시)',
    remain: ['확인됨', '건물과 거리 짜임이 아주 잘 남음'], material: ['확인 전'], structure: ['확인 전'], size: '확인 전', builder: '확인 전', rooms: '무역 항구 도시', mat0: '확인 전', sec: 'pavilion',
    history: [['옛 생각', '동남아시아 무역 항구'], ['새 근거', '건물과 거리 짜임에 토박이 · 바깥 영향이 합쳐짐(유네스코 글)'], ['지금', '15~19세기 모습이 잘 남음(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '호이안 베트남 옛 도시 항구 hoi an ancient town',
    q: ['948', 1999, 'Hoi An Ancient Town', 'Hoi An Ancient Town is an exceptionally well-preserved example of a South-East Asian trading port dating from the 15th to the 19th century.'] }),
  C25({ id: 'thanglong', ko: '탕롱 황성', local: 'Thăng Long', en: 'Central Sector of the Imperial Citadel of Thang Long - Hanoi', old: '—', u1: '지킴 성곽', u2: '도성', region: '동남아시아', place: '베트남 하노이', y: 1010, era: '11세기 리 왕조가 지음 · 7세기 중국 성 터 위(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '황성 건물과 황디에우 18번지 발굴지의 터'], material: ['확인 전'], structure: ['확인 전'], size: '확인 전', builder: '리 왕조', rooms: '홍강 삼각주를 메운 땅 위의 황성', mat0: '확인 전', sec: 'wall', plan: 'forbidden',
    history: [['옛 생각', '대월의 독립을 알리는 성'], ['새 근거', '7세기 중국 성 터 위 · 홍강 삼각주를 메운 땅에 지음(유네스코 글)'], ['지금', '거의 13세기 동안 끊김 없이 지역 정치 권력의 중심이었음(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '탕롱 하노이 황성 리 왕조 thang long hanoi citadel',
    q: ['1328', 2010, 'Central Sector of the Imperial Citadel of Thang Long - Hanoi', 'The Thang Long Imperial Citadel was built in the 11th century by the Ly Viet Dynasty, marking the independence of the Dai Viet.'] }),
  C25({ id: 'borobudur', ko: '보로부두르', local: 'Borobudur', en: 'Borobudur Temple Compounds', old: '—', u1: '종교', u2: '탑', region: '동남아시아', place: '인도네시아 중부 자바', y: 800, era: '8~9세기 불교 사원(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '네모 단 다섯 · 둥근 단 셋 · 꼭대기 큰 스투파'], restore: ['고쳐 지음', '1970년대 유네스코 도움으로 복원(유네스코 글)'], material: ['돌'], structure: ['쌓기'], size: '벽과 난간 조각 면적 모두 2,500 m²(유네스코 글)', builder: '확인 전', nowUse: '예배 · 관광', rooms: '세 층: 네모 단 다섯 달린 피라미드 꼴 바닥 · 둥근 단 셋 · 꼭대기 큰 스투파 · 둥근 단 둘레 구멍 난 스투파 72개에 부처 상', mat0: '돌', sec: 'cairnstep',
    history: [['옛 생각', '유명한 불교 사원'], ['새 근거', '세 층 짜임: 피라미드꼴 바닥 · 원뿔 몸통 · 꼭대기 스투파(유네스코 글)'], ['지금', '1970년대 유네스코 도움으로 복원(유네스코 글)']], views: ['믿는 사람의 말: 부처 상 72구를 품은 불교 사원(유네스코 글)', '학계의 말: 벽과 난간 조각이 2,500 m²를 덮음(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '보로부두르 자바 불교 스투파 borobudur java stupa',
    q: ['592', 1991, 'Borobudur Temple Compounds', 'It was built in three tiers: a pyramidal base with five concentric square terraces, the trunk of a cone with three circular platforms and, at the top, a monumental stupa.'] }),
  /* 오세아니아 */
  C25({ id: 'nanmadol', ko: '난마돌', local: 'Nan Madol', en: 'Nan Madol: Ceremonial Centre of Eastern Micronesia', old: '—', u1: '다스림', u2: '궁궐', region: '오세아니아', place: '미크로네시아 폰페이 남동 바다', y: 1350, era: '1200~1500년에 지음(유네스코 글)', climate: '덥고 습함', form: '갈래 꼴(섬 무리)',
    remain: ['확인됨', '현무암과 산호 바위로 쌓은 돌 궁 · 신전 · 무덤 · 집터가 남음'], material: ['돌(현무암 · 산호)'], structure: ['쌓기'], size: '인공 섬 100여 개(유네스코 글)', builder: '사우델루르 왕조', rooms: '100여 개 인공 섬 위에 돌 궁 · 신전 · 무덤 · 살림터', mat0: '돌', sec: 'wall', risk: '물길이 막혀 맹그로브가 자람',
    history: [['옛 생각', '사우델루르 왕조의 의례 중심'], ['새 근거', '건물 크기 · 기술 · 큰 돌 건축의 집중이 복잡한 사회 · 종교 관행을 증언(유네스코 글)'], ['지금', '물길이 막히고 맹그로브가 자라 위험 유산 목록에도 오름(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '난마돌 폰페이 미크로네시아 nan madol pohnpei',
    q: ['1503', 2016, 'Nan Madol: Ceremonial Centre of Eastern Micronesia', 'Nan Madol is a series of more than 100 islets off the south-east coast of Pohnpei that were constructed with walls of basalt and coral boulders.'] }),
  C25({ id: 'budjbim', ko: '부지 빔 장어 양식 물길', local: 'Budj Bim', en: 'Budj Bim Cultural Landscape', old: '—', u1: '물', u2: '물길', region: '오세아니아', place: '오스트레일리아 남동부', y: -4000, era: '약 6천 년 동안 군디치마라 사람의 경제 · 사회의 바탕(유네스코 글)', climate: '온대', form: '갈래 꼴(물길 무리)',
    remain: ['확인됨', '용암 흐름 위의 물길 · 둑 · 보가 남음'], material: ['돌(용암)'], structure: ['쌓기'], size: '확인 전', builder: '군디치마라 사람', nowUse: '유적 · 문화 경관', rooms: '용암 흐름 위의 물길 · 보 · 둑', mat0: '돌', sec: 'dam',
    history: [['옛 생각', '세계에서 가장 넓고 오래된 양식 시설의 하나'], ['새 근거', '용암 흐름 위에 물길 · 보 · 둑을 만들어 단각 장어를 잡고 저장하고 거둠(유네스코 글)'], ['지금', '약 6천 년 동안 사회의 바탕(유네스코 글)']], more: { '그림': NOTE25 }, techs: [], src: [], words: '부지 빔 군디치마라 장어 양식 budj bim gunditjmara eel',
    q: ['1577', 2019, 'Budj Bim Cultural Landscape', 'The Budj Bim lava flows provide the basis for the complex system of channels, weirs and dams developed by the Gunditjmara in order to trap, store and harvest kooyang (short-finned eel – Anguilla australis).'] }),
  C25({ id: 'taputapuatea', ko: '타푸타푸아테아', local: 'Taputapuātea', en: 'Taputapuātea', old: '마라에', u1: '종교', u2: '돌 둘레', region: '오세아니아', place: '프랑스령 폴리네시아 라이아테아 섬', y: 1000, era: '1천 년 마오히 문명의 증언(유네스코 글)', climate: '덥고 습함',
    remain: ['확인됨', '마라에 무리(정치 · 의례 · 장례 중심)'], material: ['돌'], structure: ['쌓기'], size: '확인 전', builder: '마오히 사람', nowUse: '유적 · 의례', rooms: '여러 마라에가 저마다 다른 쓰임', mat0: '돌', sec: 'cairnstep',
    history: [['옛 생각', '살아 있는 이와 조상 · 신이 만나는 곳(유네스코 글)'], ['새 근거', '마라에 무리가 정치 · 의례 · 장례의 중심(유네스코 글)'], ['지금', '폴리네시아 삼각 한가운데 1천 년 마오히 문명의 뛰어난 증언(유네스코 글)']], views: ['믿는 사람의 말: 마라에는 산 사람의 세계와 조상 · 신의 세계가 만나는 곳(유네스코 글)', '학계의 말: 정치 · 의례 · 장례의 중심(유네스코 글)'], more: { '그림': NOTE25 }, techs: [], src: [], words: '타푸타푸아테아 마라에 폴리네시아 taputapuatea marae polynesia',
    q: ['1529', 2017, 'Taputapuātea', 'Taputapuātea is an exceptional testimony to 1,000 years of mā\'ohi civilization.'] })
);
(() => {
  const L = BUILDINGS.filter(b => b.q);
  WHS_APPLY(L.map(b => [b.id, b.q[0], b.q[1], b.q[2], b.q[3]]));
  L.forEach(b => delete b.q);
})();
REF_NAMES['지킴 성곽'].push('델리 붉은 성', '라자스탄 산성 여섯', '시기리야', '갈레 옛 도시와 성벽', '그레이트 짐바브웨', '몸바사 예수 요새', '쿠스코', '카르타헤나 요새 · 항구', '탕롱 황성');
const MORE_PROMPT25 = {};

/* ───────── 25판 — 기술 근거 열(옛 글 · 논문 초록 · 정부 기록의 원문 따옴 · 번역본은 번역본이라 적음) ───────── */
Object.assign(SRC, {
  itkcHwangju: {t:"『신증동국여지승람』 황주목(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E7%94%95%E5%9F%8E&start=0&rows=100",c:"조선 지리지 · 번역문",tier:"1차",got:'2026-12-17'},
  itkcSunam: {t:"『순암집』 성제설(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E7%94%95%E5%9F%8E&start=0&rows=100",c:"조선 문집 · 번역문 · ITKC_BT_0534A_0190_070_0070",tier:"1차",got:'2026-12-17'},
  itkcMokmin: {t:"『목민심서』(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E6%95%B5%E8%87%BA&start=0&rows=100",c:"조선 문집 · 번역문 · ITKC_BT_1288A_0110_050_0050",tier:"1차",got:'2026-12-17'},
  vitI5: {t:"Vitruvius, On Architecture I.5 (Gwilt 영역 · LacusCurtius)",u:"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/1*.html",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  itkcDamheon: {t:"『담헌서』 임하경륜(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E5%A5%B3%E5%A2%BB&start=0&rows=100",c:"조선 문집 · 번역문 · ITKC_BT_0560A_0050_030_0010",tier:"1차",got:'2026-12-17'},
  paperBastion: {t:"npj Heritage Science 2025 논문 초록",u:"https://doi.org/10.1038/s40494-025-01632-y",c:"논문 초록(OpenAlex로 복원)",tier:"1차",got:'2026-12-17'},
  paperPansuk: {t:"『문화재』 47권 1호 논문 초록",u:"https://doi.org/10.22755/kjchs.2014.47.1.102",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  herodotus: {t:"Herodotus, Histories I.180 (Macaulay 영역 · Project Gutenberg)",u:"https://www.gutenberg.org/cache/epub/2707/pg2707.txt",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  paperPogok: {t:"『군사』 2013 논문 초록(철원 신라 산성)",u:"https://doi.org/10.17934/jmhs..135.201306.307",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  procopius: {t:"Procopius, Buildings I.1.43 (Loeb 영역 · LacusCurtius)",u:"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Procopius/Buildings/1A*.html",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  paperFB: {t:"J. Mech. Mater. Struct. 2018 논문 초록",u:"https://doi.org/10.2140/jomms.2018.13.617",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  yzfs: {t:"『營造法式』 권4 總鋪作次序(중국어 위키문헌 전사본)",u:"https://zh.wikisource.org/wiki/營造法式/第四卷",c:"옛 글 · 전사본",tier:"1차",got:'2026-12-17'},
  paperQanat: {t:"Environ. Eng. Res. 2013 논문 초록",u:"https://doi.org/10.4491/eer.2013.18.2.057",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  dticPanama: {t:"DTIC 정부 보고서(파나마 운하 수문)",u:"https://doi.org/10.21236/ada378475",c:"정부 기록",tier:"1차",got:'2026-12-17'},
  paperQeswachaka: {t:"CILAMCE 논문 초록(케스와차카 다리)",u:"https://doi.org/10.55592/cilamce2025.v5i.14134",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  itkcGukjo: {t:"『국조보감』 13년(1789)(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E8%88%9F%E6%A9%8B&start=0&rows=100",c:"관찬 사서 · 번역문 · ITKC_BT_1295A_0740_010_0010",tier:"1차",got:'2026-12-17'},
  vitV10: {t:"Vitruvius, On Architecture V.10 (Gwilt 영역 · LacusCurtius)",u:"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/5*.html",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  vitIX: {t:"Vitruvius, On Architecture IX 서문(Gwilt 영역 · LacusCurtius)",u:"https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/9*.html",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  herodotus5: {t:"Herodotus, Histories V.16 (Macaulay 영역 · Project Gutenberg)",u:"https://www.gutenberg.org/cache/epub/2456/pg2456.txt",c:"옛 글 · 영역본",tier:"1차",got:'2026-12-17'},
  paperWind: {t:"Energy and Built Environment 2020 논문 초록",u:"https://doi.org/10.1016/j.enbenv.2020.10.005",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  paperKotatsu: {t:"일본건축학회 계획계 논문 1997 초록",u:"https://doi.org/10.3130/aija.62.39_3",c:"논문 초록",tier:"1차",got:'2026-12-17'},
  itkcSang: {t:"『상변통고』(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E5%9B%9B%E9%98%BF&start=0&rows=100",c:"『주례』 주 인용 · 번역문 · ITKC_BT_1444A_0110_010_0050",tier:"1차",got:'2026-12-17'},
  itkcGyeongmo: {t:"『경모궁의궤』(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E6%9C%88%E8%87%BA&start=0&rows=100",c:"의궤 · 번역문 · ITKC_BT_1454A_0010_010_0010",tier:"1차",got:'2026-12-17'},
  itkcGarye: {t:"『가례도감의궤』(한국고전번역원 번역문)",u:"https://db.itkc.or.kr/openapi/search?secId=BT_BD&keyword=%E4%B8%B9%E9%9D%91&start=0&rows=100",c:"의궤 · 번역문 · ITKC_BT_1431A_0020_040_0010",tier:"1차",got:'2026-12-17'},
  paperRound: {t:"Cambridge University Press 2024 챕터 초록(바그다드 둥근 도시)",u:"https://doi.org/10.1017/9781009444958.008",c:"2차 학술 챕터",tier:"2차",got:'2026-12-17'},
  paperConc: {t:"Routledge 챕터 초록(크라크 데 슈발리에)",u:"https://doi.org/10.4324/9780429203145-9",c:"2차 학술 챕터",tier:"2차",got:'2026-12-17'},
});
const TECH_PROOF25 = [
[
"ongseong",
"itkcHwangju",
"옹성(甕城)이 1, 치성이 7, 곡성(曲城)이 15, 포루(砲樓) 4",
"조선 지리지 · 번역문 · ITKC_BT_B001A_0420_010_0020"
],
[
"chi",
"itkcSunam",
"반드시 치성을 설치하여 성에 육박하는 것을 막아주어야 하니, 이것이 치성이 없어서는 안 되는 까닭이다",
"조선 문집 · 번역문 · ITKC_BT_0534A_0190_070_0070"
],
[
"jeokdae",
"itkcMokmin",
"성원이 비록 바르고 곧을지라도 적대가 있으면 지킬 수 있고",
"조선 문집 · 번역문 · ITKC_BT_1288A_0110_050_0050"
],
[
"gate",
"vitI5",
"the roads leading to the gates should be winding and turn to the left from the gates",
"옛 글 · 영역본"
],
[
"moat",
"itkcHwangju",
"호지(壕池) 5, 해자(垓子)는 북쪽으로 꺾어져",
"조선 지리지 · 번역문"
],
[
"yeojang",
"itkcDamheon",
"여장(女墻) 높이는 한 길 정도로 하여 사람들로 하여금 허리를 펴고 통행하여도",
"조선 문집 · 번역문 · ITKC_BT_0560A_0050_030_0010"
],
[
"bastion",
"paperBastion",
"In the middle of the 15th century, the fortification system of medieval European cities underwent a transformation into a bastion fortification system.",
"논문 초록(OpenAlex로 복원)"
],
[
"pansuk",
"paperPansuk",
"판으로 틀을 만들어 그 안에 흙이나 모래 등을 층층이 부어 다짐 방망이 등으로 찧어서 단단하게 쌓아 올리는",
"논문 초록"
],
[
"grid",
"herodotus",
"the roads by which it is cut up run in straight lines",
"옛 글 · 영역본"
],
[
"temoe",
"paperPogok",
"구조적 특징을 보면,테뫼식과 포곡식으로 나눌 수 있다.규모가 큰 성산성과 동주산성은 포곡식 산성이며,할미산성은 테뫼식 산성이다.",
"논문 초록"
],
[
"pogok",
"paperPogok",
"구조적 특징을 보면,테뫼식과 포곡식으로 나눌 수 있다.규모가 큰 성산성과 동주산성은 포곡식 산성이며,할미산성은 테뫼식 산성이다.",
"논문 초록"
],
[
"pendentive",
"procopius",
"since the arches where they are joined together are so constructed as to form a four-cornered plan, the stonework between the arches produces four triangles",
"옛 글 · 영역본"
],
[
"flyingbuttress",
"paperFB",
"The function of the flying buttress is to take the thrust from a central vault and carry it over the lateral aisle to the external buttresses.",
"논문 초록"
],
[
"dougong",
"yzfs",
"凡鋪作自柱頭上櫨枓口內出一栱或一昂皆謂之一跳，傳至五跳上。出一跳謂之四鋪作。",
"옛 글 · 전사본"
],
[
"qanat",
"paperQanat",
"More than 3,000 years ago, Persians started constructing elaborate tunnel systems called Qanat for extracting groundwater",
"논문 초록"
],
[
"canallock",
"dticPanama",
"Three navigation locks at each end of the Canal lift ships from the ocean to Gatun Lake through a height of 26 m (83 feet) above sea level",
"정부 기록"
],
[
"suspension",
"paperQeswachaka",
"The Q’eswachaka bridge is an Inca heritage structure that is rebuilt annually using Q’oya fibers",
"논문 초록"
],
[
"pontoon",
"itkcGukjo",
"주교사(舟橋司)를 설치하여 관할하게 하였으며, 상이 직접 연구하여 《주교지남(舟橋指南)》을 만들어 시행하였다",
"관찬 사서 · 번역문 · ITKC_BT_1295A_0740_010_0010"
],
[
"hypocaust",
"vitV10",
"so that if a ball be thrown into it, it will not remain therein, but roll back to the mouth of the furnace; thus the flame will better spread out under the floor.",
"옛 글 · 영역본"
],
[
"sundial",
"vitIX",
"the rules of dialling, as deducible from the shadow produced by the rays of the sun from a gnomon",
"옛 글 · 영역본"
],
[
"stilt",
"herodotus5",
"a platform fastened together and resting upon lofty piles stood in the middle of the water of the lake",
"옛 글 · 영역본"
],
[
"windtower",
"paperWind",
"Windcatchers are passive cooling systems and one of the most familiar elements in Iranian architecture.",
"논문 초록"
],
[
"kotatsu",
"paperKotatsu",
"KOTATSU is a well-known heating facility in Japan. It heats the lower extremities of a body by an infrared heater or wood coal fire in a box.",
"논문 초록"
],
[
"ujingak",
"itkcSang",
"사아(四阿)는 지금의 사주옥(四注屋)과 같다",
"『주례』 주 인용 · 번역문 · ITKC_BT_1444A_0110_010_0050"
],
[
"woldae",
"itkcGyeongmo",
"월대(月臺) 세 계단이 있으니, 가운데의 태계(泰階)는 신로(神路)이고",
"의궤 · 번역문 · ITKC_BT_1454A_0010_010_0010"
],
[
"dancheong",
"itkcGarye",
"파손된 곳이 많고 단청(丹靑)도 벗겨진 곳이 많았습니다",
"의궤 · 번역문 · ITKC_BT_1431A_0020_040_0010"
],
[
"round",
"paperRound",
"His Round City was an architectural symbol of order in a vast combustible empire.",
"2차 학술 챕터"
],
[
"concentric",
"paperConc",
"Krak des Chevaliers, had been converted into a very complete concentric castle early in the thirteenth century",
"2차 학술 챕터"
]
];
TECH_PROOF25.forEach(([id, s, q, n]) => { const t = TECHS.find(x => x.id === id); if (!t) return; (t.proof = t.proof || []).push({ k: 'tech', s, p: '', q, n }); if (!(t.src || []).includes(s)) (t.src = t.src || []).push(s); });

/* 25판 — 다른 이름 칸 더함 · 얼음 창고 이름 · 성곽 이름 짝 */
SUBST.push(
  { k: '성벽 모서리 보루', v: ['능보(유럽 근세 성)', '바스티온(영어 · 프랑스어)', '돈대 · 포루(한반도)'] },
  { k: '계획해 세운 수도', v: ['바둑판 도성(동아시아)', '둥근 도시(서아시아)', '계획 수도(근대 이후)'] },
  { k: '성문 앞 겹 보호', v: ['옹성(한반도)', '반월성(한반도)', '바비칸(유럽)'] },
  { k: '성벽 튀어나온 부분', v: ['치(한반도)', '마치콜레이션(유럽 · 바닥 열린 돌출)'] },
  { k: '성 바깥 물길', v: ['해자(한반도)', '모트(유럽)'] }
);
(() => { const b = BUILDINGS.find(x => x.id === 'seokbinggo'); if (b) b.words = (b.words || '') + ' 얼음 창고 얼음창고 빙고 ice house icehouse'; })();
