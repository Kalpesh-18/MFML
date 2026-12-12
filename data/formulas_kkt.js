(function(){
const R = String.raw;
MFML.addFormulas([
{topic:'kkt', name:'Standard form', tex:R`\min f(x)\ \text{s.t. } g_i(x)\le0,\ h_j(x)=0`, cond:R`convert $\max\to\min(-f)$, $\ge$ to $\le$`, slide:'L14 p.3', tags:'constrained optimisation'},
{topic:'kkt', name:'Lagrange (equality)', tex:R`\nabla f=\lambda\nabla h,\quad h=0`, cond:R`parallel gradients; $\lambda=df^*/dc$`, slide:'L12 p.14–15', tags:'lagrange multiplier'},
{topic:'kkt', name:'Lagrangian', tex:R`\mathcal L(x,\lambda,\nu)=f+\sum_i\lambda_ig_i+\sum_j\nu_jh_j,\ \lambda_i\ge0`, cond:R`L11: $\mathcal L=f+\lambda^Tg$`, slide:'L14 p.4, L11 p.21', tags:'lagrangian'},
{topic:'kkt', name:'KKT conditions', tex:R`g_i\le0,\ h_j=0;\ \ \lambda_i\ge0;\ \ \lambda_ig_i=0;\ \ \nabla f+\sum\lambda_i\nabla g_i+\sum\nu_j\nabla h_j=0`, cond:R`necessary under strong duality; sufficient if convex`, slide:'L14 p.11', tags:'kkt complementary slackness'},
{topic:'kkt', name:'Convex function', tex:R`f(\theta x+(1-\theta)y)\le\theta f(x)+(1-\theta)f(y),\ \ H_f\succeq0`, cond:R`first-order: $f(y)\ge f(x)+\nabla f(x)(y-x)$`, slide:'L11 p.28', tags:'convexity hessian'},
{topic:'kkt', name:'Dual function and problem', tex:R`\mathcal D(\lambda)=\min_x\mathcal L(x,\lambda),\quad\max_{\lambda\ge0}\mathcal D(\lambda)`, cond:R`$\mathcal D$ concave`, slide:'L11 p.22, p.34', tags:'dual'},
{topic:'kkt', name:'Weak / strong duality', tex:R`d^*\le p^*\ \ (\text{always}),\qquad d^*=p^*\ \ (\text{convex + Slater})`, cond:R`Slater: strictly feasible point $g_i(\bar x)<0$, $h_j$ affine`, slide:'L11 p.25; L14 p.8–10', tags:'slater'},
{topic:'kkt', name:'Minimax inequality', tex:R`\max_y\min_x\varphi(x,y)\le\min_x\max_y\varphi(x,y)`, cond:R``, slide:'L11 p.22–23', tags:'weak duality proof'},
{topic:'kkt', name:'LP and its dual', tex:R`\min c^Tx\ \text{s.t.}\ Ax\le b;\quad\max_{\lambda\ge0}-b^T\lambda\ \text{s.t.}\ c+A^T\lambda=0`, cond:R``, slide:'L11 p.29–31', tags:'linear program'},
{topic:'kkt', name:'QP dual', tex:R`x=-Q^{-1}(c+A^T\lambda),\ \ \max_{\lambda\ge0}-\tfrac12(c+A^T\lambda)^TQ^{-1}(c+A^T\lambda)-\lambda^Tb`, cond:R`$\min\tfrac12x^TQx+c^Tx$, $Ax\le b$; L14 p.7 omits the minus in $x$`, slide:'L11 p.32–33; L14 p.5–7', tags:'quadratic program'},
{topic:'kkt', name:'Equality as two inequalities', tex:R`h_j=0\iff h_j\le0\ \text{and}\ h_j\ge0\ \Rightarrow\ \nu_j\ \text{free}`, cond:R``, slide:'L11 p.26', tags:'equality multiplier'}
]);
MFML.addQuiz([
{topic:'kkt', q:R`Write $x+y\ge2$ in the standard form $g\le0$:`, opts:[R`$x+y-2\le0$`, R`$2-x-y\le0$`, R`$x+y+2\le0$`, R`$x-y\le2$`], ans:1, why:'Move everything to one side with the right sign: $2-x-y\\le0$.'},
{topic:'kkt', q:R`Complementary slackness says…`, opts:[R`$\lambda_ig_i(x^*)=0$ for all $i$`, R`$\lambda_i=g_i$`, R`$\lambda_i<0$`, R`$g_i(x^*)>0$`], ans:0, why:'Either the multiplier is 0 or the constraint is active.'},
{topic:'kkt', q:R`Weak duality states…`, opts:[R`$d^*\ge p^*$`, R`$d^*\le p^*$ (always)`, R`$d^*=p^*$ always`, R`$p^*\le0$`], ans:1, why:'The dual gives a lower bound on the primal optimum.'},
{topic:'kkt', q:R`$f(x,y)=x^2-y^2$ has Hessian eigenvalues $2,-2$. It is…`, opts:['convex','concave','neither (indefinite)','linear'], ans:2, why:'Indefinite Hessian ⇒ not convex.'},
{topic:'kkt', q:R`For $\min(x-3)^2$ s.t. $x\le1$, the multiplier $\mu$ and optimum are…`, opts:[R`$\mu=0,\ x=3$`, R`$\mu=4,\ x=1$`, R`$\mu=2,\ x=1$`, R`$\mu=4,\ x=3$`], ans:1, why:'Active: $2(x-3)+\\mu=0$ at $x=1$ gives $\\mu=4$.'}
]);
})();
