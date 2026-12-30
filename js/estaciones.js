/* FONDO POR ESTACIONES (30-dic-2026, pedido de Alberto). Cambia solo con la fecha.
   Para ver otra sin esperar: poner ?estacion=primavera (verano, otono, invierno) en la direccion. */
(function(){
  var H = document.documentElement;
  function hoy(){ var d = new Date(), n = (d.getMonth()+1)*100 + d.getDate(); return n >= 1221 || n < 320 ? 'invierno' : n < 621 ? 'primavera' : n < 922 ? 'verano' : 'otono'; }
  var q = (location.search.match(/[?&]estacion=(\w+)/)||[])[1], E = /^(invierno|primavera|verano|otono)$/.test(q||'') ? q : hoy();
  H.classList.add('con-estacion', 'es-' + E);
  function arbol(x, y, s){ // el arbol de cada estacion
    if(E === 'verano') return '<g transform="translate('+x+' '+y+') scale('+s+')" class="tr"><path d="M-3 0Q4 -50 -2 -104L4 -104Q10 -50 5 0Z"/><path d="M0 -104Q-34 -128 -56 -96Q-30 -112 0 -102ZM0 -104Q-20 -146 -50 -138Q-22 -130 0 -102ZM0 -104Q22 -148 52 -136Q24 -130 0 -102ZM0 -104Q36 -126 58 -92Q30 -110 0 -102Z" class="co"/></g>';
    if(E === 'invierno') return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-4 0V-14H4V0Z" class="tr"/><path d="M0 -120L-20 -84H-10L-32 -48H-18L-42 -12H42L18 -48H32L10 -84H20Z" class="co"/><path d="M0 -120L-20 -84Q-8 -92 0 -86Q10 -94 20 -84ZM-32 -48Q-14 -60 0 -52Q16 -62 32 -48L22 -62H-22Z" class="ni"/></g>';
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-5 0Q0 -30 -4 -58H4Q2 -30 6 0Z" class="tr"/><circle cx="-20" cy="-66" r="24" class="co"/><circle cx="20" cy="-68" r="25" class="co"/><circle cx="0" cy="-92" r="30" class="co"/><circle cx="-8" cy="-98" r="14" class="ni"/></g>';
  }
  var bosque = [[70,232,.8],[150,240,1.15],[232,236,.7],[520,214,.6],[590,218,.85],[905,206,.75],[980,212,1.05],[1230,232,.8],[1318,238,1.25],[1400,234,.75]].map(function(a){ return arbol(a[0],a[1],a[2]); }).join('');
  var camion = '<g class="es-camion"><path d="M0 -20H62V-12H0ZM4 -12H100V-2H4ZM66 -12V-46H86Q90 -46 92 -42L101 -22V-12Z" class="cm"/><path d="M74 -40H86L92 -26H74Z" class="cv"/><circle cx="20" cy="0" r="8"/><circle cx="40" cy="0" r="8"/><circle cx="86" cy="0" r="8"/></g>';
  var d = document.createElement('div'); d.id = 'estacion'; d.setAttribute('aria-hidden','true');
  d.innerHTML = '<div class="es-astro"></div><svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice"><path class="m1" d="M0 190Q180 70 360 150T700 110T1040 140T1440 80V320H0Z"/><path class="m2" d="M0 236Q220 160 470 214T900 196T1440 226V320H0Z"/>'+bosque+'<path class="m3" d="M0 262Q360 214 720 250T1440 244V320H0Z"/><path class="via" d="M0 284H1440V320H0Z"/><path class="ra" d="M0 302H1440"/>'+camion+'</svg><canvas></canvas>';
  function poner(){ document.body.insertBefore(d, document.body.firstChild); if(!matchMedia('(prefers-reduced-motion: reduce)').matches) mover(d.querySelector('canvas')); }
  function mover(c){
    var g = c.getContext('2d'), W, A, P = [], ult = 0, N = innerWidth < 700 ? 22 : 46;
    var col = {invierno:['#ffffff','#dcebff'], primavera:['#ff9ec4','#ffd0e2','#ffe9f1'], verano:['#ffd76a','#fff2b8'], otono:['#e8862e','#c8481f','#f0b429']}[E];
    function med(){ W = c.width = innerWidth; A = c.height = innerHeight; } med(); addEventListener('resize', med);
    for(var i=0;i<N;i++) P.push({x:Math.random(), y:Math.random(), r:Math.random(), f:Math.random()*6.3, c:col[i%col.length]});
    requestAnimationFrame(function paso(t){
      requestAnimationFrame(paso); if(document.hidden || t - ult < 33) return; var dt = Math.min(.1,(t-ult)/1000); ult = t; g.clearRect(0,0,W,A);
      for(var i=0;i<N;i++){ var p = P[i]; p.f += dt*(.5+p.r);
        if(E === 'verano'){ p.y -= dt*.012*(.4+p.r); if(p.y < -.03) p.y = 1.03; var br = .25+.75*Math.abs(Math.sin(p.f)); g.globalAlpha = .75*br; g.fillStyle = p.c; g.beginPath(); g.arc((p.x+Math.sin(p.f*.6)*.015)*W, p.y*A, 1.2+p.r*2.2, 0, 7); g.fill(); g.globalAlpha = .13*br; g.beginPath(); g.arc((p.x+Math.sin(p.f*.6)*.015)*W, p.y*A, 6+p.r*7, 0, 7); g.fill(); continue; }
        p.y += dt*(E === 'invierno' ? .035 : .045)*(.5+p.r); if(p.y > 1.04){ p.y = -.04; p.x = Math.random(); }
        var x = (p.x+Math.sin(p.f)*.018)*W, y = p.y*A; g.fillStyle = p.c;
        if(E === 'invierno'){ g.globalAlpha = .35+.5*p.r; g.beginPath(); g.arc(x,y,1+p.r*2.8,0,7); g.fill(); }
        else { g.globalAlpha = .75; g.save(); g.translate(x,y); g.rotate(p.f*1.3); g.scale(1,.35+.6*Math.abs(Math.cos(p.f))); var s = 5+p.r*6; g.beginPath(); g.moveTo(-s,0); g.quadraticCurveTo(0,-s*.95,s,0); g.quadraticCurveTo(0,s*.95,-s,0); g.fill(); g.restore(); }
      } g.globalAlpha = 1;
    });
  }
  if(document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
})();
