(function(){
/* Interactive: what a 2x2 matrix does to the unit circle; eigen-directions and SVD axes. */
MFML.addVisual('eigenViz', function(box){
  box.innerHTML = `<h4>Try it: what does a 2×2 matrix do to the unit circle?</h4>
  <p class="small">Dashed circle = all unit vectors. Solid curve = where $A$ sends them. <b>Eigenvectors</b> (green lines) are the directions that are only stretched (by $\\lambda$), never turned. <b>Singular directions</b> (orange arrows $\\sigma_i u_i$) are the semi-axes of the ellipse: that is the SVD.</p>
  <canvas class="viz" width="560" height="420"></canvas>
  <div class="viz-ctl">
    <label>a <input type="range" min="-3" max="3" step="0.1" value="3" data-k="a"><span data-o="a"></span></label>
    <label>b <input type="range" min="-3" max="3" step="0.1" value="1" data-k="b"><span data-o="b"></span></label>
    <label>c <input type="range" min="-3" max="3" step="0.1" value="1" data-k="c"><span data-o="c"></span></label>
    <label>d <input type="range" min="-3" max="3" step="0.1" value="3" data-k="d"><span data-o="d"></span></label>
  </div>
  <div class="viz-ctl">Presets:
    <button class="btn" data-p="3,1,1,3">symmetric</button>
    <button class="btn" data-p="2,0,0,0.5">diagonal</button>
    <button class="btn" data-p="1,1,0,1">shear (defective)</button>
    <button class="btn" data-p="0,-1,1,0">rotation 90°</button>
    <button class="btn" data-p="1,2,2,4">rank 1</button>
    <button class="btn" data-p="1,4,2,3">slide L5 p6</button>
  </div>
  <div class="small" id="eoutput"></div>`;
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height, sc = 55, cx = W/2, cy = H/2;
  const P = {a:3,b:1,c:1,d:3};
  const X = x => cx + x*sc, Y = y => cy - y*sc;
  function line(x0,y0,x1,y1,col,w,dash){ ctx.beginPath(); ctx.setLineDash(dash||[]); ctx.strokeStyle=col; ctx.lineWidth=w||1; ctx.moveTo(X(x0),Y(y0)); ctx.lineTo(X(x1),Y(y1)); ctx.stroke(); ctx.setLineDash([]); }
  function arrow(x0,y0,x1,y1,col,lab){ line(x0,y0,x1,y1,col,3); const ang=Math.atan2(-(y1-y0),(x1-x0)); const px=X(x1), py=Y(y1); ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(px-10*Math.cos(ang-0.4),py-10*Math.sin(ang-0.4)); ctx.lineTo(px-10*Math.cos(ang+0.4),py-10*Math.sin(ang+0.4)); ctx.fill(); if(lab){ ctx.font='13px sans-serif'; ctx.fillText(lab, px+6, py-6);} }
  function draw(){
    const {a,b,c,d} = P;
    ctx.clearRect(0,0,W,H);
    const cs = getComputedStyle(document.body);
    ctx.fillStyle = cs.getPropertyValue('--ink')||'#000';
    for(let g=-6; g<=6; g++){ line(g,-4,g,4,'#8883',1); line(-7,g,7,g,'#8883',1); }
    line(-7,0,7,0,'#888',1.5); line(0,-4,0,4,'#888',1.5);
    // unit circle and image
    ctx.beginPath(); ctx.setLineDash([5,4]); ctx.strokeStyle='#7799cc'; ctx.lineWidth=1.5;
    for(let t=0;t<=64;t++){ const th=t/64*2*Math.PI; const x=Math.cos(th), y=Math.sin(th); t?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)); } ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.strokeStyle='#2457c5'; ctx.lineWidth=3;
    for(let t=0;t<=96;t++){ const th=t/96*2*Math.PI; const x=Math.cos(th), y=Math.sin(th); const u=a*x+b*y, v=c*x+d*y; t?ctx.lineTo(X(u),Y(v)):ctx.moveTo(X(u),Y(v)); } ctx.stroke();
    // eigen
    const tr=a+d, det=a*d-b*c, disc=tr*tr-4*det; let eig='';
    if(disc>=-1e-9){
      const s=Math.sqrt(Math.max(0,disc)); const ls=[(tr+s)/2,(tr-s)/2];
      eig = `eigenvalues $\\lambda=${ls[0].toFixed(3)},\\ ${ls[1].toFixed(3)}$`;
      if(s<1e-9 && Math.abs(b)<1e-9 && Math.abs(c)<1e-9){ eig += ' (every direction is an eigenvector)'; }
      else ls.forEach((l,i) => { if(i===1 && s<1e-9){ eig+=' (repeated: only one eigen-direction unless $A=\\lambda I$)'; return; }
        let v; if(Math.abs(b)>1e-9) v=[b,l-a]; else if(Math.abs(c)>1e-9) v=[l-d,c]; else v = i===0 ? (Math.abs(a-l)<1e-9?[1,0]:[0,1]) : (Math.abs(a-l)<1e-9?[1,0]:[0,1]);
        const n=Math.hypot(v[0],v[1]); v=[v[0]/n,v[1]/n]; line(-v[0]*5,-v[1]*5,v[0]*5,v[1]*5,'#1c7c4a',2.5,[2,0]); ctx.fillStyle='#1c7c4a'; ctx.font='13px sans-serif'; ctx.fillText('λ='+l.toFixed(2), X(v[0]*2.2)+5, Y(v[1]*2.2)); });
    } else eig = `no real eigenvalues (complex pair $\\lambda=${(tr/2).toFixed(2)}\\pm ${(Math.sqrt(-disc)/2).toFixed(2)}i$): nothing is merely stretched, everything turns`;
    // svd axes
    const m11=a*a+c*c, m22=b*b+d*d, m12=a*b+c*d; const th=0.5*Math.atan2(2*m12, m11-m22);
    const tm=m11+m22, dm=Math.sqrt(Math.max(0,(m11-m22)*(m11-m22)+4*m12*m12)); const l1=(tm+dm)/2, l2=Math.max(0,(tm-dm)/2); const s1=Math.sqrt(l1), s2=Math.sqrt(l2);
    const v1=[Math.cos(th),Math.sin(th)], v2=[-Math.sin(th),Math.cos(th)];
    [[v1,s1],[v2,s2]].forEach(([v,s],i) => { const ux=a*v[0]+b*v[1], uy=c*v[0]+d*v[1]; arrow(0,0,ux,uy,'#e07a00','σ'+(i+1)+'='+s.toFixed(2)); });
    box.querySelector('#eoutput').innerHTML = `$\\operatorname{tr}A=${tr.toFixed(2)}$, $\\det A=${det.toFixed(2)}$ (area scale factor $|\\det|$) · ${eig} · singular values $\\sigma_1=${s1.toFixed(3)},\\ \\sigma_2=${s2.toFixed(3)}$ (note $\\sigma_1\\sigma_2=|\\det A|$)`;
    MFML.ui.typeset(box.querySelector('#eoutput'));
    ['a','b','c','d'].forEach(k => box.querySelector(`[data-o=${k}]`).textContent = P[k].toFixed(1));
  }
  box.querySelectorAll('input[type=range]').forEach(r => r.oninput = () => { P[r.dataset.k] = +r.value; draw(); });
  box.querySelectorAll('button[data-p]').forEach(b => b.onclick = () => { const v=b.dataset.p.split(',').map(Number); ['a','b','c','d'].forEach((k,i) => { P[k]=v[i]; box.querySelector(`[data-k=${k}]`).value=v[i]; }); draw(); });
  draw();
});
})();
