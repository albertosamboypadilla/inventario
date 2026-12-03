@echo off
rem Publica en la pagina en linea los cambios del inventario (Pedidos + correccion de codigos de etiqueta)
cd /d "%~dp0"
git add -u
git commit -m "Inventario: no registrar solo un codigo de etiqueta o referencia escrito a mano; boton Pedidos" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -m "Claude-Session: https://claude.ai/code/session_01CGpds1Eii6dHV5kC7hVwzq"
git push
echo.
git log -1 --oneline
echo LISTO: en 1-2 minutos Vercel publica la pagina.
pause
