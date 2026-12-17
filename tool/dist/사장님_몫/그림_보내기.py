# 그림 요청 글 JSON을 읽어 목록을 보이고, 확인한 뒤 IMAGE_API_URL 로 보냅니다. 열쇠 이름: IMAGE_API_KEY
import json, os, sys, glob, urllib.request
here = os.path.dirname(os.path.abspath(__file__))
fs = glob.glob(os.path.join(here, '건축도감_그림요청글_*.json'))
if not fs: print('같은 폴더에 건축도감_그림요청글_25판.json 이 없습니다(도감의 그림 요청 글 판에서 내려받기).'); sys.exit()
items = json.load(open(fs[0], encoding='utf-8')); N = int(os.environ.get('CAP', '20'))
print('요청 글', len(items), '개 중 처음', N, '개를 보냅니다. 목록:')
for it in items[:N]: print(' ', it['id'], it['kind'])
url, key = os.environ.get('IMAGE_API_URL'), os.environ.get('IMAGE_API_KEY')
if not url or not key: print('\n환경 변수 IMAGE_API_URL · IMAGE_API_KEY 가 없어 보내지 않습니다(이름만 확인했습니다).'); sys.exit()
if input('보내려면 Y: ').strip().upper() != 'Y': sys.exit()
os.makedirs(os.path.join(here, '그림'), exist_ok=True)
for it in items[:N]:
    req = urllib.request.Request(url, json.dumps({'prompt': it['prompt']}).encode(), {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key})
    data = urllib.request.urlopen(req, timeout=120).read()
    open(os.path.join(here, '그림', '%s_%s.png' % (it['id'], it['kind'])), 'wb').write(data); print('저장', it['id'], it['kind'])
