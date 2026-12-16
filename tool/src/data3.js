/* 3판 — 성곽 잣대 없는 이름 10 채움 · 산성 두르기 · 겹 성 */
TECH_AXIS.find(a => a[0] === '지킴 부품')[1].push('겹 성');
TECH_AXIS.find(a => a[0] === '터 · 도시 짜기')[1].push('테뫼식', '포곡식');

Object.assign(SRC, {
  ekBukhan: { t: '한국민족문화대백과사전 「북한산성」', u: 'https://encykorea.aks.ac.kr/Article/E0024791', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  wkBukhan: { t: '위키백과 「북한산성」', u: 'https://ko.wikipedia.org/wiki/%EB%B6%81%ED%95%9C%EC%82%B0%EC%84%B1', c: WIKI },
  wkHaemi: { t: '위키백과 「해미읍성」', u: 'https://ko.wikipedia.org/wiki/%ED%95%B4%EB%AF%B8%EC%9D%8D%EC%84%B1', c: WIKI },
  wkGochang: { t: '위키백과 「고창읍성」', u: 'https://ko.wikipedia.org/wiki/%EA%B3%A0%EC%B0%BD%EC%9D%8D%EC%84%B1', c: WIKI },
  wkMongchon: { t: '위키백과 「몽촌토성」', u: 'https://ko.wikipedia.org/wiki/%EB%AA%BD%EC%B4%8C%ED%86%A0%EC%84%B1', c: WIKI },
  wkGongsan: { t: '위키백과 「공산성」', u: 'https://ko.wikipedia.org/wiki/%EA%B3%B5%EC%82%B0%EC%84%B1', c: WIKI },
  wkBuso: { t: '위키백과 「부소산성」', u: 'https://ko.wikipedia.org/wiki/%EB%B6%80%EC%86%8C%EC%82%B0%EC%84%B1', c: WIKI },
  unBaekje: { t: 'UNESCO 세계유산 「Baekje Historic Areas」', u: 'https://whc.unesco.org/en/list/1477', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkSamnyeon: { t: '위키백과 「삼년산성」', u: 'https://ko.wikipedia.org/wiki/%EC%82%BC%EB%85%84%EC%82%B0%EC%84%B1', c: WIKI },
  wkDubrovnik: { t: 'Wikipedia "Walls of Dubrovnik"', u: 'https://en.wikipedia.org/wiki/Walls_of_Dubrovnik', c: WIKI },
  wkAvila: { t: 'Wikipedia "Walls of Ávila"', u: 'https://en.wikipedia.org/wiki/Walls_of_%C3%81vila', c: WIKI },
  wkKrak: { t: 'Wikipedia "Krak des Chevaliers"', u: 'https://en.wikipedia.org/wiki/Krak_des_Chevaliers', c: WIKI },
  wkConcentric: { t: 'Wikipedia "Concentric castle"', u: 'https://en.wikipedia.org/wiki/Concentric_castle', c: WIKI },
  ekSanseong: { t: '한국민족문화대백과사전 「산성」', u: 'https://encykorea.aks.ac.kr/Article/E0026250', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  wkSanseong: { t: '위키백과 「산성」', u: 'https://ko.wikipedia.org/wiki/%EC%82%B0%EC%84%B1', c: WIKI }
});

BUILDINGS.push(
  FORT({
    id: 'bukhansan', ko: '북한산성', local: '北漢山城', en: 'Bukhansanseong', old: '—', u2: '산성', tags: ['다스림(행궁)'], site: '산',
    region: '동아시아', place: '경기 고양 · 서울 북쪽', y: 1711, era: '1711년 4~10월 숙종 때 본 성벽을 쌓음(약 6달) · 1712년 10월 공사 마침 · 서울을 지키는 비상 산성', climate: '온대 계절풍',
    remain: ['확인됨', '성벽 · 문 다수 남거나 고쳐 쌓음'], restore: ['고쳐 지음', '무너진 문 · 성벽 일부 다시 쌓음'], material: ['돌'], structure: ['쌓기'], water: '골짜기 물 · 우물',
    size: '둘레 12.7 km(쌓은 성벽 8.4 km)', builder: '나라 · 군영(확인 전)', roof: '팔작 · 기와(문루)', mat0: '돌', plan: 'pogok', sec: 'wall', rooms: '대문 6 · 암문 8 · 수문 2(백과사전은 문 14로 셈) · 행궁 터 · 절 · 창고 터',
    history: [['옛 생각', '백제 때 성이 바로 이 자리'], ['새 근거', '『삼국사기』 132년 기록뿐 · 자리는 불확실 · 삼국 때 흙 성 흔적이 조금 남음'], ['지금', '숙종 때 돌 성이 지금 모습의 바탕']],
    techs: ['pogok', 'gate', 'seokchuk', 'yeojang'], links: ['고을 지도(고양)'], src: ['ekBukhan', 'wkBukhan'], words: '북한산성 산성 숙종 bukhansanseong', events: [[1711, 4, '북한산성 쌓기 시작'], [1712, 10, '북한산성 공사 마침']]
  }),
  FORT({
    id: 'haemi', ko: '해미읍성', local: '海美邑城', en: 'Haemieupseong', old: '—', u2: '읍성', site: '평지 + 낮은 언덕',
    region: '동아시아', place: '충남 서산', y: 1417, era: '1417년(태종 17)~1421년(세종 3) 쌓음 · 1579년 이순신이 열 달 근무 · 1790년 무렵부터 천주교 신자를 가둔 곳 · 1866~1868년 박해 때 많은 신자가 죽음', climate: '온대 계절풍',
    remain: ['확인됨', '성벽 · 문 남음 · 성 안 건물 일부 다시 지음'], restore: ['고쳐 지음', '성 안 관아 다시 지음'], material: ['돌'], structure: ['쌓기'], water: '우물',
    size: '둘레 약 1,800 m · 높이 약 5 m', builder: '나라 · 고을', roof: '팔작 · 기와(문루)', mat0: '돌', plan: 'naganeup', sec: 'wall', rooms: '문 · 동헌 · 객사 · 옥 터',
    history: [['옛 생각', '읍성은 고을 다스리는 곳일 뿐'], ['새 근거', '군사 · 옥이 함께 있던 곳'], ['지금', '믿는 이: 해미 순교 성지로 기림 · 학자: 조선 후기 천주교 박해의 현장으로 기록 — 두 견해를 나란히 둠']],
    techs: ['gate', 'ongseong', 'seokchuk'], links: ['고을 지도(서산)', '종교 건물 갈래(박해 기념 자리)'], src: ['wkHaemi'], words: '해미읍성 서산 읍성 순교 성지 haemieupseong', events: [[1417, null, '해미읍성 쌓기 시작'], [1421, null, '해미읍성 마침'], [1579, null, '이순신 해미 근무'], [1866, null, '병인박해 — 해미에서 많은 신자가 죽음']]
  }),
  FORT({
    id: 'gochang', ko: '고창읍성', local: '高敞邑城', en: 'Gochangeupseong', old: '모양성', u2: '읍성', site: '산기슭',
    region: '동아시아', place: '전북 고창', y: 1453, strength: '학설', era: '쌓은 때가 갈림: 1453년(단종 1) 설 · 숙종 때(1678 고쳐 쌓음) 설 — 확실하지 않음', climate: '온대 계절풍',
    remain: ['확인됨', '성벽 남음 · 성 안 건물 다시 지음'], restore: ['고쳐 지음', '관아 건물 다시 지음'], material: ['돌'], structure: ['쌓기'], water: '샘(확인 전)',
    size: '둘레 1,684 m · 높이 4~6 m', builder: '고을 · 여러 고을 백성(확인 전)', roof: '팔작 · 기와(문루)', mat0: '돌', plan: null, sec: 'wall', rooms: '문 셋 · 옹성 · 치 · 동헌 · 객사',
    history: [['옛 생각', '성 밟기는 놀이일 뿐'], ['새 근거', '손바닥만 한 돌을 머리에 이고 성을 도는 풍속(답성놀이) · 윤달에 함'], ['지금', '모양성제에서 성 돌기를 다시 함']],
    techs: ['gate', 'ongseong', 'chi', 'seokchuk'], links: ['고을 지도(고창)', '세시 풍속(답성놀이)'], src: ['wkGochang'], words: '고창읍성 모양성 답성놀이 gochang', events: [[1453, null, '고창읍성 쌓음(한 설)']]
  }),
  FORT({
    id: 'mongchon', ko: '몽촌토성', local: '夢村土城', en: 'Mongchon Toseong', old: '—', u2: '도성', site: '낮은 언덕(한강 가)', strength: '학설',
    region: '동아시아', place: '서울 송파(올림픽공원)', y: 300, era: '백제 한성 때 흙으로 쌓음(때는 학설) · 1983~1989년 여섯 차례 발굴(올림픽공원 조성 때)', climate: '온대 계절풍',
    remain: ['확인됨', '흙 성벽 둔덕 남음 · 공원'], restore: ['원래대로', '남은 둔덕을 지킴 · 목책 일부 다시 세움(확인 전)'], material: ['흙'], structure: ['다지기'], water: '해자 흔적',
    size: '둘레 2,285 m(서울시) · 바깥 성 약 270 m 더하면 약 2.7 km', builder: '나라(백제)', roof: '모름', mat0: '흙', plan: null, sec: 'pungnap', rooms: '흙 성벽 · 목책 · 집터 · 저장 구덩이', nowUse: '유적 · 공원',
    history: [['옛 생각', '자연 언덕'], ['새 근거', '발굴에서 흙 성벽 · 북서벽 목책 자리(약 1.8 m 사이) · 해자 · 집터가 나옴'], ['지금', '풍납토성과 함께 백제 한성 때 두 성으로 봄']],
    techs: ['pansuk', 'moat'], links: ['고을 지도(송파)'], src: ['wkMongchon'], words: '몽촌토성 백제 토성 올림픽공원 mongchon', events: [[1983, null, '몽촌토성 발굴 시작']]
  }),
  FORT({
    id: 'gongsan', ko: '공산성', local: '公山城', en: 'Gongsanseong', old: '웅진성', u2: '도성', site: '강가 산(금강)',
    region: '동아시아', place: '충남 공주', y: 475, era: '475~538년 백제 웅진 때 왕성 · 백제 땐 흙 성 · 조선 때 대부분 돌로 고쳐 쌓음 · 2015년 7월 세계유산(백제역사유적지구)', climate: '온대 계절풍',
    remain: ['확인됨', '성벽 · 문 · 터'], restore: ['고쳐 지음', '조선 때 고쳐 쌓음 · 문 다시 지음'], material: ['돌', '흙'], structure: ['쌓기', '다지기'], water: '금강 · 연못',
    size: '둘레 2,660 m(돌 성벽 약 1,925 m · 나머지 흙 성벽)', builder: '나라(백제 · 조선)', roof: '팔작 · 기와(문루)', mat0: '돌', plan: null, sec: 'wall', rooms: '문 넷 · 왕궁 터 · 연못 · 누각',
    history: [['옛 생각', '조선 때 성'], ['새 근거', '백제 웅진 때 왕성 터가 안에서 나옴'], ['지금', '백제 성 위에 조선이 고쳐 쌓은 여러 겹 시대']],
    techs: ['seokchuk', 'pansuk', 'gate'], links: ['태초부터 지도(백제 웅진)', '고을 지도(공주)'], src: ['wkGongsan', 'unBaekje'], words: '공산성 공주 웅진 백제 gongsanseong', events: [[475, null, '백제 웅진으로 도읍 옮김'], [2015, 7, '백제역사유적지구 세계유산']]
  }),
  FORT({
    id: 'buso', ko: '부소산성', local: '扶蘇山城', en: 'Busosanseong', old: '사비성', u2: '도성', site: '강가 산(백마강)',
    region: '동아시아', place: '충남 부여', y: 538, era: '538~660년 백제 사비 때 · 백제 성벽은 골짜기를 품은 판축 흙 성(포곡식) · 꼭대기를 두른 테뫼식 성들은 뒤 시대(통일신라 · 고려 말~조선 초) · 2015년 세계유산', climate: '온대 계절풍',
    remain: ['확인됨', '흙 성벽 · 터'], restore: ['원래대로', '남은 흙 성벽 · 정자는 다시 지음'], material: ['흙(판축)'], structure: ['다지기'], water: '백마강',
    size: '둘레 약 2.2 km(백과사전 2,400 m)', builder: '나라(백제)', roof: '모름', mat0: '흙', plan: 'pogok', sec: 'pansuk', rooms: '흙 성벽 · 군창 터 · 누각 · 절 터',
    history: [['옛 생각', '처음부터 테뫼 · 포곡이 섞인 꼴'], ['새 근거', '포곡식이 백제 것 · 테뫼식 둘레는 뒤 시대에 더함'], ['지금', '여러 시대가 겹친 산성 · 사비 도성의 뒤 산성']],
    techs: ['pansuk', 'pogok', 'temoe'], links: ['태초부터 지도(백제 사비)', '고을 지도(부여)'], src: ['wkBuso', 'unBaekje'], words: '부소산성 부여 사비 백제 busosanseong', events: [[538, null, '백제 사비로 도읍 옮김'], [660, null, '사비 함락']]
  }),
  FORT({
    id: 'samnyeon', ko: '삼년산성', local: '三年山城', en: 'Samnyeonsanseong', old: '—', u2: '산성', site: '산',
    region: '동아시아', place: '충북 보은', y: 470, era: '470년(자비 마립간 13) 쌓음 · 486년 크게 고침 · 3년 걸려 붙은 이름(『삼국사기』)', climate: '온대 계절풍',
    remain: ['확인됨', '높은 돌 성벽이 많이 남음'], restore: ['고쳐 지음', '무너진 구간 일부 다시 쌓음'], material: ['돌(얇게 뜬 돌)'], structure: ['쌓기'], water: '연못 · 우물 터',
    size: '둘레 1,680 m(백과사전 약 1,700 m) · 성벽 높이 13~20 m · 너비 8~10 m', builder: '나라(신라)', roof: '해당 없음', mat0: '돌', plan: 'pogok', sec: 'wall', rooms: '문 터 · 치 · 연못 터',
    history: [['옛 생각', '삼국 때 성은 작고 낮음'], ['새 근거', '아주 높은 돌 성벽이 남음'], ['지금', '신라 돌 쌓기 솜씨의 보기']],
    techs: ['seokchuk', 'chi', 'pogok'], links: ['고을 지도(보은)'], src: ['wkSamnyeon'], words: '삼년산성 보은 신라 자비왕 samnyeonsanseong', events: [[470, null, '삼년산성 쌓음'], [486, null, '삼년산성 크게 고침']]
  }),
  FORT({
    id: 'dubrovnik', ko: '두브로브니크 성벽', local: 'Dubrovačke gradske zidine', en: 'Walls of Dubrovnik', old: '라구사 성벽', u2: '바닷가 요새', tags: ['사는 집(성 안 마을)'], site: '물가(바다)',
    region: '유럽', place: '크로아티아 두브로브니크', y: 1300, era: '13~17세기에 주로 쌓음 · 민체타 탑 1463~1464년 · 1667년 지진에 도시는 크게 무너졌으나 성벽은 거의 멀쩡 · 1991~1992년 포격 피해 뒤 고침 · 1979년 옛 도시 세계유산', climate: '지중해 기후',
    remain: ['확인됨', '성벽 한 바퀴 거의 다 남음'], restore: ['고쳐 지음', '1991~1992년 전쟁 피해 뒤 고침'], material: ['돌'], structure: ['쌓기'], water: '바다 · 물길(확인 전)',
    size: '길이 약 1,940 m · 높이 최대 25 m', builder: '도시 공화국', roof: '해당 없음(탑 일부 지붕)', mat0: '돌', plan: 'dubrovnik', sec: 'wall', rooms: '성벽 · 탑 · 요새 · 문 · 항구', nowUse: '사람이 삶 · 관광',
    history: [['옛 생각', '1667년 지진에 성벽도 무너짐'], ['새 근거', '지진에 도시는 무너졌지만 성벽은 거의 멀쩡'], ['지금', '1991~1992년 피해 뒤 고쳐 이어 쓴 성벽']],
    techs: ['seokchuk', 'gate', 'chi', 'bastion'], links: ['게임 · 영상 배경(바닷가 성)'], src: ['wkDubrovnik'], words: '두브로브니크 크로아티아 성벽 라구사 dubrovnik walls', events: [[1463, null, '민체타 탑 쌓기'], [1667, 4, '두브로브니크 지진(성벽은 거의 멀쩡)'], [1979, null, '두브로브니크 옛 도시 세계유산']]
  }),
  FORT({
    id: 'avila', ko: '아빌라 성벽', local: 'Muralla de Ávila', en: 'Walls of Ávila', old: '—', u2: '읍성', tags: ['사는 집(성 안 마을)'], site: '언덕',
    region: '유럽', place: '스페인 아빌라', y: 1090, era: '1090년 쌓기 시작했다고 전함 · 11~14세기, 주로 12세기 · 1985년 세계유산', climate: '서늘한 고원',
    remain: ['확인됨', '성벽 한 바퀴 거의 다 남음'], restore: ['고쳐 지음', '여러 때 고침'], material: ['돌'], structure: ['쌓기'], water: '—',
    size: '길이 약 2,516 m · 둥근 탑 88(87이라는 자료도) · 문 9 · 안쪽 31 ha', builder: '도시 · 왕국', roof: '해당 없음', mat0: '돌', plan: null, sec: 'wall', rooms: '성벽 · 둥근 탑 · 문 · 성당(성벽에 붙음)', nowUse: '사람이 삶 · 관광',
    history: [['옛 생각', '한 번에 지은 성벽'], ['새 근거', '여러 때 고치고 이은 성벽'], ['지금', '중세 도시 성벽이 한 바퀴 남은 드문 보기']],
    techs: ['seokchuk', 'chi', 'gate', 'yeojang'], links: ['게임 · 영상 배경(중세 성)'], src: ['wkAvila'], words: '아빌라 스페인 성벽 avila walls', events: [[1090, null, '아빌라 성벽 쌓기 시작(전함)'], [1985, null, '아빌라 세계유산']]
  }),
  FORT({
    id: 'krak', ko: '크락 데 슈발리에', local: 'قلعة الحصن (칼라트 알히슨)', en: 'Krak des Chevaliers', old: '히슨 알아크라드', u2: '성채', site: '언덕(산마루)',
    region: '서아시아 · 북아프리카', place: '시리아 서부', y: 1142, era: '1142년 트리폴리 백작이 구호 기사단에 넘김 · 13세기 공사로 겹 성이 됨 · 1271년 맘루크 바이바르스에게 넘어감 · 2006년 세계유산 · 2012~2014년 시리아 전쟁 때 피해', climate: '지중해 · 산지',
    remain: ['확인됨', '성 대부분 남음 · 2012~2014년 전쟁 피해'], restore: ['고쳐 지음', '피해 뒤 고침 중(확인 전)'], material: ['돌'], structure: ['쌓기', '아치'], water: '물 저장 못 · 물탱크(확인 전)',
    size: '확인 전', builder: '기사단 · 뒤에 맘루크', roof: '평지붕 · 둥근 천장', mat0: '돌', plan: 'concentric', sec: 'wall', rooms: '바깥 성벽 · 안 성 · 사이 뜰 · 둥근 탑 · 큰 방 · 예배당', risk: '무너짐 · 전쟁 피해',
    history: [['옛 생각', '처음부터 겹 성'], ['새 근거', '13세기 고쳐 쌓으며 바깥 성벽 + 더 높은 안 성의 겹 성이 됨'], ['지금', '겹 성의 이름난 보기']],
    techs: ['concentric', 'moat', 'gate'], links: ['동서고금 무기 도감(짝 칸)', '게임 · 영상 배경(중세 성)'], src: ['wkKrak'], words: '크락 데 슈발리에 시리아 십자군 성 krak des chevaliers', events: [[1142, null, '구호 기사단이 크락을 받음'], [1271, null, '크락이 맘루크에게 넘어감'], [2006, null, '크락 데 슈발리에 세계유산']]
  })
);

TECHS.push(
  { id: 'temoe', ko: '테뫼식 산성', local: '테뫼식', en: 'Hilltop-ring mountain fortress', old: '머리띠식', t1: '터 · 도시 짜기', t2: '테뫼식', region: '동아시아', place: '한반도', y: 300,
    era: '삼국 때부터(확인 전)', climate: '—', strength: '관찰됨', solves: '작은 품으로 산꼭대기를 지킴',
    principle: ['산꼭대기를 띠처럼 한 바퀴 두름', '둘레가 짧아 쌓기 쉬움', '안이 좁아 오래 머물기 어려움'],
    other: '포곡식(골짜기를 품음) · 산복식(꼭대기에서 산허리까지) · 보기: 대전 보문산성', usedIn: ['buso'], myths: [], links: ['고을 지도(산성 많은 고을)'],
    history: [['옛 생각', '산성은 다 같음'], ['새 근거', '두르는 꼴로 갈래를 가름'], ['지금', '테뫼식 · 포곡식 · 산복식으로 봄']],
    src: ['ekSanseong', 'wkSanseong'], words: '테뫼식 산성 머리띠 산꼭대기 두름', events: [], plan: 'temoe', sec: null },
  { id: 'pogok', ko: '포곡식 산성', local: '포곡식(包谷式)', en: 'Valley-enclosing mountain fortress', old: '—', t1: '터 · 도시 짜기', t2: '포곡식', region: '동아시아', place: '한반도', y: 500,
    era: '삼국 때부터 · 조선 산성에 많음(확인 전)', climate: '—', strength: '관찰됨', solves: '물 · 땅을 품어 많은 사람이 오래 버팀',
    principle: ['능선을 따라 골짜기를 감싸 두름', '골짜기 물이 성 안을 흐르고 수구문으로 나감', '안이 넓어 마을 · 창고 · 행궁을 둠'],
    other: '테뫼식(꼭대기만 두름)', usedIn: ['bukhansan', 'namhansan', 'buso', 'samnyeon', 'gongsan'], myths: [], links: [],
    history: [['옛 생각', '산성은 작음'], ['새 근거', '골짜기를 품은 큰 산성'], ['지금', '비상 도읍 노릇 산성은 거의 포곡식']],
    src: ['ekSanseong', 'wkSanseong'], words: '포곡식 산성 골짜기 수구문', events: [], plan: 'pogok', sec: null },
  { id: 'concentric', ko: '겹 성', local: 'concentric castle', en: 'Concentric castle', old: '동심원 성', t1: '지킴 부품', t2: '겹 성', region: '유럽', place: '서아시아 · 유럽', y: 1200,
    era: '12~13세기 십자군 성 · 13세기 끝 웨일스 성(보마리스 1295 시작 · 「가장 반듯한 겹 성」이라 불림)', climate: '—', strength: '관찰됨', solves: '바깥 성벽이 뚫려도 안 성이 다시 막음',
    principle: ['성벽을 안팎 두 겹(넘게) 두름', '안 성벽을 더 높게 해 두 겹에서 함께 쏨', '사이 뜰에 든 적을 위에서 막음'],
    other: '테오도시우스 성벽(세 겹 줄) · 옹성(문 앞만 겹) · 보마리스 · 케어필리 · 할렉(웨일스)', usedIn: ['krak'], myths: [], links: ['동서고금 무기 도감(짝 칸)'], pair: '성벽 오르기 · 굴 파기 · 성벽 부수기',
    history: [['옛 생각', '성벽은 높을수록 좋음'], ['새 근거', '겹으로 두르면 한 곳이 뚫려도 버팀'], ['지금', '깊이로 지키는 꼴로 봄']],
    src: ['wkConcentric', 'wkKrak'], words: '겹 성 동심원 성 concentric castle', events: [], plan: 'concentric', sec: null }
);

const MORE_PROMPT = ({
  bukhansan: 'the Korean mountain fortress of Bukhansanseong: a stone wall climbing over steep granite peaks around a forested valley, an arched gate with a wooden pavilion',
  haemi: 'the Korean walled town of Haemi: a neat stone wall on flat ground with a wooden gate pavilion on a stone arch, official halls and an old tree inside',
  gochang: 'the Korean walled town of Gochang on a wooded slope: a stone wall with a half-moon gate enclosure, pine trees inside',
  mongchon: 'the Baekje earthen fortress of Mongchon: low grassy earthen ramparts with a timber palisade along the top, a moat at the foot, open grassland',
  gongsan: 'the Baekje royal fortress of Gongsanseong: a stone wall following a wooded hill above a wide river, a wooden gate pavilion, a lotus pond inside',
  buso: 'the Baekje mountain fortress of Busosan: grassy rammed-earth walls along a wooded hill above a river, a small pavilion at the top',
  samnyeon: 'the Silla mountain fortress of Samnyeonsanseong: very tall walls of thin stacked stone slabs on a hillside, straight and steep',
  dubrovnik: 'the walled old town of Dubrovnik on the Adriatic: massive stone walls with towers wrapping around a town of red tiled roofs, the sea against the walls',
  avila: 'the medieval town walls of Ávila in Spain: a long stone wall with many closely spaced round towers and crenellations, on a gentle plateau',
  krak: 'the Crusader castle Krak des Chevaliers on a hill in Syria: an outer stone wall with round towers and a taller inner castle, sloping stone base, dry hills around'
});
