(function(){
const R = String.raw;
MFML.addTopic({
id:'svm',
title:'Support vector machines & kernels',
sessions:'Sessions 14–16 (handout M7; MML book §12.1–12.4; T2 §6.4)',
slides:'L14 slides p.14–18 (kernels) · L15 slides p.3–27 · NO slides for session 16',
visuals:['svmViz'],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>Many lines can separate two classes. The SVM chooses the one with the <b>widest empty street</b> between the classes. A wide street is robust: a small wiggle in a new point does not flip its class. Only the few points <b>touching the street</b> (the <b>support vectors</b>) decide the line; all other points could be deleted without changing it.</p>
<p>When no straight line works (XOR, circles) the <b>kernel trick</b> lets the SVM draw a curved boundary by working implicitly in a richer feature space, without ever computing the new features.</p></div>
<div class="card"><h3>The maths in four moves</h3><ol>
<li><b>Primal:</b> maximise the margin $2/\|w\|$ ⇔ minimise $\tfrac12\|w\|^2$ subject to $y_i(w^Tx_i+b)\ge1$ (a convex quadratic program).</li>
<li><b>Lagrangian + KKT</b> (topic 4) turn it into a problem in the multipliers $\alpha_i$: this is the <b>dual</b>.</li>
<li>Solution: $w=\sum_i\alpha_iy_ix_i$; $\alpha_i>0$ only for support vectors; $b$ from any support vector.</li>
<li><b>Kernel:</b> the dual and the classifier use data only through dot products $x_i\cdot x_j$; replace them by $K(x_i,x_j)$.</li></ol></div>
<div class="card"><h3>Why it matters for the exam</h3>
<p>This topic is worth about <b>10 marks</b> in the practice paper (a hard-margin question of 5 and a kernel question of 5), the pieces are very mechanical, and they build on KKT and eigen-ideas you already know. <b>Session 16 (kernel SVM) has no slides</b>, so the recipe in “Problem types D” must be learned beforehand.</p></div>`,

essentials: R`
<h3>1. Margin and the primal problem <span class="small">(L15 p.3, p.7; companion Ch.2–5)</span></h3>
<div class="def"><b class="h">Linear classifier.</b> $f(x)=w^Tx+b$; predict $\operatorname{sign}f(x)$. Labels $y_i\in\{-1,+1\}$. A point is correctly classified iff $y_if(x_i)>0$.</div>
<div class="thm"><b class="h">Hard-margin SVM (primal).</b>
$$\min_{w,b}\ \tfrac12\|w\|^2\quad\text{s.t.}\quad y_i(w^Tx_i+b)\ge1\ \ \forall i.$$
In this canonical scaling the nearest points have $y_if=1$, and the <b>margin</b> (width of the street) is $\dfrac{2}{\|w\|}$. The distance of a point $z$ to the boundary is $\dfrac{|w^Tz+b|}{\|w\|}$. <span class="small">Careful: some documents (e.g. the practice paper, Q6) define “margin” as $1/\|w\|$ (half the street). Use the question's definition.</span></div>
<div class="warn"><b>Condition.</b> Hard margin needs linearly separable data; otherwise the feasible set is empty (use the soft margin).</div>

<h3>2. Lagrangian, KKT and the dual <span class="small">(L15 p.4–9)</span></h3>
<div class="thm"><b class="h">Lagrangian</b> (L15's form): $L(w,b,\alpha)=\tfrac12\|w\|^2-\sum_i\alpha_i\big[y_i(w^Tx_i+b)-1\big]$, $\alpha_i\ge0$.<br>
<b>Stationarity:</b> $\partial L/\partial w=0\Rightarrow w=\sum_i\alpha_iy_ix_i$; $\partial L/\partial b=0\Rightarrow\sum_i\alpha_iy_i=0$.<br>
<b>KKT:</b> primal feasibility $y_i(w^Tx_i+b)\ge1$; dual feasibility $\alpha_i\ge0$; <b>complementary slackness</b> $\alpha_i\big[y_i(w^Tx_i+b)-1\big]=0$.</div>
<div class="thm"><b class="h">Dual problem</b> (substituting back, L15 p.6):
$$\max_{\alpha}\ \sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_j\,(x_i\cdot x_j)\quad\text{s.t.}\ \alpha_i\ge0,\ \sum_i\alpha_iy_i=0.$$
Strong duality holds (convex problem, linear constraints): optimal dual value $=\tfrac12\|w\|^2$ (a useful check). <span class="small">The slides stop at the formula for $L$; they never state the dual with its constraints. Know it.</span></div>
<div class="def"><b class="h">Support vectors.</b> Complementary slackness: either $\alpha_i=0$ (point strictly outside the street, $y_if>1$) or $y_if(x_i)=1$ (on a margin plane). <b>Support vector = $\alpha_i>0$.</b> A point on a margin plane can still have $\alpha_i=0$ (degenerate case).</div>
<div class="def"><b class="h">Bias and classifier.</b> From any support vector $s$: $b=y_s-w^Tx_s$ (confirm with a second one). Classifier: $f(x)=\sum_i\alpha_iy_i\,(x_i\cdot x)+b$, label $=\operatorname{sign}f(x)$.</div>
<div class="note"><b>Two-point shortcut.</b> For exactly one point of each class (companion Ch.8): $\alpha_1=\alpha_2=\dfrac{2}{\|x_1-x_2\|^2}$, margin $=\|x_1-x_2\|$. <span class="small">Not on the slides.</span></div>
<div class="def"><b class="h">Solving a small linear SVM by hand (L15 p.11–13).</b> Put $\beta_i=\alpha_iy_i$. For every support vector $x_j$: $\sum_i\beta_i(x_i\cdot x_j)+b=y_j$; plus $\sum_i\beta_i=0$. Solve the linear system; then $w=\sum\beta_ix_i$.</div>

<h3>3. Soft margin, hinge loss and gradient descent <span class="small">(L15 p.14–22)</span></h3>
<div class="thm"><b class="h">Soft margin.</b> $\min\ \tfrac12\|w\|^2+C\sum_i\xi_i$ s.t. $y_i(w^Tx_i+b)\ge1-\xi_i,\ \xi_i\ge0$. <br>
$\xi_i=0$: on/outside the street; $0<\xi_i<1$: inside the street but correct side; $\xi_i>1$: misclassified.<br>
<b>$C$ large</b> ⇒ slack is expensive ⇒ narrow street, few errors (→ hard margin). <b>$C$ small</b> ⇒ wide street, more violations tolerated (more regularisation).<br>
<b>Soft dual</b> (not on the slides, companion Ch.10): same as hard dual but $0\le\alpha_i\le C$.</div>
<div class="def"><b class="h">Hinge loss</b> (L15 p.14–16): $L(x_i,y_i)=\max\{0,\ 1-y_i(w^Tx_i+b)\}$ (equals the optimal $\xi_i$). Objective $J(w,b)=\tfrac12\|w\|^2+C\sum_i\max\{0,1-y_i(w^Tx_i+b)\}$.<br>
Subgradient: $\partial L/\partial w=0$ if $y_i(w^Tx_i+b)\ge1$, else $-y_ix_i$; $\partial L/\partial b=0$ or $-y_i$ likewise. Update (batch GD, L15 p.17): $w\leftarrow w-\eta\big(w+C\sum_i\partial L/\partial w\big)$, $b\leftarrow b-\eta\,C\sum_i\partial L/\partial b$.<br>
Hinge values: score $z=y_if$: $z\ge1\to0$; $z=0.5\to0.5$; $z=0\to1$; $z=-0.5\to1.5$.</div>

<h3>4. Kernels <span class="small">(L14 p.14–18 definitions; recipe is companion Ch.11 only)</span></h3>
<div class="def"><b class="h">Kernel trick.</b> Dual and classifier depend only on dot products ⇒ replace $x_i\cdot x_j$ by $K(x_i,x_j)=\phi(x_i)\cdot\phi(x_j)$:
$$\max_\alpha\ \sum\alpha_i-\tfrac12\sum\alpha_i\alpha_jy_iy_jK_{ij},\qquad f(x)=\sum_i\alpha_iy_iK(x_i,x)+b,\qquad b=y_s-\sum_i\alpha_iy_iK(x_i,x_s).$$
The kernel (Gram) matrix $K_{ij}=K(x_i,x_j)$ is $N\times N$ and symmetric.</div>
<table class="tbl"><tr><th>Kernel</th><th>Formula</th><th>Feature space</th></tr>
<tr><td>Linear</td><td>$x\cdot z$</td><td>original</td></tr>
<tr><td>Homogeneous polynomial</td><td>$(x\cdot z)^d$</td><td>2-D, $d=2$: $\phi=(x_1^2,\sqrt2x_1x_2,x_2^2)$</td></tr>
<tr><td>Polynomial</td><td>$(x\cdot z+1)^d$ (slides: $(1+x^Tx')^p$)</td><td>2-D, $d=2$: $\phi=(x_1^2,x_2^2,\sqrt2x_1x_2,\sqrt2x_1,\sqrt2x_2,1)$</td></tr>
<tr><td>RBF</td><td>$\exp(-\gamma\|x-z\|^2)$</td><td>infinite-dimensional</td></tr>
<tr><td>Sigmoid</td><td>$\tanh(\kappa x\cdot z+c)$ (L14 p.17)</td><td>not always PSD</td></tr></table>
<div class="thm"><b class="h">Mercer (L14 p.16).</b> $K$ is a valid kernel iff it is symmetric and the kernel matrix is positive semi-definite for every data set. Feature counts: $(x\cdot z+1)^d$ in $n$ dimensions uses $\binom{n+d}{d}$ features; $(x\cdot z)^d$ uses $\binom{n+d-1}{d}$.</div>
`,

types:[
{name:'A. Hard-margin SVM: verify a given $(w,b)$ and find $\\alpha$ (practice paper Q6 pattern)',
 recognise:'“A solver returns $w=\\dots,b=\\dots$. Check the constraints, name the support vectors, find the multipliers from KKT, the margin, classify new points.”',
 steps:R`<ol class="steps">
<li>Write the primal: $\min\tfrac12\|w\|^2$ s.t. $y_i(w^Tx_i+b)\ge1$ for each point (write each constraint with the numbers).</li>
<li>Compute $y_i(w^Tx_i+b)$ for every point. All $\ge1$ ⇒ feasible. Those equal to $1$ are the candidate support vectors; the others get $\alpha_i=0$ (complementary slackness).</li>
<li>Stationarity: $w=\sum\alpha_iy_ix_i$ and $\sum\alpha_iy_i=0$ over the support vectors ⇒ solve for the $\alpha$'s; check all $\alpha_i\ge0$ (then KKT holds and the solution is optimal because the problem is convex).</li>
<li>Margin: $1/\|w\|$ or $2/\|w\|$ — say which, matching the question.</li>
<li>Classify $x$: $\operatorname{sign}(w^Tx+b)$.</li></ol>`,
 pitfall:'Giving non-zero $\\alpha$ to a point with $y_if>1$; using $2/\\|w\\|$ when the question defines margin as $1/\\|w\\|$ (the paper does).'},
{name:'B. Two-point (or tiny) hard-margin SVM from scratch',
 recognise:'“One positive and one negative point; find $w,b$, the boundary and the margin.”',
 steps:R`<ol class="steps"><li>$\alpha_1=\alpha_2=2/\|x_1-x_2\|^2$ (or solve the dual with $\alpha_1=\alpha_2=\alpha$ from $\sum\alpha_iy_i=0$: $D(\alpha)=2\alpha-\tfrac12\alpha^2\|x_1-x_2\|^2$).</li><li>$w=\alpha(y_1x_1+y_2x_2)$; $b=y_1-w^Tx_1$; check with $x_2$.</li><li>Margin $=\|x_1-x_2\|$ (street width); strong-duality check: dual value $=\tfrac12\|w\|^2=\alpha$.</li></ol>`},
{name:'C. Linear SVM with a given set of support vectors (the L15 p.11–13 pattern)',
 recognise:'“Points … are the support vectors; find $\\alpha$, $w$, $b$.”',
 steps:R`<ol class="steps"><li>Let $\beta_i=\alpha_iy_i$. Compute the dot-product table $x_i\cdot x_j$.</li><li>Write one equation per support vector $\sum_i\beta_i(x_i\cdot x_j)+b=y_j$ and $\sum\beta_i=0$.</li><li>Solve the linear system. Then $w=\sum\beta_ix_i$; $\alpha_i=\beta_iy_i$ must be $\ge0$.</li><li>Check $y_j(w^Tx_j+b)=1$.</li></ol>`},
{name:'D. Kernel SVM dual by hand (practice paper Q7 / companion Q1–Q5) – NOT on the slides',
 recognise:'“Kernel $K(x,z)=(x^Tz+1)^2$. (a) kernel matrix (b) find $\\alpha$ and $b$ (c) classify.”',
 steps:R`<ol class="steps">
<li><b>Kernel matrix.</b> Compute dot products first, then apply the kernel: $K_{ij}=(x_i\cdot x_j+1)^2$. It is symmetric. <span class="why">Why dot products first: it avoids slips with signs ($K(-2,2)=(-4+1)^2=+9$, not $-9$).</span></li>
<li><b>Use symmetry to reduce unknowns.</b> If two points are mirror images with the same label, they get the same $\alpha$. Use $\sum\alpha_iy_i=0$ to relate the others (3 unknowns → 1).</li>
<li><b>Write the dual in one variable</b> $D(a)=\sum\alpha_i-\tfrac12\beta^TK\beta$ with $\beta_i=\alpha_iy_i$; differentiate, set to $0$; check $\alpha_i\ge0$. <i>Shortcut when all points are support vectors:</i> solve the equations $y_jf(x_j)=1$, i.e. $\sum_i\beta_iK_{ij}+b=y_j$, together with $\sum\beta_i=0$.</li>
<li><b>Bias</b> from a support vector: $b=y_s-\sum_i\alpha_iy_iK_{is}$. <b>Never assume $b=0$</b>; confirm with a second support vector.</li>
<li><b>Classify</b> with $f(x)=\sum_i\alpha_iy_iK(x_i,x)+b$. Optionally expand $f(x)$ to see the boundary (a parabola/circle/hyperbola in the original space).</li></ol>`,
 pitfall:'Wrong kernel entries (sign slips), forgetting $\\sum\\alpha_iy_i=0$, assuming $b=0$.'},
{name:'E. Soft margin: slacks, hinge loss, effect of $C$',
 recognise:'“Compute the slack of each point for the given $w,b$; the objective for $C=\\dots$; what does $\\alpha=C$ mean?”',
 steps:R`<ol class="steps"><li>Score $z_i=y_i(w^Tx_i+b)$. Slack $\xi_i=\max(0,1-z_i)$ (= hinge loss).</li><li>Classify: $z\ge1$ outside/on margin; $0<z<1$ inside street; $z\le0$ wrong side (misclassified if $z<0$).</li><li>Objective $\tfrac12\|w\|^2+C\sum\xi_i$ for each $C$.</li><li>Multipliers: $\alpha=0\Rightarrow\xi=0,z\ge1$; $0<\alpha<C\Rightarrow\xi=0,z=1$ (use these to get $b$); $\alpha=C\Rightarrow z\le1$.</li></ol>`},
{name:'F. Kernel theory: feature maps and counting',
 recognise:'“Write the feature map for $(x\\cdot z)^2$”, “how many features does $(x^Tz+1)^4$ use?”, “is this a valid kernel?”',
 steps:R`<ol class="steps"><li>Expand $K$ and match with $\phi(x)\cdot\phi(z)$ term by term ($\sqrt2$ appears for the cross terms).</li><li>Feature counts: $\binom{n+d}{d}$ (with the $+1$) and $\binom{n+d-1}{d}$ (without).</li><li>Valid kernel ⇔ symmetric and PSD kernel matrix.</li></ol>`},
{name:'G. Subgradient / GD step on the hinge objective (L15 p.16–17)',
 recognise:'“One update of $w,b$ for the soft-margin objective with learning rate $\\eta$.”',
 steps:R`<ol class="steps"><li>For each point check $y_i(w^Tx_i+b)\ge1$: if yes it contributes $0$; if not it contributes $-y_ix_i$ to $\nabla_w$ and $-y_i$ to $\partial_b$.</li><li>$\nabla_wJ=w+C\sum_{\text{violators}}(-y_ix_i)$, $\partial_bJ=C\sum_{\text{violators}}(-y_i)$.</li><li>$w\leftarrow w-\eta\nabla_wJ$, $b\leftarrow b-\eta\partial_bJ$ (simultaneous).</li></ol>`}
],

examples:[
{title:'Example 1 – two points: $\\alpha$, $w$, $b$, margin', level:'easy', body:R`
<p>$x_1=(1,1)^T$ with $y_1=+1$ and $x_2=(3,1)^T$ with $y_2=-1$.</p>
<ol class="steps">
<li>$\|x_1-x_2\|^2=4$ ⇒ $\alpha_1=\alpha_2=2/4=\tfrac12$. <span class="why">Why: with one point per class both are support vectors, $\sum\alpha_iy_i=0$ forces $\alpha_1=\alpha_2=\alpha$, and maximising $2\alpha-\tfrac12\alpha^2\|x_1-x_2\|^2$ gives $\alpha=2/\|x_1-x_2\|^2$.</span></li>
<li>$w=\alpha_1y_1x_1+\alpha_2y_2x_2=\tfrac12(1,1)-\tfrac12(3,1)=(-1,0)^T$.</li>
<li>$b=y_1-w^Tx_1=1-(-1)=2$. Check with $x_2$: $w^Tx_2+b=-3+2=-1=y_2$ ✓.</li>
<li>Boundary: $-x_1+2=0$, i.e. $x_1=2$. Margin (street width) $2/\|w\|=2=\|x_1-x_2\|$ ✓.</li>
<li>Strong duality: dual value $=2\alpha-\tfrac12\alpha^2\cdot4=1-\tfrac12=\tfrac12=\tfrac12\|w\|^2$ ✓.</li></ol>`},
{title:'Example 2 – verify a claimed hard-margin solution (the Q6 pattern)', level:'medium', body:R`
<p>Data: $(3,0)^+,\ (4,3)^+,\ (1,0)^-,\ (0,1)^-$. A solver gives $w=(1,0)^T,\ b=-2$. Verify it is optimal, find $\alpha$, the margin and classify $(2.5,5)$.</p>
<ol class="steps">
<li>Scores $y_i(w^Tx_i+b)$: $(3,0)$: $1\cdot(3-2)=1$; $(4,3)$: $2$; $(1,0)$: $-(1-2)=1$; $(0,1)$: $-(0-2)=2$. All $\ge1$ ⇒ feasible. Support vectors (score exactly 1): $(3,0)$ and $(1,0)$; the others have $\alpha=0$.</li>
<li>$\sum\alpha_iy_i=0$ ⇒ $\alpha_1=\alpha_3=\alpha$. $w=\alpha(3,0)-\alpha(1,0)=(2\alpha,0)=(1,0)$ ⇒ $\alpha=\tfrac12$. So $\alpha=(\tfrac12,0,\tfrac12,0)\ge0$ ✓ ⇒ KKT holds ⇒ optimal.</li>
<li>Margin: $1/\|w\|=1$ (half street) or street width $2/\|w\|=2$ – state which. Boundary $x_1=2$.</li>
<li>$(2.5,5)$: $w^Tx+b=0.5>0$ ⇒ class $+1$.</li></ol>`},
{title:'Example 3 – kernel SVM in 1-D (the Q7 recipe)', level:'exam', body:R`
<p>1-D data $x=-1\,(+1)$, $x=0\,(-1)$, $x=1\,(+1)$ with $K(x,z)=(xz+1)^2$. Find $\alpha$, $b$, $f(x)$ and classify $x=0.5$ and $x=-2$.</p>
<ol class="steps">
<li><b>Kernel matrix</b> (dot products $xz$ first): $K(-1,-1)=(1+1)^2=4$; $K(-1,0)=1$; $K(-1,1)=(-1+1)^2=0$; $K(0,0)=1$; $K(0,1)=1$; $K(1,1)=4$. So $K=\begin{pmatrix}4&1&0\\1&1&1\\0&1&4\end{pmatrix}$.</li>
<li>Symmetry: $\alpha_1=\alpha_3=a$. Balance $\sum\alpha_iy_i=0$: $a-\alpha_2+a=0\Rightarrow\alpha_2=2a$. Then $\beta=(a,-2a,a)$ and $\beta^TK\beta=4a^2$.</li>
<li>Dual in one variable: $D(a)=4a-\tfrac12\cdot4a^2=4a-2a^2$; $D'(a)=4-4a=0\Rightarrow a=1$. So $\alpha=(1,2,1)$, all $\ge0$, all three are support vectors.</li>
<li>Bias from $x=0$ (label $-1$): $f(0)=\sum\alpha_iy_iK(x_i,0)+b=1\cdot1-2\cdot1+1\cdot1+b=b$ and $y_2f(0)=1\Rightarrow b=-1$. Check with $x=1$: $f(1)=0-2+4-1=1$ ✓.</li>
<li>$f(x)=(1-x)^2-2+(1+x)^2-1=2x^2-1$. Thresholds $x=\pm\tfrac1{\sqrt2}$.</li>
<li>$f(0.5)=-0.5\Rightarrow-1$; $f(-2)=7\Rightarrow+1$.</li></ol>
<p class="small">Note the same pattern as the practice paper's Q7: kernel matrix → symmetry → one-variable dual → $b$ → $f(x)$.</p>`},
{title:'Example 4 – soft margin: slacks and objective', level:'medium', body:R`
<p>$w=(1,1)^T$, $b=-2$. Points: $(2,2)^+,\ (1.5,1)^+,\ (0,0)^-,\ (1.5,1.5)^-$. Compute slacks and the objective for $C=1$ and $C=10$.</p>
<ol class="steps">
<li>$f=x_1+x_2-2$. Scores $z=yf$: $(2,2)$: $2$; $(1.5,1)$: $0.5$; $(0,0)$: $-(-2)=2$; $(1.5,1.5)$: $-(1)=-1$.</li>
<li>$\xi=\max(0,1-z)$: $0,\ 0.5,\ 0,\ 2$. Reading: first and third outside the street; second inside the street (correct side); fourth misclassified ($\xi>1$).</li>
<li>$\tfrac12\|w\|^2=1$, $\sum\xi=2.5$. Objective: $C=1$: $3.5$; $C=10$: $1+25=26$. <span class="why">Why $C$ matters: a large $C$ makes the slack dominate, pushing the optimiser to remove violations even at the cost of a narrower street.</span></li></ol>`},
{title:'Example 5 – solve for $\\alpha,w,b$ with three support vectors (L15 style)', level:'exam', body:R`
<p>Support vectors $x_1=(2,0)^T\,(+1)$, $x_2=(0,2)^T\,(+1)$, $x_3=(0,0)^T\,(-1)$. Find $\alpha$, $w$, $b$ and the margin.</p>
<ol class="steps">
<li>Let $\beta_i=\alpha_iy_i$. Dot products: $x_1\cdot x_1=4$, $x_2\cdot x_2=4$, all others $0$.</li>
<li>Equations $\sum_i\beta_i(x_i\cdot x_j)+b=y_j$: $j=1$: $4\beta_1+b=1$; $j=2$: $4\beta_2+b=1$; $j=3$: $b=-1$. And $\beta_1+\beta_2+\beta_3=0$.</li>
<li>$b=-1\Rightarrow\beta_1=\beta_2=\tfrac12$, $\beta_3=-1$. So $\alpha=(\tfrac12,\tfrac12,1)$ (since $\alpha_3=\beta_3/y_3=1$), all $\ge0$ ✓.</li>
<li>$w=\sum\beta_ix_i=\tfrac12(2,0)+\tfrac12(0,2)=(1,1)^T$. Check: $w^Tx_3+b=-1$ ✓, $w^Tx_1+b=1$ ✓.</li>
<li>Margin $2/\|w\|=\sqrt2$.</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Margin definition.</b> $2/\|w\|$ (street width) vs $1/\|w\|$ (distance of the nearest point). The practice paper's Q6 uses $1/\|w\|$. Match the question.</div>
<div class="mistake"><b>2. Giving non-zero $\alpha$ to points that are not on the margin</b> ($y_if>1$ ⇒ $\alpha=0$).</div>
<div class="mistake"><b>3. Forgetting $\sum\alpha_iy_i=0$</b>; or forgetting $\alpha_i\ge0$ when checking the solution.</div>
<div class="mistake"><b>4. Assuming $b=0$ in kernel SVM.</b> Compute it from a support vector, confirm with another.</div>
<div class="mistake"><b>5. Kernel matrix sign slips</b> ($K(-2,2)=(-4+1)^2=9$, not $-9$). Compute the dot product first.</div>
<div class="mistake"><b>6. Writing $\sum\alpha_i y_i x_i$ for the kernel classifier.</b> With a kernel you cannot form $w$; use $f(x)=\sum\alpha_iy_iK(x_i,x)+b$.</div>
<div class="mistake"><b>7. Confusing $C$.</b> Large $C$ = small margin, few violations. Small $C$ = wide margin, more violations.</div>
<div class="mistake"><b>8. “On the margin ⇒ support vector.”</b> Not always: support vector means $\alpha_i>0$.</div>
<div class="mistake"><b>9. Mixing label conventions</b> (Lecture 15 slide 26 flips the labels). Write the labels you use at the top.</div>
<div class="tip"><b>One-line checks:</b> $y_jf(x_j)=1$ for every support vector; $\sum\alpha_iy_i=0$; dual value $=\tfrac12\|w\|^2$.</div>`,

revision: R`
<div class="card"><h3>SVM &amp; kernels – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Formula / rule</th></tr>
<tr><td>Primal (hard)</td><td>$\min\tfrac12\|w\|^2$ s.t. $y_i(w^Tx_i+b)\ge1$; street width $2/\|w\|$</td></tr>
<tr><td>Lagrangian</td><td>$L=\tfrac12\|w\|^2-\sum\alpha_i[y_i(w^Tx_i+b)-1]$, $\alpha_i\ge0$</td></tr>
<tr><td>Stationarity</td><td>$w=\sum\alpha_iy_ix_i$, $\sum\alpha_iy_i=0$</td></tr>
<tr><td>Comp. slackness</td><td>$\alpha_i>0\Rightarrow y_if(x_i)=1$ (support vector); $y_if>1\Rightarrow\alpha_i=0$</td></tr>
<tr><td>Dual</td><td>$\max\sum\alpha_i-\tfrac12\sum\alpha_i\alpha_jy_iy_jK_{ij}$, $\alpha\ge0$, $\sum\alpha_iy_i=0$ (soft: $\alpha\le C$)</td></tr>
<tr><td>Bias</td><td>$b=y_s-\sum_i\alpha_iy_iK(x_i,x_s)$ (linear: $y_s-w^Tx_s$); check with 2nd SV</td></tr>
<tr><td>Classifier</td><td>$f(x)=\sum\alpha_iy_iK(x_i,x)+b$, label $\operatorname{sign}f$</td></tr>
<tr><td>Two points</td><td>$\alpha=2/\|x_1-x_2\|^2$, margin $\|x_1-x_2\|$</td></tr>
<tr><td>3 SVs by hand</td><td>$\beta_i=\alpha_iy_i$: $\sum_i\beta_i(x_i\cdot x_j)+b=y_j$, $\sum\beta_i=0$</td></tr>
<tr><td>Soft margin</td><td>$\min\tfrac12\|w\|^2+C\sum\xi_i$; $\xi=\max(0,1-y f)$; $C\uparrow$ ⇒ narrower street</td></tr>
<tr><td>Hinge GD</td><td>violators ($yf<1$): $\nabla_w=w-C\sum y_ix_i$, $\partial_b=-C\sum y_i$</td></tr>
<tr><td>Kernels</td><td>$(x\cdot z+1)^d$, $(x\cdot z)^d$, RBF $e^{-\gamma\|x-z\|^2}$; features $\binom{n+d}d$ / $\binom{n+d-1}d$; valid ⇔ symmetric PSD</td></tr>
</table>
<div class="note"><b>Kernel recipe (not on slides):</b> kernel matrix → symmetry → one-variable dual $D(a)$ → $a$ → $b$ from an SV → $f(x)$ → classify.</div>
<div class="note"><b>Practice-paper pattern:</b> Q6 (5 M): primal, check constraints/SVs/$\alpha$, margin, classify. Q7 (5 M): kernel matrix, $\alpha,b$, $f(x)$, classify.</div></div>`
});
})();
