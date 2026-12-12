(function(){
const R = String.raw;
MFML.addTopic({
id:'eig',
title:'Eigenvalues, diagonalisation & SVD',
sessions:'Sessions 4–5 (handout M3; MML book §4.1–4.6)',
slides:'L4 slides p.4–33 · L5 slides p.4–30 · Webinar 2',
visuals:['eigenViz'],

intuition: R`
<div class="card">
<h3>The one-sentence idea</h3>
<p>A matrix $A$ is a machine that takes a vector and returns another vector: it stretches, squashes, rotates and flips space. Most vectors get <i>turned</i> by $A$. An <b>eigenvector</b> is a special direction that is <b>not turned</b> – it is only stretched (or flipped) by a number $\lambda$, its <b>eigenvalue</b>: $Ax=\lambda x$.</p>
<p>Once you know those special directions, the matrix becomes simple: along each one it is just “multiply by $\lambda$”. That is the whole point of <b>diagonalisation</b>: $A=PDP^{-1}$ means “switch to the eigen-directions ($P^{-1}$), stretch each coordinate ($D$), switch back ($P$)”.</p>
</div>
<div class="card">
<h3>Why machine learning needs this</h3>
<ul>
<li><b>PCA</b> (sessions 12–13): the principal components are the eigenvectors of the covariance matrix; the eigenvalues are the variances along them.</li>
<li><b>SVD</b>: works for <i>every</i> matrix (any shape); gives the best low-rank approximation (compression, denoising, recommender systems).</li>
<li><b>Gradient descent</b> (sessions 9–11): the eigenvalues of the Hessian tell you how curved the loss is in each direction; that decides the largest safe learning rate and how fast you converge (condition number $=\lambda_{\max}/\lambda_{\min}$).</li>
<li><b>Powers of a matrix</b> ($A^{100}$, Markov chains): $A^k=PD^kP^{-1}$ turns a hard product into a power of numbers.</li>
<li><b>Cholesky</b> ($A=LL^T$): a “square root” of a covariance matrix, used to sample Gaussians and to solve systems fast.</li>
</ul>
</div>
<div class="card">
<h3>SVD in one picture</h3>
<p>Every matrix, even a rectangular one, does three things in order: <b>rotate/reflect</b> ($V^T$), <b>stretch along the axes</b> ($\Sigma$, with the singular values $\sigma_i\ge0$), <b>rotate/reflect again</b> ($U$). The unit circle becomes an ellipse whose semi-axes are $\sigma_1u_1,\ \sigma_2u_2$. Play with the picture below: orange arrows are the SVD, green lines are the eigenvectors. For a <b>symmetric</b> matrix they line up (the SVD <i>is</i> the eigendecomposition up to signs); for a non-symmetric matrix they do not.</p>
</div>`,

essentials: R`
<h3>1. Eigenvalues and eigenvectors <span class="small">(L4 p.17–21)</span></h3>
<div class="def"><b class="h">Definition.</b> For $A\in\mathbb R^{n\times n}$: $\lambda$ is an eigenvalue and $x\neq 0$ an eigenvector if $Ax=\lambda x$. Any non-zero multiple of $x$ is also an eigenvector.</div>
<div class="def"><b class="h">How to find them.</b> $\det(A-\lambda I)=0$ (the <b>characteristic polynomial</b> $p_A(\lambda)$); for each root solve $(A-\lambda I)x=0$. The solution set is the <b>eigenspace</b> $E_\lambda=\operatorname{null}(A-\lambda I)$.</div>
<div class="thm"><b class="h">Trace and determinant shortcuts <span class="small">(L4 p.31)</span>.</b> $\sum_i\lambda_i=\operatorname{tr}(A)$ and $\prod_i\lambda_i=\det(A)$ (eigenvalues counted with multiplicity). For $2\times2$: $p_A(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A)$.<br>
Also: $A^k$ has eigenvalues $\lambda^k$; $p(A)$ has eigenvalues $p(\lambda)$; $A^{-1}$ has $1/\lambda$ (needs $\lambda\ne0$); $A$ and $A^T$ have the same eigenvalues; $A$ is invertible $\iff$ no eigenvalue is $0$ $\iff\det A\ne0$. <span class="small">(The $A^k$, $p(A)$, $A^{-1}$ facts are standard but not written on the slides.)</span></div>
<div class="def"><b class="h">Multiplicities.</b> Algebraic multiplicity (am) = how many times $\lambda$ is a root of $p_A$. Geometric multiplicity (gm) = $\dim E_\lambda$ = number of free variables in $(A-\lambda I)x=0$. Always $1\le \text{gm}\le\text{am}$.</div>
<div class="thm"><b class="h">Distinct eigenvalues ⇒ independent eigenvectors <span class="small">(L4 p.22)</span>.</b> If $A$ has $n$ distinct eigenvalues, its eigenvectors are linearly independent (so $A$ is diagonalisable).</div>
<div class="warn"><b>Condition:</b> over $\mathbb R$ some matrices have <b>no real eigenvalues</b> (e.g. a rotation by $90^\circ$: $p_A=\lambda^2+1$); complex eigenvalues $\pm i$ appear. And some matrices are <b>defective</b> (gm &lt; am), e.g. $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has $\lambda=0$ twice but only one eigen-direction.</div>

<h3>2. Diagonalisation <span class="small">(L5 p.5–10)</span></h3>
<div class="def"><b class="h">Definition.</b> $A$ is diagonalisable if there is an invertible $P$ and diagonal $D$ with $D=P^{-1}AP$, i.e. $A=PDP^{-1}$. Columns of $P$ = eigenvectors; the $i$th diagonal entry of $D$ = the matching eigenvalue (same order!).</div>
<div class="thm"><b class="h">Test.</b> $A$ ($n\times n$) is diagonalisable $\iff$ it has $n$ linearly independent eigenvectors $\iff$ for every eigenvalue gm = am. <br><b>Consequence:</b> $A^k=PD^kP^{-1}$, $D^k=\operatorname{diag}(\lambda_i^k)$.</div>

<h3>3. Symmetric matrices: the spectral theorem <span class="small">(L4 p.23–30)</span></h3>
<div class="thm"><b class="h">Spectral theorem.</b> If $A=A^T$ (real symmetric): all eigenvalues are real; eigenvectors for <i>different</i> eigenvalues are <b>orthogonal</b>; $A$ is always diagonalisable with an <b>orthogonal</b> $Q$:
$$A=Q\Lambda Q^T,\qquad Q^TQ=I\ (\text{so }Q^{-1}=Q^T).$$
For a repeated eigenvalue, pick an <b>orthonormal</b> basis of its eigenspace (Gram–Schmidt if needed).</div>
<div class="note"><b>Positive definite:</b> a symmetric $A$ is positive definite $\iff$ all $\lambda_i>0$. For any $A$ with independent columns, $A^TA$ is symmetric positive definite (L4 p.22).</div>

<h3>4. Cholesky <span class="small">(L4 p.32–33)</span></h3>
<div class="thm"><b class="h">Theorem.</b> A symmetric positive-definite $A$ factors uniquely as $A=LL^T$ with $L$ lower triangular with positive diagonal. For $3\times3$ (the slide's formulas):
$$l_{11}=\sqrt{a_{11}},\ \ l_{21}=\frac{a_{21}}{l_{11}},\ \ l_{31}=\frac{a_{31}}{l_{11}},\ \ l_{22}=\sqrt{a_{22}-l_{21}^2},\ \ l_{32}=\frac{a_{32}-l_{31}l_{21}}{l_{22}},\ \ l_{33}=\sqrt{a_{33}-l_{31}^2-l_{32}^2}.$$
Uses: $\det A=(\prod l_{ii})^2$; solve $Ax=b$ by $Ly=b$ (forward), $L^Tx=y$ (back); sampling $N(0,\Sigma)$ as $Lz$ with $z\sim N(0,I)$.</div>
<div class="note">A negative number under a square root, or a zero pivot, means $A$ is <b>not</b> positive definite – this is also the quickest way to test it.</div>

<h3>5. Singular value decomposition <span class="small">(L5 p.12–25)</span></h3>
<div class="thm"><b class="h">SVD theorem.</b> Every $A\in\mathbb R^{m\times n}$ of rank $r$ can be written $A=U\Sigma V^T$ with $U\in\mathbb R^{m\times m}$ and $V\in\mathbb R^{n\times n}$ orthogonal, and $\Sigma\in\mathbb R^{m\times n}$ with $\sigma_1\ge\dots\ge\sigma_r>0$ on its diagonal and zeros elsewhere.</div>
<div class="def"><b class="h">Recipe <span class="small">(this is the slides' method, L5 p.15–22)</span>.</b>
<ol>
<li>Form $A^TA$ ($n\times n$, symmetric, positive semi-definite).</li>
<li>Eigenvalues $\lambda_1\ge\lambda_2\ge\dots\ge0$ of $A^TA$; singular values $\sigma_i=\sqrt{\lambda_i}$.</li>
<li>Orthonormal eigenvectors of $A^TA$ → columns $v_i$ of $V$ (the <b>right</b> singular vectors).</li>
<li>For $\sigma_i>0$: $u_i=\dfrac{1}{\sigma_i}Av_i$ (the <b>left</b> singular vectors; automatically orthonormal).</li>
<li>If $m>r$, complete $U$ to an orthonormal basis (Gram–Schmidt / solve $u_i^Tx=0$). Same for $V$ when a $\sigma_i=0$.</li>
<li>Assemble $\Sigma$ with the <b>same shape as $A$</b>, singular values in decreasing order.</li>
</ol>
Alternative route: $AA^T=U\Sigma\Sigma^TU^T$ gives $U$ first, then $v_i=\frac1{\sigma_i}A^Tu_i$ (Webinar 2).</div>
<div class="thm"><b class="h">Matrix approximation <span class="small">(L5 p.26–28)</span>.</b> $A=\sum_{i=1}^r\sigma_iu_iv_i^T$ (a sum of rank-1 matrices). The rank-$k$ approximation is $\hat A(k)=\sum_{i=1}^k\sigma_iu_iv_i^T$.<br>
<b>Spectral norm</b> (L5 p.29): $\|A\|_2=\max_{x\ne0}\|Ax\|/\|x\|=\sigma_1$. Frobenius norm: $\|A\|_F^2=\sum_{ij}a_{ij}^2=\sum_i\sigma_i^2$.<br>
<span class="small">Eckart–Young: $\|A-\hat A(k)\|_2=\sigma_{k+1}$ is <b>not</b> stated on the slides (it is in the MML book) but is very likely to be accepted.</span></div>
<div class="note"><b>SVD vs EVD (L5 p.23–25):</b> SVD exists for every matrix, $U,V$ orthogonal, $\sigma_i\ge0$. EVD needs a square matrix with $n$ independent eigenvectors. For a symmetric matrix, $\sigma_i=|\lambda_i|$ (so a negative eigenvalue gives a positive singular value and a sign change in $u_i$ vs $v_i$).</div>
`,

types:[
{name:'A. Eigenvalues and eigenvectors of a 2×2 or 3×3 matrix',
 recognise:'“Find all eigenvalues and an eigenvector for each.”',
 steps:R`<ol class="steps">
<li>Write $A-\lambda I$ and compute $\det(A-\lambda I)$. For $2\times2$ use $\lambda^2-\operatorname{tr}(A)\lambda+\det A$. For $3\times3$, expand along the row or column with the most zeros. <span class="why">Why: a non-trivial solution of $(A-\lambda I)x=0$ exists only when $A-\lambda I$ is singular.</span></li>
<li>Factorise and list all roots with multiplicity. <b>Check:</b> sum = trace, product = determinant.</li>
<li>For each $\lambda$ solve $(A-\lambda I)x=0$ by row reduction; write the general solution in terms of the free variables.</li>
<li>Pick an eigenvector (any non-zero multiple is fine) and <b>verify</b> $Ax=\lambda x$ in one line.</li></ol>`,
 pitfall:'Forgetting a root (e.g. dividing by $\\lambda$ and losing $\\lambda=0$); arithmetic slip in the determinant – always do the trace/determinant check.'},
{name:'B. Is it diagonalisable? (algebraic vs geometric multiplicity)',
 recognise:'“Is $A$ diagonalisable?”, “for which values of $a$…”',
 steps:R`<ol class="steps"><li>Find eigenvalues and their algebraic multiplicities.</li><li>For each repeated eigenvalue compute the dimension of the eigenspace: $\text{gm}=n-\operatorname{rank}(A-\lambda I)$.</li><li>Diagonalisable iff gm = am for every eigenvalue. If all eigenvalues are distinct, it is automatic. A symmetric matrix is always diagonalisable.</li></ol><p class="small">Parameter version: find the parameter values that make $\operatorname{rank}(A-\lambda I)$ drop enough.</p>`,
 pitfall:'Concluding “repeated eigenvalue ⇒ not diagonalisable”. It depends on the geometric multiplicity.'},
{name:'C. Orthogonal diagonalisation / spectral decomposition of a symmetric matrix',
 recognise:'“Write $A=Q\\Lambda Q^T$”, “find an orthogonal matrix $Q$…”, “spectral decomposition”.',
 steps:R`<ol class="steps"><li>State: $A$ symmetric ⇒ real eigenvalues, orthogonal eigenvectors.</li><li>Eigenvalues and eigenvectors as in type A.</li><li>For a repeated eigenvalue, take two orthogonal vectors in its eigenspace (use Gram–Schmidt if the vectors you found are not orthogonal).</li><li><b>Normalise every column</b> (divide by its length). Put them in $Q$ in the same order as the eigenvalues in $\Lambda$.</li><li>Check $Q^TQ=I$ and, if cheap, $Q\Lambda Q^T=A$.</li></ol>`,
 pitfall:'Not normalising; putting eigenvalues in $\\Lambda$ in a different order from the columns of $Q$.'},
{name:'D. Shortcut questions (trace, determinant, powers, polynomials, inverse)',
 recognise:'“Given the eigenvalues… find $\\det(A^3)$, $\\operatorname{tr}(A^2)$, eigenvalues of $A^2-3A+I$…” or “given partial information find the unknown entries”.',
 steps:R`<ol class="steps"><li>Use $\sum\lambda_i=\operatorname{tr}A$ and $\prod\lambda_i=\det A$.</li><li>Use that $f(A)$ has eigenvalues $f(\lambda_i)$ for any polynomial $f$, and $A^{-1}$ has $1/\lambda_i$.</li><li>If an eigenvector is given, use $Ax=\lambda x$ directly to get the unknown entry. If the matrix is symmetric, the other eigenvectors are orthogonal to the given one.</li></ol>`,
 pitfall:'$\\operatorname{tr}(A^2)\\ne(\\operatorname{tr}A)^2$ in general: compute $\\sum\\lambda_i^2$.'},
{name:'E. Matrix powers $A^k$ via EVD',
 recognise:'“Compute $A^{10}$”, “find $A^n$ in closed form”.',
 steps:R`<ol class="steps"><li>Diagonalise: $A=PDP^{-1}$.</li><li>$A^k=PD^kP^{-1}$ with $D^k=\operatorname{diag}(\lambda_i^k)$. <span class="why">Why: $P^{-1}P=I$ cancels in the middle of the product.</span></li><li>Multiply out. For symmetric $A$ use $P^{-1}=P^T$.</li></ol>`},
{name:'F. Full SVD of an $m\\times n$ matrix',
 recognise:'“Find the SVD”, “singular values and singular vectors of $A$”.',
 steps:R`<ol class="steps"><li>Compute $A^TA$ (or $AA^T$ – choose the <b>smaller</b> of the two sizes).</li><li>Eigenvalues → $\sigma_i=\sqrt{\lambda_i}$, decreasing order. <b>Check:</b> $\sum\sigma_i^2=\|A\|_F^2$.</li><li>Orthonormal eigenvectors → $V$.</li><li>$u_i=Av_i/\sigma_i$ for $\sigma_i>0$; complete $U$ with orthonormal vectors if needed.</li><li>Write $\Sigma$ with the shape of $A$, then <b>verify</b> $A=U\Sigma V^T$ (at least one entry, or $\sigma_1u_1v_1^T$ for a rank-1 case).</li></ol>`,
 pitfall:'Sign mismatch between $u_i$ and $v_i$ (always get $u_i$ from $Av_i/\\sigma_i$, never from a separate eigen-solve unless you re-check the signs); wrong shape of $\\Sigma$; forgetting to complete $U$.'},
{name:'G. Low-rank approximation, spectral and Frobenius norm',
 recognise:'“Best rank-1 approximation”, “spectral norm of $A$”, “error of the approximation”.',
 steps:R`<ol class="steps"><li>Compute the SVD (type F) or at least $\sigma_1,u_1,v_1$.</li><li>$\hat A(1)=\sigma_1u_1v_1^T$ (an $m\times n$ matrix). Rank-$k$: add terms.</li><li>$\|A\|_2=\sigma_1$, $\|A\|_F=\sqrt{\sum\sigma_i^2}$, and $\|A-\hat A(k)\|_2=\sigma_{k+1}$.</li></ol>`},
{name:'H. Cholesky decomposition',
 recognise:'“Find the Cholesky factor”, “show $A$ is positive definite and factorise”, “solve $Ax=b$ using Cholesky”.',
 steps:R`<ol class="steps"><li>State: $A$ symmetric positive definite ⇒ $A=LL^T$.</li><li>Fill $L$ column by column using the slide's formulas (diagonal: square root of what is left; below the diagonal: divide by the diagonal entry above it).</li><li>Check by multiplying $LL^T$.</li><li>To solve $Ax=b$: forward substitution $Ly=b$, then back substitution $L^Tx=y$. $\det A=(l_{11}l_{22}l_{33})^2$.</li></ol>`,
 pitfall:'Taking the square root of a negative number means $A$ is not positive definite – say so instead of forcing an answer.'}
],

examples:[
{title:'Example 1 – eigenvalues and eigenvectors of a 2×2', level:'easy', body:R`
<p>Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.</p>
<ol class="steps">
<li>$\operatorname{tr}A=7,\ \det A=12-2=10$, so $p_A(\lambda)=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. <span class="why">Why this shortcut: for any $2\times2$, $\det(A-\lambda I)=\lambda^2-\operatorname{tr}(A)\lambda+\det A$; it saves expanding the determinant.</span></li>
<li>$\lambda_1=5,\ \lambda_2=2$. Check: $5+2=7=\operatorname{tr}A$ ✓, $5\cdot2=10=\det A$ ✓.</li>
<li>$\lambda=5$: $A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$; row 1 gives $-x+y=0$, so $x=(1,1)^T$. <span class="why">Why: the rows are multiples of each other – that is exactly what “singular” means, so there is one free variable.</span></li>
<li>$\lambda=2$: $A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$; $2x+y=0$, so $x=(1,-2)^T$.</li>
<li>Verify: $A(1,1)^T=(5,5)^T=5(1,1)^T$ ✓; $A(1,-2)^T=(2,-4)^T=2(1,-2)^T$ ✓.</li></ol>
<div class="write">$p_A(\lambda)=\lambda^2-7\lambda+10$; $\lambda=5,2$; eigenvectors $(1,1)^T$, $(1,-2)^T$ (and their non-zero multiples); verification line.</div>`},
{title:'Example 2 – symmetric 3×3 with a repeated eigenvalue: $A=Q\\Lambda Q^T$', level:'medium', body:R`
<p>$A=\begin{pmatrix}3&1&0\\1&3&0\\0&0&2\end{pmatrix}$. Find an orthogonal $Q$ and diagonal $\Lambda$ with $A=Q\Lambda Q^T$.</p>
<ol class="steps">
<li>$A$ is symmetric ⇒ real eigenvalues and an orthonormal eigenbasis exists (spectral theorem).</li>
<li>$A$ is block-diagonal: $\det(A-\lambda I)=(2-\lambda)\big[(3-\lambda)^2-1\big]=(2-\lambda)(\lambda-2)(\lambda-4)$. <span class="why">Why: expanding along the third row/column leaves a $2\times2$ determinant.</span> So $\lambda=4$ (am 1) and $\lambda=2$ (am 2). Check: $4+2+2=8=\operatorname{tr}A$ ✓; $4\cdot2\cdot2=16=\det A$ ✓ ($\det$ of block $8$ times $2$).</li>
<li>$\lambda=4$: $A-4I=\begin{pmatrix}-1&1&0\\1&-1&0\\0&0&-2\end{pmatrix}$ ⇒ $x_3=0,\ x_1=x_2$ ⇒ $(1,1,0)^T$.</li>
<li>$\lambda=2$: $A-2I=\begin{pmatrix}1&1&0\\1&1&0\\0&0&0\end{pmatrix}$ ⇒ $x_1=-x_2$, $x_3$ free: a <b>2-dimensional</b> eigenspace (gm = am = 2). Basis: $(1,-1,0)^T$ and $(0,0,1)^T$, which happen to be orthogonal. <span class="why">Why we need orthogonal ones: $Q$ must have orthonormal columns. Vectors from <i>different</i> eigenvalues are automatically orthogonal; inside one eigenspace we must choose orthogonal vectors ourselves.</span></li>
<li>Normalise: $q_1=\tfrac1{\sqrt2}(1,1,0)^T$, $q_2=\tfrac1{\sqrt2}(1,-1,0)^T$, $q_3=(0,0,1)^T$.</li>
<li>$Q=\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}&0\\\frac1{\sqrt2}&-\frac1{\sqrt2}&0\\0&0&1\end{pmatrix},\quad\Lambda=\operatorname{diag}(4,2,2)$.</li></ol>`},
{title:'Example 3 – SVD of a 2×2 by the slides\' recipe', level:'medium', body:R`
<p>$A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.</p>
<ol class="steps">
<li>$A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$. <span class="why">Why $A^TA$: $A^TA=V\Sigma^T\Sigma V^T$, so its eigenvectors are $V$ and its eigenvalues are $\sigma_i^2$.</span></li>
<li>Eigenvalues: $\lambda^2-50\lambda+225=0$ ⇒ $\lambda=45,\,5$. So $\sigma_1=\sqrt{45}=3\sqrt5,\ \sigma_2=\sqrt5$. Check: $\sigma_1^2+\sigma_2^2=50=\|A\|_F^2=9+16+25$ ✓ and $\sigma_1\sigma_2=15=|\det A|$ ✓.</li>
<li>$\lambda=45$: $A^TA-45I=\begin{pmatrix}-20&20\\20&-20\end{pmatrix}$ ⇒ $v_1=\frac1{\sqrt2}(1,1)^T$. $\lambda=5$: $v_2=\frac1{\sqrt2}(1,-1)^T$.</li>
<li>$u_1=\frac{1}{\sigma_1}Av_1=\frac{1}{3\sqrt5}\cdot\frac{1}{\sqrt2}(3,9)^T=\frac1{\sqrt{10}}(1,3)^T$; $u_2=\frac1{\sigma_2}Av_2=\frac1{\sqrt5}\cdot\frac1{\sqrt2}(3,-1)^T=\frac1{\sqrt{10}}(3,-1)^T$. <span class="why">Why this formula: from $AV=U\Sigma$ we get $Av_i=\sigma_iu_i$; it also fixes the sign of $u_i$ relative to $v_i$.</span></li>
<li>$A=U\Sigma V^T=\frac1{\sqrt{10}}\begin{pmatrix}1&3\\3&-1\end{pmatrix}\begin{pmatrix}3\sqrt5&0\\0&\sqrt5\end{pmatrix}\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Verify the (1,1) entry: $\frac1{\sqrt{10}}\cdot\frac1{\sqrt2}\,(1\cdot3\sqrt5\cdot1+3\cdot\sqrt5\cdot1)=\frac{6\sqrt5}{\sqrt{20}}=3$ ✓.</li></ol>`},
{title:'Example 4 – Cholesky of a 3×3', level:'easy', body:R`
<p>$A=\begin{pmatrix}4&2&2\\2&5&3\\2&3&6\end{pmatrix}$.</p>
<ol class="steps">
<li>Symmetric ✓. Use the slide's formulas column by column. $l_{11}=\sqrt4=2$; $l_{21}=2/2=1$; $l_{31}=2/2=1$.</li>
<li>$l_{22}=\sqrt{5-1^2}=2$; $l_{32}=(3-l_{31}l_{21})/l_{22}=(3-1)/2=1$.</li>
<li>$l_{33}=\sqrt{6-1^2-1^2}=2$. All diagonal entries positive ⇒ $A$ is positive definite.</li>
<li>$L=\begin{pmatrix}2&0&0\\1&2&0\\1&1&2\end{pmatrix}$. Check row 3 of $LL^T$: $(1\cdot2,\ 1+2,\ 1+1+4)=(2,3,6)$ ✓. $\det A=(2\cdot2\cdot2)^2=64$.</li></ol>`},
{title:'Example 5 – exam level: rank-one 3×2 matrix, full SVD, completing $U$', level:'exam', body:R`
<p>$A=\begin{pmatrix}1&2\\2&4\\0&0\end{pmatrix}$. Find the SVD, $\|A\|_2$, $\|A\|_F$ and the best rank-1 approximation.</p>
<ol class="steps">
<li>$A^TA=\begin{pmatrix}5&10\\10&20\end{pmatrix}$: trace 25, det 0 ⇒ $\lambda=25,0$. So $\sigma_1=5$, $\sigma_2=0$; rank $r=1$. <span class="why">Why: $\det(A^TA)=0$ because the columns of $A$ are dependent.</span></li>
<li>$\lambda=25$: $(A^TA-25I)=\begin{pmatrix}-20&10\\10&-5\end{pmatrix}$ ⇒ $v_1=\frac1{\sqrt5}(1,2)^T$. $\lambda=0$: $v_2=\frac1{\sqrt5}(-2,1)^T$.</li>
<li>$u_1=\frac1{\sigma_1}Av_1=\frac15\cdot\frac1{\sqrt5}(5,10,0)^T=\frac1{\sqrt5}(1,2,0)^T$. There is no $u_2,u_3$ from the formula because $\sigma_2=0$ – <b>complete $U$</b> to an orthonormal basis of $\mathbb R^3$: vectors orthogonal to $u_1$ satisfy $x+2y=0$: take $u_2=\frac1{\sqrt5}(-2,1,0)^T$ and $u_3=(0,0,1)^T$. <span class="why">Why: $U$ must be a $3\times3$ orthogonal matrix, so it needs three orthonormal columns.</span></li>
<li>$\Sigma=\begin{pmatrix}5&0\\0&0\\0&0\end{pmatrix}$ ($3\times2$, same shape as $A$).</li>
<li>$\|A\|_2=\sigma_1=5$; $\|A\|_F=\sqrt{1+4+4+16}=5$ ✓ (equal because rank 1). Best rank-1 approximation $=\sigma_1u_1v_1^T=5\cdot\frac1{\sqrt5}\cdot\frac1{\sqrt5}(1,2,0)^T(1,2)=A$ itself (it already has rank 1; error 0 $=\sigma_2$).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Forgetting to normalise</b> the eigenvectors when building $Q$, $U$ or $V$. An orthogonal matrix has <i>unit</i> columns. (Practice paper Q1(b): marks are lost exactly here.)</div>
<div class="mistake"><b>2. Losing a root.</b> After factoring $\lambda^2-5\lambda=\lambda(\lambda-5)$, the $\lambda=0$ root is still an eigenvalue. Always check the sum and product against trace and determinant.</div>
<div class="mistake"><b>3. Wrong order.</b> Columns of $P$/$Q$/$V$ must be in the same order as the eigenvalues/singular values in $D$/$\Lambda$/$\Sigma$; $\Sigma$ in decreasing order.</div>
<div class="mistake"><b>4. SVD sign mismatch.</b> Take $u_i=Av_i/\sigma_i$. If you pick the signs of $u_i$ and $v_i$ independently you get $A\ne U\Sigma V^T$.</div>
<div class="mistake"><b>5. Wrong shape of $\Sigma$</b> (it is $m\times n$, not square, for rectangular $A$) and not completing $U$ when $\sigma_i=0$.</div>
<div class="mistake"><b>6. “Repeated eigenvalue ⇒ not diagonalisable.”</b> False; check the geometric multiplicity. For symmetric matrices it is always fine.</div>
<div class="mistake"><b>7. Eigenvalues of $A^TA$ are $\sigma^2$, not $\sigma$.</b> Take the square root.</div>
<div class="mistake"><b>8. Using $A=Q\Lambda Q^T$ on a non-symmetric matrix</b> (then use $PDP^{-1}$ and compute $P^{-1}$).</div>
<div class="mistake"><b>9. Cholesky:</b> using $a_{22}-l_{21}$ instead of $a_{22}-l_{21}^2$; forgetting that $A$ must be positive definite.</div>
<div class="tip"><b>Habit that saves marks:</b> after finding eigenvalues, write “check: sum $=\operatorname{tr}A=\dots$, product $=\det A=\dots$”. After the vectors, write “check: $Ax=\lambda x$”. One line each, and examiners reward it.</div>`,

revision: R`
<div class="card">
<h3>Eigen · Diagonalisation · SVD · Cholesky – one page</h3>
<table class="tbl">
<tr><th>Task</th><th>Formula / method</th></tr>
<tr><td>Eigenvalues</td><td>$\det(A-\lambda I)=0$; 2×2: $\lambda^2-\operatorname{tr}A\,\lambda+\det A=0$. Check: $\sum\lambda=\operatorname{tr}A$, $\prod\lambda=\det A$.</td></tr>
<tr><td>Eigenvectors</td><td>solve $(A-\lambda I)x=0$; verify $Ax=\lambda x$.</td></tr>
<tr><td>Diagonalisable?</td><td>iff gm = am for every $\lambda$ (distinct eigenvalues ⇒ yes; symmetric ⇒ yes).</td></tr>
<tr><td>$A=PDP^{-1}$</td><td>cols of $P$ = eigenvectors, $D$ = eigenvalues (same order). $A^k=PD^kP^{-1}$.</td></tr>
<tr><td>Symmetric</td><td>$A=Q\Lambda Q^T$, $Q^TQ=I$; real $\lambda$; eigenvectors of different $\lambda$ orthogonal; <b>normalise</b>.</td></tr>
<tr><td>Functions of $A$</td><td>$A^k\to\lambda^k$, $p(A)\to p(\lambda)$, $A^{-1}\to1/\lambda$; $\det A^k=(\prod\lambda)^k$.</td></tr>
<tr><td>SVD</td><td>$A=U\Sigma V^T$; $\sigma_i=\sqrt{\lambda_i(A^TA)}$; $V$ = eigvecs of $A^TA$; $u_i=Av_i/\sigma_i$; complete $U$; $\Sigma$ is $m\times n$.</td></tr>
<tr><td>Approximation</td><td>$\hat A(k)=\sum_{i\le k}\sigma_iu_iv_i^T$; $\|A\|_2=\sigma_1$; $\|A\|_F^2=\sum\sigma_i^2$; $\|A-\hat A(k)\|_2=\sigma_{k+1}$ (Eckart–Young, not on slides).</td></tr>
<tr><td>Symmetric: SVD vs EVD</td><td>$\sigma_i=|\lambda_i|$.</td></tr>
<tr><td>Cholesky</td><td>$A=LL^T$ (SPD): $l_{11}=\sqrt{a_{11}},\ l_{i1}=a_{i1}/l_{11},\ l_{22}=\sqrt{a_{22}-l_{21}^2},\ l_{32}=(a_{32}-l_{31}l_{21})/l_{22},\ l_{33}=\sqrt{a_{33}-l_{31}^2-l_{32}^2}$; $\det A=(\prod l_{ii})^2$.</td></tr>
</table>
<div class="mistake"><b>Marks are lost by:</b> not normalising; missing $\lambda=0$; mixing orders; $\sigma$ vs $\sigma^2$; wrong $\Sigma$ shape; no verification line.</div>
<div class="note"><b>Practice-paper pattern (Q1, 6 marks):</b> (a) eigenvalues + eigenvector each [3] (b) $Q,\Lambda$ [1] (c) rank and null space basis [1] (d) singular values and $\|A\|_F$ [1].</div>
</div>`
});
})();
