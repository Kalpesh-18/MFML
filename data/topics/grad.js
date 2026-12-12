(function(){
const R = String.raw;
MFML.addTopic({
id:'grad',
title:'Gradients, Jacobians, chain rule, backpropagation',
sessions:'Sessions 6–7 (handout M4; MML §5.1–5.6)',
slides:'L6 slides p.12–28 · L7 slides p.4–25',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>The <b>gradient</b> of a loss $f(x_1,\dots,x_n)$ is the list of how fast $f$ changes when you nudge each input: $\nabla f=[\partial f/\partial x_1,\dots,\partial f/\partial x_n]$. It points in the direction of steepest ascent; gradient descent walks the other way. For a function with several outputs the list of gradients is the <b>Jacobian</b> matrix.</p>
<p>The <b>chain rule</b> says how nested functions combine: multiply the local derivatives along the path. <b>Backpropagation</b> is the chain rule organised on a computation graph so every needed derivative is computed once, from the output backwards.</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Training any model = computing $\partial\text{Loss}/\partial\text{parameters}$ (gradient descent, topic 7–8).</li>
<li>Neural nets are long compositions: backprop makes the gradient cost about as much as one forward pass (L7 p.14).</li>
<li>Matrix identities ($\partial x^TBx/\partial x=x^T(B+B^T)$) give gradients of least-squares, PCA and SVM objectives in one line.</li></ul></div>`,

essentials: R`
<h3>1. Derivatives, partial derivatives, gradient <span class="small">(L6 p.4–17)</span></h3>
<div class="def">$\dfrac{df}{dx}=\lim_{h\to0}\dfrac{f(x+h)-f(x)}{h}$. Rules: product $(fg)'=f'g+fg'$; quotient $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$; chain $(g\circ f)'=g'(f(x))f'(x)$.<br>
<b>Partial derivative:</b> differentiate in one variable, others constant. <b>Gradient</b> of $f:\mathbb R^n\to\mathbb R$ (slides: <b>row vector</b>): $\nabla_xf=\frac{df}{dx}=\Big[\frac{\partial f}{\partial x_1},\dots,\frac{\partial f}{\partial x_n}\Big]\in\mathbb R^{1\times n}$.</div>

<h3>2. Chain rule <span class="small">(L6 p.18–22, 27–28)</span></h3>
<div class="thm">$f(x_1(t),x_2(t))$: $\dfrac{df}{dt}=\dfrac{\partial f}{\partial x_1}\dfrac{dx_1}{dt}+\dfrac{\partial f}{\partial x_2}\dfrac{dx_2}{dt}$. Two parameters $(s,t)$: $\dfrac{df}{d(s,t)}=\dfrac{\partial f}{\partial x}\dfrac{\partial x}{\partial(s,t)}$ (row gradient × Jacobian; the <b>order</b> of the product matters).</div>

<h3>3. Vector-valued functions and the Jacobian <span class="small">(L6 p.23–28)</span></h3>
<div class="def">$f:\mathbb R^n\to\mathbb R^m$, $f=(f_1,\dots,f_m)^T$. Jacobian $J=\dfrac{df}{dx}\in\mathbb R^{m\times n}$ with $J_{ij}=\dfrac{\partial f_i}{\partial x_j}$ (<b>rows = outputs, columns = inputs</b>). Example: $f(x)=Ax\Rightarrow J=A$. Composition: $J_{g\circ f}=J_g(f(x))\,J_f(x)$.</div>

<h3>4. Useful identities <span class="small">(L7 p.4)</span> — row-gradient convention</h3>
<div class="def">$\dfrac{\partial\,x^Ta}{\partial x}=\dfrac{\partial\,a^Tx}{\partial x}=a^T$; $\ \dfrac{\partial\,x^TBx}{\partial x}=x^T(B+B^T)$ ($=2x^TB$ if $B$ symmetric); $\ \dfrac{\partial\,a^TXb}{\partial X}=ab^T$; $\ \dfrac{\partial}{\partial s}(x-As)^TW(x-As)=-2(x-As)^TWA$ ($W$ symmetric).<br>
Useful: least squares $J=\|y-Xw\|^2$ has $\nabla_wJ=-2(y-Xw)^TX$.</div>

<h3>5. Backpropagation and automatic differentiation <span class="small">(L7 p.5–25)</span></h3>
<div class="thm"><b class="h">Computation graph, reverse mode.</b> Break $f$ into elementary steps $x_i=g_i(\text{parents})$. <b>Forward pass</b>: compute every intermediate value. <b>Backward pass</b>: start with $\partial f/\partial f=1$ and, for each node $x_i$, add up the contributions from <b>all</b> nodes that use it:
$$\frac{\partial f}{\partial x_i}=\sum_{x_j:\,x_i\in Pa(x_j)}\frac{\partial f}{\partial x_j}\frac{\partial x_j}{\partial x_i}.$$
(The slide prints $\partial g_i/\partial x_i$; it should be $\partial g_j/\partial x_i$.) <b>Fan-out add rule:</b> a variable used twice gets the sum of both contributions. Cost of the gradient $\approx$ cost of the function.</div>
<div class="thm"><b class="h">Sigmoid layer (L7 p.17–25).</b> $Z=Ax+b$, $a=\sigma(Z)$, $\sigma'(z)=\sigma(z)(1-\sigma(z))$. With error signals $\delta(a)=\partial\text{Loss}/\partial a$ (column vectors):
$$\delta(Z)=\delta(a)\odot a\odot(1-a),\quad\frac{\partial\text{Loss}}{\partial A}=\delta(Z)\,x^T,\quad\frac{\partial\text{Loss}}{\partial b}=\delta(Z),\quad\frac{\partial\text{Loss}}{\partial x}=A^T\delta(Z).$$
Other activations: $\tanh'(z)=1-\tanh^2z$ (not on slides). Squared loss $(y-a)^2$: $\delta(a)=2(a-y)$.</div>
<div class="warn"><b>Layout.</b> L7's backprop slides use <b>column</b> error vectors; L6/L7-p.4 use <b>row</b> gradients. Do not mix them in one answer: choose one and transpose consistently.</div>
`,

types:[
{name:'A. Partial derivatives and gradient at a point',
 recognise:'“Find $\\partial f/\\partial x$, $\\partial f/\\partial y$ and the gradient at $(1,2)$.”',
 steps:R`<ol class="steps"><li>Differentiate in each variable separately (treat the other as constant); use product/chain rules.</li><li>Write the gradient as the row $[f_x,\,f_y]$ and substitute the point.</li></ol>`},
{name:'B. Multivariate chain rule ($df/dt$)',
 recognise:'“$f(x_1,x_2)$ with $x_1=x_1(t),\\,x_2=x_2(t)$; find $df/dt$.”',
 steps:R`<ol class="steps"><li>$\frac{df}{dt}=f_{x_1}\dot x_1+f_{x_2}\dot x_2$.</li><li>Substitute $x_i(t)$ at the end and simplify. Check by substituting first and differentiating once (small cases).</li></ol>`},
{name:'C. Jacobian of a vector-valued function',
 recognise:'“Find the Jacobian of $f(x)=\\dots$”, “shape of the Jacobian”.',
 steps:R`<ol class="steps"><li>State the shape $m\times n$.</li><li>Row $i$ = gradient of $f_i$; fill entry by entry.</li><li>For compositions multiply Jacobians in the correct order.</li></ol>`,
 pitfall:'Transposed Jacobian; wrong shape.'},
{name:'D. Gradient of a quadratic form / least squares (identities)',
 recognise:'“Find $\\nabla f$ for $f=x^TBx+c^Tx$” or the least-squares gradient.',
 steps:R`<ol class="steps"><li>Apply the L7 p.4 identity: $x^T(B+B^T)+c^T$.</li><li>For $J=\|y-Xw\|^2$: $-2(y-Xw)^TX$; set to $0$: normal equations $X^TXw=X^Ty$.</li></ol>`,
 pitfall:'$2Bx$ for non-symmetric $B$.'},
{name:'E. Backpropagation on a computation graph',
 recognise:'“Draw the graph, forward values, then backward derivatives at $x=\\dots$”.',
 steps:R`<ol class="steps"><li>Name intermediate variables ($a=x^2$, $b=e^a$, …); evaluate forward at the point.</li><li>List local derivatives of each node w.r.t. its parents.</li><li>Backward: $\partial f/\partial f=1$; propagate; <b>add</b> contributions when a variable fans out.</li></ol>`,
 pitfall:'Missing a fan-out term; using values from the wrong point.'},
{name:'F. Sigmoid / tanh neuron: forward, backward and a GD step',
 recognise:'“Compute $z,a,\\text{Loss}$, then $\\partial\\text{Loss}/\\partial w,\\partial b,\\partial x$; update with $\\eta$.”',
 steps:R`<ol class="steps"><li>Forward: $z=w^Tx+b$, $a=\sigma(z)$, Loss.</li><li>$\delta(a)$, then $\delta(z)=\delta(a)\,a(1-a)$.</li><li>$\partial_w=\delta(z)x$, $\partial_b=\delta(z)$, $\partial_x=\delta(z)w$.</li><li>$w\leftarrow w-\eta\partial_w$, $b\leftarrow b-\eta\partial_b$; recompute $z$ if asked.</li></ol>`,
 pitfall:'Loss $(y-a)^2$ has $\\delta(a)=2(a-y)$ (no $\\tfrac12$ unless stated); forgetting $\\sigma\'(z)=a(1-a)$.'},
{name:'G. Directional derivative, steepest ascent, tangent plane',
 recognise:'“Rate of change of $f$ in the direction $u$”, “direction of fastest increase”.',
 steps:R`<ol class="steps"><li>Directional derivative $=\nabla f\cdot\hat u$ with $\hat u$ a <b>unit</b> vector.</li><li>Steepest ascent direction $=\nabla f^T/\|\nabla f\|$; maximal rate $=\|\nabla f\|$.</li></ol>`,
 pitfall:'Not normalising $u$.'}
],

examples:[
{title:'Example 1 – gradient with a product', level:'easy', body:R`
<p>$f(x,y)=x\,e^{xy}$. Gradient at $(1,0)$.</p>
<ol class="steps">
<li>$f_x=e^{xy}+x\cdot ye^{xy}=(1+xy)e^{xy}$; $f_y=x\cdot xe^{xy}=x^2e^{xy}$.</li>
<li>At $(1,0)$: $f_x=1$, $f_y=1$. $\nabla f=[1,\ 1]$.</li></ol>`},
{title:'Example 2 – chain rule', level:'easy', body:R`
<p>$f(x_1,x_2)=x_1^2x_2$ with $x_1=t^2$, $x_2=\sin t$.</p>
<ol class="steps">
<li>$f_{x_1}=2x_1x_2=2t^2\sin t$, $f_{x_2}=x_1^2=t^4$; $\dot x_1=2t$, $\dot x_2=\cos t$.</li>
<li>$\frac{df}{dt}=2t^2\sin t\cdot2t+t^4\cos t=4t^3\sin t+t^4\cos t$. Check: $f=t^4\sin t$, $f'=4t^3\sin t+t^4\cos t$ ✓.</li></ol>`},
{title:'Example 3 – Jacobian', level:'medium', body:R`
<p>$f(x_1,x_2)=(x_1x_2,\ x_1+x_2^2,\ \sin x_1)^T$. Jacobian at $(0,1)$.</p>
<ol class="steps">
<li>Shape $3\times2$: $J=\begin{pmatrix}x_2&x_1\\1&2x_2\\\cos x_1&0\end{pmatrix}$.</li>
<li>At $(0,1)$: $J=\begin{pmatrix}1&0\\1&2\\1&0\end{pmatrix}$.</li></ol>`},
{title:'Example 4 – gradient of a quadratic form', level:'medium', body:R`
<p>$f(x)=x^TBx$, $B=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ (not symmetric).</p>
<ol class="steps">
<li>$f=x_1^2+2x_1x_2+3x_2^2$, so $\nabla f=[2x_1+2x_2,\ 2x_1+6x_2]$.</li>
<li>Identity: $x^T(B+B^T)=x^T\begin{pmatrix}2&2\\2&6\end{pmatrix}=[2x_1+2x_2,\ 2x_1+6x_2]$ ✓. (Using $2x^TB=[2x_1,\,4x_1+6x_2]$ would be wrong.)</li></ol>`},
{title:'Example 5 – reverse-mode backprop with fan-out', level:'medium', body:R`
<p>$f(x,y)=(x+y)\sin x$ at $(x,y)=(0,2)$.</p>
<ol class="steps">
<li>Forward: $a=x+y=2$, $b=\sin x=0$, $f=ab=0$.</li>
<li>Local derivatives: $\partial f/\partial a=b=0$, $\partial f/\partial b=a=2$, $\partial a/\partial x=\partial a/\partial y=1$, $\partial b/\partial x=\cos x=1$.</li>
<li>Backward: $\partial f/\partial x=\frac{\partial f}{\partial a}\cdot1+\frac{\partial f}{\partial b}\cos x=0+2=2$ (x feeds <b>two</b> nodes: add!); $\partial f/\partial y=\frac{\partial f}{\partial a}\cdot1=0$.</li>
<li>Check by direct differentiation: $f_x=\sin x+(x+y)\cos x=0+2=2$ ✓.</li></ol>`},
{title:'Example 6 – sigmoid neuron: forward, backward, one GD step', level:'exam', body:R`
<p>$w=(2,-1)^T$, $x=(1,2)^T$, $b=0.5$, target $y=1$, Loss $=(y-a)^2$, $\eta=1$.</p>
<ol class="steps">
<li>$z=2-2+0.5=0.5$; $a=\sigma(0.5)=0.62246$; Loss $=(1-0.62246)^2=0.14253$.</li>
<li>$\delta(a)=2(a-y)=-0.75508$; $\sigma'(z)=a(1-a)=0.23500$; $\delta(z)=-0.17745$.</li>
<li>$\partial_w=\delta(z)x=(-0.17745,\ -0.35489)$; $\partial_b=-0.17745$; $\partial_x=\delta(z)w=(-0.35489,\ 0.17745)$.</li>
<li>$w_{new}=w-\eta\partial_w=(2.17745,\ -0.64511)$, $b_{new}=0.67745$; new $z=2.17745-1.29022+0.67745=1.56468$ (higher, so $a$ moves towards $y=1$ ✓).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Missing the fan-out add</b> in backprop (a variable used in two places).</div>
<div class="mistake"><b>2. Jacobian shape/orientation</b> (rows = outputs).</div>
<div class="mistake"><b>3. $2Bx$ for non-symmetric $B$</b> – use $B+B^T$.</div>
<div class="mistake"><b>4. Directional derivative with a non-unit vector.</b></div>
<div class="mistake"><b>5. Sigmoid derivative:</b> $\sigma'=a(1-a)$ where $a=\sigma(z)$, not $\sigma(1-z)$ evaluated at the wrong argument.</div>
<div class="mistake"><b>6. Mixing row and column gradient conventions</b> in one derivation.</div>
<div class="mistake"><b>7. Chain-rule order</b> in matrix form: $\frac{\partial f}{\partial x}\cdot\frac{\partial x}{\partial t}$ (not reversed).</div>
<div class="tip">Check chain-rule answers by substituting first and differentiating directly when the function is short.</div>`,

revision: R`
<div class="card"><h3>Gradients &amp; backprop – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>Gradient</td><td>row $[f_{x_1},\dots,f_{x_n}]$; Jacobian $m\times n$ (rows = outputs)</td></tr>
<tr><td>Chain rule</td><td>$\frac{df}{dt}=\sum f_{x_i}\dot x_i$; matrices: $J_g(f)\,J_f$</td></tr>
<tr><td>Identities</td><td>$\partial x^Ta/\partial x=a^T$; $\partial x^TBx/\partial x=x^T(B+B^T)$; $\nabla_w\|y-Xw\|^2=-2(y-Xw)^TX$</td></tr>
<tr><td>Backprop</td><td>forward values → local derivatives → backward from $\partial f/\partial f=1$; <b>sum over children</b></td></tr>
<tr><td>Sigmoid layer</td><td>$\delta(Z)=\delta(a)\odot a\odot(1-a)$; $\partial_A=\delta(Z)x^T$; $\partial_b=\delta(Z)$; $\partial_x=A^T\delta(Z)$</td></tr>
<tr><td>Squared loss</td><td>$(y-a)^2$: $\delta(a)=2(a-y)$; $\tanh'=1-\tanh^2$</td></tr>
<tr><td>Directional</td><td>$\nabla f\cdot\hat u$ ($\hat u$ unit); max rate $\|\nabla f\|$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> fan-out; Jacobian shape; $B+B^T$; unit vector.</div></div>`
});
MFML.addFormulas([
{topic:'grad', name:'Gradient (row vector)', tex:R`\nabla_xf=\Big[\tfrac{\partial f}{\partial x_1},\dots,\tfrac{\partial f}{\partial x_n}\Big]`, cond:R`$f:\mathbb R^n\to\mathbb R$`, slide:'L6 p.16', tags:'partial derivative'},
{topic:'grad', name:'Chain rule (one parameter)', tex:R`\dfrac{df}{dt}=\dfrac{\partial f}{\partial x_1}\dfrac{dx_1}{dt}+\dfrac{\partial f}{\partial x_2}\dfrac{dx_2}{dt}`, cond:R``, slide:'L6 p.19', tags:'chain rule'},
{topic:'grad', name:'Jacobian', tex:R`J_{ij}=\dfrac{\partial f_i}{\partial x_j}\in\mathbb R^{m\times n};\quad f(x)=Ax\Rightarrow J=A`, cond:R``, slide:'L6 p.23–26', tags:'vector valued'},
{topic:'grad', name:'Gradient identities', tex:R`\tfrac{\partial x^Ta}{\partial x}=a^T,\ \ \tfrac{\partial x^TBx}{\partial x}=x^T(B+B^T)`, cond:R``, slide:'L7 p.4', tags:'matrix calculus'},
{topic:'grad', name:'Least-squares gradient', tex:R`\tfrac{\partial}{\partial s}(x-As)^TW(x-As)=-2(x-As)^TWA`, cond:R`$W$ symmetric`, slide:'L7 p.4', tags:'regression'},
{topic:'grad', name:'Backprop (computation graph)', tex:R`\dfrac{\partial f}{\partial x_i}=\sum_{x_j:\,x_i\in Pa(x_j)}\dfrac{\partial f}{\partial x_j}\dfrac{\partial x_j}{\partial x_i}`, cond:R`slide prints $\partial g_i/\partial x_i$ (typo)`, slide:'L7 p.16', tags:'automatic differentiation'},
{topic:'grad', name:'Sigmoid layer backprop', tex:R`\delta(Z)=\delta(a)\odot a\odot(1-a),\ \tfrac{\partial L}{\partial A}=\delta(Z)x^T,\ \tfrac{\partial L}{\partial b}=\delta(Z),\ \tfrac{\partial L}{\partial x}=A^T\delta(Z)`, cond:R`$\sigma'=\sigma(1-\sigma)$`, slide:'L7 p.17–25', tags:'neuron'},
{topic:'grad', name:'Directional derivative', tex:R`D_uf=\nabla f\cdot\hat u,\quad\max=\|\nabla f\|`, cond:R`$\hat u$ unit; not on slides`, slide:'', tags:'steepest ascent'}
]);
MFML.addQuiz([
{topic:'grad', q:R`$f:\mathbb R^3\to\mathbb R^2$ has a Jacobian of shape…`, opts:[R`$3\times2$`, R`$2\times3$`, R`$3\times3$`, R`$2\times2$`], ans:1, why:'$m\\times n$ with $m=2$ outputs, $n=3$ inputs.'},
{topic:'grad', q:R`$\partial(x^TBx)/\partial x$ for non-symmetric $B$ is…`, opts:[R`$2x^TB$`, R`$x^T(B+B^T)$`, R`$Bx$`, R`$2Bx$`], ans:1, why:'L7 p.4.'},
{topic:'grad', q:R`In backprop, if $x$ feeds two nodes, $\partial f/\partial x$ is…`, opts:['the product of both contributions','the sum of both contributions','the larger one','only the first'], ans:1, why:'Fan-out add rule.'},
{topic:'grad', q:R`$\sigma(z)=0.7$. Then $\sigma'(z)=$`, opts:['0.7','0.3','0.21','0.49'], ans:2, why:'$a(1-a)=0.21$.'},
{topic:'grad', q:R`The rate of change of $f$ in direction $u$ uses…`, opts:[R`$\nabla f\cdot u$ with $u$ a unit vector`, R`$\nabla f\cdot u$ with any $u$`, R`$\|\nabla f\|\|u\|^2$`, R`$H u$`], ans:0, why:'Normalise $u$.'}
]);
})();
