(function(){
const R = String.raw;
MFML.addFormulas([
{topic:'pca', name:'Data matrix & covariance', tex:R`X=[x_1,\dots,x_N]\in\mathbb R^{D\times N},\quad S=\tfrac1N\textstyle\sum_n x_nx_n^T=\tfrac1N XX^T`, cond:R`centred data; slides use $1/N$ (not $1/(N-1)$); columns = points`, slide:'L12 p.5, L13 p.5', tags:'covariance pca'},
{topic:'pca', name:'Max-variance PC', tex:R`\max_{b}\ b^TSb\ \ \text{s.t. } b^Tb=1\ \Rightarrow\ Sb=\lambda b,\ \ V=\lambda`, cond:R`Lagrangian $L=b^TSb+\lambda(1-b^Tb)$`, slide:'L12 p.9–13', tags:'first principal component derivation'},
{topic:'pca', name:'m-th component / M components', tex:R`b_m=\text{eigvec of the }m\text{-th largest }\lambda_m,\quad V_m=\lambda_m`, cond:R`$B=[b_1..b_M]$ orthonormal columns`, slide:'L12 p.16–23', tags:'pca'},
{topic:'pca', name:'Code and reconstruction', tex:R`z=B^Tx,\quad\tilde x=Bz=BB^Tx`, cond:R`with mean: $z=B^T(x-\mu)$, $\tilde x=\mu+Bz$`, slide:'L12 p.5–6, L13 p.23', tags:'projection score'},
{topic:'pca', name:'Explained variance', tex:R`\dfrac{\sum_{i\le M}\lambda_i}{\sum_{i=1}^D\lambda_i}=\dfrac{\sum_{i\le M}\lambda_i}{\operatorname{tr}S}`, cond:R``, slide:'', tags:'variance explained'},
{topic:'pca', name:'Average reconstruction error', tex:R`\textstyle\sum_{j=M+1}^{D}\lambda_j`, cond:R`with $1/N$ covariance`, slide:'', tags:'error projection perspective'},
{topic:'pca', name:'PCA via SVD', tex:R`X=U\Sigma V^T,\quad \lambda_d=\dfrac{\sigma_d^2}{N}`, cond:R`columns of $U$ = principal directions`, slide:'L13 p.6–7', tags:'svd'},
{topic:'pca', name:'Eckart–Young (rank-M approx.)', tex:R`\tilde X_M=U_M\Sigma_MV_M^T=\arg\min_{\operatorname{rank}A\le M}\|X-A\|_2`, cond:R``, slide:'L13 p.8–9', tags:'low rank'},
{topic:'pca', name:'Power iteration', tex:R`x_{k+1}=\dfrac{Sx_k}{\|Sx_k\|}`, cond:R`converges to the top eigenvector; $x_0\notin\operatorname{null}S$`, slide:'L13 p.13', tags:'eigenvector computation'},
{topic:'pca', name:'High-dim trick ($N\ll D$)', tex:R`\tfrac1NX^TXc_m=\lambda_mc_m\ \Rightarrow\ S(Xc_m)=\lambda_m(Xc_m)`, cond:R`normalise $Xc_m$`, slide:'L13 p.15–16', tags:'high dimension'},
{topic:'pca', name:'Standardise a test point', tex:R`x_*^{(d)}\leftarrow\dfrac{x_*^{(d)}-\mu_d}{\sigma_d}`, cond:R`use the training $\mu_d,\sigma_d$`, slide:'L13 p.22', tags:'standardization'}
]);
MFML.addQuiz([
{topic:'pca', q:R`The variance of the data projected on the $m$-th principal component equals…`, opts:[R`the $m$-th eigenvalue of $S$`, R`the $m$-th entry of the mean`, R`$\sqrt{\lambda_m}$`, R`the length of $b_m$`], ans:0, why:'$V_m=b_m^TSb_m=\\lambda_m$ (L12 p.23).'},
{topic:'pca', q:R`$S$ has eigenvalues $6,3,1$. What fraction of variance does the first PC explain?`, opts:['30%','60%','50%','90%'], ans:1, why:'6/(6+3+1) = 0.6.'},
{topic:'pca', q:R`$X=U\Sigma V^T$ is the centred $D\times N$ data matrix with singular value $\sigma_1=6$, $N=9$. The variance along PC1 is…`, opts:['36','6','4','2/3'], ans:2, why:'$\\lambda=\\sigma^2/N=36/9=4$.'},
{topic:'pca', q:R`Before computing the covariance matrix you must…`, opts:['sort the data','subtract the mean','square the data','take logs'], ans:1, why:'PCA assumes centred data; otherwise $S$ is wrong.'},
{topic:'pca', q:R`With $N=5$ points in $D=1000$ dimensions the efficient way to get the PCs is to eigen-decompose…`, opts:[R`the $1000\times1000$ matrix $XX^T/N$`, R`the $5\times5$ matrix $X^TX/N$ and map back with $X$`, R`$X$ directly`, R`$S^{-1}$`], ans:1, why:'L13 p.15–16.'}
]);
})();
