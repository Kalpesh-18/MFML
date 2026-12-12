(function(){
const R = String.raw;
MFML.addTopic({
id:'kkt',
title:'Constrained optimisation: Lagrange, KKT, duality, convexity',
sessions:'Sessions 9–11 (convex/Lagrange), 14 (KKT) · handout M5; MML §7.2–7.3',
slides:'L11 slides p.20–34 · L14 slides p.3–11 · L12 slides p.14–15 (Lagrange geometry)',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>You want the lowest point of a landscape $f$, but you must stay inside the allowed region (the constraints). At a constrained optimum on a boundary, you cannot move along the boundary to improve – so the <b>gradient of $f$ is perpendicular to the boundary</b>, i.e. <b>parallel to the gradient of the constraint</b>. The proportionality constant is the <b>Lagrange multiplier</b> $\lambda$. This single idea powers PCA (L12 p.14–15) and the SVM.</p></div>
<div class="card"><h3>What the multiplier means</h3>
<p>$\lambda$ is the <b>shadow price</b>: how much the optimal value changes if you relax the constraint by one unit. For an inequality constraint the multiplier is $\ge0$ and is only non-zero when the constraint is <b>active</b> (you are touching the wall). If the unconstrained minimum already satisfies the constraint, the wall is irrelevant: $\lambda=0$.</p></div>
<div class="card"><h3>Duality in one paragraph</h3>
<p>For any multipliers $\lambda\ge0$, the Lagrangian minimised over $x$ gives a <b>lower bound</b> on the true optimum (<i>weak duality</i>): $d^*\le p^*$. The dual problem looks for the best (highest) lower bound. For convex problems with a strictly feasible point (Slater) the bound is tight: $d^*=p^*$ (<i>strong duality</i>). The SVM is solved through its dual.</p></div>`,

essentials: R`
<h3>1. Standard form <span class="small">(L14 p.3)</span></h3>
<div class="def">$$\min_x f(x)\quad\text{s.t.}\quad g_i(x)\le0\ (i=1..m),\qquad h_j(x)=0\ (j=1..p).$$
<b>Convert first:</b> $\max f\to\min(-f)$; $g\ge c\to c-g\le0$; $h=c\to h-c=0$. (Skipping the conversion is the commonest cause of sign errors.)</div>

<h3>2. Equality constraints only <span class="small">(L12 p.14–15)</span></h3>
<div class="thm"><b class="h">Lagrange condition.</b> At a constrained extremum $\nabla f=\lambda\nabla h$ and $h(x)=0$. With several constraints $\nabla f=\sum_j\lambda_j\nabla h_j$. (Equivalently, with the Lagrangian $L=f+\lambda h$: $\nabla_xL=0$, $\nabla_\lambda L=h=0$; the sign of $\lambda$ differs by convention.) Solve the $n+p$ equations in $n+p$ unknowns.</div>

<h3>3. Lagrangian with inequalities <span class="small">(L11 p.20–24; L14 p.4)</span></h3>
<div class="def"><b class="h">Lagrangian</b> (L14 notation): $\mathcal L(x,\lambda,\nu)=f(x)+\sum_i\lambda_ig_i(x)+\sum_j\nu_jh_j(x)$, with $\lambda_i\ge0$ ($\nu_j$ free). L11's version has only inequalities: $\mathcal L(x,\lambda)=f(x)+\lambda^Tg(x)$.<br>
Key fact: $\max_{\lambda\ge0}\mathcal L(x,\lambda)=f(x)$ if $x$ is feasible and $+\infty$ otherwise, so $p^*=\min_x\max_{\lambda\ge0}\mathcal L$.</div>

<h3>4. KKT conditions <span class="small">(L14 p.11)</span></h3>
<div class="thm"><b class="h">KKT.</b> $x^*,\lambda^*,\nu^*$ satisfy KKT if
<ol>
<li><b>Primal feasibility:</b> $g_i(x^*)\le0$, $h_j(x^*)=0$.</li>
<li><b>Dual feasibility:</b> $\lambda_i^*\ge0$.</li>
<li><b>Complementary slackness:</b> $\lambda_i^*g_i(x^*)=0$ for every $i$.</li>
<li><b>Stationarity:</b> $\nabla f(x^*)+\sum_i\lambda_i^*\nabla g_i(x^*)+\sum_j\nu_j^*\nabla h_j(x^*)=0$.</li></ol>
<b>Necessary</b> if strong duality holds (L14 p.11); <b>sufficient</b> when the problem is convex (not stated on the slides, but standard).</div>
<div class="def"><b class="h">Case method (how to solve by hand).</b> For each inequality decide <i>active</i> ($g_i=0$, $\lambda_i\ge0$) or <i>inactive</i> ($\lambda_i=0$, need $g_i<0$). With $m$ inequalities there are $2^m$ patterns: solve each, then check feasibility of the inactive constraints and $\lambda_i\ge0$ of the active ones. The first consistent pattern is the answer (convex case: unique).</div>

<h3>5. Convexity <span class="small">(L11 p.27–28)</span></h3>
<div class="def"><b class="h">Convex set:</b> $x,y\in C\Rightarrow\theta x+(1-\theta)y\in C$ for $\theta\in[0,1]$. <b>Convex function:</b> $f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y)$; first-order: $f(y)\ge f(x)+\nabla f(x)(y-x)$.<br>
<b>Test (twice differentiable):</b> $f$ convex $\iff$ Hessian $H_f(x)$ positive semi-definite for all $x$ (1-D: $f''\ge0$). Check with eigenvalues $\ge0$ or leading minors / Sylvester. <span class="small">(Hessian test is from L8; not repeated on the L11 slide.)</span><br>
<b>Convex optimisation problem:</b> $f$ and $g_i$ convex, $h_j$ <b>affine</b> (the slide says “convex”, the textbook requires affine). Then every local minimum is global.</div>

<h3>6. Duality <span class="small">(L11 p.22–25, 29–34; L14 p.6–10)</span></h3>
<div class="thm"><b class="h">Dual function and problem.</b> $\mathcal D(\lambda)=\min_x\mathcal L(x,\lambda)$ (unconstrained in $x$). Dual: $\max_{\lambda\ge0}\mathcal D(\lambda)$. $\mathcal D$ is <b>concave</b> even if $f,g$ are not convex (pointwise minimum of affine functions, L11 p.34).<br>
<b>Weak duality:</b> $\max_{\lambda\ge0}\min_x\mathcal L\le\min_x\max_{\lambda\ge0}\mathcal L$, i.e. $d^*\le p^*$ always (from the minimax inequality, L11 p.23).<br>
<b>Strong duality ($d^*=p^*$):</b> holds for convex problems satisfying <b>Slater's condition</b>: $f,g_i$ convex, $h_j$ affine, and a strictly feasible point exists ($g_i(\bar x)<0$, $h_j(\bar x)=0$) (L14 p.10).</div>
<div class="thm"><b class="h">Linear program</b> (L11 p.29–31): primal $\min c^Tx$ s.t. $Ax\le b$. $\mathcal L=(c+A^T\lambda)^Tx-\lambda^Tb$; $\partial_x\mathcal L=0\Rightarrow c+A^T\lambda=0$ and $\mathcal D=-\lambda^Tb$. <b>Dual LP:</b> $\max_\lambda-b^T\lambda$ s.t. $c+A^T\lambda=0,\ \lambda\ge0$.</div>
<div class="thm"><b class="h">Quadratic program</b> (L11 p.32–33; L14 p.5–7): $\min\tfrac12x^TQx+c^Tx$ s.t. $Ax\le b$, $Q$ symmetric positive definite. $\mathcal L=\tfrac12x^TQx+(c+A^T\lambda)^Tx-\lambda^Tb$; $\partial_x\mathcal L=0\Rightarrow Qx+c+A^T\lambda=0$, so $x=-Q^{-1}(c+A^T\lambda)$ <span class="small">(Lecture 14 slide 7 omits the minus sign)</span>.<br>
<b>Dual QP:</b> $\max_{\lambda\ge0}\ -\tfrac12(c+A^T\lambda)^TQ^{-1}(c+A^T\lambda)-\lambda^Tb$.</div>
<div class="note"><b>Equality constraints:</b> write $h_j=0$ as two inequalities; the resulting multiplier $\nu_j$ is <b>unrestricted in sign</b> (L11 p.26).</div>
<div class="warn"><b>Notation clash.</b> L14: $\lambda_i$ (inequality), $\nu_j$ (equality). L15 (SVM): $\alpha_i$ with $\mathcal L=\ldots-\sum\alpha_i[\,y_i(\cdot)-1]$. The KKT practice set: $\mu$ (inequality), $\lambda$ (equality), and $\nabla f=\lambda\nabla h$. All equivalent; follow the notation of the question.</div>
`,

types:[
{name:'A. Equality constraint: Lagrange (closest point, maximise area/product…)',
 recognise:'“Maximise/minimise … subject to $h(x,y)=c$.”',
 steps:R`<ol class="steps"><li>Write $f$ and $h(x,y)=0$ (move constants across).</li><li>Compute $\nabla f$ and $\nabla h$; set $\nabla f=\lambda\nabla h$ (component equations).</li><li>Solve those with $h=0$ (eliminate $\lambda$ by dividing the two component equations or substituting).</li><li>Give $x^*$, $\lambda^*$ (interpretation: $\lambda=df^*/dc$) and $f^*$. Say why it is a max/min (second-derivative test, or convexity).</li></ol>`,
 pitfall:'Maximising: do not convert signs inconsistently; check that the stationary point is the right type.'},
{name:'B. One inequality (KKT, active or inactive)',
 recognise:'“Minimise … subject to $g(x)\\le0$. Write the KKT conditions.”',
 steps:R`<ol class="steps"><li>Standard form $g\le0$ (convert $\ge$!). $L=f+\mu g$.</li><li>Write K1 stationarity, K2 feasibility, K3 $\mu\ge0$, K4 $\mu g=0$ explicitly.</li><li>Case 1: $\mu=0$ (inactive): solve $\nabla f=0$; if $g\le0$ you are done. Case 2: $g=0$ (active): solve stationarity with $g=0$, then check $\mu\ge0$.</li></ol>`},
{name:'C. Several inequalities: enumerate cases',
 recognise:'“Enumerate all active/inactive patterns.”',
 steps:R`<ol class="steps"><li>Write all stationarity equations with $\mu_1,\mu_2,\dots$.</li><li>For each of the $2^m$ patterns solve; reject if any inactive constraint is violated or any active multiplier is negative. Present a small table.</li></ol>`},
{name:'D. Write the dual (LP / QP / simple problem)',
 recognise:'“Derive the dual”, “find $\\mathcal D(\\lambda)$ and solve the dual”.',
 steps:R`<ol class="steps"><li>Standard form; Lagrangian with $\lambda\ge0$.</li><li>$\mathcal D(\lambda)=\min_x\mathcal L$: set $\nabla_x\mathcal L=0$, substitute back (LP: $c+A^T\lambda=0$ becomes a constraint).</li><li>Maximise $\mathcal D$ over $\lambda\ge0$. Compare with the primal: $d^*\le p^*$; equal under Slater.</li></ol>`},
{name:'E. Verify a candidate / strong duality',
 recognise:'“Is $x^*$ optimal? Find the multipliers.”',
 steps:R`<ol class="steps"><li>Check primal feasibility. Identify active constraints.</li><li>Solve stationarity for the multipliers of the active constraints; check $\mu\ge0$ and $\mu=0$ for inactive ones.</li><li>If the problem is convex, KKT is sufficient ⇒ optimal. Optionally check $p^*=d^*$.</li></ol>`},
{name:'F. Convexity check',
 recognise:'“Show $f$ is convex”, “is the feasible set convex?”',
 steps:R`<ol class="steps"><li>Compute the Hessian. 1-D: $f''\ge0$. 2-D: $f_{xx}\ge0$ and $\det H\ge0$ (for strict: $>0$) everywhere; or eigenvalues $\ge0$.</li><li>Sums of convex functions are convex; $\{g\le0\}$ is convex if $g$ is convex; intersections of convex sets are convex.</li></ol>`},
{name:'G. Slater / does strong duality hold?',
 recognise:'“Does Slater hold for …?” (L14 p.10: $\\min x^4+y^4$ s.t. $x^2+y^2\\le3$).',
 steps:R`<ol class="steps"><li>Check $f$, $g_i$ convex and $h_j$ affine.</li><li>Exhibit a strictly feasible point ($g_i<0$): e.g. $(0,0)$ gives $g=-3<0$. Then strong duality holds.</li></ol>`}
],

examples:[
{title:'Example 1 – equality constraint (the nearest point on a line)', level:'easy', body:R`
<p>Minimise $f=x^2+y^2$ subject to $x+y=2$.</p>
<ol class="steps">
<li>$h=x+y-2$. $\nabla f=(2x,2y)$, $\nabla h=(1,1)$. Condition $\nabla f=\lambda\nabla h$: $2x=\lambda$, $2y=\lambda$ ⇒ $x=y$.</li>
<li>Constraint: $2x=2\Rightarrow x=y=1$, $\lambda=2$, $f^*=2$. <span class="why">Why: the closest point of the line to the origin is where the circle $x^2+y^2=r^2$ just touches the line, so the gradients are parallel.</span></li>
<li>Interpretation: $\lambda=df^*/dc$ where $c$ is the right-hand side: $f^*=c^2/2\Rightarrow df^*/dc=c=2$ ✓.</li></ol>`},
{title:'Example 2 – maximise a product with a budget', level:'easy', body:R`
<p>Maximise $A=xy$ subject to $2x+y=40$.</p>
<ol class="steps">
<li>$\nabla A=(y,x)=\lambda(2,1)$ ⇒ $y=2\lambda$, $x=\lambda$.</li>
<li>$2x+y=2\lambda+2\lambda=40\Rightarrow\lambda=10$: $x=10$, $y=20$, $A=200$.</li>
<li>It is a maximum: substitute $y=40-2x$: $A=40x-2x^2$ is a downward parabola, maximum at $x=10$ ✓.</li></ol>`},
{title:'Example 3 – one inequality (active constraint)', level:'medium', body:R`
<p>Minimise $f=(x-3)^2+(y-2)^2$ subject to $x+y\le2$.</p>
<ol class="steps">
<li>$g=x+y-2\le0$; $L=f+\mu g$. Stationarity: $2(x-3)+\mu=0$, $2(y-2)+\mu=0$ ⇒ $x=3-\mu/2$, $y=2-\mu/2$.</li>
<li>Case $\mu=0$: $(3,2)$, but $g=3>0$ violates ⇒ reject.</li>
<li>Case $g=0$: $x+y=5-\mu=2\Rightarrow\mu=3\ge0$ ✓. $x=1.5,\ y=0.5$, $f^*=2.25+2.25=4.5$. KKT (feasible, $\mu\ge0$, $\mu g=0$, stationary) all hold and the problem is convex ⇒ global optimum.</li></ol>`},
{title:'Example 4 – two inequalities, four cases', level:'exam', body:R`
<p>Minimise $f=x^2+y^2$ subject to $x+y\ge2$ and $x\le\tfrac12$.</p>
<ol class="steps">
<li>Standard form: $g_1=2-x-y\le0$, $g_2=x-\tfrac12\le0$. $L=x^2+y^2+\mu_1(2-x-y)+\mu_2(x-\tfrac12)$. Stationarity: $2x-\mu_1+\mu_2=0$, $2y-\mu_1=0$.</li>
<li><b>None active</b> ($\mu_1=\mu_2=0$): $(0,0)$, violates $g_1$. <b>Only $g_1$ active:</b> $\mu_2=0$, $x=y=\mu_1/2$, $x+y=2\Rightarrow(1,1)$, violates $g_2$ ($1>\tfrac12$). <b>Only $g_2$ active:</b> $x=\tfrac12$, $\mu_1=0\Rightarrow y=0$, then $g_1=1.5>0$ violated.</li>
<li><b>Both active:</b> $x=\tfrac12$, $y=\tfrac32$. $\mu_1=2y=3\ge0$, $\mu_2=\mu_1-2x=2\ge0$ ✓. $f^*=\tfrac14+\tfrac94=2.5$. Convex ⇒ optimal.</li></ol>`},
{title:'Example 5 – dual of a QP, weak and strong duality', level:'exam', body:R`
<p>Primal: $\min\tfrac12x^2$ s.t. $x\ge1$.</p>
<ol class="steps">
<li>Standard form $g=1-x\le0$. In the slide's QP form: $Q=1,\ c=0,\ A=-1,\ b=-1$.</li>
<li>$\mathcal L=\tfrac12x^2+\lambda(1-x)$; $\partial_x\mathcal L=x-\lambda=0\Rightarrow x=\lambda$ ($=-Q^{-1}(c+A^T\lambda)=\lambda$ ✓, the sign matters).</li>
<li>$\mathcal D(\lambda)=\tfrac12\lambda^2+\lambda-\lambda^2=\lambda-\tfrac12\lambda^2$. Slide formula: $-\tfrac12(A^T\lambda)^TQ^{-1}(A^T\lambda)-\lambda^Tb=-\tfrac12\lambda^2+\lambda$ ✓.</li>
<li>Dual: $\max_{\lambda\ge0}\lambda-\tfrac12\lambda^2$ ⇒ $\lambda^*=1$, $d^*=\tfrac12$. Primal: $x^*=1$, $p^*=\tfrac12$. <b>Strong duality</b> ✓ (Slater: $\bar x=2$ is strictly feasible). Weak duality: $\mathcal D(\lambda)\le\tfrac12$ for every $\lambda$, e.g. $\mathcal D(0.5)=0.375$.</li></ol>`},
{title:'Example 6 – dual of an LP (slide form)', level:'exam', body:R`
<p>Primal: $\min 2x_1+3x_2$ s.t. $x_1+x_2\ge4,\ x_1\ge0,\ x_2\ge0$.</p>
<ol class="steps">
<li>Slide form $\min c^Tx$, $Ax\le b$: $c=(2,3)^T$, $A=\begin{pmatrix}-1&-1\\-1&0\\0&-1\end{pmatrix}$, $b=(-4,0,0)^T$.</li>
<li>Dual: $\max-b^T\lambda=4\lambda_1$ s.t. $c+A^T\lambda=0$: $2-\lambda_1-\lambda_2=0$, $3-\lambda_1-\lambda_3=0$, $\lambda\ge0$.</li>
<li>$\lambda_2=2-\lambda_1\ge0\Rightarrow\lambda_1\le2$ (and $\lambda_3=3-\lambda_1\ge0$). Maximise $4\lambda_1$: $\lambda_1=2$, $d^*=8$.</li>
<li>Primal check: cheapest way to reach $x_1+x_2=4$ is $x_1=4,x_2=0$: $p^*=8$ ✓ strong duality.</li></ol>`},
{title:'Example 7 – convexity via the Hessian', level:'easy', body:R`
<p>(a) $f=x^2+xy+y^2$. (b) $g=x^2-y^2$. Are they convex?</p>
<ol class="steps">
<li>(a) $H=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $f_{xx}=2>0$, $\det H=3>0$ ⇒ positive definite ⇒ <b>convex</b> (eigenvalues $3,1$).</li>
<li>(b) $H=\begin{pmatrix}2&0\\0&-2\end{pmatrix}$: eigenvalues $2,-2$ ⇒ indefinite ⇒ <b>not convex</b> (saddle).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Not converting to standard form.</b> For $x+y\ge2$ use $g=2-x-y\le0$ (practice-set LKD-7: skipping this makes every candidate infeasible).</div>
<div class="mistake"><b>2. Forgetting to check $\mu\ge0$</b> (and feasibility of inactive constraints). A stationary point with a negative multiplier is not a solution of that case.</div>
<div class="mistake"><b>3. Stopping after one case.</b> For two constraints, show all four patterns.</div>
<div class="mistake"><b>4. Sign of the multiplier for equalities</b> – any sign allowed; for inequalities $\ge0$ only.</div>
<div class="mistake"><b>5. Dual QP: dropping the minus in $x=-Q^{-1}(c+A^T\lambda)$</b> (Lecture 14 slide 7 has this typo; the dual function on the slide is right).</div>
<div class="mistake"><b>6. Claiming strong duality without checking convexity and a strictly feasible point.</b></div>
<div class="mistake"><b>7. “$\mu g=0$ means $g=0$.”</b> It means $\mu=0$ <i>or</i> $g=0$.</div>
<div class="mistake"><b>8. Maximisation problems:</b> convert to $\min(-f)$ (or be consistent about which way the inequality on $\mu$ goes).</div>
<div class="tip"><b>Always finish with:</b> “feasible ✓, $\mu\ge0$ ✓, $\mu g=0$ ✓, stationary ✓; convex ⇒ KKT sufficient ⇒ global optimum.”</div>`,

revision: R`
<div class="card"><h3>Lagrange · KKT · duality – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>Standard form</td><td>$\min f$, $g_i\le0$, $h_j=0$ ($\max\to\min(-f)$; $\ge\to$ flip)</td></tr>
<tr><td>Equality only</td><td>$\nabla f=\lambda\nabla h$, $h=0$</td></tr>
<tr><td>Lagrangian</td><td>$\mathcal L=f+\sum\lambda_ig_i+\sum\nu_jh_j$, $\lambda_i\ge0$, $\nu_j$ free</td></tr>
<tr><td>KKT</td><td>feasible; $\lambda\ge0$; $\lambda_ig_i=0$; $\nabla f+\sum\lambda_i\nabla g_i+\sum\nu_j\nabla h_j=0$</td></tr>
<tr><td>Cases</td><td>$2^m$ active/inactive patterns; reject infeasible or negative multiplier</td></tr>
<tr><td>Convex</td><td>$H\succeq0$; problem convex if $f,g$ convex, $h$ affine ⇒ KKT sufficient</td></tr>
<tr><td>Dual</td><td>$\mathcal D(\lambda)=\min_x\mathcal L$ (concave); $\max_{\lambda\ge0}\mathcal D$; $d^*\le p^*$</td></tr>
<tr><td>Strong duality</td><td>convex + Slater (strictly feasible point) ⇒ $d^*=p^*$</td></tr>
<tr><td>LP dual</td><td>$\max-b^T\lambda$ s.t. $c+A^T\lambda=0$, $\lambda\ge0$</td></tr>
<tr><td>QP dual</td><td>$x=-Q^{-1}(c+A^T\lambda)$; $\max-\tfrac12(c+A^T\lambda)^TQ^{-1}(c+A^T\lambda)-\lambda^Tb$</td></tr>
<tr><td>Meaning of $\lambda$</td><td>shadow price $df^*/dc$; $\lambda>0$ only for active constraints</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> no standard form; no multiplier-sign check; missing cases; sign slip in $x=-Q^{-1}(\cdot)$.</div></div>`
});
})();
