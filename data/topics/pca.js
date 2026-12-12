(function(){
const R = String.raw;
MFML.addTopic({
id:'pca',
title:'Dimensionality reduction & PCA',
sessions:'Sessions 12–13 (handout M7; MML book §10.1–10.7)',
slides:'L12 slides p.5–29 · L13 slides p.4–25',
visuals:['pcaViz'],

intuition: R`
<div class="card">
<h3>The one-sentence idea</h3>
<p>Data with many features is often <b>redundant</b> (height and weight move together). PCA finds a few new axes – <b>principal components</b> – along which the data varies the most, and describes every point by its coordinates on just those axes. You throw away the directions where nothing much happens.</p>
<p>“Varies the most” = largest <b>variance</b> = most information. And, equivalently, the line that keeps the most variance is the line that is <b>closest to all the points</b> (smallest total projection error). Two views, same answer.</p>
</div>
<div class="card">
<h3>How it works in 4 lines</h3>
<ol>
<li><b>Centre</b> the data (subtract the mean) – optionally standardise.</li>
<li>Form the covariance matrix $S=\frac1N XX^T$.</li>
<li>Find its eigenvalues/eigenvectors. Eigenvector = a principal direction; eigenvalue = the variance along it.</li>
<li>Keep the eigenvectors with the largest eigenvalues as columns of $B$; the code of a point is $z=B^Tx$ and its reconstruction is $\tilde x=BB^Tx$.</li>
</ol>
<p class="small">So PCA is just <i>eigen-decomposition of a symmetric matrix</i> (topic 1) – that is why Eigen/SVD is the top-priority topic.</p>
</div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Visualise 100-dimensional data in 2-D; compress images; speed up and de-noise learning.</li>
<li>Fewer features ⇒ less over-fitting. Correlated features become uncorrelated components.</li>
<li>Link to SVD: the PCA directions are the left singular vectors of the (centred) data matrix.</li></ul></div>`,

essentials: R`
<h3>1. Problem setting <span class="small">(L12 p.5–6)</span></h3>
<div class="def"><b class="h">Setting.</b> Data $x_1,\dots,x_N\in\mathbb R^D$, data matrix $X=[x_1,\dots,x_N]\in\mathbb R^{D\times N}$ (<b>columns are points</b>), assumed <b>centred</b> (mean $0$). Covariance (slides use $1/N$, <b>not</b> $1/(N-1)$):
$$S=\frac1N\sum_{n=1}^Nx_nx_n^T=\frac1N XX^T.$$
Find $B=[b_1,\dots,b_M]\in\mathbb R^{D\times M}$ with <b>orthonormal columns</b> ($b_i^Tb_j=\delta_{ij}$), $M<D$. Code: $z_n=B^Tx_n$. Reconstruction: $\tilde x_n=Bz_n=BB^Tx_n$.</div>
<div class="warn"><b>Convention alert.</b> Some course documents (e.g. the practice paper, Lecture 13 companion) store points as <b>rows</b> ($X_c\in\mathbb R^{N\times D}$) and write $S=\frac1N X_c^TX_c$. It is the <i>same</i> $S$. The Lecture 12 companion uses $\frac1{n-1}$; the slides use $\frac1N$. If the question says “sample covariance” use $\frac1{N-1}$; otherwise follow the slides ($\frac1N$) and <b>state it</b>.</div>

<h3>2. Maximum-variance derivation <span class="small">(L12 p.9–13)</span></h3>
<div class="thm"><b class="h">First component.</b> Variance of the projections on $b_1$ is $V_1=b_1^TSb_1$. Maximise subject to $\|b_1\|=1$: $L=b_1^TSb_1+\lambda(1-b_1^Tb_1)$. Setting $\partial L/\partial b_1=0$ gives
$$Sb_1=\lambda b_1,\qquad V_1=b_1^TSb_1=\lambda.$$
So $b_1$ is an eigenvector of $S$ and the variance equals its eigenvalue; pick the <b>largest eigenvalue</b>.</div>
<div class="thm"><b class="h">M components <span class="small">(L12 p.16–23)</span>.</b> The $m$-th component is the eigenvector of $S$ with the $m$-th largest eigenvalue $\lambda_m$; the variance along it is $\lambda_m$. $B$ = the $M$ eigenvectors with the largest eigenvalues (orthonormal because $S$ is symmetric, spectral theorem).</div>

<h3>3. Quantities you will be asked for</h3>
<table class="tbl">
<tr><th>Quantity</th><th>Formula</th></tr>
<tr><td>Mean</td><td>$\mu=\frac1N\sum x_n$; centred data $x_n-\mu$</td></tr>
<tr><td>Covariance</td><td>$S=\frac1N\sum(x_n-\mu)(x_n-\mu)^T$</td></tr>
<tr><td>Variance along PC $i$</td><td>$\lambda_i$ (eigenvalue of $S$)</td></tr>
<tr><td>Total variance</td><td>$\operatorname{tr}(S)=\sum_i\lambda_i$</td></tr>
<tr><td>Fraction (“explained variance”) of first $M$ PCs</td><td>$\dfrac{\lambda_1+\dots+\lambda_M}{\sum_{i=1}^D\lambda_i}$ <span class="small">(this ratio is not on the slides)</span></td></tr>
<tr><td>Score / code of a point</td><td>$z=B^T(x-\mu)$; $z_i=b_i^T(x-\mu)$</td></tr>
<tr><td>Reconstruction</td><td>$\tilde x=\mu+Bz=\mu+BB^T(x-\mu)$</td></tr>
<tr><td>Average squared reconstruction error</td><td>$\sum_{j=M+1}^D\lambda_j$ <span class="small">(sum of the discarded eigenvalues; given in the practice-paper formula box and in the MML book, not on the slides)</span></td></tr>
</table>
<div class="note">Variance kept + average squared error $=\operatorname{tr}(S)$. That is why “maximise variance” and “minimise reconstruction error” (L12 p.24, L13 p.25) give the same $B$.</div>

<h3>4. Computing PCA with SVD <span class="small">(L13 p.5–9)</span></h3>
<div class="thm">If $X=U\Sigma V^T$ (centred $D\times N$ data) then $S=\frac1N U\Sigma\Sigma^TU^T$: the columns of $U$ are the principal directions and
$$\lambda_d=\frac{\sigma_d^2}{N}\qquad(\text{note the }1/N!).$$
Eckart–Young: the best rank-$M$ approximation of $X$ is $U_M\Sigma_MV_M^T$ (keep the top $M$ singular values).</div>

<h3>5. High-dimensional data, $N\ll D$ <span class="small">(L13 p.14–16)</span></h3>
<div class="def">$S=\frac1NXX^T$ is $D\times D$ (huge). Instead take the small $N\times N$ matrix $\frac1NX^TX$: if $\frac1NX^TXc_m=\lambda_mc_m$, then $Xc_m$ is an eigenvector of $S$ with the <b>same eigenvalue</b> $\lambda_m$. Normalise $Xc_m$ to unit length to get $b_m$.</div>

<h3>6. Key steps in practice <span class="small">(L13 p.17–23)</span></h3>
<ol>
<li><b>Mean subtraction.</b></li>
<li><b>Standardisation</b> (divide each feature by its standard deviation $\sigma_d$): removes units, makes each feature variance 1. Use when features are on different scales.</li>
<li><b>Eigendecomposition</b> of the covariance matrix.</li>
<li><b>Projection of a new point $x_*$:</b> first standardise with the <b>training</b> mean and std: $x_*^{(d)}\leftarrow\frac{x_*^{(d)}-\mu_d}{\sigma_d}$; then $z_*=B^Tx_*$, $\tilde x=BB^Tx_*$; undo the standardisation to get back to original units.</li></ol>
<div class="def"><b class="h">Power iteration <span class="small">(L13 p.13)</span>.</b> To get the first eigenvector without a full eigendecomposition: $x_{k+1}=\dfrac{Sx_k}{\|Sx_k\|}$ from a random $x_0$ (not in the null space of $S$).</div>
<p class="small">Latent-variable (probabilistic) view of PCA is on the handout (T1 §10.7) but is barely covered in the slides; expect little or nothing on it.</p>
`,

types:[
{name:'A. Full PCA of a small data set (the practice paper Q5 pattern)',
 recognise:'“Compute the mean/covariance, find the principal components, scores and the fraction of variance explained.”',
 steps:R`<ol class="steps">
<li><b>State the convention:</b> “$S=\frac1N X_c^TX_c$ (as in the lectures, $1/N$)”. <span class="why">Why: the answer changes by a factor $N/(N-1)$ otherwise, and the paper tells you to state assumptions.</span></li>
<li><b>Mean</b> $\mu$ and <b>centred data</b> $x_n-\mu$ (check that the centred points sum to $0$).</li>
<li><b>Covariance</b> $S$: $S_{11}=\frac1N\sum(x_{n1}-\mu_1)^2$, $S_{22}$ similarly, $S_{12}=\frac1N\sum(x_{n1}-\mu_1)(x_{n2}-\mu_2)$.</li>
<li><b>Eigenvalues</b> from $\lambda^2-\operatorname{tr}(S)\lambda+\det S=0$; <b>unit</b> eigenvectors (symmetric ⇒ orthogonal).</li>
<li><b>PC1</b> = eigenvector of the larger $\lambda$; <b>scores</b> $z_n=b_1^T(x_n-\mu)$ (check: scores sum to $0$ and $\frac1N\sum z_n^2=\lambda_1$); <b>fraction</b> $\lambda_1/(\lambda_1+\lambda_2)$.</li></ol>`,
 pitfall:'Building $S$ from un-centred data; mixing $1/N$ and $1/(N-1)$; leaving the eigenvector un-normalised.'},
{name:'B. How many components? (variance explained)',
 recognise:'“Smallest $M$ that retains at least 90% of the variance.”',
 steps:R`<ol class="steps"><li>Sort eigenvalues $\lambda_1\ge\lambda_2\ge\dots$.</li><li>Cumulative fractions $\frac{\lambda_1}{\sum\lambda},\frac{\lambda_1+\lambda_2}{\sum\lambda},\dots$.</li><li>First $M$ where it reaches the threshold. Total variance $=\operatorname{tr}S$ (no need for all eigenvalues if $S$ is given).</li></ol>`},
{name:'C. Project a point and reconstruct it',
 recognise:'“Find the code $z$ and reconstruction $\\tilde x$ of the point $x$.”',
 steps:R`<ol class="steps"><li>Centre: $x-\mu$ (use the <b>training</b> mean, and standardise with the training std if the data were standardised).</li><li>$z=B^T(x-\mu)$ ($M$ numbers).</li><li>$\tilde x=\mu+Bz$ (<b>add the mean back</b>). Error vector $x-\tilde x$, squared error $\|x-\tilde x\|^2$ = sum of the squares of the discarded scores.</li></ol>`,
 pitfall:'Forgetting to add $\\mu$ back; reporting $z$ when asked for $\\tilde x$ (or vice versa).'},
{name:'D. Derive the first principal component (max-variance)',
 recognise:'“Show that the direction of maximum variance is an eigenvector of $S$.”',
 steps:R`<ol class="steps"><li>$V_1=\frac1N\sum(b_1^Tx_n)^2=b_1^TSb_1$.</li><li>Constraint $\|b_1\|^2=1$ (otherwise variance blows up with the length of $b_1$). Lagrangian $L=b_1^TSb_1+\lambda(1-b_1^Tb_1)$.</li><li>$\partial L/\partial b_1=2b_1^TS-2\lambda b_1^T=0\Rightarrow Sb_1=\lambda b_1$; $\partial L/\partial\lambda=0$ gives the constraint.</li><li>Then $V_1=b_1^TSb_1=\lambda b_1^Tb_1=\lambda$ ⇒ choose the largest eigenvalue.</li></ol>`},
{name:'E. PCA through SVD',
 recognise:'“Given the SVD of the data matrix…”, “relate singular values to variances.”',
 steps:R`<ol class="steps"><li>Data matrix $X$ ($D\times N$, centred) $=U\Sigma V^T$.</li><li>Principal directions = columns of $U$; variances $\lambda_d=\sigma_d^2/N$.</li><li>Rank-$M$ reconstruction $=U_M\Sigma_MV_M^T$.</li></ol>`,
 pitfall:'Forgetting the $1/N$: eigenvalues of $S$ are $\\sigma^2/N$, not $\\sigma^2$. If the data are stored as rows ($N\\times D$) the roles of $U$ and $V$ swap.'},
{name:'F. $N\\ll D$ (few samples, many features)',
 recognise:'“Explain/perform the trick when the number of data points is much smaller than the dimension.”',
 steps:R`<ol class="steps"><li>Form the $N\times N$ matrix $\frac1NX^TX$ and find eigenpairs $(\lambda_m,c_m)$.</li><li>$b_m\propto Xc_m$ (same $\lambda_m$); normalise.</li></ol>`}
],

examples:[
{title:'Example 1 – full PCA of four points (2-D → 1-D)', level:'medium', body:R`
<p>Points $(6,4),(4,6),(2,0),(0,2)$. Find the mean, $S$ (with $1/N$), the principal components, the scores on PC1 and the fraction of variance explained.</p>
<ol class="steps">
<li>Convention: $S=\frac1N\sum(x_n-\mu)(x_n-\mu)^T$ with $N=4$.</li>
<li>Mean $\mu=(3,3)$. Centred points: $(3,1),(1,3),(-1,-3),(-3,-1)$ (they sum to $0$ ✓).</li>
<li>$\sum x_{n1}^2=9+1+1+9=20$, $\sum x_{n2}^2=1+9+9+1=20$, $\sum x_{n1}x_{n2}=3+3+3+3=12$. So $S=\frac14\begin{pmatrix}20&12\\12&20\end{pmatrix}=\begin{pmatrix}5&3\\3&5\end{pmatrix}$.</li>
<li>$\operatorname{tr}S=10$, $\det S=16$ ⇒ $\lambda^2-10\lambda+16=0$ ⇒ $\lambda_1=8,\ \lambda_2=2$. <span class="why">Why this shortcut: a $2\times2$ symmetric matrix; roots from trace and determinant.</span></li>
<li>$\lambda_1=8$: $(S-8I)b=0$ ⇒ $-3b_1+3b_2=0$ ⇒ $b_1=\frac1{\sqrt2}(1,1)^T$. $\lambda_2=2$: $b_2=\frac1{\sqrt2}(1,-1)^T$ (orthogonal because $S$ is symmetric).</li>
<li>Scores on PC1: $z_n=b_1^T(x_n-\mu)=\frac{1}{\sqrt2}(c_{n1}+c_{n2})$ for the centred point $c_n=x_n-\mu$. This gives $\frac{4}{\sqrt2},\ \frac4{\sqrt2},\ -\frac4{\sqrt2},\ -\frac4{\sqrt2}$, i.e. $2\sqrt2,\ 2\sqrt2,\ -2\sqrt2,\ -2\sqrt2$. Check: they sum to $0$ ✓; $\frac1N\sum z_n^2=\frac14\cdot4\cdot8=8=\lambda_1$ ✓.</li>
<li>Variance explained by PC1: $\frac{8}{8+2}=80\%$.</li></ol>`},
{title:'Example 2 – reconstruction and error', level:'medium', body:R`
<p>Continue Example 1. Reconstruct the point $x=(6,4)$ from PC1 only, and find the error.</p>
<ol class="steps">
<li>Centred: $x-\mu=(3,1)$; $z=b_1^T(3,1)=\frac4{\sqrt2}=2\sqrt2$.</li>
<li>$\tilde x=\mu+b_1z=(3,3)+\frac1{\sqrt2}(1,1)\cdot2\sqrt2=(3,3)+(2,2)=(5,5)$. <span class="why">Why add $\mu$: PCA works on centred data; the reconstruction must be moved back to the original coordinates.</span></li>
<li>Error vector $x-\tilde x=(1,-1)$, squared error $2$. This equals the squared score on the discarded PC: $z_2=b_2^T(3,1)=\frac2{\sqrt2}=\sqrt2$, $z_2^2=2$ ✓.</li>
<li>Average squared error over all four points $=\lambda_2=2$ ✓ (sum of discarded eigenvalues).</li></ol>`},
{title:'Example 3 – via SVD and the $1/N$ link', level:'medium', body:R`
<p>Centred data matrix (columns are points) $X=\begin{pmatrix}3&1&-1&-3\\1&3&-3&-1\end{pmatrix}$ from Example 1. Relate its singular values to the variances.</p>
<ol class="steps">
<li>$XX^T=\begin{pmatrix}20&12\\12&20\end{pmatrix}$ has eigenvalues $32$ and $8$ ⇒ $\sigma_1=\sqrt{32}=4\sqrt2$, $\sigma_2=\sqrt8=2\sqrt2$.</li>
<li>$\lambda_d=\sigma_d^2/N$: $32/4=8$, $8/4=2$ ✓ – same as $S$'s eigenvalues. The left singular vectors are $\frac1{\sqrt2}(1,1)^T$ and $\frac1{\sqrt2}(1,-1)^T$ (up to sign) = the principal directions.</li></ol>`},
{title:'Example 4 – the $N\\ll D$ trick', level:'exam', body:R`
<p>$D=3$, $N=2$, centred points $x_1=(1,2,2)^T$ and $x_2=-x_1$. Find the first principal direction without forming the $3\times3$ matrix.</p>
<ol class="steps">
<li>$X=[x_1\ x_2]$ ($3\times2$). $X^TX=\begin{pmatrix}9&-9\\-9&9\end{pmatrix}$, so $\frac1NX^TX=\begin{pmatrix}4.5&-4.5\\-4.5&4.5\end{pmatrix}$, eigenvalues $9$ and $0$ with $c_1=\frac1{\sqrt2}(1,-1)^T$.</li>
<li>$Xc_1=\frac1{\sqrt2}(x_1-x_2)=\sqrt2\,x_1=(\sqrt2,2\sqrt2,2\sqrt2)^T$, length $3\sqrt2$. Normalised: $b_1=\frac13(1,2,2)^T$. <span class="why">Why: $S(Xc_m)=\lambda_m(Xc_m)$, so $Xc_m$ is an eigenvector of the big $S$, but not unit length.</span></li>
<li>$\lambda_1=9$: indeed $S=\frac12(x_1x_1^T+x_2x_2^T)=x_1x_1^T$, whose only non-zero eigenvalue is $\|x_1\|^2=9$ ✓.</li></ol>`},
{title:'Example 5 – exam style: how many components?', level:'easy', body:R`
<p>$S=\begin{pmatrix}5&0&0\\0&3&1\\0&1&3\end{pmatrix}$. Eigenvectors and how many PCs are needed to keep at least 90% of the variance?</p>
<ol class="steps">
<li>Block structure: eigenvalue $5$ with $b=(1,0,0)^T$. The block $\begin{pmatrix}3&1\\1&3\end{pmatrix}$ has $\lambda=4$ with $\frac1{\sqrt2}(0,1,1)^T$ and $\lambda=2$ with $\frac1{\sqrt2}(0,1,-1)^T$.</li>
<li>Sorted: $5,4,2$. Check: sum $=11=\operatorname{tr}S$ ✓.</li>
<li>Cumulative: $\frac5{11}=45.5\%$, $\frac9{11}=81.8\%$, $\frac{11}{11}=100\%$ ⇒ <b>$M=3$</b> is needed for 90% (two components give only 81.8%).</li>
<li>Score of $x=(2,4,2)$ on PC1: $z_1=2$; on PC2: $z_2=\frac{6}{\sqrt2}=3\sqrt2$.</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Building $S$ from uncentred data</b> (practice paper Q5 “marks lost”). Subtract the mean first.</div>
<div class="mistake"><b>2. $1/N$ vs $1/(N-1)$.</b> The slides use $1/N$. State your choice at the start.</div>
<div class="mistake"><b>3. Eigenvector not unit length</b>, or $B$ with non-orthonormal columns.</div>
<div class="mistake"><b>4. Forgetting to add the mean back</b> when asked for the reconstruction $\tilde x$.</div>
<div class="mistake"><b>5. Eigenvalue ordering:</b> PC1 uses the <i>largest</i> eigenvalue.</div>
<div class="mistake"><b>6. SVD link:</b> $\lambda=\sigma^2/N$, not $\sigma^2$; and the principal directions are the columns of $U$ when columns of $X$ are the points.</div>
<div class="mistake"><b>7. Standardising test points</b> with their own mean/std. Always use the <b>training</b> mean and std.</div>
<div class="mistake"><b>8. Treating “explained variance” as $\lambda_1/\lambda_2$.</b> It is $\lambda_1/\sum\lambda_i$.</div>
<div class="tip"><b>Checks that earn marks:</b> centred points sum to $0$; $\operatorname{tr}S=\sum\lambda$; scores sum to $0$; $\frac1N\sum z^2=\lambda_1$.</div>`,

revision: R`
<div class="card"><h3>PCA – one page</h3>
<table class="tbl">
<tr><th>Step</th><th>Do</th></tr>
<tr><td>0. Convention</td><td>$X\in\mathbb R^{D\times N}$ columns = points; $S=\frac1NXX^T$ ($1/N$ as in slides) – <b>state it</b></td></tr>
<tr><td>1. Centre</td><td>$\mu=\frac1N\sum x_n$, $x_n-\mu$ (standardise by $\sigma_d$ if scales differ)</td></tr>
<tr><td>2. Covariance</td><td>$S=\frac1N\sum(x_n-\mu)(x_n-\mu)^T$; 2×2: eigenvalues from $\lambda^2-\operatorname{tr}S\,\lambda+\det S=0$</td></tr>
<tr><td>3. PCs</td><td>unit eigenvectors, sorted by $\lambda$ descending; variance along PC $=\lambda$</td></tr>
<tr><td>4. Code / reconstruct</td><td>$z=B^T(x-\mu)$, $\tilde x=\mu+Bz$</td></tr>
<tr><td>Explained variance</td><td>$\sum_{i\le M}\lambda_i/\operatorname{tr}S$; avg error $=\sum_{j>M}\lambda_j$</td></tr>
<tr><td>Derivation</td><td>$\max b^TSb$ s.t. $b^Tb=1$ ⇒ $Sb=\lambda b$, variance $=\lambda$</td></tr>
<tr><td>SVD</td><td>$X=U\Sigma V^T$; directions = cols of $U$; $\lambda=\sigma^2/N$</td></tr>
<tr><td>$N\ll D$</td><td>eigen of $\frac1NX^TX$ ($N\times N$): $b\propto Xc$</td></tr>
<tr><td>Power iteration</td><td>$x_{k+1}=Sx_k/\|Sx_k\|$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> uncentred $S$; $N$ vs $N-1$; non-unit eigenvector; no mean added back; $\lambda$ vs $\sigma^2$.</div>
<div class="note"><b>Practice-paper pattern (Q5, 6 marks):</b> (a) mean + centred data [1] (b) $S$ [1] (c) eigenvalues + unit eigenvectors [2] (d) PC1, scores, fraction explained [2].</div></div>`
});
})();
