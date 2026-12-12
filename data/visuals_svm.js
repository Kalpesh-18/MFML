(function(){
MFML.addVisual('svmViz', function(box){
  box.innerHTML = `<h4>Try it: the widest street that separates the classes</h4>
  <p class="small">Blue = class $+1$, red = class $-1$. Rotate the line ($\\theta$ = direction of the normal $w$) and slide it ($c$). The street width is $2\\gamma$ where $\\gamma=\\min_i y_i(n\\cdot x_i+c)$ for the <i>unit</i> normal $n$; in canonical scaling this is $2/\\|w\\|$. Misclassified points turn into crosses and the width becomes invalid. Press the button to see the maximum-margin solution; the circled points are the <b>support vectors</b>.</p>
  <canvas class="viz" width="560" height="420"></canvas>
  <div class="viz-ctl"><label>$\\theta$ <input type="range" min="0" max="359" value="20" id="sth" style="width:200px"><span id="sthv"></span>°</label><label>$c$ <input type="range" min="-8" max="8" step="0.05" value="-1" id="sc" style="width:200px"><span id="scv"></span></label> <button class="btn primary" id="sbest">Max-margin solution</button></div>
  <div class="small" id="sout"></div>`;
  const P = [[3,3,1],[4,1,1],[4.5,3.5,1],[1,1,-1],[0.5,2.5,-1],[-1,-0.5,-1],[1.5,3.2,-1]];
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), W=cv.width, H=cv.height, sc=50, ox=90, oy=H-90;
  const X=x=>ox+x*sc, Y=y=>oy-y*sc;
  function best(){ let b={g:-1}; for(let d=0; d<360; d+=0.5){ const t=d*Math.PI/180, n=[Math.cos(t),Math.sin(t)]; let minPos=1e9, maxNeg=-1e9; P.forEach(p=>{ const s=n[0]*p[0]+n[1]*p[1]; if(p[2]>0) minPos=Math.min(minPos,s); else maxNeg=Math.max(maxNeg,s); }); const g=(minPos-maxNeg)/2; if(g>b.g) b={g,d,c:-(minPos+maxNeg)/2}; } return b; }
  function draw(){
    const d=+box.querySelector('#sth').value, c=+box.querySelector('#sc').value, t=d*Math.PI/180, n=[Math.cos(t),Math.sin(t)];
    box.querySelector('#sthv').textContent=d; box.querySelector('#scv').textContent=c.toFixed(2);
    ctx.clearRect(0,0,W,H); ctx.strokeStyle='#8883'; for(let g=-2;g<=9;g++){ctx.beginPath();ctx.moveTo(X(g),0);ctx.lineTo(X(g),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,Y(g));ctx.lineTo(W,Y(g));ctx.stroke();}
    const tv=[-n[1],n[0]];
    const ln=(off,col,w,dash)=>{ ctx.beginPath(); ctx.setLineDash(dash||[]); ctx.strokeStyle=col; ctx.lineWidth=w; const p0=[-n[0]*(c-off),-n[1]*(c-off)]; ctx.moveTo(X(p0[0]-tv[0]*12),Y(p0[1]-tv[1]*12)); ctx.lineTo(X(p0[0]+tv[0]*12),Y(p0[1]+tv[1]*12)); ctx.stroke(); ctx.setLineDash([]); };
    let g=1e9, ok=true; P.forEach(p=>{ const s=p[2]*(n[0]*p[0]+n[1]*p[1]+c); g=Math.min(g,s); if(s<=0) ok=false; });
    ln(0,'#222',2.5); if(ok){ ln(g,'#2457c5',1.5,[6,4]); ln(-g,'#2457c5',1.5,[6,4]); }
    P.forEach(p=>{ const s=p[2]*(n[0]*p[0]+n[1]*p[1]+c); const col=p[2]>0?'#2457c5':'#c0392b'; ctx.fillStyle=col; ctx.strokeStyle=col; ctx.lineWidth=2;
      if(s<=0){ ctx.beginPath(); ctx.moveTo(X(p[0])-6,Y(p[1])-6); ctx.lineTo(X(p[0])+6,Y(p[1])+6); ctx.moveTo(X(p[0])+6,Y(p[1])-6); ctx.lineTo(X(p[0])-6,Y(p[1])+6); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(X(p[0]),Y(p[1]),5,0,7); ctx.fill(); if(ok && Math.abs(s-g)<1e-6){ ctx.beginPath(); ctx.arc(X(p[0]),Y(p[1]),10,0,7); ctx.stroke(); } } });
    box.querySelector('#sout').innerHTML = ok ? `all points correct · margin (street width) $2\\gamma=${(2*g).toFixed(3)}$ · canonical $\\|w\\|=1/\\gamma=${(1/g).toFixed(3)}$, $w=${(n[0]/g).toFixed(3)},${(n[1]/g).toFixed(3)}$, $b=${(c/g).toFixed(3)}$` : 'some points are on the wrong side: not a separating line';
    MFML.ui.typeset(box.querySelector('#sout'));
  }
  box.querySelector('#sth').oninput=draw; box.querySelector('#sc').oninput=draw;
  box.querySelector('#sbest').onclick=()=>{ const b=best(); box.querySelector('#sth').value=b.d%360; box.querySelector('#sc').value=Math.max(-8,Math.min(8,b.c)); draw(); };
  draw();
});
})();
