/* ───────── 19판 — 한반도 건물 1차 근거(국가유산청 지정 목록 · 실록 · 삼국사기 · 논문) ───────── */
const KHS19 = (term, t) => ({ t: `국가유산청 국가유산 검색 열린 목록 — ${t}`, u: `https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1=${encodeURIComponent(term)}`, c: '공식 지정 등록 자료(종목 · 지정 번호 · 해제 여부) · 「해제 N」 = 지정이 이어짐', tier: '1차', got: '2026-12-17' });
const SILLOK19 = (id, t) => ({ t, u: `https://sillok.history.go.kr/id/${id}`, c: '옛 글 · 조선왕조실록(국사편찬위원회)', tier: '1차', got: '2026-12-17' });
const PAPER19 = (t, u) => ({ t, u, c: '논문 초록 · 초록 글만 따옴', tier: '1차', got: '2026-12-17' });
Object.assign(SRC, {
  khsSeoulwall: KHS19('한양도성', '서울 한양도성'),
  khsSungnyemun: KHS19('숭례문', '서울 숭례문'),
  khsNagan: KHS19('읍성', '순천 낙안읍성'),
  khsHaemi: KHS19('읍성', '서산 해미읍성'),
  khsGochang: KHS19('읍성', '고창읍성'),
  khsPungnap: KHS19('토성', '서울 풍납동 토성'),
  khsMongchon: KHS19('토성', '서울 몽촌토성'),
  khsBongsu: KHS19('봉수대', '목멱산봉수대터'),
  khsBukhan: KHS19('북한산성', '북한산성'),
  khsSamnyeon: KHS19('삼년산성', '보은 삼년산성'),
  khsPalsang: KHS19('팔상전', '보은 법주사 팔상전'),
  khsSeokchon: KHS19('석촌동', '서울 석촌동 고분군'),
  khsAmsa: KHS19('암사동', '서울 암사동 유적'),
  khsJejumok: KHS19('제주목', '제주목 관아'),
  khsHwaseonghg: KHS19('화성행궁', '수원 화성행궁'),
  khsDongnimmun: KHS19('독립문', '서울 독립문'),
  khsByeokgol: KHS19('벽골제', '김제 벽골제'),
  khsNongdari: KHS19('농다리', '진천 농다리'),
  khsSeokbinggo: KHS19('석빙고', '경주 석빙고'),
  sillokT4: SILLOK19('kaa_10410007_002', '『태조실록』 8권 태조 4년 10월 7일 — 새 궁궐 전각 이름을 짓게 함'),
  sillokT5: SILLOK19('kaa_10501009_001', '『태조실록』 9권 태조 5년 1월 9일 — 처음 도성을 쌓음'),
  sillokT7: SILLOK19('kaa_10702008_001', '『태조실록』 13권 태조 7년 2월 8일 — 도성 남문이 이루어짐'),
  sillokS6: SILLOK19('kda_10609004_002', '『세종실록』 25권 세종 6년 9월 4일 — 낙안군 토성을 넓혀 쌓게 함'),
  sillokSj37: SILLOK19('ksa_13705016_001', '『숙종실록』 숙종 37년 5월 16일 — 북한산 쌓는 일을 논함'),
  dbhSamnyeon: { t: '국사편찬위원회 한국사데이터베이스 『삼국사기』 — 삼년산성을 쌓다(470년)', u: 'https://db.history.go.kr/id/sg_003r_0050_0180', c: '옛 글 · 국역', tier: '1차', got: '2026-12-17' },
  wsSamguk2: { t: '『삼국사기』 권2 신라본기 흘해이사금(위키문헌에 옮겨 적힌 한문)', u: 'https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%8F%B2%E8%A8%98/%E5%8D%B702', c: '옛 글이나 실은 곳이 위키 · 공공 원문 대조 전', tier: '2차', got: '2026-12-17' },
  pPungnap12: PAPER19('서민석 외 「풍납토성 성벽 토양의 성분 특성 연구」, 『헤리티지:역사와 과학』 45(4), 2012', 'https://koreascience.kr/article/JAKO201265251815070.page'),
  pMongchon20: PAPER19('이혁희 「몽촌토성 북문지 일원 삼국시대 문화층의 최신 조사 성과」, 『고고학』 19(3), 2020', 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002661103'),
  pSeokchon21: PAPER19('유지아 외 「XRD와 FT-IR을 이용한 백제시대 옛사람 뼈의 화장 온도 추정」, 『헤리티지:역사와 과학』 54(3), 2021', 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002757597'),
  pAmsa23: PAPER19('이화종 「서울 암사동 유적의 세계유산적 가치 검토」, 『한국신석기연구』 45, 2023', 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART002980410')
});
/* [id, src, 종목, 지정 이름, 지정 번호] — 원본 XML 글자 그대로(2026-12-17 두 번 대조) · 경복궁(503 응답) · 의림지(다시 찾으니 0건)는 다시 대조 못 해 뺌 */
const KHS_APPLY19 = [
  ['seoulwall', 'khsSeoulwall', '사적', '서울 한양도성', '0000100000000'],
  ['sungnyemun', 'khsSungnyemun', '국보', '서울 숭례문', '0000010000000'],
  ['naganeup', 'khsNagan', '사적', '순천 낙안읍성', '0003020000000'],
  ['haemi', 'khsHaemi', '사적', '서산 해미읍성', '0001160000000'],
  ['gochang', 'khsGochang', '사적', '고창읍성', '0001450000000'],
  ['pungnap', 'khsPungnap', '사적', '서울 풍납동 토성', '0000110000000'],
  ['mongchon', 'khsMongchon', '사적', '서울 몽촌토성', '0002970000000'],
  ['bongsudae', 'khsBongsu', '시도기념물', '목멱산봉수대터', '0000140000000'],
  ['bukhansan', 'khsBukhan', '사적', '북한산성', '0001620000000'],
  ['samnyeon', 'khsSamnyeon', '사적', '보은 삼년산성', '0002350000000'],
  ['palsangjeon', 'khsPalsang', '국보', '보은 법주사 팔상전', '0000550000000'],
  ['seokchon', 'khsSeokchon', '사적', '서울 석촌동 고분군', '0002430000000'],
  ['amsa', 'khsAmsa', '사적', '서울 암사동 유적', '0002670000000'],
  ['jejumok', 'khsJejumok', '사적', '제주목 관아', '0003800000000'],
  ['hwaseonghg', 'khsHwaseonghg', '사적', '수원 화성행궁', '0004780000000'],
  ['dongnimmun', 'khsDongnimmun', '사적', '서울 독립문', '0000320000000'],
  ['byeokgol', 'khsByeokgol', '사적', '김제 벽골제', '0001110000000'],
  ['nongdari', 'khsNongdari', '시도유형문화유산', '진천 농다리', '0000280000000'],
  ['seokbinggo', 'khsSeokbinggo', '보물', '경주 석빙고', '0000660000000']
];
/* [id, k, src, 따옴, 덧말] */
const QUOTE19 = [
  ['gyeongbok', 'era', 'sillokT4', '新宮曰景福', '1395년 새 궁궐에 이름을 붙임'],
  ['gangnyeong', 'era', 'sillokT4', '新宮曰景福, 燕寢曰康寧殿,', '1395년 이름 붙임 · 지금 건물은 다시 지은 것'],
  ['seoulwall', 'era', 'sillokT5', '민정(民丁) 11만 8천 70여 명을 징발하여 처음으로 도성을 쌓게 했다.', '1396년 쌓기 시작'],
  ['sungnyemun', 'era', 'sillokT7', '都城南門成, 上往觀之。', '1398년 남문이 이루어짐'],
  ['naganeup', 'era', 'sillokS6', '道內樂安郡土城低微, 萬有倭變, 難以保守。', '1424년 토성을 넓혀 쌓기 허락 · 처음 쌓은 해의 1차는 못 찾음'],
  ['bukhansan', 'era', 'sillokSj37', '제일 먼저 북한 산성(北漢山城)을 쌓는 역사(役事)의 온당치 않음을 진달하고', '1711년 쌓는 일이 벌어지고 있었음까지만 받침'],
  ['samnyeon', 'era', 'dbhSamnyeon', '삼년(三年)이라는 것은 공사를 시작한 지 3년 만에 완공하였기 때문에 그렇게 이름붙인 것이다.', '470년 기사 · 이름의 뜻'],
  ['byeokgol', 'era', 'wsSamguk2', '二十一年，始開碧骨池，岸長一千八百步。', '330년으로 적힘 · 이 해가 맞는지는 학계가 갈림'],
  ['pungnap', 'remain', 'pPungnap12', '본 연구에서는 풍납토성 동성벽 내부토양을 대상으로 색도색차계, XRD, 입도분석기 등을 이용하여', '2012년 성벽 흙 조사'],
  ['mongchon', 'remain', 'pMongchon20', '한성백제박물관은 개관 이듬해인 2013년 11월부터 서울 몽촌토성(사적 제297호)에 대한 연차발굴조사를 진행하고 있다.', '2013년부터 해마다 발굴'],
  ['seokchon', 'remain', 'pSeokchon21', '한성백제박물관이 발굴조사를 실시한 서울 석촌동 고분군에서는 대규모 연접식 적석총이 발견되었고', '발굴로 드러난 돌무지무덤'],
  ['amsa', 'remain', 'pAmsa23', '1925년 을축년 대홍수로 확인된 암사동 유적은 한반도의 대표적인 신석기시대 유적으로', '1925년 큰물에 드러남']
];
(() => {
  const by = id => BUILDINGS.find(b => b.id === id);
  const addSrc = (b, s) => { if (!b.src.includes(s)) b.src.push(s); };
  KHS_APPLY19.forEach(([id, s, kind, name, no]) => {
    const b = by(id); if (!b) return; addSrc(b, s);
    (b.proof = b.proof || []).push({ k: 'remain', s, p: SRC[s].t, q: `ccmaName=${kind} · ccbaMnm1=${name} · ccbaAsno=${no} · ccbaCncl=N`, n: '지정이 풀리지 않음(해제 N)' });
  });
  QUOTE19.forEach(([id, k, s, q, n]) => { const b = by(id); if (!b) return; addSrc(b, s); (b.proof = b.proof || []).push({ k, s, p: SRC[s].t, q, n }); });
  const pb = by('pubbath');
  if (pb) pb.era = pb.era.replace('1921년 무렵 평양 부가 직접 연 공중목욕탕을 첫 곳으로 꼽음', '평양 부가 직접 연 공중목욕탕을 첫 곳으로 꼽음 · 연 해는 1921년 설과 1924년 설이 갈림(1차 지면 못 찾음)');
})();
const MORE_PROMPT19 = {};
