/* 6판 — 사는 집 갈래 · 식힘 기술 · 다시 지어 본 기록(세 값) · 재료 × 기후 판 */
REGIONS.push('북아메리카', '남아메리카');
TECH_AXIS.find(a => a[0] === '땅 높이기')[1].push('높은 마루');
TECH_AXIS.find(a => a[0] === '쌓기')[1].push('눈 덩이', '내어쌓기');
TECH_AXIS.find(a => a[0] === '짜기')[1].push('접는 격자 벽');
REF_NAMES['사는 집'] = ['암사동 움집', '카파도키아 바위 집', '야오둥', '게르', '베두인 털 천막', '시라카와고 갓쇼즈쿠리', '타오스 푸에블로', '알베로벨로 트룰리', '통코난', '우로스 갈대 섬 집', '사합원', '야즈드 옛 집', '이글루', '푸젠 토루', '시밤', '오스티아 인술라', '온돌 한옥', '가운데 화덕 긴 집', '이즈바'];

Object.assign(SRC, {
  gdAmsa: { t: '강동구청 「암사동 유적」', u: 'https://gangdong.go.kr/web/culture/contents/gdc020_010_010', c: '강동구 · 이용 조건 확인 전' },
  wkGoreme: W('Wikipedia "Göreme Historical National Park"', 'https://en.wikipedia.org/wiki/G%C3%B6reme_Historical_National_Park'),
  wkYaodong: W('Wikipedia "Yaodong"', 'https://en.wikipedia.org/wiki/Yaodong'),
  ichGer: { t: 'UNESCO 무형유산 「Traditional craftsmanship of the Mongol Ger and its associated customs」(2013)', u: 'https://ich.unesco.org/en/RL/traditional-craftsmanship-of-the-mongol-ger-and-its-associated-customs-00872', c: 'UNESCO · 이용 조건 확인 전' },
  wkYurt: W('Wikipedia "Yurt"', 'https://en.wikipedia.org/wiki/Yurt'),
  wkBlackTent: W('Wikipedia "Black tent"', 'https://en.wikipedia.org/wiki/Black_tent'),
  jsBedouin: { t: 'Banning & Köhler-Rollefson, 버려진 천막 터 연구(민족 고고학) · Saidel 2008 「The Bedouin Tent」', u: 'https://www.journals.uchicago.edu/doi/10.2307/3210844', c: '학술지 · 이용 조건 확인 전' },
  wkShirakawa: W('Wikipedia "Historic Villages of Shirakawa-gō and Gokayama"', 'https://en.wikipedia.org/wiki/Historic_Villages_of_Shirakawa-g%C5%8D_and_Gokayama'),
  taosOfficial: { t: 'Taos Pueblo 공식 「About」', u: 'https://taospueblo.com/about/', c: '타오스 푸에블로 · 이용 조건 확인 전' },
  wkTrullo: W('Wikipedia "Trullo"', 'https://en.wikipedia.org/wiki/Trullo'),
  wkTongkonan: W('Wikipedia "Tongkonan"', 'https://en.wikipedia.org/wiki/Tongkonan'),
  wkUru: W('Wikipedia "Uru people"', 'https://en.wikipedia.org/wiki/Uru_people'),
  wkSiheyuan: W('Wikipedia "Siheyuan"', 'https://en.wikipedia.org/wiki/Siheyuan'),
  wkWindcatcher: W('Wikipedia "Windcatcher"', 'https://en.wikipedia.org/wiki/Windcatcher'),
  wkDowlat: W('Wikipedia "Dowlatabad Garden"', 'https://en.wikipedia.org/wiki/Dowlatabad_Garden'),
  wkIgloo: W('Wikipedia "Igloo"', 'https://en.wikipedia.org/wiki/Igloo'),
  wkTulou: W('Wikipedia "Fujian tulou"', 'https://en.wikipedia.org/wiki/Fujian_tulou'),
  wkShibam: W('Wikipedia "Shibam"', 'https://en.wikipedia.org/wiki/Shibam'),
  wkInsula: W('Wikipedia "Insula (building)"', 'https://en.wikipedia.org/wiki/Insula_(building)'),
  wkStilt: W('Wikipedia "Stilt house"', 'https://en.wikipedia.org/wiki/Stilt_house'),
  wkThermalMass: W('Wikipedia "Thermal mass"', 'https://en.wikipedia.org/wiki/Thermal_mass'),
  wkLejre: W('Wikipedia "Sagnlandet Lejre"', 'https://en.wikipedia.org/wiki/Sagnlandet_Lejre'),
  thjodveldi: { t: 'Þjóðveldisbærinn 「About the farm」(스퇸 농가 다시 지음 · 1974~77)', u: 'https://thjodveldisbaer.is/en/about-the-farm.html', c: '이용 조건 확인 전' }
});

MYTHS.push(
  { id: 'iglooall', s: '이누이트는 모두 이글루에서 산다', f: '이글루를 쓴 곳은 캐나다 가운데 북극 · 그린란드 카낙 쪽뿐이고, 그곳에서도 겨울 · 사냥 길에만 씀. 여름엔 가죽 천막, 다른 곳은 뗏장 · 돌 · 고래뼈 집', v: '틀림', src: 'wkIgloo' },
  { id: 'trullotax', s: '트룰리는 세금을 피하려고 회반죽 없이 지었다', f: '나라 조사 때 헐어 버릴 수 있게 하라는 영주 명령이었다는 이야기가 널리 퍼짐. 기록으로 굳지 않았고 생겨난 까닭은 아직 연구 중', v: '학설(널리 퍼진 이야기)', src: 'wkTrullo' }
);

/* 다시 지어 본 기록 — 세 값(확인됨 · 확인 전 · 없음) */
const RB = (id, v) => { const e = BUILDINGS.find(b => b.id === id); if (e) e.rebuild = v; };
RB('longhouse', ['확인됨', '레이레(덴마크) 실험 마을에 철기 시대 긴 집 넷 · 바이킹 장터를 다시 짓고 사람이 머물러 봄. 아이슬란드 스퇸 농가는 1974~77년 다시 지음(쇼드벨디스바이르)']);
RB('hanok', ['확인 전', '옛집 고쳐 짓기 · 새 한옥 보고는 많음. 실험 고고학 보고는 확인 전']);
RB('izba', ['확인 전', '박물관 마을로 옮겨 지은 집은 많음. 실험 보고는 확인 전']);
const _lh = BUILDINGS.find(b => b.id === 'longhouse'); if (_lh) _lh.src.push('wkLejre', 'thjodveldi');

const HOME = o => Object.assign({ u1: '사는 집', tags: [], form: '갈래 꼴', strength: '관찰됨', heat: '—', cool: '—', water: '—', cost: '모름', builder: '집 · 마을', nowUse: '그대로 씀', restore: ['해당 없음', '갈래 꼴'], myths: [], links: [], events: [], plan: null, sec: null }, o);
BUILDINGS.push(
  HOME({ id: 'amsa', ko: '암사동 움집', local: '岩寺洞 遺蹟', en: 'Amsa-dong Neolithic settlement', old: '움집 · 수혈 주거', u2: '움집', form: '낱 유적(마을 터)', band: '온대',
    region: '동아시아', place: '서울 강동 · 한강 가', y: -4000, era: '신석기 시대 · 약 6,000년 전(기원전 4500~3000년 무렵 · 자료마다 다름) · 1979년 사적', climate: '온대 계절풍',
    remain: ['확인됨', '집 자리 30~50곳이 나옴(자료마다 다름) — 기둥 · 지붕은 사라짐'], restore: ['새로 지음', '1970년대 발굴한 집 자리 위에 움집 9채를 다시 지음 · 1988년 열음 · 지붕 꼴은 짐작'],
    material: ['흙', '나무', '갈대 · 풀(학설)'], structure: ['짜기'], heat: '가운데 화덕(돌 · 진흙 두름)', size: '지름 4 ~ 6 m · 땅을 50 ~ 100 cm 파 내림', nowUse: '유적 공원 · 박물관',
    rebuild: ['확인됨', '움집 9채를 다시 지어 보여 줌. 그 안에서 살아 본 실험 보고는 확인 전'], risk: '불 · 연기 · 습기', roof: '고깔 꼴(짐작)', mat0: '흙 · 나무', sec: 'pithouse',
    rooms: '둥글거나 모를 죽인 네모 바닥 하나 · 가운데 화덕 · 빗살무늬 토기', history: [['옛 생각', '움집 꼴은 사진처럼 알려짐'], ['새 근거', '남은 것은 바닥 · 기둥 구멍 · 화덕 자리뿐'], ['지금', '지붕 꼴 · 재료는 짐작(점선)']],
    techs: ['hearth'], links: ['고을 지도(선사 유적)'], src: ['gdAmsa'], words: '암사동 움집 신석기 빗살무늬 토기 수혈 pit house', events: [[1979, null, '암사동 유적 사적'], [1988, null, '유적 공원 열음']] }),
  HOME({ id: 'cappadocia', ko: '카파도키아 바위 집', local: 'Kapadokya', en: 'Rock-cut dwellings of Cappadocia', old: '굴집 · 「요정 굴뚝」', u2: '굴집', tags: ['종교(바위 교회)'], form: '갈래 꼴 · 유적 묶음', band: '마름(사막 · 건조)',
    region: '서아시아 · 북아프리카', place: '튀르키예 중부 괴레메 · 데린쿠유', y: 300, era: '여러 시대에 걸쳐 팜 · 1985년 세계유산(복합 유산)', climate: '대륙 · 건조 · 산지', strength: '관찰됨',
    remain: ['확인됨', '바위 집 · 바위 교회 · 땅밑 도시가 남음'], material: ['바위(화산재가 굳은 응회암)'], structure: ['파 내기'], cool: '두꺼운 바위가 열을 늦춤', size: '집마다 다름 · 땅밑 도시는 여러 층',
    nowUse: '유적 · 관광 · 숙소', rebuild: ['없음', '쌓지 않고 파서 만든 집이라 다시 짓기 기록이 없음'], risk: '무너짐 · 풍화', roof: '해당 없음(바위)', mat0: '바위', sec: null,
    rooms: '바위 기둥 안에 방 · 비둘기 집 · 땅밑 도시엔 환기 굴 · 굴림 돌문', history: [['옛 생각', '굴은 짐승 굴'], ['새 근거', '방 · 부엌 · 교회까지 판 마을'], ['지금', '건물인가 땅 꼴인가 — 경계 사례']],
    techs: ['thickwall'], links: ['태초부터 지도(아나톨리아)'], src: ['wkGoreme'], words: '카파도키아 괴레메 데린쿠유 요정 굴뚝 응회암 바위 집 굴집 cappadocia', events: [[1985, null, '괴레메 · 카파도키아 세계유산']] }),
  HOME({ id: 'yaodong', ko: '야오둥', local: '窑洞', en: 'Yaodong (loess cave dwelling)', old: '굴집 · 토굴집', u2: '굴집', band: '마름(사막 · 건조)',
    region: '동아시아', place: '중국 황토 고원(산시 · 간쑤 · 허난 · 닝샤)', y: -1000, era: '오래전부터 · 2006년 무렵 약 4,000만 명이 산다는 셈이 흔함(줄어드는 중)', climate: '대륙 건조', strength: '관찰됨',
    remain: ['확인됨', '지금도 많은 집'], material: ['황토'], structure: ['파 내기', '아치'], heat: '구들 · 아궁이(캉)', cool: '땅이 품어 여름 서늘', size: '굴 하나 폭 3 ~ 4 m 안팎(확인 전)',
    rebuild: ['없음', '지금도 그대로 파서 지음 · 실험 다시 짓기는 따로 없음'], risk: '무너짐 · 땅 흔들림', roof: '해당 없음(땅) · 위는 밭', mat0: '흙', sec: 'yaodong',
    rooms: '세 꼴: 비탈에 판 굴(카오야야오) · 땅을 파 내린 뜰 둘레 굴(디컹위안) · 흙벽돌로 쌓은 아치 굴(구야오)', history: [['옛 생각', '가난한 굴'], ['새 근거', '땅이 품어 겨울 따뜻 · 여름 서늘'], ['지금', '흙 건축 연구 · 관광 숙소로도 씀']],
    techs: ['thickwall', 'ondol'], src: ['wkYaodong'], words: '야오둥 요동 굴집 토굴 황토 지갱원 디컹위안 yaodong cave', events: [] }),
  HOME({ id: 'ger', ko: '게르', local: 'гэр', en: 'Mongol ger (yurt)', old: '파오(중국말) · 유르트(튀르크말)', u2: '천막', tags: ['살림 기구(옮김)'], band: '서늘 · 추움',
    region: '동아시아', place: '몽골 · 중앙아시아 초원', y: -500, era: '오래전부터(때는 확인 전) · 2013년 무형유산(게르 짓는 솜씨 · 풍습)', climate: '대륙 · 추운 겨울', strength: '관찰됨',
    remain: ['확인됨', '지금도 지어 씀'], material: ['나무', '털(펠트)', '천'], structure: ['짜기'], heat: '가운데 난로', cool: '아래 펠트를 걷어 바람', size: '지름 5 ~ 7 m 안팎(확인 전)', nowUse: '그대로 씀 · 숙소',
    rebuild: ['없음', '지금도 그대로 지어 씀 · 접어 옮기는 데 30분 ~ 3시간'], risk: '바람 · 불(난로)', roof: '둥근 지붕(서까래 + 천창 고리)', mat0: '나무 · 펠트', plan: 'ger', sec: 'khana',
    rooms: '둥근 방 하나 · 가운데 난로 · 문 맞은편 윗자리 · 서쪽 · 동쪽 자리가 나뉨', history: [['옛 생각', '천막은 임시 집'], ['새 근거', '짜임이 굳어 해마다 옮기며 오래 씀'], ['지금', '건물인가 살림 기구인가 — 경계 사례']],
    techs: ['khana'], src: ['ichGer', 'wkYurt'], words: '게르 유르트 파오 몽골 천막 펠트 하나 오니 토오노 ger yurt', events: [[2013, null, '몽골 게르 짓는 솜씨 무형유산']] }),
  HOME({ id: 'blacktent', ko: '베두인 털 천막', local: 'بيت الشعر(베이트 앗샤아르 · 털 집)', en: 'Bedouin black tent', old: '검은 천막', u2: '천막', tags: ['살림 기구(옮김)'], band: '마름(사막 · 건조)',
    region: '서아시아 · 북아프리카', place: '아라비아 · 시리아 사막 · 북아프리카', y: -1000, era: '오래전부터(때는 확인 전)', climate: '덥고 건조', strength: '관찰됨',
    remain: ['확인됨', '지금도 지어 씀(줄어드는 중)'], material: ['털(염소 · 낙타)', '나무'], structure: ['짜기', '당김(줄)'], cool: '옆 천을 걷어 바람 · 그늘', water: '우물 · 물 자루', size: '기둥 줄 수로 셈(확인 전)',
    rebuild: ['확인 전', '다시 지어 재 본 실험은 못 찾음. 버려진 천막 터를 살핀 민족 고고학 연구는 있음(Cribb 1991 · Saidel 2008 등)'], risk: '바람 · 모래', roof: '납작한 천 지붕', mat0: '털 천', sec: 'blacktent',
    rooms: '휘장 하나로 손님 칸(남) · 살림 칸(여)을 나눔', history: [['옛 생각', '털 천은 비가 새는 천'], ['새 근거', '젖으면 올이 부풀어 조인다는 말이 널리 전함'], ['지금', '잰 연구는 못 찾음 — 전해 오는 앎으로 둠']],
    techs: [], src: ['wkBlackTent', 'jsBedouin'], words: '베두인 천막 털 천막 염소 털 검은 천막 bedouin black tent', events: [] }),
  HOME({ id: 'gassho', ko: '시라카와고 갓쇼즈쿠리', local: '合掌造り', en: 'Gasshō-zukuri farmhouses of Shirakawa-gō', old: '합장 짜임', u2: '나무 짜기 집', tags: ['일터(누에 다락)'], band: '서늘 · 추움',
    region: '동아시아', place: '일본 기후현 시라카와고 · 도야마현 고카야마', y: 1700, era: '남은 집은 대부분 18 ~ 19세기(확인 전) · 1995년 세계유산', climate: '눈이 많은 산골', strength: '관찰됨',
    remain: ['확인됨', '마을에 여러 채 남음'], material: ['나무', '짚 · 억새'], structure: ['짜기'], heat: '이로리(바닥 화로)', size: '3 ~ 4층 다락(확인 전)', nowUse: '그대로 씀 · 관광 · 숙소',
    rebuild: ['없음', '30 ~ 40년마다 마을이 품앗이(유이)로 지붕을 다시 이음 · 실험 다시 짓기는 해당 없음'], risk: '불(짚 지붕)', roof: '가파른 짚 지붕(각도는 확인 전)', mat0: '나무 · 짚', sec: 'gassho',
    rooms: '1층 사는 칸 · 위 다락에서 누에 침 · 마루 밑에서 화약 원료(초석)를 만듦', history: [['옛 생각', '눈을 견디려고 가파름'], ['새 근거', '다락은 누에 치는 일터'], ['지금', '살림 + 일터를 한 지붕에']],
    techs: [], src: ['wkShirakawa'], words: '시라카와고 고카야마 갓쇼즈쿠리 합장 짚 지붕 유이 shirakawa gassho', events: [[1995, null, '시라카와고 · 고카야마 세계유산']] }),
  HOME({ id: 'taos', ko: '타오스 푸에블로', local: 'Taos Pueblo', en: 'Taos Pueblo', old: '푸에블로(마을)', u2: '흙집', tags: ['여러 층 집'], form: '낱 마을', band: '마름(사막 · 건조)',
    region: '북아메리카', place: '미국 뉴멕시코 타오스', y: 1000, era: '1000 ~ 1450년 무렵 지음(공식 누리집) · 1992년 세계유산 · 미국에서 가장 오래 사람이 이어 산 마을의 하나', climate: '건조 · 높은 땅',
    remain: ['확인됨', '지금도 사람이 삶'], restore: ['고쳐 지음', '해마다 흙을 다시 바름'], material: ['말린 벽돌(어도비)', '흙', '나무'], structure: ['쌓기'], heat: '벽난로', cool: '두꺼운 흙벽', water: '냇물',
    size: '5층까지(확인 전)', nowUse: '그대로 씀 · 관광(마을이 정한 때만)', rebuild: ['없음', '지금도 사는 마을 · 흙을 다시 바르며 이어 감'], risk: '비 · 흙 씻김', roof: '평지붕(나무 들보 + 흙)', mat0: '말린 벽돌', sec: 'pueblo',
    rooms: '층마다 뒤로 물려 쌓아 아래층 지붕이 위층 마당 · 옛날엔 사다리로 지붕 구멍을 드나듦', history: [['옛 생각', '흙집은 금방 무너짐'], ['새 근거', '해마다 흙을 다시 발라 수백 년 이어 씀'], ['지금', '흙 건축 이어 쓰기의 보기']],
    techs: ['thickwall', 'plaster'], src: ['taosOfficial'], words: '타오스 푸에블로 어도비 흙벽돌 아메리카 원주민 taos pueblo adobe', events: [[1992, null, '타오스 푸에블로 세계유산']] }),
  HOME({ id: 'trulli', ko: '알베로벨로 트룰리', local: 'trulli', en: 'Trulli of Alberobello', old: '트룰로(낱말)', u2: '돌집', band: '지중해',
    region: '유럽', place: '이탈리아 풀리아 알베로벨로', y: 1500, era: '지금 남은 것은 대부분 16 ~ 19세기(확인 전) · 1996년 세계유산', climate: '지중해 기후',
    remain: ['확인됨', '마을에 많이 남음'], material: ['돌(석회암)'], structure: ['쌓기'], heat: '벽난로', cool: '두꺼운 돌벽', water: '빗물 모으는 땅밑 물통', size: '방 하나씩 · 여럿을 이어 붙임', nowUse: '그대로 씀 · 관광 · 숙소',
    rebuild: ['없음', '돌을 고쳐 쌓는 일은 이어짐 · 실험 보고는 없음'], risk: '무너짐(회반죽 없음)', roof: '고깔 돌 지붕(내어쌓기)', mat0: '돌', sec: 'trullo',
    rooms: '네모 벽 위에 고깔 지붕 하나가 방 하나', history: [['옛 생각', '세금 피하려고 회반죽 없이 지음'], ['새 근거', '기록으로 굳지 않음'], ['지금', '생겨난 까닭은 연구 중']],
    myths: ['trullotax'], techs: ['corbel'], src: ['wkTrullo'], words: '트룰리 트룰로 알베로벨로 풀리아 고깔 돌 지붕 trulli trullo', events: [[1996, 12, '알베로벨로 트룰리 세계유산']] }),
  HOME({ id: 'tongkonan', ko: '통코난', local: 'tongkonan', en: 'Tongkonan (Toraja ancestral house)', old: '조상 집', u2: '높은 마루 집', tags: ['종교 · 집안 모임'], band: '덥고 습함',
    region: '동남아시아', place: '인도네시아 술라웨시 타나토라자', y: 1800, era: '갈래 꼴은 오래됨 · 남은 집 때는 확인 전', climate: '열대 습윤',
    remain: ['확인됨', '마을마다 남음'], material: ['나무', '대나무'], structure: ['짜기'], cool: '높은 마루 · 큰 지붕 그늘', size: '확인 전', nowUse: '그대로 씀 · 집안 모임',
    rebuild: ['확인 전', '고쳐 짓기는 이어짐 · 실험 보고는 확인 전'], risk: '불 · 썩음', roof: '배 꼴로 크게 휜 지붕', mat0: '나무', sec: 'tongkonan',
    rooms: '높은 마루 위 사는 칸 · 집 앞이 북쪽(창조주 쪽)을 봄 · 한 집안의 뿌리 집', history: [['옛 생각', '집은 사는 곳'], ['새 근거', '집안의 뿌리 · 모임 자리'], ['지금', '사는 집이자 집안 표지']],
    views: ['조상과 창조주 쪽(북)을 향해 앉힌 집안의 뿌리', '토라자 사회에서 집안 정체성의 한가운데로 봄'],
    techs: ['stilt'], src: ['wkTongkonan'], words: '통코난 토라자 술라웨시 배 지붕 tongkonan toraja', events: [] }),
  HOME({ id: 'uros', ko: '우로스 갈대 섬 집', local: 'Uros', en: 'Reed houses on the floating islands of the Uros', old: '떠 있는 섬', u2: '물 위 집', form: '갈래 꼴(섬 마을)', band: '높은 땅',
    region: '남아메리카', place: '페루 · 볼리비아 티티카카 호수', y: 1500, era: '때는 확인 전 · 지금도 삶', climate: '높은 땅(해발 약 3,800 m) · 춥고 마름',
    remain: ['확인됨', '지금도 지어 씀'], material: ['갈대(토토라)'], structure: ['쌓기', '묶기'], water: '호수', size: '섬 하나에 집 여럿', nowUse: '그대로 씀 · 관광',
    rebuild: ['없음', '2주 ~ 3달마다(비 철엔 매주) 갈대를 새로 얹음 · 섬은 25 ~ 40년 씀'], risk: '갈대 썩음 · 불', roof: '갈대 박공', mat0: '갈대', sec: 'uros',
    rooms: '갈대 단을 겹겹이 쌓은 섬 · 위에 갈대 집 · 말뚝에 줄로 묶어 떠내려가지 않게 함', history: [['옛 생각', '물에 뜬 집은 오래 못 감'], ['새 근거', '아래가 썩는 만큼 위에 새로 얹어 이어 감'], ['지금', '고쳐 쓰기가 곧 집 짓기']],
    techs: [], src: ['wkUru'], words: '우로스 티티카카 갈대 섬 토토라 떠 있는 섬 uros totora', events: [] }),
  HOME({ id: 'siheyuan', ko: '사합원', local: '四合院', en: 'Siheyuan (Beijing courtyard house)', old: '네 채 뜰집', u2: '가운데 뜰 집', band: '온대',
    region: '동아시아', place: '중국 베이징 등 북쪽', y: 1300, era: '원 · 명 · 청 때 베이징 골목(후퉁)에 퍼짐(확인 전)', climate: '대륙 · 온대',
    remain: ['확인됨', '골목에 남음 · 많이 헐림'], material: ['구운 벽돌', '나무', '기와'], structure: ['짜기', '쌓기'], heat: '캉 · 난로', cool: '가운데 뜰 · 나무 그늘', size: '뜰 하나 ~ 여럿 겹침',
    nowUse: '그대로 씀 · 여럿이 나눠 삶 · 관광', rebuild: ['확인 전', '고쳐 짓기 · 새로 짓기 보고는 있음 · 실험 보고는 확인 전'], risk: '불 · 헐림', roof: '기와 박공', mat0: '벽돌 · 나무', plan: 'siheyuan',
    rooms: '뜰 네 쪽에 채 · 북쪽 정방이 남을 봄 · 대문은 동남 모서리가 흔함', history: [['옛 생각', '네모 집'], ['새 근거', '자리마다 웃어른 · 아랫사람 칸이 정해짐'], ['지금', '가운데 뜰 집의 보기']],
    techs: ['courtcool'], src: ['wkSiheyuan'], words: '사합원 쓰허위안 베이징 후퉁 뜰집 siheyuan courtyard', events: [] }),
  HOME({ id: 'yazdhouse', ko: '야즈드 옛 집', local: 'یزد', en: 'Courtyard houses with windcatchers in Yazd', old: '바드기르 집', u2: '가운데 뜰 집', form: '갈래 꼴', band: '마름(사막 · 건조)',
    region: '서아시아 · 북아프리카', place: '이란 야즈드 옛 도시', y: 1700, era: '남은 집 때는 여러 가지(확인 전) · 2017년 「야즈드 옛 도시」 세계유산', climate: '덥고 건조',
    remain: ['확인됨', '옛 도시에 많이 남음'], material: ['말린 벽돌', '흙'], structure: ['쌓기', '아치'], cool: '바람 탑 · 가운데 뜰 · 두꺼운 흙벽 · 땅밑 방', water: '땅밑 물길(카나트)', size: '집마다 다름',
    nowUse: '그대로 씀 · 숙소 · 관광', rebuild: ['확인 전', '고쳐 짓기는 이어짐 · 실험 보고는 확인 전'], risk: '땅 흔들림 · 흙 씻김', roof: '평지붕 · 둥근 지붕', mat0: '말린 벽돌', sec: 'windtower', plan: null,
    rooms: '가운데 뜰(물 · 나무) · 뜰 둘레 방 · 여름 방은 바람 탑 아래 · 겨울 방은 해 드는 쪽', history: [['옛 생각', '바람 탑은 굴뚝'], ['새 근거', '바람을 받고 · 빨아내고 · 더운 공기를 올려 뺌'], ['지금', '전기 없이 식히는 보기로 연구']],
    techs: ['windtower', 'courtcool', 'thickwall'], src: ['wkWindcatcher', 'wkDowlat'], words: '야즈드 바드기르 바람 탑 윈드캐처 카나트 이란 yazd badgir windcatcher', events: [[2017, null, '야즈드 옛 도시 세계유산']] }),
  HOME({ id: 'igloo', ko: '이글루', local: 'iglu', en: 'Igloo (snow house)', old: '눈 집', u2: '얼음 집', tags: ['살림 기구(사냥 길)'], band: '아주 추움(극지)',
    region: '북아메리카', place: '캐나다 가운데 북극 · 그린란드 카낙(툴레) 쪽', y: 1500, era: '때는 확인 전 · 이 두 곳에서만 집으로 씀', climate: '극지(밖 −45 °C까지)',
    remain: ['확인됨', '지금은 사냥 길 · 배우기로 지음'], material: ['눈 덩이'], structure: ['쌓기'], heat: '사람 몸 · 기름 등잔', size: '하룻밤 쉼터 ~ 겨우내 사는 집',
    nowUse: '사냥 길 쉼터 · 솜씨 잇기', rebuild: ['없음', '지금도 지어 씀(배우기 · 사냥 길)'], risk: '녹음 · 무너짐 · 숨 막힘(구멍 막힘)', roof: '둥근 눈 지붕', mat0: '눈', plan: 'igloo', sec: 'snowblock',
    rooms: '둥근 방 하나 · 문 쪽은 낮고 잠자리는 높음(찬 공기는 아래로) · 낮은 들어가는 굴', history: [['옛 생각', '이누이트는 모두 이글루에서 삶'], ['새 근거', '두 곳에서만 · 겨울 · 사냥 길에 씀'], ['지금', '흔한 오해']],
    myths: ['iglooall'], techs: ['snowblock'], src: ['wkIgloo'], words: '이글루 눈 집 이누이트 북극 igloo iglu snow house', events: [] }),
  HOME({ id: 'tulou', ko: '푸젠 토루', local: '福建土樓', en: 'Fujian tulou', old: '흙 다락집', u2: '여러 층 집', tags: ['지킴(두꺼운 벽 · 문 하나)'], form: '갈래 꼴 · 46채 세계유산', band: '덥고 습함',
    region: '동아시아', place: '중국 푸젠 남서 산골', y: 1500, era: '12 ~ 20세기(확인 전) · 2008년 세계유산(46채) · 청성루 1709년', climate: '덥고 계절풍',
    remain: ['확인됨', '많이 남고 사람이 삶'], material: ['흙(다진 흙)', '나무', '돌'], structure: ['다지기', '짜기'], cool: '두꺼운 흙벽 · 가운데 뜰', water: '안뜰 우물',
    size: '청성루 지름 62.6 m · 방 370칸 · 한때 80 집안 넘게 · 큰 것은 800명까지', nowUse: '그대로 씀 · 관광', rebuild: ['없음', '흙벽 고쳐 쌓기는 이어짐 · 실험 보고는 없음'], risk: '땅 흔들림 · 불', roof: '기와 고리 지붕',
    mat0: '다진 흙', plan: 'tulou', sec: null, builder: '집안(씨족)',
    rooms: '바깥 고리 3 ~ 5층 · 칸마다 한 집 · 1층 부엌 · 2층 곳간 · 위층 잠 · 가운데 사당', history: [['옛 생각', '둥근 성'], ['새 근거', '한 집안이 모여 사는 흙집'], ['지금', '하카 사람뿐 아니라 민남 사람도 지음']],
    techs: ['pansuk', 'thickwall'], src: ['wkTulou'], words: '토루 투러우 푸젠 하카 객가 청성루 흙 다락집 tulou hakka', events: [[2008, null, '푸젠 토루 세계유산']] }),
  HOME({ id: 'shibam', ko: '시밤', local: 'شبام', en: 'Old Walled City of Shibam', old: '「사막의 맨해튼」', u2: '여러 층 집', tags: ['지킴(성벽 도시)'], form: '낱 도시', band: '마름(사막 · 건조)',
    region: '서아시아 · 북아프리카', place: '예멘 하드라마우트', y: 1533, era: '지금 도시는 1533년 무렵부터 · 1982년 세계유산 · 2015년부터 위험 유산', climate: '덥고 건조',
    remain: ['확인됨', '탑 집이 남음 · 큰비 · 싸움으로 위험'], material: ['말린 벽돌', '흙'], structure: ['쌓기'], cool: '두꺼운 흙벽 · 좁은 골목 그늘', size: '5 ~ 11층', nowUse: '그대로 씀(위험 유산)',
    rebuild: ['없음', '흙을 다시 바르며 이어 씀 · 실험 보고는 없음'], risk: '큰비 · 흙 씻김 · 싸움', roof: '평지붕', mat0: '말린 벽돌', sec: 'shibam',
    rooms: '아래층 곳간 · 가축 · 위층 사는 칸 · 지붕을 다리로 이은 집도 있음(확인 전)', history: [['옛 생각', '높은 집은 돌 · 쇠로만'], ['새 근거', '말린 흙벽돌로 11층까지'], ['지금', '흙 높은 집의 보기 · 위험 유산']],
    techs: ['thickwall', 'plaster'], src: ['wkShibam'], words: '시밤 예멘 하드라마우트 흙벽돌 탑 집 사막의 맨해튼 shibam', events: [[1982, null, '시밤 세계유산'], [2015, null, '위험 유산']] }),
  HOME({ id: 'insula', ko: '오스티아 인술라', local: 'insula', en: 'Roman insula (Ostia)', old: '로마 공동 주택', u2: '여러 층 집', tags: ['일터(1층 가게)'], form: '갈래 꼴', band: '지중해',
    region: '유럽', place: '로마 · 오스티아', y: 150, era: '2 ~ 3세기 오스티아 것이 남음 · 아우구스투스가 높이를 70로마 자(약 20.7 m)로 막음 · 트라야누스가 60자(약 17.75 m)로 낮춤', climate: '지중해 기후',
    remain: ['확인됨', '오스티아에 아래층 · 벽이 남음'], material: ['구운 벽돌', '로마 콘크리트', '나무'], structure: ['쌓기'], heat: '화로(학설)', water: '1층 · 공동 물터', size: '4 ~ 5층(확인 전)', nowUse: '유적',
    rebuild: ['없음', '실험 다시 짓기 보고는 못 찾음'], risk: '불 · 무너짐', roof: '기와', mat0: '벽돌', sec: 'insula', restore: ['해당 없음', '갈래 꼴 · 남은 벽 위주 · 위층은 짐작'],
    rooms: '1층 가게(타베르나) · 위층 세 든 방 · 위로 갈수록 좁고 싸다는 학설', history: [['옛 생각', '로마 사람은 다 넓은 저택'], ['새 근거', '도시 사람 다수가 공동 주택'], ['지금', '높이 제한 법이 남은 보기']],
    techs: [], src: ['wkInsula'], words: '인술라 오스티아 로마 공동 주택 아파트 insula ostia', events: [] })
);

const COOL = o => Object.assign({ t1: '식힘', climate: '—', strength: '관찰됨', myths: [], links: [], events: [], plan: null }, o);
TECHS.push(
  COOL({ id: 'windtower', ko: '바람 탑', local: 'بادگیر(바드기르)', en: 'Windcatcher', old: '바람 잡이', t1: '바람길', t2: '바람 탑', region: '서아시아 · 북아프리카', place: '이란 · 페르시아만 · 이집트', y: -1300,
    era: '옛날부터(때는 확인 전) · 야즈드 돌라타바드 정원 것은 약 33.8 m로 흙 바람 탑 가운데 가장 높다고 함(1747년 정원)', solves: '전기 없이 방을 식힘',
    principle: ['바람 받는 쪽 구멍으로 바람을 끌어들임', '바람 등진 쪽은 빨아냄 · 더운 공기는 위로 빠짐', '땅밑 물길 · 물 위를 지나면 더 시원(학설 · 집마다 다름)'],
    other: '말카프(이집트) · 하늘 창', usedIn: ['yazdhouse'], cool: '바람 + 위로 빠짐 + 물',
    history: [['옛 생각', '바람 탑은 굴뚝'], ['새 근거', '바람이 없어도 더운 공기가 위로 빠지며 돎'], ['지금', '전기 없는 식힘으로 다시 연구']], src: ['wkWindcatcher', 'wkDowlat'], words: '바람 탑 바드기르 윈드캐처 말카프 windcatcher badgir', sec: 'windtower' }),
  COOL({ id: 'thickwall', ko: '두꺼운 벽 식힘', local: '열 품는 벽', en: 'Thermal mass walls', old: '—', t2: '두꺼운 벽', region: '서아시아 · 북아프리카', place: '덥고 마른 땅 곳곳', y: -3000,
    era: '흙 · 돌 집이 생긴 뒤부터', solves: '낮 더위 · 밤 추위의 차이를 줄임',
    principle: ['두꺼운 흙 · 돌이 낮 열을 품음', '안까지 열이 늦게 들어와 낮엔 덜 더움', '밤에 품은 열을 천천히 내놓음'],
    other: '작은 창 · 흰 벽 · 땅밑 방', usedIn: ['yazdhouse', 'taos', 'yaodong', 'cappadocia', 'tulou', 'shibam'], cool: '열을 늦추고 고르게 함',
    history: [['옛 생각', '두꺼운 벽은 튼튼하려고'], ['새 근거', '열을 품어 늦게 내놓음(열 질량)'], ['지금', '요즘 집 설계에서도 씀']], src: ['wkThermalMass'], words: '두꺼운 벽 열 질량 흙벽 thermal mass', sec: 'thickwall' }),
  COOL({ id: 'courtcool', ko: '가운데 뜰 식힘', local: '안뜰', en: 'Courtyard cooling', old: '—', t2: '가운데 뜰', region: '서아시아 · 북아프리카', place: '덥고 마른 땅 · 동아시아', y: -2000,
    era: '오래전부터(때는 확인 전)', solves: '그늘 · 찬 공기 · 바람을 집 안으로',
    principle: ['밤에 식은 공기가 뜰에 고임', '벽 · 처마가 그늘을 만들어 낮에도 오래 시원', '물 · 나무가 있으면 더 시원'],
    other: '바람 탑과 짝 · 대청 마루', usedIn: ['siheyuan', 'yazdhouse', 'tulou'], cool: '찬 공기 고임 · 그늘 · 물',
    history: [['옛 생각', '뜰은 마당일 뿐'], ['새 근거', '찬 공기 그릇 · 그늘 그릇'], ['지금', '물 · 나무와 함께 쓰면 더 셈']], src: ['wkWindcatcher'], words: '가운데 뜰 중정 안뜰 courtyard', sec: 'courtcool' }),
  COOL({ id: 'stilt', ko: '높은 마루', local: '고상식', en: 'Raised floor (stilts)', old: '다락 · 원두막 꼴', t1: '땅 높이기', t2: '높은 마루', region: '동남아시아', place: '동남아 · 물가 · 숲 곳곳', y: -3000,
    era: '선사부터(때는 확인 전)', solves: '큰물 · 땅 짐승 · 습기를 피함',
    principle: ['기둥 위에 바닥을 띄움', '큰물 · 땅 짐승이 바닥까지 오지 못함', '바닥 밑으로 바람이 지나감(흔히 드는 까닭)'],
    other: '언 땅 위 집(얼음을 녹이지 않으려고)', usedIn: ['tongkonan'], cool: '바닥 밑 바람',
    history: [['옛 생각', '물 위라서 띄움'], ['새 근거', '마른 땅에서도 짐승 · 지킴 · 바람 때문에 띄움'], ['지금', '까닭은 땅마다 다름']], src: ['wkStilt'], words: '높은 마루 고상식 기둥 집 원두막 stilt house', sec: 'stilt' }),
  COOL({ id: 'snowblock', ko: '눈 덩이 쌓기', local: 'iglu', en: 'Snow-block dome', old: '—', t1: '쌓기', t2: '눈 덩이', region: '북아메리카', place: '캐나다 가운데 북극 · 그린란드', y: 1500,
    era: '때는 확인 전', solves: '얼음 땅에서 나무 없이 바람 막는 집',
    principle: ['굳은 눈을 덩이로 잘라냄', '비스듬히 감아 올리며 안으로 기울여 쌓음', '틈을 눈으로 메우고 몸 · 등잔 열로 안을 데움(안 약 −7 ~ 16 °C)'],
    other: '고래뼈 · 가죽 집에 눈을 덮어 막기(다른 곳)', usedIn: ['igloo'], heat: '사람 몸 · 등잔',
    history: [['옛 생각', '이누이트 모두의 집'], ['새 근거', '두 곳 · 겨울 · 사냥 길'], ['지금', '흔한 오해 — 오해 표 참고']], src: ['wkIgloo'], words: '눈 덩이 이글루 눈 집 snow block', sec: 'snowblock' }),
  COOL({ id: 'khana', ko: '접는 격자 벽', local: 'хана(하나)', en: 'Folding lattice wall (khana)', old: '—', t1: '짜기', t2: '접는 격자 벽', region: '동아시아', place: '몽골 · 중앙아시아 초원', y: -500,
    era: '때는 확인 전', solves: '옮겨 다니며 빨리 세우고 거두는 집',
    principle: ['나무 살을 X 꼴로 엮어 접었다 폈다 함', '펴서 둥글게 세우고 서까래(우니)를 천창 고리(토오노)에 꽂음', '펠트 · 천을 덮고 줄로 묶음 — 30분 ~ 3시간'],
    other: '튀르크 유르트 · 키르기스 보즈위', usedIn: ['ger'],
    history: [['옛 생각', '천막은 엉성함'], ['새 근거', '짜임이 굳어 바람 · 눈을 견딤'], ['지금', '숙소 · 관광으로도 널리 씀']], src: ['ichGer', 'wkYurt'], words: '접는 격자 벽 하나 우니 토오노 게르 짜임 khana', sec: 'khana' }),
  { id: 'corbel', ko: '내어쌓기', local: '들여쌓기 · 내물림', en: 'Corbelling', old: '—', t1: '쌓기', t2: '내어쌓기', region: '유럽', place: '트룰리 · 미케네 · 뉴그레인지 등', y: -3200,
    era: '신석기부터', climate: '—', strength: '관찰됨', solves: '아치 없이 돌로 지붕을 덮음',
    principle: ['돌을 한 단씩 안으로 조금 내밀어 쌓음', '무게가 바깥 벽으로 실려 내려감', '꼭대기를 돌 하나로 막음'],
    other: '참 아치 · 둥근 지붕(돔)', usedIn: ['trulli', 'newgrange'], myths: [], links: [],
    history: [['옛 생각', '아치를 몰라서 씀'], ['새 근거', '틀(거푸집) 없이 쌓을 수 있는 솜씨'], ['지금', '돌 · 눈 덩이 쌓기와 견줌']], src: ['wkTrullo', 'wkNewgrange'], words: '내어쌓기 내물림 들여쌓기 코벨 corbel', events: [], plan: null, sec: 'trullo' }
);

COMPARE.push(
  { k: '바람 탑', id: 'windtower', at: '(식힘) 바람을 끌어 방 · 땅밑 방으로', fuel: '—', keep: '—', fire: '—', where: '이란 · 페르시아만', band: '덥고 마름' },
  { k: '두꺼운 벽', id: 'thickwall', at: '(식힘) 벽이 열을 늦춤', fuel: '—', keep: '김(낮 열을 밤까지 품음)', fire: '—', where: '덥고 마른 땅 곳곳', band: '낮밤 차이 큰 땅' },
  { k: '가운데 뜰', id: 'courtcool', at: '(식힘) 찬 공기 고임 · 그늘', fuel: '—', keep: '—', fire: '—', where: '서아시아 · 동아시아', band: '덥고 마름 · 대륙' },
  { k: '높은 마루', id: 'stilt', at: '(식힘) 바닥 밑 바람', fuel: '—', keep: '—', fire: '—', where: '동남아 · 물가', band: '덥고 습함' }
);

/* 재료 × 기후 판 — 함께 나타남만 셈(까닭 말 없음) */
const MAT_CLASS = [['말린 벽돌', /말린 벽돌|어도비|흙벽돌/], ['구운 벽돌', /구운 벽돌|^벽돌|기와|타일/], ['흙 · 다진 흙', /흙|황토|판축|라테라이트/], ['나무', /나무|대나무/],
  ['돌', /돌|대리석|사암|석회암|화강암|바위|응회암/], ['얼음 · 눈', /얼음|눈 덩이/], ['털 · 천', /털|펠트|천$|천\)/], ['갈대 · 짚 · 풀', /갈대|짚|억새|풀/]];
const CLIM_BANDS = [['아주 추움(극지)', /극지|북극/], ['높은 땅', /높은 땅|해발/], ['덥고 습함', /열대|습한|덥고 계절풍/], ['마름(사막 · 건조)', /건조|사막|마른/], ['지중해', /지중해/], ['서늘 · 추움', /서늘|추운|긴 겨울|대륙|눈이 많은/], ['온대', /온대|계절풍/]];
const bandOf = e => e.band || (CLIM_BANDS.find(([, r]) => r.test(e.climate || '')) || ['모름'])[0];
const matsOf = e => MAT_CLASS.filter(([, r]) => (e.material || []).some(m => r.test(m))).map(([k]) => k);

const MORE_PROMPT6 = {
  amsa: 'a Neolithic pit-house village on a river bank in Korea, about 6000 years ago: round pit houses dug half into the ground with conical roofs of reeds and grass (roof shape uncertain), smoke from a central hole, no people',
  cappadocia: 'rock-cut houses and chapels carved into soft volcanic tuff cones (fairy chimneys) in Cappadocia, small doorways and windows, pigeon holes, dry valley, no people',
  yaodong: 'a sunken-courtyard cave dwelling on the Chinese Loess Plateau: a square pit dug into yellow loess with arched cave rooms opening onto it, wooden lattice doors, fields on the ground above, no people',
  ger: 'a Mongol ger on the open steppe: round white felt tent with a wooden lattice wall, roof poles meeting at a crown ring, small painted wooden door, stove pipe, no people',
  blacktent: 'a Bedouin black tent of woven goat hair in the desert: long low tent on wooden poles held by ropes, side walls rolled up, a woven curtain dividing the inside, no people',
  gassho: 'gassho-zukuri farmhouses in a snowy mountain village in Japan: very steep thatched roofs with several attic floors, rice fields, no people',
  taos: 'Taos Pueblo: multi-storey adobe buildings stepped back in terraces, wooden ladders between roofs, round wooden beams (vigas) sticking out, mountains behind, no people',
  trulli: 'trulli of Alberobello: whitewashed dry-stone houses with conical grey stone roofs, narrow lane, no people',
  tongkonan: 'Toraja tongkonan houses in Sulawesi: wooden houses raised on posts with huge saddle-shaped boat-like roofs sweeping up at both ends, carved and painted wall panels, rice barns in a row, no people',
  uros: 'the floating reed islands of the Uros on Lake Titicaca: islands made of layered totora reeds with small reed houses and a reed boat, high-altitude blue lake, no people',
  siheyuan: 'a Beijing siheyuan courtyard house from above: grey brick and tile buildings on four sides of a square courtyard with a tree, entrance gate at the south-east corner, hutong lane outside, no people',
  yazdhouse: 'a traditional courtyard house in Yazd, Iran: mud-brick walls, a central courtyard with a long pool and trees, a tall rectangular windcatcher tower with vertical slots, no people',
  igloo: 'an Inuit snow-block igloo on sea ice in the Central Canadian Arctic: dome of spiralling snow blocks, a low entrance tunnel, winter twilight, no people',
  tulou: 'a round Fujian tulou: a huge circular rammed-earth building with a tiled ring roof, small high windows, a single gate, an inner ring and courtyard visible from above, green hills, no people',
  shibam: 'the mud-brick tower houses of Shibam, Yemen: tall closely packed 5 to 11 storey earthen towers inside a city wall on a desert plain, white-washed tops, no people',
  insula: 'a Roman insula apartment block at Ostia in the 2nd century: four to five storeys of brick with balconies, shops with wide openings on the ground floor, a paved street, no people',
  windtower: 'a cross-section diagram of a windcatcher: wind entering the tower, flowing down into a room and over a water channel, warm air rising out, simple labels, no people',
  thickwall: 'a cross-section diagram of a thick earth wall in a hot dry climate: daytime sun heating the outside, heat slowly moving through the wall, released at night, no people',
  courtcool: 'a cross-section diagram of a courtyard house: cool night air pooling in a shaded courtyard with water and a tree, warm air rising out by day, no people',
  stilt: 'a cross-section diagram of a stilt house: living floor raised on posts above wet ground, air flowing beneath, no people',
  snowblock: 'a diagram of building a snow-block dome: snow blocks laid in a rising spiral, leaning inward, a low entrance tunnel, no people',
  khana: 'a diagram of a ger frame: folding wooden lattice wall opened into a circle, roof poles running up to a wooden crown ring, no people',
  corbel: 'a cross-section diagram of corbelling: stone courses stepping inward one by one to close a conical roof without an arch, no people'
};

SUBST.push(
  { k: '접어 옮기는 둥근 천막', v: ['게르(몽골)', '유르트(튀르크 · 중앙아시아)', '파오(이웃 땅 말)'] },
  { k: '바람 받는 탑', v: ['바람 탑 · 바드기르(이란)', '말카프(이집트)', '바르질(페르시아만)'] },
  { k: '가운데 뜰 집', v: ['사합원 · 쓰허위안(베이징)', '야즈드 옛 집(이란)', '아트리움 집(로마)', 'ㅁ자 집(한반도)'] },
  { k: '여럿이 사는 높은 집', v: ['인술라(로마)', '토루(푸젠)', '시밤 탑 집(예멘)', '아파트 · 공동 주택(지금)'] },
  { k: '땅을 파서 만든 집', v: ['움집(한반도 · 신석기)', '야오둥(황토 고원)', '카파도키아 바위 집(아나톨리아)'] }
);
