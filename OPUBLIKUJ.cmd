@echo off
chcp 65001 >nul
cd /d "%~dp0"
git add -A
git commit -m "Aktualizacja aplikacji" || echo (brak nowych zmian)
git push
echo.
echo Gotowe. Strona odswiezy sie sama w ciagu 1-2 minut:
echo https://anitka8.github.io/angielski-home-projekt/
pause
