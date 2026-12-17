@echo off
chcp 65001 >nul
echo 지금 돌릴 까닭 — 이 쪽 작업 창에서는 국가유산청 열린 목록이 막히거나 오류가 나서, 사장님 컴퓨터에서 한 번 받아 보려는 것입니다.
echo 받는 곳: www.khs.go.kr 한 곳 · 열쇠(키)는 쓰지 않습니다 · 합계 20MB를 넘으면 멈춥니다.
echo.
where py >nul 2>nul && (set PYC=py -3) || (where python >nul 2>nul && (set PYC=python) || (set PYC=))
if "%PYC%"=="" (
  echo 파이썬이 이 컴퓨터에 없습니다. python.org 에서 설치한 뒤 다시 두 번 누르세요. 아무것도 받지 않았습니다.
  pause
  exit /b
)
echo [1단계] 목록과 크기만 봅니다.
%PYC% "%~dp0khs_받기.py"
echo.
set /p OK=위 크기로 받아도 되면 Y 를 치고 엔터: 
if /I "%OK%"=="Y" %PYC% "%~dp0khs_받기.py" --받기
echo.
echo 끝났습니다. 받은자료 폴더를 작업 창에 넘기세요.
pause
