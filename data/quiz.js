(function(){
const R = String.raw;
MFML.addQuiz([
{topic:'eig', q:R`A $3\times3$ matrix has eigenvalues $2, 3, 5$. What is $\det(A)$ and what is $\operatorname{tr}(A)$?`, opts:['30 and 10','10 and 30','30 and 30','15 and 10'], ans:0, why:'det = product = 30; trace = sum = 10.'},
{topic:'eig', q:R`For a real symmetric matrix, eigenvectors belonging to different eigenvalues are…`, opts:['parallel','orthogonal','always equal','not related'], ans:1, why:'Spectral theorem (L4 p.23, 28).'},
{topic:'eig', q:R`$A$ is $5\times3$. What is the shape of $\Sigma$ in $A=U\Sigma V^T$?`, opts:['$3\\times3$','$5\\times5$','$5\\times3$','$3\\times5$'], ans:2, why:'$\\Sigma$ has the same shape as $A$.'},
{topic:'eig', q:R`The singular values of $A$ are $\sqrt{\lambda}$ where $\lambda$ are eigenvalues of…`, opts:['$A$','$A^TA$','$A^{-1}$','$A+A^T$'], ans:1, why:'$\\sigma_i=\\sqrt{\\lambda_i(A^TA)}$ (L5 p.15).'},
{topic:'eig', q:R`$\begin{pmatrix}0&1\\0&0\end{pmatrix}$ is…`, opts:['diagonalisable','not diagonalisable (defective)','symmetric','invertible'], ans:1, why:'$\\lambda=0$ has am 2 but gm 1.'}
]);
})();
