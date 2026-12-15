@echo off
chcp 65001 >nul
echo 正在打包 115學年度 國中數理錯題本與互動測驗 App 為 Windows 獨立執行檔 (.exe)...
pyinstaller --noconfirm --onefile --windowed ^
  --name "115國中數理錯題本與測驗" ^
  --icon "web/icons/app.ico" ^
  --add-data "web;web" ^
  main.py
if %ERRORLEVEL% EQU 0 (
  echo.
  echo ✅ 打包成功！執行檔位於 dist\115國中數理錯題本與測驗.exe
) else (
  echo.
  echo ❌ 打包失敗，請確認已安裝 pyinstaller 與 pywebview。
)
pause
