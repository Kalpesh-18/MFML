(function(){
const R = String.raw;
MFML.addFormulas([
{topic:'svm', name:'Hard-margin primal', tex:R`\min_{w,b}\tfrac12\|w\|^2\ \ \text{s.t. } y_i(w^Tx_i+b)\ge1`, cond:R`separable data; margin (street width) $=2/\|w\|$`, slide:'L15 p.3', tags:'svm primal'},
{topic:'svm', name:'SVM Lagrangian', tex:R`L=\tfrac12\|w\|^2-\sum_i\alpha_i\big[y_i(w^Tx_i+b)-1\big],\ \alpha_i\ge0`, cond:R`minus sign convention of L15`, slide:'L15 p.5', tags:'lagrangian'},
{topic:'svm', name:'Stationarity', tex:R`w=\sum_i\alpha_iy_ix_i,\qquad\sum_i\alpha_iy_i=0`, cond:R``, slide:'L15 p.5', tags:'kkt'},
{topic:'svm', name:'Complementary slackness', tex:R`\alpha_i\big[y_i(w^Tx_i+b)-1\big]=0`, cond:R`$\alpha_i>0\Rightarrow$ support vector`, slide:'L15 p.7', tags:'support vectors'},
{topic:'svm', name:'Dual', tex:R`\max_\alpha\sum_i\alpha_i-\tfrac12\sum_{i,j}\alpha_i\alpha_jy_iy_jx_i\!\cdot\!x_j,\ \alpha_i\ge0,\ \sum\alpha_iy_i=0`, cond:R`slides give only the objective (L15 p.6); soft margin: $0\le\alpha_i\le C$`, slide:'L15 p.6', tags:'dual'},
{topic:'svm', name:'Bias and classifier', tex:R`b=y_s-w^Tx_s,\quad f(x)=\sum_i\alpha_iy_i\,x_i\!\cdot\!x+b`, cond:R`$s$ = any support vector`, slide:'L15 p.9', tags:'bias decision'},
{topic:'svm', name:'Two-point shortcut', tex:R`\alpha_1=\alpha_2=\dfrac{2}{\|x_1-x_2\|^2},\ \text{margin}=\|x_1-x_2\|`, cond:R`one point per class; not on slides`, slide:'', tags:'two points'},
{topic:'svm', name:'Hinge loss', tex:R`L=\max\{0,\,1-y_i(w^Tx_i+b)\}`, cond:R`$=\xi_i$`, slide:'L15 p.14', tags:'slack'},
{topic:'svm', name:'Soft-margin objective', tex:R`J=\tfrac12\|w\|^2+C\sum_i\max\{0,1-y_i(w^Tx_i+b)\}`, cond:R`large $C$ ⇒ narrow street`, slide:'L15 p.16, p.20–22', tags:'soft margin C'},
{topic:'svm', name:'Hinge-objective gradient', tex:R`\partial_wJ=w+C\sum_{i:\,y_if<1}(-y_ix_i),\quad\partial_bJ=C\sum_{i:\,y_if<1}(-y_i)`, cond:R`update $w\leftarrow w-\eta\partial_wJ$`, slide:'L15 p.16–17', tags:'gd svm'},
{topic:'svm', name:'Kernel dual and classifier', tex:R`\max\sum\alpha_i-\tfrac12\sum\alpha_i\alpha_jy_iy_jK_{ij},\ \ f(x)=\sum\alpha_iy_iK(x_i,x)+b`, cond:R`$b=y_s-\sum_i\alpha_iy_iK(x_i,x_s)$; not on slides`, slide:'', tags:'kernel trick'},
{topic:'svm', name:'Polynomial / RBF kernels', tex:R`K=(x\!\cdot\!z+1)^d,\quad K=e^{-\gamma\|x-z\|^2}`, cond:R`Mercer: symmetric PSD`, slide:'L14 p.16–18', tags:'kernel'},
{topic:'svm', name:'Quadratic feature map', tex:R`(x\!\cdot\!z)^2=\phi(x)\!\cdot\!\phi(z),\ \phi=(x_1^2,\sqrt2x_1x_2,x_2^2)`, cond:R`with $+1$: add $\sqrt2x_1,\sqrt2x_2,1$`, slide:'', tags:'feature map'},
{topic:'svm', name:'Feature counts', tex:R`\binom{n+d}{d}\ (\text{with }+1),\quad\binom{n+d-1}{d}\ (\text{without})`, cond:R``, slide:'', tags:'polynomial kernel dimension'}
]);
MFML.addQuiz([
{topic:'svm', q:R`In the canonical hard-margin SVM the width of the street (margin) is…`, opts:[R`$\|w\|$`, R`$1/\|w\|^2$`, R`$2/\|w\|$`, R`$2\|w\|$`], ans:2, why:'Street width $=2/\\|w\\|$ (some documents call $1/\\|w\\|$ the margin).'},
{topic:'svm', q:R`A training point with $y_i(w^Tx_i+b)=2.5$ has multiplier…`, opts:[R`$\alpha_i>0$`, R`$\alpha_i=0$`, R`$\alpha_i=C$`, R`cannot tell`], ans:1, why:'Complementary slackness: $y_if>1\\Rightarrow\\alpha_i=0$.'},
{topic:'svm', q:R`For $K(x,z)=(x^Tz+1)^2$ and $x=-2,z=2$ (1-D), $K(x,z)=$`, opts:['9','-9','25','1'], ans:0, why:'$(−4+1)^2=9$.'},
{topic:'svm', q:R`A larger $C$ in the soft-margin SVM gives…`, opts:['a wider street, more violations','a narrower street, fewer violations','no change','a non-convex problem'], ans:1, why:'Large $C$ penalises slack heavily.'},
{topic:'svm', q:R`The kernel-SVM classifier is $f(x)=$`, opts:[R`$\sum_i\alpha_iy_iK(x_i,x)+b$`, R`$w^Tx$ with $w=\sum\alpha_iy_ix_i$ always computable`, R`$\sum\alpha_iK(x_i,x)$`, R`$\sum y_iK(x_i,x)-b$`], ans:0, why:'Kernel dual solution; $b$ comes from a support vector.'},
{topic:'svm', q:R`Hinge loss of a point with score $y_if=0.5$ is…`, opts:['0','0.5','1','1.5'], ans:1, why:'$\\max(0,1-0.5)=0.5$.'}
]);
})();
