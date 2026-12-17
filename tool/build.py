"""tool/src 조각을 한 파일 tool/index.html 로 묶음.

- data.js 뒤에 data2.js · data3.js … 를 번호 차례로 붙임
- app.js 의 /*APP9*/ 자리에 app9.js · app10.js … 를 번호 차례로 붙임
- 판 번호 = 가장 큰 dataN.js 의 N
"""
import re
from pathlib import Path

src = Path(__file__).parent / 'src'
num = lambda p, pre: int(re.fullmatch(pre + r'(\d+)\.js', p.name).group(1))
datas = sorted(src.glob('data[0-9]*.js'), key=lambda p: num(p, 'data'))
apps = sorted(src.glob('app[0-9]*.js'), key=lambda p: num(p, 'app'))
ed = num(datas[-1], 'data')

html = (src / 'shell.html').read_text(encoding='utf-8')
data = '\n'.join([(src / 'data.js').read_text(encoding='utf-8')] + [p.read_text(encoding='utf-8') for p in datas])
app = (src / 'app.js').read_text(encoding='utf-8').replace('/*APP9*/', '\n'.join(p.read_text(encoding='utf-8') for p in apps))
html = html.replace('/*DATA*/', data, 1).replace('/*SVG*/', (src / 'svg.js').read_text(encoding='utf-8'), 1).replace('/*APP*/', app, 1)
out = Path(__file__).parent / 'index.html'
out.write_text(html, encoding='utf-8')
dist = Path(__file__).parent / 'dist'; dist.mkdir(exist_ok=True)
(dist / f'집성곽건축도감_{ed}판_내부.html').write_text(html, encoding='utf-8')
print(out, len(html.encode('utf-8')), 'bytes', f'{ed}판', [p.name for p in datas], [p.name for p in apps])
