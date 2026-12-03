@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Subiendo el boton de eliminar tramos a GitHub ===
git add js/app.js js/sitio.js index.html
git commit -m "Web: boton Eliminar tramo y X para quitar ubicaciones" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git pull --rebase --autostash
if errorlevel 1 (echo. & echo *** git pull dio conflicto: avisale a Claude. No se subio nada. & pause & exit /b 1)
git push
if errorlevel 1 (echo. & echo *** No se pudo subir. Avisale a Claude. & pause & exit /b 1)
echo.
echo LISTO: Vercel publica la pagina en 1-2 minutos.
pause
