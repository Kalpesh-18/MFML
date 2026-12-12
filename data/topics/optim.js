(function(){
const R = String.raw;
MFML.addTopic({
id:'optim',
title:'Momentum, AdaGrad, RMSProp, Adam',
sessions:'Session 11 (handout M6; Aggarwal §5.2–5.3)',
slides:'L11 slides p.3–19',
visuals:['gdViz'],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>Plain gradient descent zig-zags in narrow valleys and crawls on flat regions because (a) it forgets the past and (b) it uses one step size for every parameter. Two fixes:</p>
<ul><li><b>Momentum</b> – remember the previous step: directions that keep pointing the same way build up speed, sideways wiggles cancel (a rolling ball).</li>
<li><b>Per-parameter step sizes</b> (AdaGrad, RMSProp, Adam) – divide each parameter's step by the typical size of its own gradient: parameters with huge, oscillating gradients take small steps, parameters with small steady gradients take relatively larger steps.</li></ul>
<p><b>Adam</b> = momentum + RMSProp + a correction for the start-up bias.</p></div>
<div class="card"><h3>Use the visual</h3><p class="small">Open the picture under “Intuition”: raise $c$ (a narrow valley), then raise $\beta$ and watch the zig-zag calm down.</p></div>`,

essentials: R`
<h3>1. Momentum <span class="small">(L11 p.8–13)</span></h3>
<div class="thm"><b class="h">Slides' form (MML-style).</b> $x_{i+1}=x_i-\gamma_i\big((\nabla f)(x_i)\big)^T+v_i$, where $v_0=0$ and $v_i=\beta(x_i-x_{i-1})$ for $i>0$, $\beta\in[0,1]$.<br>
<b>Equivalent velocity form</b> (used in the practice paper and practice set): $v_{t+1}=\beta v_t-\eta\nabla f(w_t)$, $w_{t+1}=w_t+v_{t+1}$, $v_0=0$.<br>
$\beta$ is the “friction” parameter. Momentum helps in valleys, flat regions and with noisy gradients.</div>

<h3>2. AdaGrad <span class="small">(L11 p.14–15)</span></h3>
<div class="thm">$A_i\leftarrow A_i+\Big(\dfrac{\partial J}{\partial w_i}\Big)^2$, $\quad w_i\leftarrow w_i-\dfrac{\alpha}{\sqrt{A_i}}\dfrac{\partial J}{\partial w_i}$ (add a tiny $\epsilon=10^{-8}$ for stability). $A_i$ only grows, so steps keep shrinking (drawback).</div>

<h3>3. RMSProp <span class="small">(L11 p.16)</span></h3>
<div class="thm">$A_i\leftarrow\rho A_i+(1-\rho)\Big(\dfrac{\partial J}{\partial w_i}\Big)^2$, $\ \rho\in(0,1)$; $\ w_i\leftarrow w_i-\dfrac{\alpha}{\sqrt{A_i}}\dfrac{\partial J}{\partial w_i}$. Exponential averaging forgets old gradients, so the steps do not die out.</div>

<h3>4. Adam <span class="small">(L11 p.17–19)</span></h3>
<div class="thm">Accumulators start at $0$: $A_i\leftarrow\rho A_i+(1-\rho)(\partial J/\partial w_i)^2$, $\ F_i\leftarrow\rho_fF_i+(1-\rho_f)\,\partial J/\partial w_i$. Update at iteration $t$:
$$w_i\leftarrow w_i-\alpha_t\frac{F_i}{\sqrt{A_i}},\qquad\alpha_t=\alpha\,\frac{\sqrt{1-\rho^t}}{1-\rho_f^t}.$$
Defaults $\rho_f=0.9$, $\rho=0.999$; as $t\to\infty$, $\alpha_t\to\alpha$. The factor $\alpha_t$ corrects the bias from initialising $F,A$ at $0$ (it makes the first step have magnitude $\approx\alpha$).</div>
<div class="warn"><b>Notation.</b> The slides use $A_i$, $F_i$, $\rho_f$, $\rho$, $\alpha_t$. Many practice documents use $m,v,\beta_1,\beta_2$ with bias-corrected $\hat m=m/(1-\beta_1^t)$, $\hat v=v/(1-\beta_2^t)$ and $w\leftarrow w-\alpha\hat m/(\sqrt{\hat v}+\epsilon)$. These are equivalent (up to where $\epsilon$ sits). Follow the notation of the question; if it names $\beta_1,\beta_2$ use that form.</div>
<div class="note"><b>Quick facts.</b> RMSProp and AdaGrad step on the first iteration: $\alpha g/\sqrt{A}$; with RMSProp $A=(1-\rho)g^2$ so the step is $\frac{\alpha}{\sqrt{1-\rho}}\operatorname{sign}(g)$ ($\approx3.16\alpha$ for $\rho=0.9$). Adam's first step $=\alpha\operatorname{sign}(g)$.</div>
`,

types:[
{name:'A. Momentum iterations by hand (practice paper Q4(b) pattern)',
 recognise:'“Do two momentum iterations from $w_0$ with $\\eta=\\dots$, $\\beta=\\dots$, $v_0=0$.”',
 steps:R`<ol class="steps"><li>Write the rule given in the question: $v_{t+1}=\beta v_t-\eta\nabla J(w_t)$, $w_{t+1}=w_t+v_{t+1}$.</li><li>Table: $t$, $\nabla J(w_t)$, $v_{t+1}$, $w_{t+1}$. Iteration 1 has $v_0=0$.</li><li>Iteration 2 must include $\beta v_1$.</li></ol>`,
 pitfall:'Using $+\\eta\\nabla J$ in the velocity; forgetting $\\beta v_1$ in iteration 2; using the slides\' form and the velocity form inconsistently.'},
{name:'B. AdaGrad / RMSProp updates',
 recognise:'“Perform two AdaGrad updates”, “compare AdaGrad and RMSProp”.',
 steps:R`<ol class="steps"><li>Initialise $A_i=0$.</li><li>Per parameter: compute $g_i$, update $A_i$, then step $\alpha g_i/\sqrt{A_i}$ (add $\epsilon$ if given).</li><li>Comment: AdaGrad's $A_i$ keeps growing so steps shrink; RMSProp's average forgets.</li></ol>`},
{name:'C. Adam steps',
 recognise:'“Two Adam steps with $\\rho_f=0.9$, $\\rho=0.999$…”',
 steps:R`<ol class="steps"><li>$t=1$: $F=(1-\rho_f)g_1$, $A=(1-\rho)g_1^2$; $\alpha_1=\alpha\frac{\sqrt{1-\rho}}{1-\rho_f}$; step $=\alpha_1F/\sqrt A$.</li><li>$t=2$: $F=\rho_fF_{1}+(1-\rho_f)g_2$, $A=\rho A_1+(1-\rho)g_2^2$, $\alpha_2=\alpha\frac{\sqrt{1-\rho^2}}{1-\rho_f^2}$.</li><li>Keep $F$ and $A$ per parameter. Sanity check: the first step has magnitude $\alpha$.</li></ol>`,
 pitfall:'Skipping the $\\alpha_t$ bias correction. With the defaults the first step would be $3.16\\alpha$ if nothing is corrected, $31.6\\alpha$ if only $F$ is corrected, and $0.1\\alpha$ if only $A$ is corrected; correct handling gives $\\alpha$.'},
{name:'D. Explain / diagnose (cliffs, valleys, flat regions, which optimiser)',
 recognise:'“Why does momentum help here?”, “which optimiser would you use and why?”, “a run oscillates / stalls”.',
 steps:R`<ol class="steps"><li>Name the pathology: cliff (gradient changes drastically), valley (steep walls, gentle floor), flat region (tiny gradients).</li><li>Fix: momentum accumulates consistent directions; AdaGrad/RMSProp/Adam rescale per parameter; learning-rate decay shrinks late steps.</li></ol>`}
],

examples:[
{title:'Example 1 – momentum, both forms agree', level:'medium', body:R`
<p>$J(w)=w^2$, $w_0=3$, $\alpha=0.1$, $\beta=0.5$, $v_0=0$.</p>
<ol class="steps">
<li>Velocity form: $g_0=2w_0=6$; $v_1=\beta v_0-\alpha g_0=-0.6$; $w_1=2.4$.</li>
<li>$g_1=4.8$; $v_2=0.5(-0.6)-0.1(4.8)=-0.78$; $w_2=2.4-0.78=1.62$. <span class="why">Why $\beta v_1$ appears: the new velocity keeps half of the old one (momentum).</span></li>
<li>Slides' form: $x_1=x_0-\gamma g_0=2.4$ ($v_0=0$); $x_2=x_1-\gamma g_1+\beta(x_1-x_0)=2.4-0.48+0.5(-0.6)=1.62$ ✓ same.</li>
<li>Plain GD would give $w_2=2.4-0.48=1.92$: momentum is ahead.</li></ol>`},
{title:'Example 2 – AdaGrad equalises the steps', level:'medium', body:R`
<p>Two parameters, $\alpha=0.5$. Gradients: step 1 $g=(4,1)$, step 2 $g=(2,0.5)$.</p>
<ol class="steps">
<li>Step 1: $A=(16,1)$; steps $\alpha g/\sqrt A=(0.5\cdot4/4,\ 0.5\cdot1/1)=(0.5,0.5)$ – <b>equal</b> although the gradients differ 4×.</li>
<li>Step 2: $A=(20,1.25)$; steps $(0.5\cdot2/\sqrt{20},\ 0.5\cdot0.5/\sqrt{1.25})=(0.2236,0.2236)$ – smaller than step 1 (the accumulators keep growing).</li></ol>`},
{title:'Example 3 – RMSProp first step', level:'medium', body:R`
<p>$\rho=0.9$, $\alpha=0.01$, $A_0=0$, gradient $g=2$.</p>
<ol class="steps">
<li>$A=0.9\cdot0+0.1\cdot4=0.4$; $\sqrt A=0.6325$. Step $=\alpha g/\sqrt A=0.01\cdot2/0.6325=0.03162=3.16\alpha$.</li>
<li>Check: $\frac{\alpha}{\sqrt{1-\rho}}=\frac{0.01}{0.3162}=0.0316$ ✓ (independent of $g$).</li></ol>`},
{title:'Example 4 – two Adam steps', level:'exam', body:R`
<p>$\rho_f=0.9$, $\rho=0.999$, $\alpha=0.01$; one parameter with gradients $g_1=2$, $g_2=1$.</p>
<ol class="steps">
<li>$t=1$: $F_1=0.1\cdot2=0.2$; $A_1=0.001\cdot4=0.004$; $\alpha_1=0.01\cdot\frac{\sqrt{0.001}}{0.1}=0.003162$. Step $=\alpha_1F_1/\sqrt{A_1}=0.003162\cdot0.2/0.06325=0.01=\alpha$ ✓ (first step has magnitude $\alpha$).</li>
<li>$t=2$: $F_2=0.9\cdot0.2+0.1\cdot1=0.28$; $A_2=0.999\cdot0.004+0.001\cdot1=0.004996$; $\alpha_2=0.01\cdot\frac{\sqrt{1-0.998001}}{1-0.81}=0.01\cdot\frac{0.04471}{0.19}=0.002353$. Step $=0.002353\cdot0.28/\sqrt{0.004996}=0.002353\cdot0.28/0.07068=0.009322$.</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Momentum sign / missing $\beta v$ term</b> (practice paper Q4(b)).</div>
<div class="mistake"><b>2. Forgetting $A_i=0$ at the start</b> or updating $A_i$ <i>after</i> the step instead of before.</div>
<div class="mistake"><b>3. RMSProp: using $A\leftarrow A+g^2$</b> (that is AdaGrad). RMSProp has $\rho A+(1-\rho)g^2$.</div>
<div class="mistake"><b>4. Adam: dropping the bias-correction factor $\alpha_t$.</b> The first step should be $\approx\alpha$.</div>
<div class="mistake"><b>5. Mixing the slides' symbols with $m,v,\beta_1,\beta_2$</b> inconsistently.</div>
<div class="mistake"><b>6. Per-parameter state:</b> every parameter has its own $F_i,A_i$.</div>
<div class="tip"><b>Sanity checks:</b> AdaGrad's first step is $\alpha\cdot\operatorname{sign}(g)$; Adam's first step $\approx\alpha\cdot\operatorname{sign}(g)$.</div>`,

revision: R`
<div class="card"><h3>Momentum · AdaGrad · RMSProp · Adam – one page</h3>
<table class="tbl">
<tr><th>Method</th><th>Update</th></tr>
<tr><td>Momentum (slides)</td><td>$x_{i+1}=x_i-\gamma\nabla f(x_i)^T+\beta(x_i-x_{i-1})$, $v_0=0$</td></tr>
<tr><td>Momentum (velocity)</td><td>$v_{t+1}=\beta v_t-\eta\nabla J(w_t)$; $w_{t+1}=w_t+v_{t+1}$</td></tr>
<tr><td>AdaGrad</td><td>$A_i\mathrel{+}=g_i^2$; $w_i\mathrel{-}=\frac{\alpha}{\sqrt{A_i}}g_i$ (add $\epsilon$)</td></tr>
<tr><td>RMSProp</td><td>$A_i=\rho A_i+(1-\rho)g_i^2$; $w_i\mathrel{-}=\frac{\alpha}{\sqrt{A_i}}g_i$</td></tr>
<tr><td>Adam</td><td>$F=\rho_fF+(1-\rho_f)g$, $A=\rho A+(1-\rho)g^2$; $w\mathrel{-}=\alpha_t\frac{F}{\sqrt A}$, $\alpha_t=\alpha\frac{\sqrt{1-\rho^t}}{1-\rho_f^t}$; defaults 0.9 / 0.999</td></tr>
<tr><td>First steps</td><td>AdaGrad $\alpha\,\mathrm{sign}(g)$; RMSProp $\frac{\alpha}{\sqrt{1-\rho}}\mathrm{sign}(g)$; Adam $\approx\alpha\,\mathrm{sign}(g)$</td></tr>
<tr><td>Why</td><td>cliffs/valleys/flat regions: momentum accumulates consistent directions; per-parameter scaling tames large-gradient coordinates</td></tr>
</table>
<div class="note"><b>Practice-paper pattern (Q4, 6 M):</b> (a) loss, gradient, Hessian, convexity [2] (b) two momentum iterations [3] (c) exact minimiser [1].</div></div>`
});
MFML.addFormulas([
{topic:'optim', name:'Momentum', tex:R`x_{i+1}=x_i-\gamma_i\nabla f(x_i)^T+\beta(x_i-x_{i-1})`, cond:R`$v_0=0$; equals $v_{t+1}=\beta v_t-\eta\nabla f$, $w_{t+1}=w_t+v_{t+1}$`, slide:'L11 p.10', tags:'momentum'},
{topic:'optim', name:'AdaGrad', tex:R`A_i\leftarrow A_i+g_i^2,\ \ w_i\leftarrow w_i-\dfrac{\alpha}{\sqrt{A_i}}g_i`, cond:R`add $\epsilon=10^{-8}$`, slide:'L11 p.14', tags:'adagrad'},
{topic:'optim', name:'RMSProp', tex:R`A_i\leftarrow\rho A_i+(1-\rho)g_i^2,\ \ w_i\leftarrow w_i-\dfrac{\alpha}{\sqrt{A_i}}g_i`, cond:R`$\rho\in(0,1)$`, slide:'L11 p.16', tags:'rmsprop'},
{topic:'optim', name:'Adam', tex:R`F_i\leftarrow\rho_fF_i+(1-\rho_f)g_i,\ A_i\leftarrow\rho A_i+(1-\rho)g_i^2,\ w_i\leftarrow w_i-\alpha_t\tfrac{F_i}{\sqrt{A_i}}`, cond:R`$\alpha_t=\alpha\frac{\sqrt{1-\rho^t}}{1-\rho_f^t}$, $\rho_f=0.9$, $\rho=0.999$`, slide:'L11 p.17–19', tags:'adam'}
]);
MFML.addQuiz([
{topic:'optim', q:R`Which method keeps an exponentially decaying average of squared gradients?`, opts:['AdaGrad','RMSProp','plain GD','Newton'], ans:1, why:'RMSProp: $A\\leftarrow\\rho A+(1-\\rho)g^2$.'},
{topic:'optim', q:R`Momentum update with $v_0=0$: $w_1$ equals…`, opts:[R`the plain GD step`, R`$w_0+\beta w_0$`, R`$w_0$`, R`$-\eta\nabla J(w_1)$`], ans:0, why:'$v_1=-\\eta\\nabla J(w_0)$.'},
{topic:'optim', q:R`AdaGrad's main drawback is…`, opts:['it ignores gradients','accumulated squares only grow, steps shrink forever','it needs second derivatives','it has no learning rate'], ans:1, why:'L11 p.15.'},
{topic:'optim', q:R`Adam's factor $\alpha_t=\alpha\sqrt{1-\rho^t}/(1-\rho_f^t)$ is for…`, opts:['momentum','correcting the zero-initialisation bias of $F$ and $A$','regularisation','line search'], ans:1, why:'L11 p.18.'},
{topic:'optim', q:R`In a long narrow valley plain GD…`, opts:['converges in one step','zig-zags across the valley, slow along it','diverges for any $\gamma$','never moves'], ans:1, why:'L10/L11.'}
]);
})();
