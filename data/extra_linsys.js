(function(){
const R = String.raw;
MFML.addFormulas([
{topic:'linsys', name:'Matrix form', tex:R`Ax=b,\ A\in\mathbb R^{m\times n}`, cond:R`$m$ equations, $n$ unknowns`, slide:'L1 p.28–29', tags:'system'},
{topic:'linsys', name:'Solution count', tex:R`\operatorname{rank}A=\operatorname{rank}[A|b]\ \text{(consistent)};\ \ r=n\Rightarrow\text{unique};\ r<n\Rightarrow\infty\ (n-r\text{ free})`, cond:R`rank is formal in session 2`, slide:'L1 p.8–12, p.50', tags:'consistent unique infinite'},
{topic:'linsys', name:'General solution', tex:R`x=x_p+\sum_k t_kn_k,\ \ Ax_p=b,\ An_k=0`, cond:R``, slide:'L1 p.37', tags:'particular null space'},
{topic:'linsys', name:'Row operations', tex:R`R_i\leftrightarrow R_j,\quad R_i\to cR_i\ (c\ne0),\quad R_i\to R_i+cR_j`, cond:R`do not change the solution set`, slide:'L1 p.39–40', tags:'gaussian elimination'},
{topic:'linsys', name:'Inverse by Gauss–Jordan', tex:R`[A\,|\,I_n]\longrightarrow[I_n\,|\,A^{-1}]`, cond:R`exists iff $\det A\ne0$`, slide:'L1 p.61–62', tags:'inverse'},
{topic:'linsys', name:'2×2 inverse', tex:R`A^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`, cond:R``, slide:'L1 p.22–24', tags:'inverse determinant'},
{topic:'linsys', name:'Transpose / inverse of a product', tex:R`(AB)^T=B^TA^T,\quad(AB)^{-1}=B^{-1}A^{-1}`, cond:R``, slide:'L1 p.25–26', tags:'transpose'}
]);
MFML.addQuiz([
{topic:'linsys', q:R`After row reduction a row reads $[0\ 0\ 0\,|\,5]$. The system has…`, opts:['a unique solution','infinitely many solutions','no solution','cannot say'], ans:2, why:'$0=5$ is a contradiction.'},
{topic:'linsys', q:R`A consistent system has $n=5$ unknowns and $\operatorname{rank}A=3$. The number of free variables is…`, opts:['2','3','5','8'], ans:0, why:'$n-r=2$.'},
{topic:'linsys', q:R`Last row of an echelon form: $[0\ 0\ \lambda-2\,|\,\mu-5]$. Infinitely many solutions occur when…`, opts:[R`$\lambda=2,\ \mu=5$`, R`$\lambda=2,\ \mu\ne5$`, R`$\lambda\ne2$`, R`$\mu=5$ only`], ans:0, why:'Both coefficient and RHS must vanish.'},
{topic:'linsys', q:R`$(AB)^{-1}=$`, opts:[R`$A^{-1}B^{-1}$`, R`$B^{-1}A^{-1}$`, R`$A^{-1}+B^{-1}$`, R`$(BA)^{-1}$ always`], ans:1, why:'The order reverses.'},
{topic:'linsys', q:R`Which row operation is NOT allowed?`, opts:['swap two rows','multiply a row by 0','add 3×row 1 to row 2','multiply a row by −2'], ans:1, why:'Scaling by 0 destroys information (L1 p.39–40).'}
]);
})();
