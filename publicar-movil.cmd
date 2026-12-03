@echo off
cd /d C:\Desarrollos\inventario
echo === Publicando app del celular (pistola USB / teclado / area) ===
git add movil/index.html movil/sw.js
git commit -m "Movil: teclado de la app con pistola USB, boton borrar SKU y selector de area a lo largo"
git pull --no-rebase
if errorlevel 1 (echo. & echo *** HAY CONFLICTO: avisale a Claude, no se publico *** & pause & exit /b 1)
git push
if errorlevel 1 (echo. & echo *** No se pudo subir a GitHub *** & pause & exit /b 1)
echo.
echo LISTO: Vercel lo publica en 1-2 minutos.
pause
