(function(){
/* Interactive PCA: rotate a direction b, see variance kept and reconstruction error. */
MFML.addVisual('pcaViz', function(box){
  box.innerHTML = `<h4>Try it: which direction keeps the most variance?</h4>
  <p class="small">Dots are (already centred) data. Rotate the direction $b$ (unit vector). Orange segments are the projection errors. <b>Variance kept</b> $=b^TSb$ and <b>average squared error</b> $=\\operatorname{tr}(S)-b^TSb$ always add up to the total variance, so <i>maximising variance = minimising error</i>. The best direction is the eigenvector of $S$ with the largest eigenvalue.</p>
  <canvas class="viz" width="560" height="420"></canvas>
  <div class="viz-ctl"><label>angle of $b$ <input type="range" min="0" max="179" step="1" value="20" id="th" style="width:220px"><span id="thv"></span>°</label> <button class="btn" id="snap">snap to PC1</button></div>
  <div class="small" id="pout"></div>`;
  const raw = [[-4,-3.2],[-3,-1.5],[-2.5,-2.8],[-1.5,-0.5],[-1,-1.5],[0,0.4],[0.5,-0.3],[1.5,1.6],[2,0.8],[2.5,2.9],[3.5,2.2],[4,3.9]];
  const N = raw.length, mx = raw.reduce((a,p)=>a+p[0],0)/N, my = raw.reduce((a,p)=>a+p[1],0)/N;
  const pts = raw.map(p=>[p[0]-mx,p[1]-my]);
  let sxx=0, sxy=0, syy=0; pts.forEach(p=>{sxx+=p[0]*p[0]; sxy+=p[0]*p[1]; syy+=p[1]*p[1];}); sxx/=N; sxy/=N; syy/=N;
  const tr=sxx+syy, det=sxx*syy-sxy*sxy, dd=Math.sqrt(tr*tr/4-det), l1=tr/2+dd, l2=tr/2-dd;
  const th1 = 0.5*Math.atan2(2*sxy, sxx-syy);
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), W=cv.width, H=cv.height, sc=48, cx=W/2, cy=H/2;
  const X=x=>cx+x*sc, Y=y=>cy-y*sc;
  function draw(){
    const deg = +box.querySelector('#th').value, t = deg*Math.PI/180, b=[Math.cos(t),Math.sin(t)];
    box.querySelector('#thv').textContent = deg;
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='#8883'; ctx.lineWidth=1; for(let g=-6;g<=6;g++){ctx.beginPath();ctx.moveTo(X(g),0);ctx.lineTo(X(g),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,Y(g));ctx.lineTo(W,Y(g));ctx.stroke();}
    ctx.strokeStyle='#2457c5'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(X(-b[0]*6),Y(-b[1]*6)); ctx.lineTo(X(b[0]*6),Y(b[1]*6)); ctx.stroke();
    let v=0;
    pts.forEach(p=>{ const z=p[0]*b[0]+p[1]*b[1]; v+=z*z; const q=[z*b[0],z*b[1]];
      ctx.strokeStyle='#e07a00'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(X(p[0]),Y(p[1])); ctx.lineTo(X(q[0]),Y(q[1])); ctx.stroke();
      ctx.fillStyle='#2457c5'; ctx.beginPath(); ctx.arc(X(q[0]),Y(q[1]),3,0,7); ctx.fill();
      ctx.fillStyle='#444'; ctx.beginPath(); ctx.arc(X(p[0]),Y(p[1]),4,0,7); ctx.fill(); });
    v/=N;
    box.querySelector('#pout').innerHTML = `$S=\\begin{pmatrix}${sxx.toFixed(2)}&${sxy.toFixed(2)}\\\\${sxy.toFixed(2)}&${syy.toFixed(2)}\\end{pmatrix}$, eigenvalues $\\lambda_1=${l1.toFixed(2)},\\ \\lambda_2=${l2.toFixed(2)}$ (PC1 at ${(((th1*180/Math.PI)+180)%180).toFixed(1)}°). <br><b>Variance kept</b> $b^TSb=${v.toFixed(2)}$ (${(100*v/tr).toFixed(1)}% of total ${tr.toFixed(2)}) · <b>avg squared error</b> $=${(tr-v).toFixed(2)}$.`;
    MFML.ui.typeset(box.querySelector('#pout'));
  }
  box.querySelector('#th').oninput = draw;
  box.querySelector('#snap').onclick = () => { box.querySelector('#th').value = Math.round(((th1*180/Math.PI)+180)%180); draw(); };
  draw();
});
})();
