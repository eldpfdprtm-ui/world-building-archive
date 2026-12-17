# 시험

브라우저 시험은 Playwright로 엽니다. 빌드 뒤 `tool/index.html`을 넘깁니다.

```bash
python3 tool/build.py
node tool/tests/walk.js "$PWD/tool/index.html" > /tmp/walk.json   # 표제어 · 판 모두 열기(1366 · 390) · 오류 · 옆 넘침 · 덮기 시험 값
node tool/tests/tone.js "$PWD/tool/index.html"                     # 화면 말투: 해라체 「-다」 0이어야 통과
node tool/tests/cnt.js "$PWD/tool/index.html"                      # 그림 · 출처 · 고친 이력 · 요청 글 수
node tool/tests/reach.js "$PWD/tool/index.html"                    # 기능 닿는 표(1280 · 390 누름 수 · 보이는 이름 · 날짜 화면 넷)
```

- `walk.js`: `desk` · `phone` 마다 `errs`(스크립트 오류) · `over`(옆 넘침)가 빈 목록이어야 합니다. `cov`는 덮기 시험 값입니다(쓰임 · 기술 축 안 든 것 · 20 넘는 칸 · 잣대 목록 없는 이름 · 경계 사례).
- `tap44.js`: 누르는 곳(단추 · 칩 · 고르기 칸)이 44px 아래인 수를 1280 · 390 · 360에서 셉니다. 0이어야 통과입니다. 쓰기: `node tool/tests/tap44.js "$PWD/tool/index.html"`
- `tone.js`: 합쇼체 「-니다」와 이름(가나다 · 그라나다 · 마사다) · 「마다」는 뺍니다. 흔한 오해 판의 따옴 말은 화면 글이 아니라 옛말 인용이라 셈하지 않습니다.
