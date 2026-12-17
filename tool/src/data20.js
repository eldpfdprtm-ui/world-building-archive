/* ───────── 20판 — 남은 「확인 전」을 1차로(유네스코 구성 요소 · 국가유산청 열린 목록 · 나라별 공공 목록) ───────── */
const WHS_PART20 = [
  ['daisen', 1593, '1593bis-002', 'Nintoku-tenno-ryo Kofun, Chayama Kofun and Daianjiyama Kofun'],
  ['palmanova', 1533, '1533-003', 'City Fortress of Palmanova']
];
const WHS_DESC20 = [
  ['seonjuk', 1278, 'Sonjuk Bridge (where Jong Mong Ju was assassinated) and Phyochung Monuments']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  WHS_PART20.forEach(([id, n, ref, q]) => { const b = by(id), k = 'whc' + n; if (!b || !SRC[k]) return; if (!b.src.includes(k)) b.src.push(k); (b.proof = b.proof || []).push({ k: 'remain', s: k, p: 'UNESCO 세계유산 구성 요소 목록(data.unesco.org whc001 components_list)', q, n: '구성 요소 ' + ref }); });
  WHS_DESC20.forEach(([id, n, q]) => { const b = by(id), k = 'whc' + n; if (!b || !SRC[k]) return; (b.proof = b.proof || []).push({ k: 'remain', s: k, p: 'UNESCO 세계유산 목록 자료의 소개 글', q, n: '등재 유산을 이루는 것으로 적힘' }); });
})();
/* 국가유산청 열린 목록 — 원본 XML 글자를 두 번 읽어 맞은 것만(2026-12-17) */
const KHS20 = [
  ['gyeongbok', '경복궁', '사적', '경복궁', '0001170000000'],
  ['uirimji', '의림지', '명승', '제천 의림지와 제림', '0000200000000'],
  ['bannam', '반남', '사적', '나주 반남 고분군', '0005130000000'],
  ['cheonghae', '청해진', '사적', '완도 청해진 유적', '0003080000000'],
  ['dongnae', '동래읍성', '시도기념물', '동래읍성지', '0000050000000'],
  ['ganghyang', '강릉향교', '보물', '강릉향교 대성전', '0002140000000'],
  ['geumseong', '금성관', '보물', '나주 금성관', '0020370000000'],
  ['gyeonggijeon', '경기전', '사적', '전주 경기전', '0003390000000'],
  ['hwanhae', '환해장성', '시도기념물', '곤을동환해장성', '0000490000100', '구간 열 곳이 따로 지정 · 그 가운데 한 곳'],
  ['imyeong', '임영관', '국보', '강릉 임영관 삼문', '0000510000000'],
  ['jinjuseong', '진주성', '사적', '진주성', '0001180000000'],
  ['jukseoru', '죽서루', '국보', '삼척 죽서루', '0003430000000'],
  ['mannyeon', '만년교', '보물', '창녕 영산 만년교', '0005640000000'],
  ['samseong', '삼성혈', '사적', '제주 삼성혈', '0001340000000'],
  ['tappyeong', '탑평리', '국보', '충주 탑평리 칠층석탑', '0000060000000'],
  ['yeongnamnu', '영남루', '국보', '밀양 영남루', '0003440000000'],
  ['gameunsa', '감은사', '사적', '경주 감은사지', '0000310000000'],
  ['gangjin', '청자 요지', '사적', '강진 고려청자 요지', '0000680000000'],
  ['sungkyunkwan', '문묘', '사적', '서울 문묘와 성균관', '0001430000000']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  KHS20.forEach(([id, term, kind, name, no, note]) => {
    const b = by(id); if (!b) return;
    const k = 'khs20_' + id;
    SRC[k] = { t: `국가유산청 국가유산 검색 열린 목록 — ${name}`, u: `https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1=${encodeURIComponent(term)}`, c: '공식 지정 등록 자료(종목 · 지정 번호 · 해제 여부) · 「해제 N」 = 지정이 이어짐', tier: '1차', got: '2026-12-17' };
    if (!b.src.includes(k)) b.src.push(k);
    (b.proof = b.proof || []).push({ k: 'remain', s: k, p: SRC[k].t, q: `ccmaName=${kind} · ccbaMnm1=${name} · ccbaAsno=${no} · ccbaCncl=N`, n: note || '지정이 풀리지 않음(해제 N)' });
  });
  /* 「확인 전」이던 셋 — 1차 지정 목록이 생겨 남아 있음 확인됨으로(남은 것은 설명 그대로: 터 · 가마터 · 다시 지은 건물) */
  ['gangjin', 'gameunsa', 'sungkyunkwan'].forEach(id => { const b = by(id); if (b && b.remain[0] === '확인 전') b.remain = ['확인됨', b.remain[1]]; });
})();
const MORE_PROMPT20 = {};
