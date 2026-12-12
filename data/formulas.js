(function(){
MFML.addFormulas([
{topic:'eig', name:'Eigenvalue equation', tex:'Ax=\\lambda x,\\quad x\\neq0', cond:'$A$ square', slide:'L4 p.17', tags:'eigenvector'},
{topic:'eig', name:'Characteristic polynomial', tex:'p_A(\\lambda)=\\det(A-\\lambda I)=0', cond:'roots = eigenvalues; 2×2: $\\lambda^2-\\operatorname{tr}A\\,\\lambda+\\det A$', slide:'L4 p.14–16', tags:'eigenvalue'},
{topic:'eig', name:'Trace and determinant from eigenvalues', tex:'\\sum_i\\lambda_i=\\operatorname{tr}(A),\\quad\\prod_i\\lambda_i=\\det(A)', cond:'with multiplicity', slide:'L4 p.31', tags:'check'},
{topic:'eig', name:'Diagonalisation', tex:'A=PDP^{-1},\\quad A^k=PD^kP^{-1}', cond:'needs $n$ independent eigenvectors (gm = am for all $\\lambda$)', slide:'L5 p.5–7', tags:'power'},
{topic:'eig', name:'Spectral theorem (symmetric)', tex:'A=Q\\Lambda Q^T,\\quad Q^TQ=I', cond:'$A=A^T$ real: real $\\lambda$, orthonormal eigenvectors', slide:'L4 p.23, 30', tags:'orthogonal diagonalisation'},
{topic:'eig', name:'Cholesky', tex:'A=LL^T,\\ l_{11}=\\sqrt{a_{11}},\\ l_{22}=\\sqrt{a_{22}-l_{21}^2},\\ l_{32}=\\tfrac{a_{32}-l_{31}l_{21}}{l_{22}},\\ l_{33}=\\sqrt{a_{33}-l_{31}^2-l_{32}^2}', cond:'$A$ symmetric positive definite; $l_{i1}=a_{i1}/l_{11}$', slide:'L4 p.32', tags:'cholesky'},
{topic:'eig', name:'SVD', tex:'A=U\\Sigma V^T,\\ A\\in\\mathbb R^{m\\times n}', cond:'$U$ $m\\times m$, $V$ $n\\times n$ orthogonal; $\\Sigma$ $m\\times n$, $\\sigma_1\\ge\\sigma_2\\ge\\dots\\ge0$', slide:'L5 p.13–14', tags:'singular value'},
{topic:'eig', name:'SVD from eigen-decompositions', tex:'A^TA=V\\Sigma^T\\Sigma V^T,\\ AA^T=U\\Sigma\\Sigma^TU^T,\\ \\sigma_i=\\sqrt{\\lambda_i(A^TA)},\\ u_i=\\tfrac1{\\sigma_i}Av_i', cond:'$\\sigma_i>0$', slide:'L5 p.15–17', tags:'singular vectors'},
{topic:'eig', name:'Rank-k approximation', tex:'\\hat A(k)=\\sum_{i=1}^k\\sigma_iu_iv_i^T,\\quad A=\\sum_{i=1}^r\\sigma_iu_iv_i^T', cond:'', slide:'L5 p.26–28', tags:'low rank compression'},
{topic:'eig', name:'Spectral norm / Frobenius norm', tex:'\\|A\\|_2=\\sigma_1,\\quad\\|A\\|_F^2=\\sum_{ij}a_{ij}^2=\\sum_i\\sigma_i^2', cond:'Frobenius relation is not on the slides', slide:'L5 p.29 (spectral)', tags:'norm'},
{topic:'eig', name:'Eckart–Young', tex:'\\|A-\\hat A(k)\\|_2=\\sigma_{k+1}', cond:'best rank-$k$ approximation in spectral norm', slide:'', tags:'error approximation'},
{topic:'eig', name:'Symmetric: singular values', tex:'\\sigma_i=|\\lambda_i|', cond:'$A=A^T$', slide:'', tags:'evd vs svd'}
]);
})();
