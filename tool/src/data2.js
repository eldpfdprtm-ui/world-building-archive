/* 2판 — 성곽 · 도성 갈래 · 목욕 더함 */
USE_AXIS.find(a => a[0] === '지킴 성곽')[1].push('흙 언덕 성');
TECH_AXIS.find(a => a[0] === '지킴 부품')[1].push('여장', '각진 보루');

Object.assign(SRC, {
  wkHwaseong: { t: 'Wikipedia "Hwaseong Fortress"', u: 'https://en.wikipedia.org/wiki/Hwaseong_Fortress', c: WIKI },
  unHwaseong: { t: 'UNESCO 세계유산 「Hwaseong Fortress」', u: 'https://whc.unesco.org/en/list/817', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkSeoulWall: { t: 'Wikipedia "Fortress Wall of Seoul"', u: 'https://en.wikipedia.org/wiki/Fortress_Wall_of_Seoul', c: WIKI },
  wkNamhan: { t: 'Wikipedia "Namhansanseong"', u: 'https://en.wikipedia.org/wiki/Namhansanseong', c: WIKI },
  unNamhan: { t: 'UNESCO 세계유산 「Namhansanseong」', u: 'https://whc.unesco.org/en/list/1439', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkNagan: { t: '위키백과 「낙안읍성」', u: 'https://ko.wikipedia.org/wiki/%EB%82%99%EC%95%88%EC%9D%8D%EC%84%B1', c: WIKI },
  wkPungnap: { t: 'Wikipedia "Pungnap Toseong"', u: 'https://en.wikipedia.org/wiki/Pungnap_Toseong', c: WIKI },
  wkGreatWall: { t: 'Wikipedia "Great Wall of China"', u: 'https://en.wikipedia.org/wiki/Great_Wall_of_China', c: WIKI },
  unGreatWall: { t: 'UNESCO 세계유산 「The Great Wall」', u: 'https://whc.unesco.org/en/list/438', c: 'UNESCO · CC BY-SA 3.0 IGO' },
  wkTheo: { t: 'Wikipedia "Walls of Constantinople"', u: 'https://en.wikipedia.org/wiki/Walls_of_Constantinople', c: WIKI },
  wkCarc: { t: 'Wikipedia "Cité de Carcassonne"', u: 'https://en.wikipedia.org/wiki/Cit%C3%A9_de_Carcassonne', c: WIKI },
  wkHimeji: { t: 'Wikipedia "Himeji Castle"', u: 'https://en.wikipedia.org/wiki/Himeji_Castle', c: WIKI },
  wkChangan: { t: 'Wikipedia "Chang\'an"', u: 'https://en.wikipedia.org/wiki/Chang%27an', c: WIKI },
  wkBaghdad: { t: 'Wikipedia "Round city of Baghdad"', u: 'https://en.wikipedia.org/wiki/Round_city_of_Baghdad', c: WIKI },
  wkMotte: { t: 'Wikipedia "Motte-and-bailey castle"', u: 'https://en.wikipedia.org/wiki/Motte-and-bailey_castle', c: WIKI },
  wkBongsu: { t: '위키백과 「봉수」', u: 'https://ko.wikipedia.org/wiki/%EB%B4%89%EC%88%98', c: WIKI },
  wkBarbican: { t: 'Wikipedia "Barbican"', u: 'https://en.wikipedia.org/wiki/Barbican', c: WIKI },
  wkMoat: { t: 'Wikipedia "Moat"', u: 'https://en.wikipedia.org/wiki/Moat', c: WIKI },
  wkRammed: { t: 'Wikipedia "Rammed earth"', u: 'https://en.wikipedia.org/wiki/Rammed_earth', c: WIKI },
  wkBastion: { t: 'Wikipedia "Bastion fort"', u: 'https://en.wikipedia.org/wiki/Bastion_fort', c: WIKI },
  wkBattle: { t: 'Wikipedia "Battlement"', u: 'https://en.wikipedia.org/wiki/Battlement', c: WIKI },
  wkGrid: { t: 'Wikipedia "Grid plan"', u: 'https://en.wikipedia.org/wiki/Grid_plan', c: WIKI },
  wkGreekBath: { t: 'Wikipedia "Greek baths"', u: 'https://en.wikipedia.org/wiki/Greek_baths', c: WIKI },
  ekHwaseong: { t: '한국민족문화대백과사전 「수원 화성」', u: 'https://encykorea.aks.ac.kr/Article/E0064657', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  arHwaseong: { t: '국가기록원 「수원 화성」', u: 'https://theme.archives.go.kr/next/koreaOfRecord/suwonHwaseong.do', c: '국가기록원 · 이용 조건 확인 전' },
  seoulWall: { t: '서울시 「한양도성」 기록', u: 'https://news.seoul.go.kr/culture/archives/33932', c: '서울특별시 · 이용 조건 확인 전' },
  gjNamhan: { t: '광주시 「남한산성」 안내', u: 'https://www.gjcity.go.kr/en/contents.do?mId=0301010000', c: '경기 광주시 · 이용 조건 확인 전' },
  ekNagan: { t: '한국민족문화대백과사전 「낙안읍성」', u: 'https://encykorea.aks.ac.kr/Article/E0011626', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  ekPungnap: { t: '한국민족문화대백과사전 「풍납동 토성」', u: 'https://encykorea.aks.ac.kr/Article/E0041135', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  physGW: { t: 'phys.org 「Great Wall longer than thought」(2009)', u: 'https://phys.org/news/2009-04-china-great-wall-longer-thought.amp', c: '기사 · 인용만' },
  zhChangan: { t: '中文维基百科 「唐长安城」', u: 'https://zh.wikipedia.org/wiki/%E5%94%90%E9%95%BF%E5%AE%89%E5%9F%8E', c: WIKI },
  mlitHimeji: { t: '일본 국토교통성 관광청 다국어 해설 「Himeji Castle」', u: 'https://www.mlit.go.jp/tagengo-db/en/R1-00679.html', c: '일본 관광청 · 이용 조건 확인 전' },
  ekBongsu: { t: '한국민족문화대백과사전 「목멱산 봉수대 터」', u: 'https://encykorea.aks.ac.kr/Article/E0011950', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  ekChi: { t: '한국민족문화대백과사전 「치」 · 성곽 부품', u: 'https://encykorea.aks.ac.kr/Article/E0029189', c: '한국학중앙연구원 · 이용 조건 확인 전' },
  nipSento: { t: 'nippon.com 「The Story of Sentō」', u: 'https://www.nippon.com/en/views/b07302/the-story-of-sento-a-history-of-public-bathhouses-in-japan.html', c: '기사 · 인용만' },
  wkRani: { t: 'Wikipedia "Rani ki vav"', u: 'https://en.wikipedia.org/wiki/Rani_ki_vav', c: WIKI }
});

const FORT = (o) => Object.assign({ u1: '지킴 성곽', tags: [], heat: '—', cool: '—', cost: '확인 전', rebuild: '없음', risk: '무너짐', myths: [], links: [], events: [], form: '낱 건물', strength: '관찰됨', nowUse: '유적 · 관광' }, o);
BUILDINGS.push(
  FORT({
    id: 'hwaseong', ko: '수원 화성', local: '華城', en: 'Hwaseong Fortress', old: '화성 · 수원성', u2: '읍성', tags: ['다스림(행궁)'], site: '평지 + 산(팔달산)',
    region: '동아시아', place: '경기 수원', y: 1794, era: '1794~1796년 정조 때 쌓음 · 근대 · 6 · 25 전쟁에 크게 부서져 1975~1979년 무렵 의궤 기록을 바탕으로 고쳐 쌓음(복원 해는 자료마다 다름 · 확인 전)',
    climate: '온대 계절풍', remain: ['확인됨', '성벽 · 문 · 시설 대부분 남거나 고쳐 쌓음'], restore: ['고쳐 지음', '『화성성역의궤』(1801 펴냄)의 그림 · 치수를 바탕으로 복원'],
    material: ['돌', '벽돌', '나무'], structure: ['쌓기', '아치'], water: '수원천이 성 안을 지남 · 북수문 · 남수문', size: '둘레 약 5.74 km',
    builder: '나라 · 장인 · 품삯 받은 일꾼(확인 전) · 정약용이 거중기를 고안해 씀', cost: '의궤에 품 · 재료 · 값이 적힘 — 「그때 값 → 지금 값」은 물가 대비 도감 열쇠로',
    roof: '팔작 · 기와', mat0: '돌', plan: 'hwaseong', sec: 'gate',
    rooms: '성문 넷(모두 옹성) · 수문 · 적대(장안문 양옆 둘 남음) · 치 · 공심돈 · 봉돈 · 행궁',
    history: [['옛 생각', '지금 성벽은 18세기 그대로'], ['새 근거', '6 · 25 전쟁에 크게 부서짐'], ['지금', '의궤 기록을 바탕으로 다시 쌓은 부분이 많음 — 기록 바탕 복원']],
    techs: ['ongseong', 'jeokdae', 'chi', 'gate', 'yeojang', 'seokchuk'], links: ['고을 지도(수원)', '궁정 예법 사전(행차)', '거대 블록 설계(본보기 성)', '동서고금 무기 도감(짝 칸)'],
    src: ['ekHwaseong', 'arHwaseong', 'wkHwaseong', 'unHwaseong'], words: '화성 수원 정조 정약용 거중기 의궤 hwaseong fortress',
    events: [[1794, null, '화성 쌓기 시작'], [1796, null, '화성 마침'], [1801, null, '『화성성역의궤』 펴냄'], [1975, null, '화성 복원 시작(확인 전)'], [1997, null, '화성 세계유산']]
  }),
  FORT({
    id: 'seoulwall', ko: '한양도성', local: '漢陽都城', en: 'Seoul City Wall', old: '서울 성곽 · 도성', u2: '도성', site: '산 능선 + 평지',
    region: '동아시아', place: '서울', y: 1396, era: '1396년 태조 때 98일 만에 쌓음 · 1422년 세종 때 평지 흙 구간을 돌로 고쳐 쌓음 · 근대에 많이 헐림 · 지금 이어 고쳐 쌓음',
    climate: '온대 계절풍', remain: ['확인됨', '약 13.1 km(약 70%)가 남거나 고쳐 쌓음(2016 기준) · 나머지는 사라짐'], restore: ['고쳐 지음', '여러 때 고쳐 쌓음 · 시대마다 돌 꼴이 다름'],
    material: ['돌'], structure: ['쌓기'], water: '청계천 물길이 성 밖으로 나가는 수문(오간수문 · 터)', size: '약 18.6 km',
    builder: '나라 · 전국에서 부른 일꾼(확인 전)', roof: '우진각 · 팔작(문루)', mat0: '돌', plan: 'seoulwall', sec: 'wall',
    rooms: '대문 넷 · 소문 넷 · 백악 · 낙산 · 남산 · 인왕 능선',
    history: [['옛 생각', '성벽은 한 번에 지은 것'], ['새 근거', '돌 모양으로 쌓은 때를 가를 수 있음(조선 앞 · 뒤 꼴)'], ['지금', '구간마다 쌓은 때가 다름']],
    techs: ['gate', 'ongseong', 'seokchuk', 'yeojang'], links: ['고을 지도(서울)'], src: ['seoulWall', 'wkSeoulWall'], words: '한양도성 서울 성곽 숭례문 흥인지문 남대문 동대문 seoul city wall',
    events: [[1396, null, '한양도성 쌓음'], [1422, null, '한양도성 흙 구간 돌로 고쳐 쌓음']]
  }),
  FORT({
    id: 'namhansan', ko: '남한산성', local: '南漢山城', en: 'Namhansanseong', old: '주장성(옛 이름 · 확인 전)', u2: '산성', tags: ['다스림(행궁)'], site: '산',
    region: '동아시아', place: '경기 광주 · 성남 · 하남', y: 1624, era: '옛 산성 터에 1624~1626년 인조 때 이서가 맡아 크게 쌓음 · 1636년 12월 청나라 침입 때 왕이 피함 · 1637년 1월 항복 · 2014년 세계유산',
    climate: '온대 계절풍', remain: ['확인됨', '성벽 · 행궁(다시 지음) · 문'], restore: ['고쳐 지음', '행궁은 다시 지음 · 성벽은 고쳐 쌓음'],
    material: ['돌'], structure: ['쌓기'], water: '샘 · 우물(성 안 분지)', size: '본성 약 7.5 km · 바깥 성 · 덧붙인 성 합쳐 약 12 km', builder: '나라 · 승군(스님 일꾼 · 확인 전)', roof: '팔작 · 기와', mat0: '돌',
    plan: 'namhan', sec: 'wall', rooms: '문 넷 · 암문 · 옹성 · 행궁 · 절',
    history: [['옛 생각', '산성은 잠깐 피하는 곳'], ['새 근거', '성 안에 행궁 · 마을 · 절이 있어 오래 버틸 수 있게 짬'], ['지금', '비상 도읍(임시 서울) 꼴로 봄']],
    techs: ['gate', 'ongseong', 'seokchuk', 'yeojang'], links: ['고을 지도(광주 · 성남)'], src: ['gjNamhan', 'wkNamhan', 'unNamhan'], words: '남한산성 산성 인조 병자호란 행궁 namhansanseong',
    events: [[1626, null, '남한산성 크게 쌓음 마침(대략)'], [1636, 12, '청나라 침입 · 왕이 남한산성으로'], [2014, null, '남한산성 세계유산']]
  }),
  FORT({
    id: 'naganeup', ko: '낙안읍성', local: '樂安邑城', en: 'Naganeupseong Folk Village', old: '낙안성', u2: '읍성', tags: ['사는 집(성 안 마을)'], site: '평지',
    region: '동아시아', place: '전남 순천', y: 1397, era: '1394~1397년 무렵 흙으로 쌓음(김빈길) · 1424년 세종 때 돌로 고쳐 쌓으라 함 · 지금 돌 성벽은 15세기 가운데 무렵 · 지금도 사람이 삶', climate: '온대 계절풍',
    remain: ['확인됨', '성벽 · 문 · 초가 마을'], restore: ['고쳐 지음', '성벽 · 문 일부 고쳐 쌓음'], material: ['돌', '흙'], structure: ['쌓기'], water: '우물', size: '둘레 바깥 1,468 m · 안 1,351 m(안내 자료는 1,410 m)',
    builder: '고을 · 나라', roof: '초가(마을) · 기와(관아)', mat0: '돌', plan: 'naganeup', sec: 'wall', rooms: '동 · 서 · 남문 · 객사 · 동헌 · 초가 마을', nowUse: '사람이 삶 · 관광',
    history: [['옛 생각', '1626년 임경업이 돌로 고쳐 쌓음(널리 퍼진 말)'], ['새 근거', '돌 성벽은 15세기 가운데 무렵 · 임경업은 선정비로만 남음'], ['지금', '읍성과 성 안 마을이 함께 남은 드문 보기']],
    techs: ['gate', 'ongseong', 'seokchuk'], links: ['고을 지도(순천)'], src: ['ekNagan', 'wkNagan'], words: '낙안읍성 읍성 초가 마을 순천 naganeupseong', events: [[1397, null, '낙안 흙 성 쌓음(대략)'], [1424, null, '낙안읍성 돌로 고쳐 쌓으라 함']]
  }),
  FORT({
    id: 'pungnap', ko: '풍납토성', local: '風納土城', en: 'Pungnap Toseong', old: '사성(학설)', u2: '도성', site: '강가 평지(한강)', strength: '학설',
    region: '동아시아', place: '서울 송파', y: 250, era: '백제 한성 때 흙을 다져 쌓음 · 쌓은 때는 학설(대략 3세기 무렵)', climate: '온대 계절풍',
    remain: ['확인됨', '약 2.1 km 남음 · 서쪽 벽은 1925년 큰물에 쓸려 사라짐'], restore: ['원래대로', '남은 둔덕을 지킴 · 일부 정비'], material: ['흙(판축)'], structure: ['다지기'], water: '한강 · 해자(확인 전)',
    size: '둘레 약 3.5 km · 동벽 밑 너비 43 m 넘음 · 높이 약 11 m(2011 발굴)', builder: '나라(백제)', roof: '모름', mat0: '흙', plan: null, sec: 'pungnap', rooms: '흙 성벽 · 성 안 터(건물 · 길 흔적)', nowUse: '유적 · 공원 · 둘레에 집',
    history: [['옛 생각', '작은 흙 둔덕'], ['새 근거', '발굴에서 아주 큰 판축 성벽이 드러남'], ['지금', '백제 한성 때 왕성으로 보는 학설이 유력']],
    techs: ['pansuk'], links: ['고을 지도(송파)', '태초부터 지도(백제 유적)'], src: ['ekPungnap', 'wkPungnap'], words: '풍납토성 백제 토성 판축 흙 성 pungnap', events: [[1925, null, '큰물로 풍납토성 서벽 쓸려 감'], [2011, null, '풍납토성 동벽 발굴']]
  }),
  FORT({
    id: 'greatwall', ko: '만리장성', local: '长城', en: 'Great Wall of China', old: '장성', u2: '긴 성벽', site: '산 · 사막 · 평지', form: '낱 건물(여러 왕조 구간 묶음)',
    region: '동아시아', place: '중국 북부', y: -220, era: '전국 시대부터 여러 나라가 쌓고 진이 이음 · 지금 흔히 보는 벽돌 구간은 대부분 명나라', climate: '대륙 · 건조 · 산지',
    remain: ['확인됨', '구간마다 남은 몫이 다름 · 흙 구간은 많이 닳음'], restore: ['고쳐 지음', '관광 구간 다시 쌓음'], material: ['흙(판축)', '돌', '벽돌', '갈대 · 모래(사막 구간)'], structure: ['다지기', '쌓기'],
    water: '—', size: '명 장성 약 8,851.8 km(2009 발표 · 벽 · 도랑 · 자연 지형 합) · 모든 왕조 합 약 21,196 km(2012 발표)', builder: '나라 · 군사 · 끌려온 일꾼', roof: '해당 없음', mat0: '흙', plan: null, sec: 'greatwall',
    rooms: '성벽 · 적대 · 봉화대 · 관문', myths: ['wallspace'],
    history: [['옛 생각', '한 줄로 이어진 하나의 벽'], ['새 근거', '여러 왕조가 따로 쌓은 여러 줄'], ['지금', '여러 성벽 무리로 봄 · 길이는 잰 방법마다 다름']],
    techs: ['pansuk', 'seokchuk', 'chi', 'yeojang'], links: ['동서고금 무기 도감(짝 칸)', '크기도감(길이 자)'], src: ['physGW', 'wkGreatWall', 'unGreatWall'], words: '만리장성 장성 명나라 진시황 great wall',
    events: [[1987, null, '만리장성 세계유산']]
  }),
  FORT({
    id: 'theodosian', ko: '테오도시우스 성벽', local: 'Θεοδοσιανά τείχη', en: 'Theodosian Walls (Constantinople)', old: '콘스탄티노폴리스 땅 쪽 성벽', u2: '도성', site: '평지(땅 쪽) · 세 면은 바다', tags: [],
    region: '유럽', place: '튀르키예 이스탄불', y: 413, era: '테오도시우스 2세 때 안 성벽 413년 마침(404~405년 시작 학설) · 447년 지진 뒤 고쳐 쌓으며 바깥 성벽 · 해자를 더한 것으로 봄 · 1453년 5월 29일 도시 함락', climate: '지중해 · 흑해 사이',
    remain: ['확인됨', '많은 구간이 남음 · 일부 다시 쌓음'], restore: ['고쳐 지음', '1980년대 뒤 일부 다시 쌓음 · 논란(확인 전)'], material: ['돌', '벽돌'], structure: ['쌓기'], water: '해자(물 · 마른 구간)',
    size: '땅 쪽 약 5.7 km', builder: '나라', roof: '해당 없음', mat0: '돌', plan: null, sec: 'theodosian', rooms: '해자 · 바깥 성벽 · 사이 땅 · 안 성벽 · 탑',
    history: [['옛 생각', '한 겹 성벽'], ['새 근거', '해자 · 바깥 성벽 · 안 성벽 세 겹'], ['지금', '대포 시대 앞 가장 튼튼한 도성 성벽의 하나로 봄(평가)']],
    techs: ['moat', 'chi', 'gate'], links: ['동서고금 무기 도감(대포 · 짝 칸)'], src: ['wkTheo'], words: '콘스탄티노플 이스탄불 테오도시우스 성벽 비잔틴 theodosian walls',
    events: [[413, null, '테오도시우스 안 성벽 마침'], [447, 11, '지진 뒤 고쳐 쌓음'], [1453, 5, '콘스탄티노폴리스 함락(성문 쪽으로 들어옴)']]
  }),
  FORT({
    id: 'carcassonne', ko: '카르카손', local: 'Cité de Carcassonne', en: 'Cité de Carcassonne', old: '시테', u2: '성채', tags: ['사는 집(성 안 마을)'], site: '언덕',
    region: '유럽', place: '프랑스 남부', y: 1200, era: '로마 때 성벽 위에 중세에 두 겹 성벽을 쌓음 · 1853~1879년 비올레르뒤크가 크게 복원', climate: '지중해 · 대서양 사이',
    remain: ['확인됨', '두 겹 성벽 · 성채 · 탑'], restore: ['고쳐 지음', '19세기 비올레르뒤크 복원 — 슬레이트 원뿔 지붕이 이 땅(붉은 기와)과 다르다는 비판'], material: ['돌'], structure: ['쌓기'], water: '마른 해자',
    size: '두 겹 성벽 약 3 km · 탑 52', builder: '영주 · 왕', roof: '원뿔(복원 때 슬레이트 · 논쟁)', mat0: '돌', plan: 'carcassonne', sec: 'wall', rooms: '바깥 성벽 · 안 성벽 · 성채 · 성당 · 마을',
    history: [['옛 생각', '중세 그대로'], ['새 근거', '19세기 복원 때 지붕 꼴 등을 새로 정함'], ['지금', '복원의 본보기이자 「너무 고쳤다」는 논쟁의 보기']],
    techs: ['moat', 'gate', 'chi', 'yeojang'], links: ['게임 · 영상 배경(중세 성)'], src: ['wkCarc'], words: '카르카손 프랑스 중세 성 시테 carcassonne', events: [[1853, null, '카르카손 복원 시작'], [1997, null, '카르카손 세계유산']]
  }),
  FORT({
    id: 'himeji', ko: '히메지성', local: '姫路城', en: 'Himeji Castle', old: '하쿠로성(별명 · 「흰 백로」)', u2: '성채', site: '언덕(평산성)',
    region: '동아시아', place: '일본 효고 히메지', y: 1609, era: '1601~1609년 이케다 데루마사가 지금의 천수각과 성 대부분을 지음 · 옛 천수각이 남음 · 1993년 세계유산 · 2009~2015년 크게 수리', climate: '온대 습윤',
    remain: ['확인됨', '천수각 · 망루 · 문 · 돌담'], restore: ['고쳐 지음', '여러 번 크게 수리(지붕 · 회벽)'], material: ['나무', '회벽', '돌', '기와'], structure: ['짜기', '쌓기'], water: '해자 · 우물',
    size: '확인 전', builder: '영주(다이묘) · 장인', roof: '여러 겹 기와 지붕', mat0: '나무', plan: null, sec: 'himeji', rooms: '천수각 · 망루 · 꺾인 길 · 문 · 해자 · 돌담', risk: '불(나무 성)',
    history: [['옛 생각', '일본 성은 다 옛 그대로'], ['새 근거', '많은 성의 천수각은 근대 콘크리트로 다시 지음'], ['지금', '히메지는 옛 천수각이 남은 드문 성']],
    techs: ['seokchuk', 'moat', 'gate'], links: ['게임 · 영상 배경(일본 성)'], src: ['mlitHimeji', 'wkHimeji'], words: '히메지 일본 성 천수각 himeji castle', events: [[1609, null, '히메지 천수각 마침'], [1993, null, '히메지성 세계유산'], [2015, 3, '히메지 천수각 큰 수리 마침']]
  }),
  FORT({
    id: 'changan', ko: '장안성', local: '长安城', en: "Chang'an (Sui–Tang capital)", old: '대흥성(수나라 이름)', u2: '도성', site: '평지',
    region: '동아시아', place: '중국 시안', y: 582, era: '582년 수나라가 대흥성으로 지음 · 당나라 도읍 장안 · 당 말 무너짐', climate: '대륙 건조',
    remain: ['확인됨', '바깥 성벽은 거의 사라짐 · 짧은 벽 조각(현무문 · 안화문 둘레) · 발굴 터 · 탑(대안탑 등)'], restore: ['그림 · 모형만', '발굴 바탕 복원 그림 · 모형'], material: ['흙(판축)'], structure: ['다지기'], water: '물길 · 못',
    size: '바깥 성 9,721 × 8,652 m · 둘레 약 36.7 km', builder: '나라', roof: '해당 없음', mat0: '흙', plan: 'grid', sec: 'pungnap', rooms: '궁성 · 황성 · 방(坊) 109~110(흔히 「108」은 상징 수) · 동시 · 서시 · 가운데 큰길', nowUse: '터 · 땅속',
    history: [['옛 생각', '도시는 저절로 자람'], ['새 근거', '처음부터 바둑판으로 그어 지은 계획 도시'], ['지금', '이웃 나라 도읍(헤이조쿄 등)이 본뜸(학설)']],
    techs: ['grid', 'pansuk'], links: ['태초부터 지도(당 장안)'], src: ['zhChangan', 'wkChangan'], words: '장안 시안 당나라 수나라 바둑판 도성 chang\'an', events: [[582, null, '대흥성 짓기 시작'], [583, null, '수나라 조정이 대흥성으로 옮김']]
  }),
  FORT({
    id: 'baghdad', ko: '바그다드 둥근 도시', local: 'مدينة السلام (마디나트 앗살람)', en: 'Round City of Baghdad', old: '평화의 도시', u2: '도성', site: '강가 평지(티그리스)',
    region: '서아시아 · 북아프리카', place: '이라크 바그다드', y: 762, era: '762년 칼리프 알만수르가 짓기 시작해 766년 마침 · 지금 남은 것 없음', climate: '덥고 건조',
    remain: ['없음', '남은 것 없음 · 기록만'], restore: ['그림 · 모형만', '옛 기록 바탕 복원 그림'], material: ['말린 벽돌', '구운 벽돌'], structure: ['쌓기'], water: '티그리스강 · 물길',
    size: '지름 약 2 km', builder: '나라', roof: '모름', mat0: '말린 벽돌', plan: 'round', sec: null, rooms: '두 겹 둥근 성벽 · 문 넷(쿠파 · 바스라 · 호라산 · 샴) · 가운데 궁 · 모스크', nowUse: '사라짐', strength: '학설',
    history: [['옛 생각', '정확한 꼴이 알려짐'], ['새 근거', '남은 것이 없어 옛 글로만 그림'], ['지금', '크기 · 꼴은 기록마다 다름']],
    techs: ['round'], links: ['태초부터 지도(아바스 바그다드)'], src: ['wkBaghdad'], words: '바그다드 둥근 도시 아바스 만수르 round city baghdad', events: [[762, null, '둥근 도시 짓기 시작'], [766, null, '둥근 도시 마침']]
  }),
  FORT({
    id: 'bongsudae', ko: '목멱산 봉수대', local: '木覓山 烽燧臺', en: 'Mongmyeoksan Beacon Fire Station', old: '남산 봉수', u2: '봉수', site: '산', form: '낱 건물',
    region: '동아시아', place: '서울 남산', y: 1394, era: '1394년부터 1895년까지 씀 · 1993년 다시 지음(같은 해 서울 기념물)', climate: '온대 계절풍',
    remain: ['확인됨', '다시 지은 봉수대 하나'], restore: ['새로 지음', '옛 기록 바탕 다시 지음'], material: ['돌'], structure: ['쌓기'], water: '—',
    size: '확인 전', builder: '나라', roof: '해당 없음', mat0: '돌', plan: null, sec: 'bongsu', rooms: '봉수 다섯(1~5봉 · 봉수로 하나씩) · 연조(굴뚝)', risk: '불',
    history: [['옛 생각', '봉수는 성 하나에 딸린 것'], ['새 근거', '나라 끝에서 서울까지 이어진 길(봉수로)'], ['지금', '나라 다섯 봉수로가 목멱산 다섯 봉수로 모임']],
    techs: [], links: ['고을 지도(봉수로 지나는 고을)'], src: ['ekBongsu', 'wkBongsu'], words: '봉수 봉화 남산 목멱산 연기 불 beacon', events: [[1394, null, '목멱산 봉수 시작'], [1895, null, '봉수 멈춤'], [1993, 9, '목멱산 봉수대 다시 지음 · 서울 기념물']]
  }),
  FORT({
    id: 'motte', ko: '모트 앤 베일리', local: 'motte-and-bailey', en: 'Motte-and-bailey castle', old: '흙 언덕 성', u2: '흙 언덕 성', site: '평지(흙 언덕을 쌓음)', form: '갈래 꼴',
    region: '유럽', place: '서유럽 · 잉글랜드', y: 1050, era: '10~11세기 노르망디 · 앙주에서 생김 · 1066년 노르만 정복 뒤 잉글랜드에 퍼짐(초기 노르만 성의 약 80%) · 뒤에 돌 성으로 바뀜', climate: '서늘한 바닷가',
    remain: ['확인됨', '흙 언덕 많이 남음 · 나무 울짱 · 망루는 사라짐'], restore: ['해당 없음', '갈래 꼴'], material: ['흙', '나무'], structure: ['짜기', '다지기'], water: '도랑(물 · 마른)',
    size: '곳마다 다름', builder: '영주 · 일꾼', roof: '박공(망루)', mat0: '흙', plan: null, sec: 'motte', rooms: '흙 언덕 위 망루 · 아래 바깥뜰 · 둘레 울짱 · 도랑', risk: '불(나무)',
    history: [['옛 생각', '중세 성은 다 돌성'], ['새 근거', '처음엔 흙 · 나무로 빨리 지은 성이 많음'], ['지금', '흙 언덕만 남은 곳이 많음 — 남은 것만 보면 나무 성이 안 보임']],
    techs: ['moat'], links: ['게임 · 영상 배경(중세 성)'], src: ['wkMotte'], words: '모트 베일리 노르만 흙 언덕 성 motte bailey', events: [[1066, null, '노르만 정복 — 흙 언덕 성 퍼짐']]
  }),
  {
    id: 'greekbath', ko: '그리스 욕장', local: 'βαλανεῖον (발라네이온)', en: 'Greek public bath (balaneion)', old: '—', u1: '목욕', u2: '공중 목욕탕', tags: [], form: '갈래 꼴',
    region: '유럽', place: '옛 그리스 세계', y: -450, era: '기원전 5세기 앞쪽(아테네 디필론 욕장)부터 · 로마 욕장보다 앞섬', climate: '지중해 기후', strength: '관찰됨',
    remain: ['확인됨', '터 · 욕조 자국이 남은 유적'], restore: ['원래대로', '유적'], material: ['돌', '구운 벽돌'], structure: ['쌓기'], heat: '물 데움 · 시칠리아 그리스 욕장(모르간티나 등)에 이른 바닥 난방 보기(때는 확인 전) · 올림피아 바닥 난방은 뒤(기원전 1세기 무렵)에 더함', cool: '—', water: '우물 · 물 저장',
    size: '곳마다 다름', nowUse: '유적', builder: '도시', cost: '확인 전', rebuild: '없음', risk: '—', roof: '모름', mat0: '돌', plan: 'greekbath', sec: 'greekbath',
    rooms: '둥근 방(톨로스) 둘레 앉는 욕조 · 물 데우는 칸',
    history: [['옛 생각', '공중 목욕은 로마가 시작'], ['새 근거', '그리스 도시에 앞선 공중 욕장이 있음'], ['지금', '로마 욕장이 그리스 욕장을 이어 크게 키운 꼴로 봄']],
    myths: [], techs: ['hypocaust'], links: ['카라칼라 욕장과 견줌'], src: ['wkGreekBath'], words: '그리스 욕장 발라네이온 톨로스 greek bath balaneion', events: []
  }
);

const PART = o => Object.assign({ t1: '지킴 부품', climate: '—', myths: [], links: ['동서고금 무기 도감(짝 칸)'], events: [], strength: '관찰됨', region: '동아시아' }, o);
TECHS.push(
  PART({ id: 'ongseong', ko: '옹성', local: '甕城', en: 'Ongseong (barbican)', old: '곱은성', t2: '옹성', place: '한반도 · 중국 · 유럽(바비칸)', y: 1000,
    era: '중국 · 한반도 성에서 오래 씀 · 반달 · 네모 · ㄱ자 꼴 · 유럽 바비칸은 중세(확인 전)', solves: '성문 바로 앞에 적이 몰려 문을 부수지 못하게 함',
    principle: ['성문 밖을 반달이나 네모 벽으로 한 겹 더 감쌈', '옹성 문을 옆으로 내면 들어오는 길이 꺾임', '옹성 안 마당에 든 적을 위 · 옆에서 막음'],
    other: '바비칸(유럽) · 꺾인 길 문(일본 마스가타)', usedIn: ['hwaseong', 'seoulwall', 'namhansan', 'naganeup'], pair: '성문 부수기(충차) · 문 앞 몰려들기',
    history: [['옛 생각', '옹성은 장식'], ['새 근거', '문 앞 길을 꺾고 가두는 구실'], ['지금', '성문 지킴의 핵심 부품']], src: ['ekChi', 'ekHwaseong', 'wkBarbican'], words: '옹성 성문 밖 겹 벽 반달 바비칸 barbican', plan: 'ongseong', sec: null }),
  PART({ id: 'chi', ko: '치', local: '雉 · 치성', en: 'Chi (projecting bastion)', old: '마면(중국)', t2: '치', place: '한반도 · 중국 · 유럽(성벽 탑)', y: -200,
    era: '옛 성부터 널리 씀(시작 때는 확인 전) · 네모는 치성 · 반원은 곡성', solves: '성벽 밑에 붙은 적을 옆에서 막음',
    principle: ['성벽 바깥으로 네모나 둥글게 내밀어 쌓음', '내민 자리에서 성벽 바깥 면을 따라 옆으로 쏨', '일정한 사이마다 두어 서로 빈 곳을 메움'],
    other: '마면(중국) · 탑(유럽 성벽) · 각진 보루(대포 시대)', usedIn: ['hwaseong', 'theodosian', 'greatwall', 'carcassonne'], pair: '성벽 오르기(사다리) · 성벽 밑 굴 파기',
    history: [['옛 생각', '치는 성벽 꾸밈'], ['새 근거', '옆에서 쏘는 자리'], ['지금', '각진 보루로 이어짐(대포 시대)']], src: ['ekChi', 'wkBastion'], words: '치 치성 내민 보루 성벽 탑 bastion tower', plan: 'chi', sec: null }),
  PART({ id: 'jeokdae', ko: '적대', local: '敵臺', en: 'Jeokdae (gate flanking platform)', old: '—', t2: '적대', place: '한반도(화성)', y: 1794,
    era: '수원 화성 장안문 양옆 둘 남음 · 팔달문 양옆 둘은 다시 짓지 않음 · 창룡문 · 화서문엔 없음(화서문은 서북공심돈이 대신)', solves: '성문과 옹성 앞을 양옆 높은 곳에서 지킴', strength: '관찰됨',
    principle: ['성문 양옆 성벽에 높은 대를 둠', '문 앞 · 옹성 쪽으로 쏠 자리를 냄', '옹성과 함께 문 앞을 겹으로 지킴'],
    other: '문 양옆 탑(유럽 성문)', usedIn: ['hwaseong'], pair: '성문 부수기', history: [['옛 생각', '성문 양옆 벽의 한 부분'], ['새 근거', '대포 · 총을 둔 높은 대'], ['지금', '화성에서 장안문 적대 둘만 남음']],
    src: ['ekHwaseong', 'wkHwaseong'], words: '적대 성문 양옆 화성', plan: 'jeokdae', sec: null }),
  PART({ id: 'gate', ko: '성문', local: '城門', en: 'City gate · gatehouse', old: '문루', t2: '성문', place: '세계 곳곳', y: -3000, region: '서아시아 · 북아프리카',
    era: '성벽과 함께 아주 옛날부터', solves: '드나드는 길을 열고 닫으며 지킴',
    principle: ['두꺼운 성벽에 아치(홍예)나 들보로 문길을 냄', '문 위에 다락(문루)을 올려 내려다보며 지킴', '문짝 · 빗장 · 내리닫이 문으로 닫음'],
    other: '홍예문(한반도) · 게이트하우스(유럽) · 수문(물이 드나드는 문)', usedIn: ['hwaseong', 'seoulwall', 'namhansan', 'naganeup', 'theodosian', 'carcassonne', 'himeji'], pair: '충차 · 불 놓기',
    history: [['옛 생각', '성문은 드나드는 곳'], ['새 근거', '옹성 · 적대 · 문루가 한 묶음으로 지킴'], ['지금', '성에서 가장 약한 곳이라 겹겹이 지킴']], src: ['wkHwaseong'], words: '성문 문루 홍예 수문 gate gatehouse', plan: null, sec: 'gate' }),
  PART({ id: 'moat', ko: '해자', local: '垓子 · 호', en: 'Moat', old: '호(濠)', t2: '해자', place: '세계 곳곳', y: -3000, region: '유럽',
    era: '아주 옛날부터', solves: '성벽에 다가오기 · 성벽 밑 굴 파기를 어렵게 함',
    principle: ['성 둘레를 깊게 파 물을 채우거나 마른 도랑으로 둠', '성벽 밑까지 오는 길을 끊음', '드나드는 곳엔 다리(들어 올리는 다리)를 둠'],
    other: '모트 · 도랑(유럽) · 호리(일본) · 강 · 바다가 해자 노릇', usedIn: ['theodosian', 'himeji', 'carcassonne', 'motte'], pair: '메우기 · 공성탑 다가가기 · 굴 파기',
    history: [['옛 생각', '해자는 늘 물이 참'], ['새 근거', '마른 해자도 많음'], ['지금', '물 · 마른 둘 다 해자']], src: ['wkMoat'], words: '해자 호 성 둘레 물 도랑 moat', plan: null, sec: 'moat' }),
  PART({ id: 'yeojang', ko: '여장', local: '女墻 · 성가퀴', en: 'Parapet (battlement)', old: '성가퀴 · 타', t2: '여장', place: '세계 곳곳', y: -1000, region: '유럽',
    era: '옛 성부터(시작 때는 확인 전)', solves: '성벽 위 사람의 몸을 가리고 쏠 구멍을 냄',
    principle: ['성벽 위 바깥 끝에 낮은 담을 쌓음', '담에 총안(쏘는 구멍)이나 틈을 냄', '몸은 가리고 밖은 내다봄'],
    other: '흉벽 · 크레넬(유럽) · 사마(일본 구멍)', usedIn: ['hwaseong', 'seoulwall', 'namhansan', 'greatwall', 'carcassonne'], pair: '활 · 총 · 대포 쏘기(몸 가림)',
    history: [['옛 생각', '톱니 꼴은 꾸밈'], ['새 근거', '몸 가리기와 쏘는 틈'], ['지금', '총 · 대포에 맞춰 구멍 꼴이 바뀜']], src: ['ekChi', 'wkBattle'], words: '여장 성가퀴 총안 흉벽 battlement parapet', plan: null, sec: 'wall' }),
  PART({ id: 'bastion', ko: '각진 보루', local: 'bastion · trace italienne', en: 'Bastion fort (star fort)', old: '별 모양 요새', t2: '각진 보루', place: '이탈리아에서 유럽 · 세계로(일본 고료카쿠 등)', y: 1480, region: '유럽',
    era: '15세기 끝~16세기 앞 이탈리아에서 대포에 맞서 생김 · 1494년 프랑스 침입 뒤 퍼짐(피사 1500 · 파도바 1509)', solves: '대포에 버티고 빈 곳 없이 옆에서 쏨', strength: '관찰됨',
    principle: ['둥근 탑 대신 낮고 두꺼운 각진 보루를 냄', '보루끼리 서로 옆면을 쏘아 줘 빈 곳이 없음', '성벽은 낮추고 흙을 두껍게 받쳐 포탄을 받아냄'],
    other: '치 · 탑(앞 꼴) · 고료카쿠(일본 하코다테)', usedIn: [], pair: '대포(화약 무기)',
    history: [['옛 생각', '높은 성벽이 튼튼함'], ['새 근거', '대포 앞에선 높은 벽이 쉽게 무너짐'], ['지금', '낮고 두껍고 각진 꼴로 바뀜']], src: ['wkBastion'], words: '각진 보루 별 모양 요새 성형 요새 고료카쿠 bastion star fort', plan: 'bastion', sec: null }),
  { id: 'seokchuk', ko: '돌 성벽 쌓기', local: '석축', en: 'Stone wall masonry', old: '석성 쌓기', t1: '쌓기', t2: '돌', region: '동아시아', place: '세계 곳곳', y: -3000,
    era: '아주 옛날부터 · 땅마다 돌 다듬기 · 쌓는 꼴이 다름', climate: '—', strength: '관찰됨', solves: '무너지지 않는 높은 성벽 세우기',
    principle: ['바깥 면에 다듬은 큰 돌(면석)을 쌓음', '안쪽은 작은 돌 · 흙으로 채움(뒤채움)', '성 안쪽에 흙 비탈(내탁)을 붙이거나 양쪽 면을 다 쌓음(협축)'],
    other: '돌담(일본 이시가키) · 다듬은 돌 쌓기(잉카) · 벽돌 겉 쌓기(명 장성)', usedIn: ['hwaseong', 'seoulwall', 'namhansan', 'naganeup', 'himeji', 'greatwall'],
    myths: ['carpenter'], links: ['땅 · 돌 도감(성돌 재료)'], history: [['옛 생각', '성벽은 통 돌'], ['새 근거', '겉 돌 + 속 채움'], ['지금', '쌓은 꼴로 시대를 가름']],
    src: ['wkHwaseong'], words: '석축 성돌 면석 뒤채움 내탁 협축 편축 stone masonry', events: [], plan: null, sec: 'wall' },
  { id: 'pansuk', ko: '판축', local: '版築 · 夯土', en: 'Rammed earth', old: '다짐 흙', t1: '다지기', t2: '판축', region: '동아시아', place: '중국 · 한반도 · 서아시아 · 유럽 · 아메리카', y: -2000,
    era: '중국에선 아주 이른 시대부터(확인 전) · 땅마다 따로 생김', climate: '건조 · 온대', strength: '관찰됨', solves: '돌이 없는 땅에서 흙으로 튼튼한 벽 쌓기',
    principle: ['나무 널로 틀(거푸집)을 짬', '흙을 얇게 붓고 공이로 단단히 다짐', '켜켜이 올리며 틀을 옮김'],
    other: '타피알(스페인) · 피제(프랑스) · 램드 어스(영어) · 항투(중국)', usedIn: ['pungnap', 'greatwall', 'changan'], myths: [], links: ['땅 · 돌 도감(흙 · 판축 흙 견줌)'],
    history: [['옛 생각', '흙벽은 약함'], ['새 근거', '잘 다진 흙 성벽은 천 년 넘게 남음'], ['지금', '지금 건축에서도 다진 흙 벽을 다시 씀']],
    src: ['wkRammed', 'wkPungnap'], words: '판축 다진 흙 토성 항투 rammed earth', events: [], plan: null, sec: 'pansuk' },
  { id: 'grid', ko: '바둑판 도성', local: '방리제(坊里制)', en: 'Grid-plan capital', old: '방 · 리', t1: '터 · 도시 짜기', t2: '바둑판 도성', region: '동아시아', place: '중국 · 한반도 · 일본 · 로마 군영 도시 · 지금 도시', y: 582,
    era: '수 · 당 장안이 두드러진 보기(그보다 앞선 바둑판 도시도 많음)', climate: '—', strength: '관찰됨', solves: '넓은 도읍을 고르게 나눠 다스리기 · 길 찾기',
    principle: ['남북 · 동서로 곧은 큰길을 그음', '길 사이를 네모 구역(방)으로 나눔', '북쪽 가운데에 궁을 두고 시장을 양쪽에'],
    other: '로마 군영 도시(카르도 · 데쿠마누스) · 헤이조쿄 · 헤이안쿄(일본 · 학설) · 지금 바둑판 도시', usedIn: ['changan'], myths: [], links: ['태초부터 지도(도읍 짜임)'],
    history: [['옛 생각', '바둑판 도시는 근대 것'], ['새 근거', '옛 도읍 · 군영 도시에 많음'], ['지금', '땅마다 따로 생긴 꼴로 봄']],
    src: ['wkGrid', 'wkChangan'], words: '바둑판 도성 방리 계획 도시 grid plan', events: [], plan: 'grid', sec: null },
  { id: 'round', ko: '둥근 도시', local: '원형 도시', en: 'Round city plan', old: '—', t1: '터 · 도시 짜기', t2: '둥근 도시', region: '서아시아 · 북아프리카', place: '메소포타미아 · 이란', y: 762,
    era: '아바스 바그다드가 이름난 보기 · 그 앞 이란 · 메소포타미아의 둥근 도시들(확인 전)', climate: '덥고 건조', strength: '학설', solves: '가운데 궁에서 사방 문까지 길이를 같게 · 둘레를 짧게',
    principle: ['둥근 성벽을 두 겹으로 두름', '문 넷에서 가운데로 곧은 길', '가운데에 궁 · 모스크를 둠'],
    other: '바둑판 도성(다른 짜기)', usedIn: ['baghdad'], myths: [], links: ['태초부터 지도'],
    history: [['옛 생각', '둥근 도시는 바그다드만'], ['새 근거', '그 앞 이란 땅에도 둥근 도시가 있음'], ['지금', '앞선 꼴을 이은 것으로 봄(학설)']],
    src: ['wkBaghdad'], words: '둥근 도시 원형 도시 바그다드 round city', events: [], plan: 'round', sec: null }
);

/* 확인 전 표제어 셋 — 칸 채움 */
const FILL = (id, o) => Object.assign(BUILDINGS.find(b => b.id === id), o);
FILL('sento', { strength: '관찰됨', y: 1591, plan: 'sento', sec: null,
  era: '1591년 에도에 첫 목욕탕 · 1810년 에도에 523곳 · 1968년 일본 전체 18,325곳으로 가장 많음 · 지금 약 4,000곳',
  rooms: '입구 · 남녀 나눈 탈의실 · 씻는 자리 · 큰 탕 · 벽 그림(후지산)', size: '곳마다 다름',
  history: [['옛 생각', '벽의 후지산 그림은 옛날부터'], ['새 근거', '1912년 도쿄 간다의 기카이유가 화가에게 맡긴 것이 처음'], ['지금', '집마다 욕실이 생기며 크게 줄어듦']],
  src: ['nipSento', 'wkSento'], events: [[1591, null, '에도 첫 목욕탕'], [1912, null, '목욕탕 벽 후지산 그림 시작'], [1968, null, '일본 센토 가장 많음(18,325)']] });
FILL('mikveh', { strength: '관찰됨', sec: 'mikveh',
  era: '제2성전 시대(기원전 1세기 무렵) 유적이 수백 곳(예루살렘 · 마사다 · 헤브론) · 지금도 씀',
  water: '빗물 · 샘물처럼 스스로 흘러든 물(길어 붓거나 퍼 올린 물은 안 됨)', size: '물 40세아 넘음(흔한 셈으로 약 575 L)',
  rooms: '계단으로 내려가는 몸 담그는 못 · 빗물 모으는 칸',
  history: [['옛 생각', '몸 씻는 곳'], ['새 근거', '몸을 깨끗이 한 뒤 들어가는 의례의 자리'], ['지금', '믿는 이: 의례로 깨끗해짐 · 학자: 물 규정이 건물 꼴을 정함 — 두 견해를 나란히 둠']],
  events: [] });
FILL('stepwell', { strength: '관찰됨', sec: 'stepwell',
  era: '라니 키 바브(파탄)는 11세기(1063년 설 · 1032년 설) · 2014년 6월 세계유산',
  size: '라니 키 바브: 65 × 20 m · 깊이 28 m · 계단 7층', builder: '왕가 · 기부(라니 키 바브는 우다야마티 왕비가 비마 1세를 기려 지은 것으로 봄)',
  history: [['옛 생각', '물 긷는 우물'], ['새 근거', '물가까지 층마다 쉼터 · 새김 · 사당'], ['지금', '물 · 쉼 · 의례가 겹친 건물로 봄']],
  src: ['wkRani', 'wkStepwell', 'unRani'], events: [[2014, 6, '라니 키 바브 세계유산']] });
