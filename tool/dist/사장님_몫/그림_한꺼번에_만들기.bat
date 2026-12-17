@echo off
chcp 65001 >nul
echo 지금 돌릴 까닭 — 그림 요청 글(JSON)을 그림 서비스에 한꺼번에 보내 그림 파일을 만들려는 것입니다.
echo 열쇠는 이 창의 환경 변수 이름 IMAGE_API_KEY 와 주소 IMAGE_API_URL 로만 읽습니다. 글로 적지 않습니다.
echo 한 번에 보낼 수는 처음 20개입니다. 먼저 목록만 보입니다.
echo.
where py >nul 2>nul && (set PYC=py -3) || (where python >nul 2>nul && (set PYC=python) || (set PYC=))
if "%PYC%"=="" (
  echo 파이썬이 이 컴퓨터에 없습니다. python.org 에서 설치한 뒤 다시 두 번 누르세요. 아무것도 보내지 않았습니다.
  pause
  exit /b
)
%PYC% "%~dp0그림_보내기.py"
pause
