/* ───────── 22판 — 울산 두 성 · 옛 글 빈칸(북한산성 · 낙안 · 화성) · 영문 이름 ───────── */
Object.assign(SRC, {
  itkcEonyang: ITKC17('ITKC_BT_B001A_0240_010_0060', '『신증동국여지승람』 23권 언양현'),
  itkcUlsan: ITKC17('ITKC_BT_B001A_0230_010_0010', '『신증동국여지승람』 22권 울산군'),
  itkcNagan: ITKC17('ITKC_BT_B001A_0410_010_0020', '『신증동국여지승람』 40권 낙안군'),
  sillokJiriUlsan: SILLOK19('kda_40006001_003', '『세종실록』 지리지 경상도 경주부 울산군'),
  sillokSj37b: SILLOK19('ksa_13710019_001', '『숙종실록』 50권 숙종 37년 10월 19일 — 북한성 쌓는 일을 마침'),
  sillokJj18: SILLOK19('kva_11801015_001', '『정조실록』 39권 정조 18년 1월 15일 — 수원성 쌓기 지침'),
  sillokJj20: SILLOK19('kva_12011009_002', '『정조실록』 45권 정조 20년 11월 9일 — 『화성성역의궤』 완성'),
  icomos817: { t: 'ICOMOS 평가 문서 No 817 — Hwasong (Korea), 1997', u: 'https://whc.unesco.org/archive/advisory_body_evaluation/817.pdf', c: '세계유산 등재 공식 평가 문서 · 쪽 그림을 읽음', tier: '1차', got: '2026-12-17' },
  pHwaseong20: PAPER19('백종철 「수원 화성 미복원 수(水) 공간의 전통조경 조성방법 연구」, 『한국전통조경학회지』 38(1), 2020', 'https://koreascience.kr/article/JAKO202015358668105.page'),
  khs22Eonyang: { t: '국가유산청 국가유산 검색 열린 목록 — 울주 언양읍성', u: 'https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1=' + encodeURIComponent('언양읍성'), c: '공식 지정 등록 자료 · 「해제 N」 = 지정이 이어짐', tier: '1차', got: '2026-12-17' },
  khs22Byeongyeong: { t: '국가유산청 국가유산 검색 열린 목록 — 울산 경상좌도병영성', u: 'https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1=' + encodeURIComponent('병영성'), c: '공식 지정 등록 자료 · 「해제 N」 = 지정이 이어짐', tier: '1차', got: '2026-12-17' },
  khsDtEonyang: { t: '국가유산청 상세 설명 — 울주 언양읍성', u: 'https://www.khs.go.kr/cha/SearchKindOpenapiDt.do?ccbaKdcd=13&ccbaAsno=0001530000000&ccbaCtcd=26', c: '기관 설명 글', tier: '2차', got: '2026-12-17' },
  khsDtByeongyeong: { t: '국가유산청 상세 설명 — 울산 경상좌도병영성', u: 'https://www.khs.go.kr/cha/SearchKindOpenapiDt.do?ccbaKdcd=13&ccbaAsno=0003200000000&ccbaCtcd=26', c: '기관 설명 글', tier: '2차', got: '2026-12-17' },
  ekEonyang: EK17('E0036174', '울주 언양읍성'),
  ekByeongyeong: EK17('E0040472', '울산 경상좌도병영성'),
  khsEnSearch: { t: '국가유산청 영문 누리집 검색', u: 'https://english.khs.go.kr/chaen/search/selectGeneralSearchDetail.do?mn=EN_02_02&sCcebKdcd=13&ccebAsno=0001530000000&sCcebCtcd=26', c: '영문 이름 · 기관 설명', tier: '2차', got: '2026-12-17' }
});
BUILDINGS.push(
  K17({ id: 'eonyang', ko: '울주 언양읍성', local: '蔚州 彦陽邑城', en: 'Eonyangeupseong Walled Town, Ulju', old: '언양읍성', u1: '지킴 성곽', u2: '읍성', tags: ['다스림(고을 관아)'],
    place: '울산 울주군 언양읍', y: 1500, era: '처음엔 흙성(옛 지리지) · 1500년(홍치 경신년) 돌로 다시 쌓음(옛 지리지) · 1390년 흙성이라는 말은 백과뿐 · 임진왜란 뒤 고쳐 쌓은 해는 1612년(백과)과 1617년(국가유산청)으로 갈림',
    remain: ['확인됨', '성벽 일부 · 큰 돌이 띄엄띄엄 남음 · 동북 성벽과 남문은 다시 세움'], restore: ['다시 지음', '1996 ~ 1997년 동북 성벽 185 m · 2013 ~ 2014년 남문(영화루)(백과)'], material: ['돌', '흙'], structure: ['쌓기'],
    size: '옛 지리지: 흙성 둘레 1,498자 → 돌성 둘레 3,064자 · 지금 둘레는 국가유산청 약 1,000 m · 백과 1,726 m로 갈림 · 남은 가장 높은 곳 약 4.5 m(백과)', builder: '현감 이담룡(1500 · 기관 설명)', rooms: '네모난 평지성 · 문 넷(옹성) · 치 12 · 해자 · 우물 넷', mat0: '돌', sec: 'wall', risk: '—',
    history: [['옛 생각', '산성이 많은 땅에 드문 평지 네모 성'], ['새 근거', '옛 지리지가 흙성 → 돌성 순서와 둘레를 적음'], ['지금', '둘레 값이 기관 · 백과마다 달라 둘 다 적음']],
    more: { '왜 이 꼴': '들판 가운데 고을을 두르니 네모난 평지성(기관 설명 · 2차)' },
    techs: ['seokchuk', 'ongseong', 'chi', 'moat'], src: ['itkcEonyang', 'khs22Eonyang', 'khsDtEonyang', 'ekEonyang', 'khsEnSearch'], words: '언양읍성 울주 언양 읍성 평지성 eonyang', events: [[1500, null, '언양읍성 돌로 다시 쌓음']],
    proof: [
      { k: 'remain', s: 'khs22Eonyang', p: '국가유산청 열린 목록', q: 'ccmaName=사적 · ccbaMnm1=울주 언양읍성 · ccbaAsno=0001530000000 · ccbaCncl=N', n: '지정이 풀리지 않음(해제 N)' },
      { k: 'era', s: 'itkcEonyang', p: '『신증동국여지승람』 언양현 성곽 조', q: '홍치(弘治) 경신년에 돌로 다시 쌓았으며, 둘레는 3천 64자,', n: '1500년 돌로 다시 쌓음' }] }),
  K17({ id: 'byeongyeong', ko: '울산 경상좌도병영성', local: '蔚山 慶尙左道兵營城', en: 'Military Headquarters of East Gyeongsang-do Province, Ulsan', old: '좌병영 · 병영성', u1: '지킴 성곽', u2: '산성', tags: ['다스림(군 본영)'],
    place: '울산 중구 서동 · 동동', y: 1417, era: '1415년(을미) 경상좌도 병마절도사 영을 울산으로 옮김(세종실록 지리지) · 1417년 돌로 쌓음(기관 설명 · 백과) · 1985년 처음 발굴',
    remain: ['확인됨', '성벽 일부 · 문 터 · 해자 터가 발굴로 드러남'], restore: ['일부', '2010년 뒤 정비 계획 · 문 터 발굴(백과)'], material: ['돌'], structure: ['쌓기'],
    size: '옛 기록 둘레 3,723척(약 1.2 km · 옛 지리지 · 기관 설명) · 남은 성벽 조사 길이 2,120 m(백과) — 재는 법이 달라 둘 다 적음', builder: '경상좌도 병마절도사 영', rooms: '골짜기를 두른 타원 포곡식 · 문 넷(옹성) · 적대 · 해자', mat0: '돌', sec: 'wall', plan: 'pogok', risk: '—',
    history: [['옛 생각', '1417년에 처음 생긴 병영'], ['새 근거', '세종실록 지리지는 병영을 옮긴 해를 을미(1415)로 적음'], ['지금', '1415 옮김(1차) · 1417 돌성(2차)을 나란히 둠']],
    more: {},
    techs: ['seokchuk', 'pogok', 'ongseong', 'moat'], src: ['sillokJiriUlsan', 'itkcUlsan', 'khs22Byeongyeong', 'khsDtByeongyeong', 'ekByeongyeong'], words: '병영성 좌병영 울산 경상좌도 byeongyeong', events: [[1415, null, '경상좌도 병영을 울산으로 옮김'], [1985, null, '경상좌도병영성 첫 발굴']],
    proof: [
      { k: 'remain', s: 'khs22Byeongyeong', p: '국가유산청 열린 목록', q: 'ccmaName=사적 · ccbaMnm1=울산 경상좌도병영성 · ccbaAsno=0003200000000 · ccbaCncl=N', n: '지정이 풀리지 않음(해제 N)' },
      { k: 'era', s: 'sillokJiriUlsan', p: '『세종실록』 지리지 울산군', q: '乙未, 移左道兵馬都節制使營于郡北巨麽谷。', n: '1415년 병영을 옮김' },
      { k: 'size', s: 'itkcUlsan', p: '『신증동국여지승람』 울산군 관방 조', q: '석성(石城)으로 둘레가 3천 7백 23척이요, 높이가 12척인데,', n: '16세기 기록' }] })
);
REF_NAMES['지킴 성곽'].push('울주 언양읍성', '울산 경상좌도병영성');
/* 옛 글 빈칸 채움 */
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  const P = (id, k, s, q, n) => { const b = by(id); if (!b) return; if (!b.src.includes(s)) b.src.push(s); (b.proof = b.proof || []).push({ k, s, p: SRC[s].t, q, n }); };
  P('bukhansan', 'era', 'sillokSj37b', '北漢城役, 始自四月初三日, 至是訖', '1711년 4월 3일 시작 · 10월 19일 마침');
  P('naganeup', 'era', 'itkcNagan', '김빈길(金贇吉)이 부민(部民)들을 거느리고 토성(土城)을 쌓았고', '김빈길 흙성 · 해(1397)는 이 글에 없음');
  P('hwaseong', 'era', 'icomos817', 'Building was completed between January 1794 and September 1796', '1794년 1월 ~ 1796년 9월');
  P('hwaseong', 'era', 'sillokJj18', '城役之大綱領如此', '1794년 정월 성 쌓기 지침');
  P('hwaseong', 'cost', 'sillokJj20', '城役所費, 幾近八十萬', '그때 돈 80만 냥 가까이(의궤 완성 기사)');
  P('hwaseong', 'restore', 'pHwaseong20', '1975년 수원성 복원 정화사업을 통해 현재의 모습으로 복원되었다.', '1975년 복원 정화사업');
  const hw = by('hwaseong');
  if (hw) hw.era = hw.era.replace('1975~1979년 무렵 의궤 기록을 바탕으로 고쳐 쌓음(복원 해는 자료마다 다름 · 확인 전)', '1975년 복원 정화사업(논문 초록)으로 지금 모습 · 「1975~1979년」은 2차 · 유네스코 평가 문서는 「1964년부터 복원」으로 적음');
  if (typeof FALL9 !== 'undefined' && FALL9.hwaseong) FALL9.hwaseong[2] = '전쟁 때 일부 부서져 1975년 복원 정화사업으로 다시 쌓음(1964년부터 손봄 · 유네스코 평가 문서)';
  const nb = by('naganeup'); if (nb) nb.era = nb.era.replace('1394~1397년 무렵 흙으로 쌓음(김빈길)', '김빈길이 흙으로 쌓음(옛 지리지 · 해 1397년 무렵은 2차)');
  const en = { ganghyang: 'Daeseongjeon Shrine of Gangneunghyanggyo Local Confucian School', jukseoru: 'Jukseoru Pavilion, Samcheok(국보 영문 쪽 없음 · 명승 이름은 Jukseoru Pavilion and Osipcheon Stream, Samcheok)', dongnae: 'Dongnae Eupseong Fortress Site, Busan(영문 공식 이름 찾지 못함 · 시도기념물)' };
  Object.entries(en).forEach(([id, v]) => { const b = by(id); if (b) { b.en = v; if (!b.src.includes('khsEnSearch')) b.src.push('khsEnSearch'); } });
})();
const MORE_PROMPT22 = {};
