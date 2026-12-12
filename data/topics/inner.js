(function(){
const R = String.raw;
MFML.addTopic({
id:'inner',
title:'Inner products, norms, orthogonality, Gram–Schmidt',
sessions:'Session 3 (handout M2; MML §3.1–3.5)',
slides:'L3 slides p.4–29 (Webinar 2 p.4–10 for Gram–Schmidt)',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>An <b>inner product</b> $\langle x,y\rangle$ is a rule that measures how much two vectors “agree”. From it we get <b>length</b> ($\|x\|=\sqrt{\langle x,x\rangle}$), <b>distance</b> ($\|x-y\|$) and <b>angle</b> ($\cos\omega=\frac{\langle x,y\rangle}{\|x\|\|y\|}$). The ordinary dot product is one choice; others are $\langle x,y\rangle=x^TAy$ for a symmetric positive-definite matrix $A$, which stretches space (e.g. “this feature matters twice as much”).</p>
<p><b>Orthogonal</b> means $\langle x,y\rangle=0$ – and it depends on the inner product you picked: vectors can be orthogonal for the dot product but not for $x^TAy$.</p>
<p><b>Gram–Schmidt</b> turns any basis into an orthonormal one by repeatedly removing from each vector its shadow on the previous ones.</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Cosine similarity of documents/embeddings = the angle formula; distances drive k-NN and clustering.</li>
<li>Orthonormal bases make coordinates trivial: $x=\sum\langle x,b_i\rangle b_i$. PCA/SVD give orthonormal bases.</li>
<li>Positive-definite matrices (covariances, Hessians, kernels) are exactly the ones that define valid inner products.</li></ul></div>`,

essentials: R`
<h3>1. Norms and inner products <span class="small">(L3 p.4–9)</span></h3>
<div class="def"><b class="h">Norm.</b> $\|\lambda x\|=|\lambda|\|x\|$; $\|x+y\|\le\|x\|+\|y\|$; $\|x\|\ge0$, and $=0$ only for $x=0$. $\|x\|_1=\sum|x_i|$, $\|x\|_2=\sqrt{\sum x_i^2}$.</div>
<div class="def"><b class="h">Inner product</b> = a <b>bilinear, symmetric, positive-definite</b> map $\langle\cdot,\cdot\rangle$: bilinear (linear in each argument), $\langle x,y\rangle=\langle y,x\rangle$, $\langle x,x\rangle>0$ for $x\ne0$.</div>
<div class="thm"><b class="h">Matrix inner products (L3 p.7–8).</b> $\langle x,y\rangle=x^TAy$ is an inner product iff $A$ is <b>symmetric positive definite</b> (SPD): $A=A^T$ and $x^TAx>0$ for all $x\ne0$. Consequences: $A$ has full rank, diagonal entries $>0$.</div>
<div class="def"><b class="h">How to test SPD.</b> Symmetric, and one of: all eigenvalues $>0$; <b>Sylvester</b>: all leading principal minors $D_1,D_2,\dots>0$; Cholesky exists with positive diagonal. For a $2\times2$ $\begin{pmatrix}a&b\\b&c\end{pmatrix}$: $a>0$ and $ac-b^2>0$. <span class="small">(Sylvester and eigenvalue tests are not on the L3 slides; they come from sessions 4–5 and are standard.)</span></div>
<div class="thm"><b class="h">Induced norm, Cauchy–Schwarz (L3 p.9–10).</b> $\|x\|=\sqrt{\langle x,x\rangle}$; $|\langle x,y\rangle|\le\|x\|\|y\|$ (proof: $\|u-\alpha v\|^2\ge0$ with $\alpha=\frac{u^Tv}{v^Tv}$); triangle inequality $\|x+y\|\le\|x\|+\|y\|$.</div>
<div class="def"><b class="h">Distance, angle, orthogonality (L3 p.11–16).</b> $d(x,y)=\|x-y\|=\sqrt{\langle x-y,x-y\rangle}$. $\cos\omega=\dfrac{\langle x,y\rangle}{\|x\|\|y\|}$, $\omega\in[0,\pi]$. $x\perp y\iff\langle x,y\rangle=0$. <b>Cosine similarity</b> $=\cos\omega$.</div>

<h3>2. Orthogonal matrices <span class="small">(L3 p.19–21)</span></h3>
<div class="def">$Q$ is <b>orthogonal</b> iff its columns are orthonormal: $Q^TQ=QQ^T=I$, $Q^{-1}=Q^T$. It <b>preserves lengths and angles</b>: $\|Qx\|=\|x\|$, $\cos\omega$ unchanged. 2-D rotation $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ ($\det=1$); reflections have $\det=-1$.</div>

<h3>3. Orthonormal basis and Gram–Schmidt <span class="small">(L3 p.22–29)</span></h3>
<div class="def">Orthonormal basis: $\langle b_i,b_j\rangle=0$ ($i\ne j$), $\langle b_i,b_i\rangle=1$. Coordinates: $x=\sum_i\langle x,b_i\rangle b_i$.</div>
<div class="thm"><b class="h">Gram–Schmidt (classical, with the inner product in use).</b> Given independent $v_1,\dots,v_k$:
$$u_1=v_1,\qquad u_k=v_k-\sum_{i<k}\frac{\langle v_k,u_i\rangle}{\langle u_i,u_i\rangle}\,u_i,\qquad e_k=\frac{u_k}{\|u_k\|}.$$
(Use the <i>same</i> inner product everywhere: for $\langle x,y\rangle_A$ use $x^TAy$ for dot products <b>and</b> for lengths.)</div>
<div class="thm"><b class="h">The slides' method (L3 p.24–29, Webinar 2 p.5).</b> Put the basis vectors as the columns of $A$ and eliminate on $[A^TA\,|\,A^T]$ using only “row $i$ minus multiple of an earlier row”. The right-hand rows are the mutually orthogonal vectors (same as classical $u_k$ up to scale) and the left diagonal holds their squared lengths. Normalise at the end. It works because $A^TA=LU$, $Q^T=L^{-1}A^T$ and $Q^TQ=U(L^{-1})^T$ is both triangular and symmetric, hence diagonal.</div>
`,

types:[
{name:'A. Length, distance, angle, cosine similarity',
 recognise:'“Find $\\|x\\|$, $d(x,y)$, the angle between…, are they orthogonal?”',
 steps:R`<ol class="steps"><li>Say which inner product: dot product $x^Ty$ or $x^TAy$.</li><li>Compute $\langle x,y\rangle$, $\langle x,x\rangle$, $\langle y,y\rangle$ separately (with $A$: first $Ay$).</li><li>$\cos\omega=\langle x,y\rangle/(\sqrt{\langle x,x\rangle}\sqrt{\langle y,y\rangle})$; orthogonal iff numerator $=0$.</li></ol>`,
 pitfall:'Using the dot product for lengths when the inner product is $x^TAy$; concluding “orthogonal” from the dot product when $\\langle\\cdot,\\cdot\\rangle_A\\neq0$ (practice paper Q3(b)).'},
{name:'B. Is $\\langle x,y\\rangle=x^TAy$ an inner product? (SPD test)',
 recognise:'“Show that … is an inner product”, “for which values of $t$ is … an inner product?”',
 steps:R`<ol class="steps"><li><b>Symmetric:</b> $A=A^T$ ⇒ $\langle x,y\rangle=\langle y,x\rangle$. Bilinearity is automatic for $x^TAy$.</li><li><b>Positive definite:</b> Sylvester: all leading minors $>0$ (or all eigenvalues $>0$; or complete the square for $x^TAx$).</li><li>With a parameter: solve the minor inequalities, intersect the conditions.</li></ol>`},
{name:'C. Gram–Schmidt (dot product or weighted)',
 recognise:'“Construct an orthonormal basis from $v_1,v_2,\\dots$ using Gram–Schmidt.”',
 steps:R`<ol class="steps"><li>$u_1=v_1$. Compute $\langle u_1,u_1\rangle$.</li><li>$u_2=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1$ (then $u_3$ subtracting both previous ones).</li><li>Check $\langle u_i,u_j\rangle=0$. Normalise: $e_i=u_i/\sqrt{\langle u_i,u_i\rangle}$ (same inner product).</li><li>Slides' version: eliminate on $[A^TA|A^T]$; the right rows are the $u_i$.</li></ol>`,
 pitfall:'Normalising with the dot product when the inner product is weighted; dropping the $\\langle u_1,u_1\\rangle$ denominator.'},
{name:'D. Orthogonal matrices and rotations',
 recognise:'“Show $Q$ is orthogonal”, “$Q$ preserves lengths/angles”.',
 steps:R`<ol class="steps"><li>Check $Q^TQ=I$ (columns orthonormal).</li><li>$\|Qx\|^2=x^TQ^TQx=x^Tx$; angle: $(Qx)^T(Qy)=x^Ty$.</li></ol>`},
{name:'E. Cauchy–Schwarz / triangle-inequality questions',
 recognise:'“Verify $|\\langle x,y\\rangle|\\le\\|x\\|\\|y\\|$ for…”, “when does equality hold?”',
 steps:R`<ol class="steps"><li>Compute both sides with the given inner product.</li><li>Equality iff $x,y$ are linearly dependent. Triangle: $\|x+y\|\le\|x\|+\|y\|$, equality iff same direction.</li></ol>`}
],

examples:[
{title:'Example 1 – length, distance, angle (dot product)', level:'easy', body:R`
<p>$x=(1,2,2)^T$, $y=(2,0,1)^T$.</p>
<ol class="steps">
<li>$x^Ty=2+0+2=4$; $\|x\|=\sqrt{1+4+4}=3$; $\|y\|=\sqrt{5}$.</li>
<li>$\cos\omega=\dfrac{4}{3\sqrt5}\approx0.5963$, $\omega\approx53.4^\circ$.</li>
<li>Distance $\|x-y\|=\|(-1,2,1)\|=\sqrt6$. Cauchy–Schwarz check: $4\le3\sqrt5\approx6.71$ ✓.</li></ol>`},
{title:'Example 2 – SPD test (Sylvester), with a parameter', level:'medium', body:R`
<p>For which $a$ is $\langle x,y\rangle=x^TAy$ with $A=\begin{pmatrix}2&a\\a&3\end{pmatrix}$ an inner product?</p>
<ol class="steps">
<li>$A$ is symmetric for every $a$ ⇒ symmetry and bilinearity hold.</li>
<li>Leading minors: $D_1=2>0$ always; $D_2=6-a^2>0\iff|a|<\sqrt6$. <span class="why">Why this suffices: for symmetric $A$, all leading principal minors positive ⇔ positive definite (Sylvester).</span></li>
<li>Answer: inner product iff $-\sqrt6<a<\sqrt6$. (Check: $a=1$: eigenvalues of $\begin{pmatrix}2&1\\1&3\end{pmatrix}$ are $\tfrac{5\pm\sqrt5}{2}>0$ ✓.)</li></ol>`},
{title:'Example 3 – angle under a weighted inner product', level:'medium', body:R`
<p>$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $x=(1,0)^T$, $y=(0,1)^T$. Orthogonal under the dot product? Under $\langle\cdot,\cdot\rangle_A$? Angle?</p>
<ol class="steps">
<li>Dot product: $x^Ty=0$ ⇒ orthogonal.</li>
<li>$\langle x,y\rangle_A=x^TAy=A_{12}=1\ne0$ ⇒ <b>not</b> orthogonal in the weighted inner product.</li>
<li>$\langle x,x\rangle_A=2$, $\langle y,y\rangle_A=2$ ⇒ $\cos\omega=\frac{1}{\sqrt2\sqrt2}=\frac12$, $\omega=60^\circ$.</li></ol>`},
{title:'Example 4 – Gram–Schmidt (dot product)', level:'medium', body:R`
<p>$v_1=(1,1,0)^T$, $v_2=(1,0,1)^T$. Orthonormal pair?</p>
<ol class="steps">
<li>$u_1=v_1$, $\langle u_1,u_1\rangle=2$.</li>
<li>$u_2=v_2-\frac{v_2\cdot u_1}{u_1\cdot u_1}u_1=(1,0,1)-\tfrac12(1,1,0)=(\tfrac12,-\tfrac12,1)$. Check: $u_1\cdot u_2=\tfrac12-\tfrac12=0$ ✓.</li>
<li>$\|u_2\|^2=\tfrac14+\tfrac14+1=\tfrac32$. $e_1=\frac1{\sqrt2}(1,1,0)$, $e_2=\frac{1}{\sqrt6}(1,-1,2)$.</li></ol>`},
{title:'Example 5 – the slides\' elimination method on the same vectors', level:'medium', body:R`
<p>Same $v_1,v_2$. $A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$ (vectors as columns), $A^TA=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^T=\begin{pmatrix}1&1&0\\1&0&1\end{pmatrix}$.</p>
<ol class="steps">
<li>$[A^TA|A^T]=\left(\begin{array}{cc|ccc}2&1&1&1&0\\1&2&1&0&1\end{array}\right)$. $R_2\to R_2-\tfrac12R_1$: $\left(\begin{array}{cc|ccc}2&1&1&1&0\\0&\tfrac32&\tfrac12&-\tfrac12&1\end{array}\right)$.</li>
<li>Right rows: $(1,1,0)$ and $(\tfrac12,-\tfrac12,1)$ – exactly $u_1,u_2$ from Example 4; the diagonal $2,\tfrac32$ are their squared lengths ✓. Normalise as before.</li></ol>`},
{title:'Example 6 – Gram–Schmidt with a weighted inner product', level:'exam', body:R`
<p>$\langle x,y\rangle=x^TAy$ with $A=\operatorname{diag}(2,1)$. $v_1=(1,1)^T$, $v_2=(1,0)^T$.</p>
<ol class="steps">
<li>$\langle v_1,v_1\rangle=2\cdot1+1=3$. $u_1=v_1$.</li>
<li>$\langle v_2,u_1\rangle=2\cdot1\cdot1+0\cdot1=2$. $u_2=v_2-\tfrac23u_1=(\tfrac13,-\tfrac23)$. Check $\langle u_2,u_1\rangle=2\cdot\tfrac13-\tfrac23=0$ ✓ (they are <b>not</b> orthogonal in the dot-product sense: $\tfrac13-\tfrac23\ne0$).</li>
<li>$\langle u_2,u_2\rangle=2\cdot\tfrac19+\tfrac49=\tfrac23$. $e_1=\frac1{\sqrt3}(1,1)$, $e_2=\sqrt{\tfrac32}\,(\tfrac13,-\tfrac23)$.</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Dot-product thinking under a weighted inner product</b> (orthogonality, lengths, normalisation must all use $x^TAy$).</div>
<div class="mistake"><b>2. Showing only symmetry</b> when asked to show an inner product: you must also show positive definiteness (Sylvester/eigenvalues).</div>
<div class="mistake"><b>3. Sylvester slip:</b> check <i>all</i> leading minors, and symmetry first.</div>
<div class="mistake"><b>4. Gram–Schmidt arithmetic:</b> forgetting the denominator $\langle u_i,u_i\rangle$; subtracting the projection of $v_k$ on $v_i$ instead of on $u_i$.</div>
<div class="mistake"><b>5. Not normalising</b> at the end when an <i>orthonormal</i> basis is requested.</div>
<div class="mistake"><b>6. Angle:</b> forgetting square roots in $\|x\|$; mixing radians and degrees.</div>
<div class="tip"><b>Check:</b> after Gram–Schmidt always verify $\langle u_i,u_j\rangle=0$ in the <i>same</i> inner product.</div>`,

revision: R`
<div class="card"><h3>Inner products &amp; Gram–Schmidt – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>Inner product</td><td>bilinear + symmetric + positive definite; $x^TAy$ valid iff $A$ SPD</td></tr>
<tr><td>SPD test</td><td>symmetric + leading minors $>0$ (or eigenvalues $>0$); 2×2: $a>0$, $ac-b^2>0$</td></tr>
<tr><td>Norm / distance</td><td>$\|x\|=\sqrt{\langle x,x\rangle}$, $d=\|x-y\|$</td></tr>
<tr><td>Angle</td><td>$\cos\omega=\langle x,y\rangle/(\|x\|\|y\|)$; $\perp\iff\langle x,y\rangle=0$</td></tr>
<tr><td>Cauchy–Schwarz</td><td>$|\langle x,y\rangle|\le\|x\|\|y\|$</td></tr>
<tr><td>Orthogonal matrix</td><td>$Q^TQ=I$; preserves length and angle</td></tr>
<tr><td>Gram–Schmidt</td><td>$u_k=v_k-\sum\frac{\langle v_k,u_i\rangle}{\langle u_i,u_i\rangle}u_i$; normalise; verify $\langle u_i,u_j\rangle=0$</td></tr>
<tr><td>Slides' GS</td><td>eliminate $[A^TA|A^T]$; right rows = $u_i$; diagonal = $\|u_i\|^2$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> “orthogonal” judged with the dot product; weight matrix forgotten when normalising.</div>
<div class="note"><b>Practice-paper pattern (Q3, 6 M):</b> (a) show inner product [2] (b) orthogonal under dot vs weighted? [1] (c) Gram–Schmidt under weighted inner product, orthonormal pair [3].</div></div>`
});
MFML.addFormulas([
{topic:'inner', name:'Matrix inner product', tex:R`\langle x,y\rangle=x^TAy,\ A=A^T,\ x^TAx>0`, cond:R`SPD ⇔ inner product`, slide:'L3 p.7–8', tags:'inner product spd'},
{topic:'inner', name:'Induced norm and distance', tex:R`\|x\|=\sqrt{\langle x,x\rangle},\ d(x,y)=\|x-y\|`, cond:R``, slide:'L3 p.9, p.11', tags:'norm distance'},
{topic:'inner', name:'Cauchy–Schwarz', tex:R`|\langle x,y\rangle|\le\|x\|\|y\|`, cond:R`equality iff dependent`, slide:'L3 p.9–10', tags:'inequality'},
{topic:'inner', name:'Angle', tex:R`\cos\omega=\dfrac{\langle x,y\rangle}{\|x\|\|y\|}`, cond:R`$\omega\in[0,\pi]$`, slide:'L3 p.13–14', tags:'cosine similarity'},
{topic:'inner', name:'Orthogonal matrix', tex:R`Q^TQ=QQ^T=I,\ \|Qx\|=\|x\|`, cond:R``, slide:'L3 p.19–21', tags:'rotation'},
{topic:'inner', name:'Gram–Schmidt', tex:R`u_k=v_k-\sum_{i<k}\dfrac{\langle v_k,u_i\rangle}{\langle u_i,u_i\rangle}u_i`, cond:R`classical form; the slides eliminate $[A^TA\,|\,A^T]$`, slide:'L3 p.24–29', tags:'orthonormal basis'},
{topic:'inner', name:'Sylvester criterion', tex:R`A\succ0\iff D_1,D_2,\dots,D_n>0`, cond:R`$A$ symmetric; not on L3 slides`, slide:'', tags:'positive definite'}
]);
MFML.addQuiz([
{topic:'inner', q:R`$x^TAy$ defines an inner product iff $A$ is…`, opts:['invertible','symmetric positive definite','diagonal','orthogonal'], ans:1, why:'L3 p.7.'},
{topic:'inner', q:R`$A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$. Is $x^TAy$ an inner product?`, opts:['yes','no, $\\det=-3<0$','no, not symmetric','only for $x=y$'].map(s=>s), ans:1, why:'Leading minors $1,\\ -3$: not positive definite.'},
{topic:'inner', q:R`$x=(1,1)$, $y=(-1,1)$ with the dot product: they are…`, opts:['parallel','orthogonal','at 45°','of different length'], ans:1, why:'$x\\cdot y=-1+1=0$.'},
{topic:'inner', q:R`In Gram–Schmidt $u_2=v_2-\dfrac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1$ ensures…`, opts:[R`$\langle u_1,u_2\rangle=0$`, R`$\|u_2\|=1$`, R`$u_2=v_2$`, R`$u_2\parallel u_1$`], ans:0, why:'It removes the component along $u_1$.'},
{topic:'inner', q:R`An orthogonal matrix $Q$ satisfies…`, opts:[R`$Q^TQ=I$`, R`$Q^2=I$ only`, R`$\det Q=0$`, R`$Q=Q^T$ only`], ans:0, why:'Orthonormal columns.'}
]);
})();
