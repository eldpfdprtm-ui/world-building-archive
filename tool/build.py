"""tool/src 조각을 한 파일 tool/index.html 로 묶음."""
from pathlib import Path

src = Path(__file__).parent / 'src'
html = (src / 'shell.html').read_text(encoding='utf-8')
for mark, name in (('/*DATA*/', 'data.js'), ('/*DATA*/', None), ('/*SVG*/', 'svg.js'), ('/*APP*/', 'app.js')):
    if name is None:
        continue
    body = (src / name).read_text(encoding='utf-8')
    if name == 'data.js':
        body += '\n' + (src / 'data2.js').read_text(encoding='utf-8') + '\n' + (src / 'data3.js').read_text(encoding='utf-8') + '\n' + (src / 'data4.js').read_text(encoding='utf-8') + '\n' + (src / 'data5.js').read_text(encoding='utf-8') + '\n' + (src / 'data6.js').read_text(encoding='utf-8') + '\n' + (src / 'data7.js').read_text(encoding='utf-8') + '\n' + (src / 'data8.js').read_text(encoding='utf-8') + '\n' + (src / 'data9.js').read_text(encoding='utf-8')
    if name == 'app.js':
        body = body.replace('/*APP9*/', (src / 'app9.js').read_text(encoding='utf-8'))
    html = html.replace(mark, body)
out = Path(__file__).parent / 'index.html'
out.write_text(html, encoding='utf-8')
dist = Path(__file__).parent / 'dist'; dist.mkdir(exist_ok=True)
(dist / '집성곽건축도감_9판_내부.html').write_text(html, encoding='utf-8')
print(out, len(html.encode('utf-8')), 'bytes')
