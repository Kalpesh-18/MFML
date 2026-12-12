(function(){
/* Interactive: gradient descent / momentum on an elongated quadratic bowl f = 1/2 (x^2 + c y^2). */
MFML.addVisual('gdViz', function(box){
  box.innerHTML = `<h4>Try it: step size, curvature and momentum</h4>
  <p class="small">Contours of $f(x,y)=\\tfrac12(x^2+c\\,y^2)$ (curvatures $1$ and $c$; Hessian eigenvalues $\\lambda_{\\max}=\\max(1,c)$). Plain GD converges iff $0<\\gamma<2/\\lambda_{\\max}$. Push $\\gamma$ past that and it diverges; raise $c$ to see the zig-zag (poor conditioning); add momentum $\\beta$ to damp it.</p>
  <canvas class="viz" width="560" height="420"></canvas>
  <div class="viz-ctl">
   <label>$c$ <input type="range" min="1" max="20" step="1" value="10" id="gc"><span id="gcv"></span></label>
   <label>$\\gamma$ <input type="range" min="0.01" max="0.4" step="0.01" value="0.08" id="gg"><span id="ggv"></span></label>
   <label>$\\beta$ <input type="range" min="0" max="0.95" step="0.05" value="0" id="gb"><span id="gbv"></span></label>
   <label>steps <input type="range" min="1" max="40" step="1" value="15" id="gn"><span id="gnv"></span></label>
  </div>
  <div class="small" id="gout"></div>`;
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), W=cv.width, H=cv.height, sc=55, cx=W/2, cy=H/2;
  const X=x=>cx+x*sc, Y=y=>cy-y*sc;
  function draw(){
    const c=+box.querySelector('#gc').value, g=+box.querySelector('#gg').value, b=+box.querySelector('#gb').value, n=+box.querySelector('#gn').value;
    box.querySelector('#gcv').textContent=c; box.querySelector('#ggv').textContent=g.toFixed(2); box.querySelector('#gbv').textContent=b.toFixed(2); box.querySelector('#gnv').textContent=n;
    ctx.clearRect(0,0,W,H); ctx.strokeStyle='#8884'; ctx.lineWidth=1;
    for(let k=1;k<=7;k++){ const lv=k*k*0.6; ctx.beginPath(); for(let t=0;t<=96;t++){ const th=t/96*2*Math.PI, r=Math.sqrt(2*lv); const x=r*Math.cos(th), y=r*Math.sin(th)/Math.sqrt(c); t?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)); } ctx.stroke(); }
    ctx.strokeStyle='#888'; ctx.beginPath(); ctx.moveTo(0,cy); ctx.lineTo(W,cy); ctx.moveTo(cx,0); ctx.lineTo(cx,H); ctx.stroke();
    let p=[-3.5,1.5], prev=[-3.5,1.5], path=[p.slice()]; const f=q=>0.5*(q[0]*q[0]+c*q[1]*q[1]);
    for(let i=0;i<n;i++){ const grad=[p[0],c*p[1]]; const nx=[p[0]-g*grad[0]+b*(p[0]-prev[0]), p[1]-g*grad[1]+b*(p[1]-prev[1])]; prev=p; p=nx; path.push(p.slice()); if(!isFinite(p[0])||Math.abs(p[0])>1e6||Math.abs(p[1])>1e6) break; }
    ctx.strokeStyle='#e07a00'; ctx.lineWidth=2; ctx.beginPath(); path.forEach((q,i)=>{ const x=X(Math.max(-8,Math.min(8,q[0]))), y=Y(Math.max(-8,Math.min(8,q[1]))); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
    ctx.fillStyle='#c0392b'; path.forEach(q=>{ ctx.beginPath(); ctx.arc(X(Math.max(-8,Math.min(8,q[0]))),Y(Math.max(-8,Math.min(8,q[1]))),3,0,7); ctx.fill(); });
    const last=path[path.length-1], lam=Math.max(1,c), thr=2/lam;
    box.querySelector('#gout').innerHTML = `$f$ at start $=${f([-3.5,1.5]).toFixed(2)}$, after ${path.length-1} steps $=${isFinite(f(last))?f(last).toExponential(2):'∞'}$ · plain-GD stability limit $2/\\lambda_{\\max}=${thr.toFixed(3)}$ · ${g<thr?'<span style="color:var(--ok)">$\\gamma<2/\\lambda_{\\max}$: converges (without momentum)</span>':'<span style="color:var(--bad)">$\\gamma\\ge2/\\lambda_{\\max}$: diverges / oscillates</span>'}`;
    MFML.ui.typeset(box.querySelector('#gout'));
  }
  box.querySelectorAll('input[type=range]').forEach(r => r.oninput = draw);
  draw();
});
})();
