(function(){
const R = String.raw;
MFML.addTopic({
id:'gd',
title:'Gradient descent, line search, learning rate, SGD',
sessions:'Sessions 9–10 (handout M5/M6; MML §7.1; Aggarwal §4.4–4.5)',
slides:'L9 slides p.8–31 · L10 slides p.4–24 · Webinar 3',
visuals:['gdViz'],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>To go downhill on a loss surface, take a small step opposite to the gradient: $x_{i+1}=x_i-\gamma_i\big((\nabla f)(x_i)\big)^T$. Repeat until the gradient is (nearly) zero. The <b>step size</b> (learning rate) $\gamma$ is the knob: too small → painfully slow; too large → overshoot and diverge.</p>
<p>The shape of the bowl matters: in a <b>round</b> bowl the gradient points straight at the minimum; in a <b>long thin valley</b> (very different curvatures in different directions – “differential curvature”) GD zig-zags across the valley and crawls along it. That is why we <b>scale features</b>, decay the learning rate, or add momentum (next topic).</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Training a model = minimising a loss $J(w)$; almost every optimiser is a variant of GD.</li>
<li><b>SGD / mini-batches:</b> with millions of data points compute the gradient on a small random subset – a cheap, unbiased estimate.</li>
<li>Overfitting, initialisation, feature scaling and local optima are the practical “gotchas” of Session 10.</li></ul></div>`,

essentials: R`
<h3>1. Gradient descent <span class="small">(L9 p.9–10)</span></h3>
<div class="thm"><b class="h">Update.</b> $x_{i+1}=x_i-\gamma_i\big((\nabla f)(x_i)\big)^T$ (the slides, like MML, write the gradient as a <b>row</b> vector, hence the transpose). For a small enough $\gamma$, $f(x_{i+1})\le f(x_i)$. Stop when $\|\nabla f\|$ is small.<br>
Unconstrained optimum: solve $\nabla f=0$; classify with the Hessian (1-D: $f''>0$ min, $f''<0$ max; 2-D: $D=f_{xx}f_{yy}-f_{xy}^2>0$ and $f_{xx}>0$ → min; $D>0,f_{xx}<0$ → max; $D<0$ → saddle).</div>
<div class="thm"><b class="h">Step-size limit for a quadratic.</b> For $f(x)=\tfrac12x^TAx+b^Tx$ ($A$ SPD), GD with a fixed step converges iff $0<\gamma<\dfrac{2}{\lambda_{\max}(A)}$. Speed is governed by the condition number $\kappa=\lambda_{\max}/\lambda_{\min}$. <span class="small">(Not on the slides; from the companion/practice sets; follows from $x_{k+1}-x^*=(I-\gamma A)(x_k-x^*)$.)</span> In 1-D with $f=\tfrac12\lambda x^2$: $x_{k+1}=(1-\gamma\lambda)x_k$.</div>
<div class="def"><b class="h">Adaptive step heuristic (L9 p.12) and bold driver (p.18).</b> If the step increases the cost: undo it and halve $\gamma$; if it decreases: keep it and increase $\gamma$ (bold driver: about $+5\%$ per iteration).</div>

<h3>2. Exact line search <span class="small">(L9 p.13, p.19–27)</span></h3>
<div class="def">Choose $\gamma_i=\arg\min_{\gamma\ge0}h(\gamma)$, $h(\gamma)=f\big(x_i-\gamma(\nabla f)(x_i)^T\big)$ (a function of one variable). Solve $h'(\gamma)=0$. After the step, the new gradient is <b>perpendicular</b> to the old search direction (L9 p.20–21) – that is why exact line search zig-zags.</div>
<div class="thm"><b class="h">Quadratic with gradient $g$:</b> for $f=\tfrac12x^TAx+b^Tx$, $\gamma^*=\dfrac{g^Tg}{g^TAg}$ (with $g=Ax+b$). For $f=x^2+3y^2$ (slide p.13): $\gamma=\dfrac{x^2+9y^2}{2x^2+54y^2}$.</div>
<div class="def"><b class="h">Binary-search line search (L9 p.24).</b> On $[a,b]=[0,\alpha_{\max}]$ compare $h$ at the midpoint $m=\tfrac{a+b}2$ and at $m+\varepsilon$: if $h$ is increasing at $m$, keep $[a,m+\varepsilon/2]$; otherwise keep $[m,b]$. Golden-section and Armijo are the other methods named on p.23. Line search is rarely used in plain GD because it is expensive (p.27).</div>

<h3>3. Learning-rate decay <span class="small">(L9 p.15–17)</span></h3>
<div class="def">Constant large $\alpha$: fast then oscillates; small: slow. Use $\alpha_t$ decreasing with the epoch $t$: <b>exponential</b> $\alpha_t=\alpha_0e^{-kt}$; <b>inverse</b> $\alpha_t=\dfrac{\alpha_0}{1+kt}$; <b>step decay</b>: multiply by a constant factor every few epochs. Update $w_{t+1}=w_t-\alpha_t\nabla J(w_t)$.</div>

<h3>4. Gradient check <span class="small">(L9 p.14)</span></h3>
<div class="def">$\dfrac{\partial J}{\partial w_i}\approx\dfrac{J(\dots,w_i+\Delta,\dots)-J(\dots,w_i,\dots)}{\Delta}$ (forward difference). The more accurate <i>central</i> difference $\frac{J(w_i+\Delta)-J(w_i-\Delta)}{2\Delta}$ is not on the slides.</div>

<h3>5. Machine-learning specifics <span class="small">(L10)</span></h3>
<div class="def"><b>Least-squares loss</b> $J(w)=\sum_i(w^TX_i-y_i)^2$ ($X_i^T$ = row $i$ of the data matrix); gradient $\nabla J=2\sum_i(w^TX_i-y_i)X_i$; Hessian $2X^TX$ (PSD ⇒ convex).<br>
<b>Initialisation</b> (p.4): components from $[-1,1]$ (or $[0,1]$ if non-negative).<br>
<b>Overfitting</b> (p.6–9): with fewer training points than parameters you can get zero training error yet poor test error.<br>
<b>Feature scaling</b> (p.10–11, 23–24): features with very different scales make the loss much more sensitive to some parameters (differential curvature) ⇒ zig-zag. Fixes: <b>mean-centring</b>, <b>normalisation</b> (divide by the standard deviation; mean-centring + this = standardisation), <b>min–max</b> $x'=\dfrac{x-\min}{\max-\min}$.<br>
<b>Local optima/flat regions</b> (p.12–16): GD finds the local minimum of the basin it starts in; with $d$ independent coordinates having $k_i$ local minima there are $\prod k_i$ local minima. Flat regions give tiny gradients ⇒ slow progress ⇒ use restarts/momentum.</div>
<div class="thm"><b class="h">SGD (L9 p.28–31).</b> $L(\theta)=\sum_nL_n(\theta)$. Batch GD uses all $N$ terms; <b>mini-batch</b> uses a random subset $S$: $J(S)=\sum_{i\in S}(w^TX_i-y_i)^2$, update $w\leftarrow w-\alpha\nabla J(S)$; $|S|=1$ is plain SGD. The mini-batch gradient is an <b>unbiased estimate</b> of the full gradient; larger batches have lower variance; with a suitably decreasing learning rate SGD converges to a local minimum.</div>
`,

types:[
{name:'A. GD iterations by hand',
 recognise:'“Perform two iterations of gradient descent from $x_0=\\dots$ with $\\gamma=\\dots$.”',
 steps:R`<ol class="steps"><li>Write the update rule $x_{i+1}=x_i-\gamma\nabla f(x_i)$ with the symbols of the question.</li><li>Compute the gradient symbolically once, then evaluate at each iterate.</li><li>Tabulate $i,\ x_i,\ \nabla f(x_i),\ x_{i+1},\ f(x_{i+1})$. Check $f$ decreases.</li></ol>`,
 pitfall:'Using $x_i+\\gamma\\nabla f$ (wrong sign); updating coordinates one by one instead of simultaneously.'},
{name:'B. Critical points and classification',
 recognise:'“Find all stationary points and classify them.”',
 steps:R`<ol class="steps"><li>Solve $\nabla f=0$ (list <i>all</i> solutions, including $\pm$ pairs).</li><li>1-D: sign of $f''$. 2-D: Hessian $D$-test (table with $f_{xx},f_{yy},f_{xy},D$).</li><li>Give $f$ at each point.</li></ol>`},
{name:'C. Exact line search on a quadratic',
 recognise:'“Choose the step size that minimises $f$ along the negative gradient.”',
 steps:R`<ol class="steps"><li>Compute $g=\nabla f(x_i)$.</li><li>$h(\gamma)=f(x_i-\gamma g)$; expand and solve $h'(\gamma)=0$ (or use $\gamma=\frac{g^Tg}{g^TAg}$).</li><li>$x_{i+1}=x_i-\gamma g$. Check $g_{\text{new}}\cdot g=0$.</li></ol>`},
{name:'D. Convergence / divergence and the largest safe step',
 recognise:'“For which $\\gamma$ does GD converge?”, “GD oscillates/diverges – why?”',
 steps:R`<ol class="steps"><li>Hessian eigenvalues $\lambda_i$ (quadratic: $A$).</li><li>Each coordinate multiplies by $(1-\gamma\lambda_i)$: converges iff $|1-\gamma\lambda_i|<1$ for all $i$ ⇒ $\gamma<2/\lambda_{\max}$.</li><li>Slowest rate set by $\lambda_{\min}$; $\kappa=\lambda_{\max}/\lambda_{\min}$.</li></ol>`},
{name:'E. Linear regression by GD (least squares)',
 recognise:'“Fit $\\hat y=w_0+w_1x$ by gradient descent; one update.”',
 steps:R`<ol class="steps"><li>Loss $J=\sum_i(\hat y_i-y_i)^2$ (note whether a factor $\tfrac12$ is present).</li><li>Gradient: $\partial J/\partial w_j=2\sum_i(\hat y_i-y_i)x_{ij}$ (with $\tfrac12$: no 2).</li><li>Update; compute the new loss to confirm it decreased. Largest stable step $2/\lambda_{\max}$ of the Hessian $2X^TX$.</li></ol>`},
{name:'F. Learning-rate schedules and bold driver',
 recognise:'“Compute $\\alpha_t$ for $t=0,1,2$”, “apply the bold-driver rule”.',
 steps:R`<ol class="steps"><li>Plug into the formula ($\alpha_0e^{-kt}$ or $\alpha_0/(1+kt)$).</li><li>Bold driver: if the cost went up, undo the step and halve $\alpha$; if it went down, keep it and multiply $\alpha$ by about $1.05$.</li></ol>`},
{name:'G. Gradient check by finite differences',
 recognise:'“Estimate $\\partial J/\\partial w_i$ with $\\Delta=\\dots$ and compare with the analytic gradient.”',
 steps:R`<ol class="steps"><li>Evaluate $J$ at $w$ and at $w+\Delta e_i$ (central: also $w-\Delta e_i$).</li><li>Divide the difference by $\Delta$ (or $2\Delta$); compare with the formula; report the relative error.</li></ol>`},
{name:'H. Feature scaling / conditioning questions',
 recognise:'“Why is GD slow on this data?”, “standardise the columns”.',
 steps:R`<ol class="steps"><li>Compare the scales of the features / the curvatures of the loss in each parameter.</li><li>Apply mean-centring, standardisation or min–max; recompute the gradient scales.</li><li>Explain: similar curvature in all directions ⇒ a single learning rate works for all parameters.</li></ol>`},
{name:'I. SGD vs batch GD (concept)',
 recognise:'“Explain mini-batch SGD / compare batch sizes.”',
 steps:R`<ol class="steps"><li>Per-step cost is proportional to the batch size.</li><li>Unbiased gradient estimate; noise decreases with batch size.</li><li>Needs a decreasing learning rate to converge.</li></ol>`}
],

examples:[
{title:'Example 1 – 1-D GD by hand', level:'easy', body:R`
<p>$f(x)=x^2-4x+5$, $x_0=0$, $\gamma=0.25$.</p>
<ol class="steps">
<li>$f'(x)=2x-4$. Update $x_{i+1}=x_i-0.25(2x_i-4)=0.5x_i+1$.</li>
<li>$x_1=1$, $x_2=1.5$, $x_3=1.75$; $f$: $5,2,1.25,1.0625$ (decreasing) → the minimum is $x^*=2$, $f^*=1$. <span class="why">Why it converges: $x_{i+1}-2=0.5(x_i-2)$; the error halves each step ($1-\gamma f''=1-0.25\cdot2=0.5$).</span></li></ol>`},
{title:'Example 2 – stationary points', level:'easy', body:R`
<p>$f(x)=x^3-3x^2$.</p>
<ol class="steps">
<li>$f'=3x^2-6x=3x(x-2)=0\Rightarrow x=0,2$. $f''=6x-6$.</li>
<li>$f''(0)=-6<0$ ⇒ local max, $f(0)=0$. $f''(2)=6>0$ ⇒ local min, $f(2)=-4$.</li>
<li>No global min/max ($f\to\pm\infty$): local ≠ global.</li></ol>`},
{title:'Example 3 – exact line search on $f=x^2+3y^2$ (L9 p.13)', level:'medium', body:R`
<p>Start at $(2,2)$.</p>
<ol class="steps">
<li>$g=(2x,6y)=(4,12)$. $h(\gamma)=(2-4\gamma)^2+3(2-12\gamma)^2$; $h'(\gamma)=-8(2-4\gamma)-72(2-12\gamma)=0\Rightarrow\gamma=\dfrac{160}{896}=\dfrac5{28}$ (also the slide formula $\frac{x^2+9y^2}{2x^2+54y^2}=\frac{40}{224}$).</li>
<li>$x_1=(2-4\gamma,\,2-12\gamma)=(\tfrac97,-\tfrac17)$; $f(x_1)=\tfrac{81}{49}+\tfrac{3}{49}=\tfrac{12}7\approx1.714$ (from $f(x_0)=16$).</li>
<li>Check perpendicularity: $g_1=(\tfrac{18}7,-\tfrac67)$; $g_0\cdot g_1=\tfrac{72}{7}-\tfrac{72}7=0$ ✓.</li></ol>`},
{title:'Example 4 – largest stable learning rate', level:'medium', body:R`
<p>$f(x)=5x^2$. For which $\gamma$ does GD converge? What happens at $\gamma=0.25$?</p>
<ol class="steps">
<li>$f'=10x$; $x_{k+1}=x_k-10\gamma x_k=(1-10\gamma)x_k$. Converges iff $|1-10\gamma|<1\iff0<\gamma<0.2=2/\lambda$ ($\lambda=f''=10$).</li>
<li>At $\gamma=0.25$: factor $-1.5$ ⇒ $|x_k|$ grows by $1.5\times$ each step and alternates sign: <b>diverges</b>.</li></ol>`},
{title:'Example 5 – regression by GD: one step and the loss', level:'medium', body:R`
<p>Data $(x,y)=(1,2),(2,3)$; model $\hat y=wx$; $J=\sum(wx-y)^2$; $w_0=0$, $\alpha=0.05$.</p>
<ol class="steps">
<li>$\partial J/\partial w=2\sum(wx-y)x=2[(0-2)(1)+(0-3)(2)]=-16$; $J(w_0)=4+9=13$.</li>
<li>$w_1=0-0.05(-16)=0.8$; $J(w_1)=(0.8-2)^2+(1.6-3)^2=1.44+1.96=3.4<13$ ✓.</li>
<li>True optimum $w^*=\frac{\sum xy}{\sum x^2}=\frac{8}{5}=1.6$. Hessian $2\sum x^2=10$ ⇒ stable for $\alpha<0.2$ ✓.</li></ol>`},
{title:'Example 6 – learning-rate decay values', level:'easy', body:R`
<p>$\alpha_0=0.4$, $k=0.5$. Compute $\alpha_t$ for $t=0,1,2$.</p>
<ol class="steps">
<li>Exponential $\alpha_0e^{-kt}$: $0.4,\ 0.4e^{-0.5}=0.2426,\ 0.4e^{-1}=0.1472$.</li>
<li>Inverse $\alpha_0/(1+kt)$: $0.4,\ 0.2667,\ 0.2$.</li></ol>`},
{title:'Example 7 – binary-search line search, two rounds', level:'exam', body:R`
<p>$h(\alpha)=(\alpha-3)^2$ on $[0,8]$, $\varepsilon=10^{-6}$.</p>
<ol class="steps">
<li>Midpoint $4$: compare $h(4)=1$ and $h(4+\varepsilon)>1$: increasing ⇒ new interval $[0,4+\varepsilon/2]\approx[0,4]$.</li>
<li>Midpoint $2$: $h(2)=1$, $h(2+\varepsilon)<1$: decreasing ⇒ new interval $[2,4]$. Continue: midpoint $3$ is the minimum.</li></ol>`},
{title:'Example 8 – feature scaling', level:'easy', body:R`
<p>Feature values $10,20,40$.</p>
<ol class="steps">
<li>Min–max: $\frac{x-10}{40-10}=0,\ \tfrac13,\ 1$.</li>
<li>Mean-centring: mean $=\tfrac{70}{3}=23.33$ ⇒ $-13.33,-3.33,16.67$. Dividing by the standard deviation then gives unit variance (state whether you use $1/N$ or $1/(N-1)$).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Sign error:</b> $x-\gamma\nabla f$ (descent), not $+$.</div>
<div class="mistake"><b>2. Evaluating the gradient at the wrong point</b> in iteration 2 (use the <i>new</i> $x$).</div>
<div class="mistake"><b>3. Line search:</b> forgetting to express $f(x-\gamma g)$ fully in $\gamma$; arithmetic in $h'(\gamma)$.</div>
<div class="mistake"><b>4. Step-size limit:</b> $\gamma<2/\lambda_{\max}$ (not $1/\lambda_{\max}$, not $\lambda_{\min}$).</div>
<div class="mistake"><b>5. Missing stationary points</b> ($\pm$ pairs); classifying with $f_{xx}$ alone when $D<0$.</div>
<div class="mistake"><b>6. Loss convention:</b> with $\tfrac12\sum$ the gradient has no factor 2; with $\sum$ it does. Check the question.</div>
<div class="mistake"><b>7. “GD finds the global minimum.”</b> Only for convex problems; otherwise a local one.</div>
<div class="tip"><b>Always:</b> after each step compute $f$ again; if it did not decrease, re-check the gradient.</div>`,

revision: R`
<div class="card"><h3>Gradient descent – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>GD</td><td>$x_{i+1}=x_i-\gamma\nabla f(x_i)^T$; stop when $\|\nabla f\|\approx0$</td></tr>
<tr><td>Stationary / classify</td><td>$\nabla f=0$; 1-D $f''$; 2-D $D=f_{xx}f_{yy}-f_{xy}^2$ ($D>0,f_{xx}>0$ min; $D<0$ saddle)</td></tr>
<tr><td>Stable step</td><td>$0<\gamma<2/\lambda_{\max}$; coordinate factor $1-\gamma\lambda_i$; $\kappa=\lambda_{\max}/\lambda_{\min}$</td></tr>
<tr><td>Exact line search</td><td>$h(\gamma)=f(x-\gamma g)$, $h'=0$; quadratic $\gamma=\frac{g^Tg}{g^TAg}$; new gradient $\perp$ old</td></tr>
<tr><td>Decay</td><td>$\alpha_0e^{-kt}$; $\alpha_0/(1+kt)$; step decay; bold driver ×1.05 / ×0.5</td></tr>
<tr><td>Gradient check</td><td>$(J(w+\Delta e_i)-J(w))/\Delta$</td></tr>
<tr><td>Least squares</td><td>$\nabla J=2\sum(w^TX_i-y_i)X_i$; Hessian $2X^TX$</td></tr>
<tr><td>Scaling</td><td>centre; divide by std; min–max $\frac{x-\min}{\max-\min}$; reduces differential curvature</td></tr>
<tr><td>SGD</td><td>mini-batch gradient unbiased; larger batch ⇒ less variance; decay $\alpha$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> wrong sign; stale gradient; $\tfrac12$ factor in loss; wrong step limit.</div></div>`
});
MFML.addFormulas([
{topic:'gd', name:'Gradient descent', tex:R`x_{i+1}=x_i-\gamma_i\big((\nabla f)(x_i)\big)^T`, cond:R`row-vector gradient`, slide:'L9 p.10', tags:'step size'},
{topic:'gd', name:'Exact line search', tex:R`\gamma_i=\arg\min_\gamma f\big(x_i-\gamma\nabla f(x_i)^T\big)`, cond:R`quadratic: $\gamma=\frac{g^Tg}{g^TAg}$; $f=x^2+3y^2$: $\gamma=\frac{x^2+9y^2}{2x^2+54y^2}$`, slide:'L9 p.13, p.19–20', tags:'line search'},
{topic:'gd', name:'Stable step size', tex:R`0<\gamma<\dfrac{2}{\lambda_{\max}(H)}`, cond:R`quadratic loss; not on slides`, slide:'', tags:'convergence'},
{topic:'gd', name:'LR decay', tex:R`\alpha_t=\alpha_0e^{-kt},\qquad\alpha_t=\dfrac{\alpha_0}{1+kt}`, cond:R`$t$ = epoch`, slide:'L9 p.17', tags:'learning rate decay'},
{topic:'gd', name:'Finite difference gradient', tex:R`\dfrac{\partial J}{\partial w_i}\approx\dfrac{J(w+\Delta e_i)-J(w)}{\Delta}`, cond:R``, slide:'L9 p.14', tags:'gradient check'},
{topic:'gd', name:'Least-squares loss and gradient', tex:R`J=\sum_i(w^TX_i-y_i)^2,\ \nabla J=2\sum_i(w^TX_i-y_i)X_i`, cond:R``, slide:'L10 p.5', tags:'regression'},
{topic:'gd', name:'Mini-batch SGD', tex:R`w\leftarrow w-\alpha\nabla J(S),\ J(S)=\sum_{i\in S}(w^TX_i-y_i)^2`, cond:R`$|S|=1$: SGD`, slide:'L9 p.29–31', tags:'stochastic'},
{topic:'gd', name:'Min–max scaling', tex:R`x'_{ij}=\dfrac{x_{ij}-\min_j}{\max_j-\min_j}`, cond:R``, slide:'L10 p.11', tags:'feature scaling'},
{topic:'gd', name:'Bold driver', tex:R`\alpha\leftarrow1.05\,\alpha\ (\text{improved});\ \ \text{undo and }\alpha\leftarrow0.5\,\alpha\ (\text{worse})`, cond:R``, slide:'L9 p.18', tags:'adaptive'}
]);
MFML.addQuiz([
{topic:'gd', q:R`For $f=\tfrac12\lambda x^2$, plain GD with step $\gamma$ converges iff…`, opts:[R`$\gamma<1/\lambda$`, R`$\gamma<2/\lambda$`, R`$\gamma>2/\lambda$`, R`any $\gamma>0$`], ans:1, why:'$|1-\\gamma\\lambda|<1$.'},
{topic:'gd', q:R`After an exact line search step, the new gradient is…`, opts:['zero','parallel to the old one','perpendicular to the old search direction','twice as large'], ans:2, why:'L9 p.20–21.'},
{topic:'gd', q:R`$f(x,y)$ has $f_{xx}=2,\ f_{yy}=-2,\ f_{xy}=0$ at a stationary point. It is a…`, opts:['minimum','maximum','saddle point','cannot tell'], ans:2, why:'$D=-4<0$.'},
{topic:'gd', q:R`Feature scaling helps GD because…`, opts:['it removes the bias term','it reduces differential curvature so one learning rate suits all parameters','it makes the loss non-convex','it increases the gradient'], ans:1, why:'L10 p.10–11, 23–24.'},
{topic:'gd', q:R`A mini-batch gradient is…`, opts:['an exact gradient','an unbiased estimate of the full gradient','always zero at the optimum','biased towards large batches'], ans:1, why:'L9 p.31.'}
]);
})();
