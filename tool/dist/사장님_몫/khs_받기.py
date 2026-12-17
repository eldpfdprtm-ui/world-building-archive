# 국가유산청 열린 목록 받기 — 먼저 목록과 크기만 봅니다. 「--받기」를 붙여야 파일을 받습니다.
import sys, os, urllib.request, urllib.parse
TERMS = ['성곽', '읍성', '산성', '궁궐', '행궁']
CAP = 20 * 1024 * 1024
GO = '--받기' in sys.argv
BASE = 'https://www.khs.go.kr/cha/SearchKindOpenapiList.do?ccbaMnm1='
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '받은자료'); os.makedirs(out, exist_ok=True)
total = 0
for t in TERMS:
    url = BASE + urllib.parse.quote(t)
    try:
        with urllib.request.urlopen(url, timeout=30) as r: data = r.read(CAP + 1)
    except Exception as e:
        print('못 받음:', t, '—', e); continue
    total += len(data)
    print('목록:', t, len(data), '바이트')
    if total > CAP: print('20MB를 넘어 멈춥니다'); break
    if GO:
        open(os.path.join(out, 'khs_%s.xml' % t), 'wb').write(data)
print('합계', total, '바이트', '· 받음' if GO else '· 아직 받지 않음(목록만)')
