(function(){
const R = String.raw;
MFML.addTopic({
id:'taylor',
title:'Taylor series, Hessian, unconstrained optima',
sessions:'Sessions 6 (Taylor polynomial) and 8 (handout M4; MML §5.7–5.8)',
slides:'L6 slides p.7–11 · L8 slides p.4–19',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>Near a point, a smooth function looks like a <b>polynomial</b>. The Taylor polynomial uses the value, slope, curvature… at one point to build the best polynomial copy of the function nearby: $f(x)\approx f(x_0)+f'(x_0)(x-x_0)+\tfrac12f''(x_0)(x-x_0)^2+\cdots$. Degree 1 = tangent line (linearisation); degree 2 = adds curvature.</p>
<p>In several variables the slope becomes the <b>gradient</b> and the curvature the <b>Hessian</b> matrix. At a stationary point ($\nabla f=0$) the Hessian tells you the shape: bowl (minimum), dome (maximum) or saddle.</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Gradient descent is “follow the first-order Taylor approximation”; Newton's method uses the second-order one.</li>
<li>Hessian positive definite ⇔ locally convex bowl ⇒ a stationary point is a minimum (and it also sets the safe step size $2/\lambda_{\max}$).</li>
<li>Linearising a function (e.g. $\sqrt{4.2}$, a neural net around a point) = first-order Taylor.</li></ul></div>`,

essentials: R`
<h3>1. One variable <span class="small">(L6 p.7–11, L8 p.4–11)</span></h3>
<div class="def"><b class="h">Taylor polynomial of degree $n$ at $x_0$:</b> $T_n(x)=\sum_{k=0}^n\dfrac{f^{(k)}(x_0)}{k!}(x-x_0)^k$. <b>Taylor series:</b> $n\to\infty$ ($f$ smooth). <b>Maclaurin</b> = $x_0=0$. A polynomial of degree $\le n$ is reproduced exactly by $T_n$.</div>
<div class="thm"><b class="h">Taylor's theorem with remainder (L8 p.4):</b> $f(b)=\sum_{k=0}^{n-1}\dfrac{f^{(k)}(a)}{k!}(b-a)^k+\dfrac{f^{(n)}(c)}{n!}(b-a)^n$ for some $c\in(a,b)$. The last term is the <b>remainder</b> (error); bound it by $\max|f^{(n)}|\cdot\frac{|b-a|^n}{n!}$.</div>
<div class="def"><b>Standard Maclaurin series:</b> $e^x=\sum\frac{x^k}{k!}$, $\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$, $\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$, $\sin x+\cos x=1+x-\frac{x^2}{2!}-\frac{x^3}{3!}+\frac{x^4}{4!}+\dots$ (L6 p.10–11), $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$.</div>
<div class="warn"><b>Slide error.</b> L6 slide 9 prints $T_6$ of $x^4$ at $x_0=1$ without the $1/k!$ factors. Correct: $1+4(x-1)+6(x-1)^2+4(x-1)^3+(x-1)^4$.</div>

<h3>2. Two variables and the Hessian <span class="small">(L8 p.12–19)</span></h3>
<div class="thm"><b class="h">Second-order Taylor (matrix form).</b> At $(a,b)$, with $h=x-a$, $k=y-b$:
$$f(a+h,b+k)\approx f+f_xh+f_yk+\tfrac12\big(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\big)=f+\nabla f\,\mathbf h+\tfrac12\mathbf h^TH\mathbf h,$$
$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$ (all derivatives at $(a,b)$). Linearisation = first two terms. If $f$ is a quadratic the expansion is exact. <span class="small">(The matrix form is in the practice sets/MML; the slides write the $h^2f_{xx}+2hkf_{xy}+k^2f_{yy}$ form.)</span></div>
<div class="def"><b class="h">Hessian</b> (L8 p.17): matrix of second partials, symmetric when $f$ is $C^2$ ($f_{xy}=f_{yx}$). Notation $H_f$ or $\nabla^2f$. For a quadratic form $f=x^TQx+a^Tx$: $\nabla f=x^T(Q+Q^T)+a^T$, $H=Q+Q^T$ (symmetrise a non-symmetric $Q$!).</div>
<div class="thm"><b class="h">Second-derivative test (L8 p.16).</b> At a stationary point $\nabla f=0$ with $D=f_{xx}f_{yy}-f_{xy}^2$:
<table class="tbl"><tr><th>$D$</th><th>$f_{xx}$</th><th>Conclusion</th></tr>
<tr><td>$>0$</td><td>$>0$</td><td>local minimum ($H$ positive definite)</td></tr>
<tr><td>$>0$</td><td>$<0$</td><td>local maximum ($H$ negative definite)</td></tr>
<tr><td>$<0$</td><td>any</td><td>saddle point ($H$ indefinite)</td></tr>
<tr><td>$=0$</td><td></td><td>test inconclusive</td></tr></table>
Equivalent: eigenvalues of $H$ all $>0$ (min), all $<0$ (max), mixed signs (saddle). <b>Sylvester</b> (L8 p.18–19): $H\succ0$ iff all leading principal minors $>0$; $H\prec0$ iff minors alternate in sign starting negative.</div>
<div class="note"><b>Convexity link:</b> $f$ is convex on a region iff $H\succeq0$ there; strictly convex if $H\succ0$.</div>
`,

types:[
{name:'A. Taylor polynomial of a 1-variable function',
 recognise:'“Find the Taylor polynomial of degree $n$ at $x_0$”, “Maclaurin series of…”.',
 steps:R`<ol class="steps"><li>Compute $f^{(k)}(x)$ for $k=0..n$ and evaluate at $x_0$ (make a table).</li><li>Insert into $\sum\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$ — <b>include the $k!$</b>.</li><li>Simplify; to approximate a value, substitute and (if asked) bound the remainder.</li></ol>`,
 pitfall:'Omitting $1/k!$ (the slide itself does it on p.9); wrong centre ($x-x_0$).'},
{name:'B. Approximate a value (e.g. $\\sqrt{4.2}$, $\\ln1.1$) / error bound',
 recognise:'“Use a second-order Taylor approximation to estimate…; bound the error.”',
 steps:R`<ol class="steps"><li>Choose a nearby point $x_0$ where $f$ and its derivatives are easy.</li><li>$T_2$; substitute $x$.</li><li>Error $\le\max|f'''|\,\frac{|x-x_0|^3}{3!}$ (next term).</li></ol>`},
{name:'C. Two-variable second-order Taylor / linearisation',
 recognise:'“Find the second-order Taylor expansion of $f(x,y)$ about $(a,b)$.”',
 steps:R`<ol class="steps"><li>Compute $f,f_x,f_y,f_{xx},f_{xy},f_{yy}$ at $(a,b)$.</li><li>Write $f+f_xh+f_yk+\tfrac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)$ with $h=x-a$, $k=y-b$.</li><li>Linearisation = drop the quadratic terms. Evaluate for a nearby point if asked.</li></ol>`},
{name:'D. Stationary points and classification (second-derivative test)',
 recognise:'“Find and classify the critical points.”',
 steps:R`<ol class="steps"><li>Solve $f_x=0,f_y=0$ (all solutions, include $\pm$ combinations).</li><li>Hessian; for each point compute $f_{xx},f_{yy},f_{xy}$ and $D$ (table).</li><li>Conclude min / max / saddle; state $f$ at each; mention if inconclusive ($D=0$).</li></ol>`},
{name:'E. Hessian of a given function; positive-definite? convex?',
 recognise:'“Compute the Hessian at …; is it positive definite?”',
 steps:R`<ol class="steps"><li>All second partials; check symmetry $f_{xy}=f_{yx}$.</li><li>Evaluate at the point; test with Sylvester ($f_{xx}>0$, $D>0$) or eigenvalues.</li><li>Convex on a region only if $H\succeq0$ for every point of it.</li></ol>`},
{name:'F. Quadratic forms $f=x^TQx+a^Tx$',
 recognise:'“Find the gradient and the stationary point; Hessian.”',
 steps:R`<ol class="steps"><li>$\nabla f=x^T(Q+Q^T)+a^T$; $H=Q+Q^T$ (constant).</li><li>Stationary point: $(Q+Q^T)x=-a$.</li><li>Classify by definiteness of $Q+Q^T$.</li></ol>`,
 pitfall:'Using $2Qx$ when $Q$ is not symmetric.'}
],

examples:[
{title:'Example 1 – Maclaurin polynomial and error bound', level:'easy', body:R`
<p>Degree-3 Maclaurin polynomial of $e^x$; approximate $e^{0.2}$ and bound the error.</p>
<ol class="steps">
<li>All derivatives of $e^x$ at $0$ equal $1$: $T_3(x)=1+x+\frac{x^2}{2}+\frac{x^3}{6}$.</li>
<li>$T_3(0.2)=1+0.2+0.02+0.001333=1.221333$ (true $e^{0.2}=1.221403$).</li>
<li>Remainder $=\frac{e^c}{4!}(0.2)^4$ with $c\in(0,0.2)$: $\le\frac{e^{0.2}\cdot0.0016}{24}\approx8.1\times10^{-5}$; actual error $7.0\times10^{-5}$ ✓ within the bound.</li></ol>`},
{title:'Example 2 – second-order approximation of $\\sqrt{x}$', level:'medium', body:R`
<p>Approximate $\sqrt{4.2}$ using $T_2$ at $x_0=4$.</p>
<ol class="steps">
<li>$f=\sqrt x=2$; $f'=\frac1{2\sqrt x}=\frac14$; $f''=-\frac14x^{-3/2}=-\frac1{32}$ at $x=4$.</li>
<li>$T_2(x)=2+\frac14(x-4)-\frac1{64}(x-4)^2$. <span class="why">Why $1/64$: $\frac{f''}{2!}=-\frac1{64}$ – the factorial matters.</span></li>
<li>$T_2(4.2)=2+0.05-0.000625=2.049375$ (true $2.049390$).</li></ol>`},
{title:'Example 3 – two-variable Taylor expansion', level:'medium', body:R`
<p>$f(x,y)=x^2y+y^3$ about $(1,1)$.</p>
<ol class="steps">
<li>$f=2$; $f_x=2xy=2$; $f_y=x^2+3y^2=4$; $f_{xx}=2y=2$; $f_{xy}=2x=2$; $f_{yy}=6y=6$.</li>
<li>$T_2=2+2h+4k+\tfrac12(2h^2+2\cdot2hk+6k^2)=2+2h+4k+h^2+2hk+3k^2$.</li>
<li>At $(1.1,0.9)$: $h=0.1,k=-0.1$: $2+0.2-0.4+0.01-0.02+0.03=1.82$ (true value $1.818$). Linearisation alone gives $1.8$.</li></ol>`},
{title:'Example 4 – classify the stationary points', level:'medium', body:R`
<p>$f(x,y)=x^3-3x+y^2-2y$.</p>
<ol class="steps">
<li>$f_x=3x^2-3=0\Rightarrow x=\pm1$; $f_y=2y-2=0\Rightarrow y=1$. Points $(1,1)$ and $(-1,1)$.</li>
<li>$f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$.</li>
<li>$(1,1)$: $f_{xx}=6>0$, $D=12>0$ ⇒ <b>local minimum</b>, $f=-3$. $(-1,1)$: $D=-12<0$ ⇒ <b>saddle</b>, $f=1$.</li></ol>`},
{title:'Example 5 – positive definiteness of a quadratic form', level:'easy', body:R`
<p>$f=x^2+4xy+5y^2$. Convex? Where is the minimum?</p>
<ol class="steps">
<li>$H=\begin{pmatrix}2&4\\4&10\end{pmatrix}$; $f_{xx}=2>0$, $D=20-16=4>0$ ⇒ positive definite ⇒ convex.</li>
<li>$\nabla f=0$: $2x+4y=0$, $4x+10y=0\Rightarrow x=y=0$: the global minimum, $f=0$.</li></ol>`},
{title:'Example 6 – a saddle', level:'easy', body:R`
<p>$g=x^2+4xy+y^2$: $H=\begin{pmatrix}2&4\\4&2\end{pmatrix}$, $D=4-16=-12<0$ ⇒ indefinite (eigenvalues $6,-2$) ⇒ the origin is a <b>saddle</b>; $g$ is not convex.</p>`},
{title:'Example 7 – linearisation (tangent plane)', level:'medium', body:R`
<p>$f=\sqrt{x^2+y^2}$ near $(3,4)$.</p>
<ol class="steps">
<li>$f=5$, $f_x=\frac xf=0.6$, $f_y=0.8$. $L(x,y)=5+0.6(x-3)+0.8(y-4)$.</li>
<li>$L(3.1,3.9)=5+0.06-0.08=4.98$; true $\sqrt{24.82}=4.98197$ (error $2\times10^{-3}$, from the second-order terms).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Forgetting $1/k!$</b> (even though one slide does).</div>
<div class="mistake"><b>2. Wrong sign/centre:</b> $(x-x_0)$ not $(x+x_0)$.</div>
<div class="mistake"><b>3. Missing stationary points</b> (the $\pm$ pairs) – see the Combined-set “four stationary points” type.</div>
<div class="mistake"><b>4. Classifying with $f_{xx}$ alone</b> when $D<0$ (that is a saddle whatever the sign of $f_{xx}$).</div>
<div class="mistake"><b>5. Hessian of $x^TQx$ for non-symmetric $Q$:</b> it is $Q+Q^T$, not $2Q$.</div>
<div class="mistake"><b>6. $D=0$:</b> the test says nothing – do not claim a type.</div>
<div class="mistake"><b>7. Taylor expansion at a non-stationary point:</b> the linear term is present; do not drop it.</div>
<div class="tip">Always give the <i>value</i> of $f$ at each stationary point; it is usually a mark.</div>`,

revision: R`
<div class="card"><h3>Taylor &amp; Hessian – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Formula</th></tr>
<tr><td>Taylor polynomial</td><td>$T_n=\sum_{k\le n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$; Maclaurin $x_0=0$</td></tr>
<tr><td>Remainder</td><td>$\frac{f^{(n)}(c)}{n!}(b-a)^n$</td></tr>
<tr><td>Standard series</td><td>$e^x$, $\sin x$, $\cos x$, $\ln(1+x)$</td></tr>
<tr><td>2-var, order 2</td><td>$f+f_xh+f_yk+\frac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)=f+\nabla f\,h+\frac12h^THh$</td></tr>
<tr><td>Hessian</td><td>$\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}$; quadratic $x^TQx$: $Q+Q^T$</td></tr>
<tr><td>Test</td><td>$D=f_{xx}f_{yy}-f_{xy}^2$: $D>0,f_{xx}>0$ min; $D>0,f_{xx}<0$ max; $D<0$ saddle; $D=0$ ?</td></tr>
<tr><td>Sylvester</td><td>PD iff leading minors $>0$; convex iff $H\succeq0$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> missing $\pm$ stationary points; $f_{xx}$ alone; missing $1/k!$.</div></div>`
});
MFML.addFormulas([
{topic:'taylor', name:'Taylor polynomial', tex:R`T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k`, cond:R`Maclaurin: $x_0=0$`, slide:'L6 p.7–8', tags:'taylor series'},
{topic:'taylor', name:'Taylor with remainder', tex:R`f(b)=\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(b-a)^k+\frac{f^{(n)}(c)}{n!}(b-a)^n`, cond:R`some $c\in(a,b)$`, slide:'L8 p.4, p.11', tags:'remainder error'},
{topic:'taylor', name:'Maclaurin series', tex:R`e^x=\sum\tfrac{x^k}{k!},\ \sin x=\sum\tfrac{(-1)^kx^{2k+1}}{(2k+1)!},\ \cos x=\sum\tfrac{(-1)^kx^{2k}}{(2k)!}`, cond:R`$\sin x+\cos x$: L6 p.11`, slide:'L6 p.10–11', tags:'series'},
{topic:'taylor', name:'Two-variable Taylor (order 2)', tex:R`f+f_xh+f_yk+\tfrac12(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2)`, cond:R`matrix form $f+\nabla f\,\mathbf h+\frac12\mathbf h^TH\mathbf h$`, slide:'L8 p.12–14', tags:'multivariate taylor'},
{topic:'taylor', name:'Hessian', tex:R`H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{pmatrix}`, cond:R`symmetric for $C^2$ functions`, slide:'L8 p.17, p.19', tags:'second derivatives'},
{topic:'taylor', name:'Second-derivative test', tex:R`D=f_{xx}f_{yy}-f_{xy}^2:\ D>0,f_{xx}>0\to\min;\ D>0,f_{xx}<0\to\max;\ D<0\to\text{saddle}`, cond:R`at $\nabla f=0$`, slide:'L8 p.16', tags:'classify stationary'},
{topic:'taylor', name:'Sylvester criterion', tex:R`H\succ0\iff D_1,D_2,\dots>0`, cond:R`negative definite: signs alternate starting with $-$`, slide:'L8 p.18–19', tags:'positive definite'},
{topic:'taylor', name:'Quadratic form gradient/Hessian', tex:R`\nabla(x^TQx+a^Tx)=x^T(Q+Q^T)+a^T,\ H=Q+Q^T`, cond:R``, slide:'L7 p.4', tags:'identity'}
]);
MFML.addQuiz([
{topic:'taylor', q:R`The degree-2 Taylor polynomial of $f$ at $x_0$ is $f(x_0)+f'(x_0)(x-x_0)+\ldots$`, opts:[R`$f''(x_0)(x-x_0)^2$`, R`$\tfrac12f''(x_0)(x-x_0)^2$`, R`$\tfrac1{2}f'(x_0)(x-x_0)^2$`, R`$2f''(x_0)(x-x_0)^2$`], ans:1, why:'Divide by $2!$.'},
{topic:'taylor', q:R`At a stationary point $f_{xx}=3,\ f_{yy}=1,\ f_{xy}=2$. It is a…`, opts:['minimum','maximum','saddle','inconclusive'], ans:2, why:'$D=3-4=-1<0$.'},
{topic:'taylor', q:R`$f=x^TQx$ with non-symmetric $Q$ has Hessian…`, opts:[R`$2Q$`, R`$Q+Q^T$`, R`$Q^TQ$`, R`$Q$`], ans:1, why:'L7 p.4 identity.'},
{topic:'taylor', q:R`A symmetric $2\times2$ Hessian with $f_{xx}>0$ and $D>0$ is…`, opts:['indefinite','positive definite','negative definite','singular'], ans:1, why:'Sylvester.'},
{topic:'taylor', q:R`First-order Taylor approximation of $f$ at $a$ is…`, opts:['a parabola','the tangent line/plane','a constant','the Hessian'], ans:1, why:'Linearisation.'}
]);
})();
