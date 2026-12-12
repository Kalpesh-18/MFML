/* Hand-written, exam-style solutions for the practice paper (Q2-Q7; Q1 = PP-1 is in eig_a.js).
   Source: Endsem Practice materials/MFML_ZC416_Practice_Paper.pdf (unofficial study guide; no author named). */
(function(){
const R = String.raw;
const SRC = 'Endsem Practice materials/MFML_ZC416_Practice_Paper.pdf';
MFML.addProblems([
{
 id:'PP-2', topic:'linsys', kind:'course', src:SRC+', Q.2 (pp.1, 4)', aliases:[], session:1, marks:6, level:'medium', type:'parametric linear system',
 q:R`Consider $x+2y-z=3,\ 2x+5y+z=8,\ x+3y+\lambda z=\mu$.
 <ol type="a"><li>Reduce the augmented matrix to echelon form. [2 M]</li>
 <li>Find the values of $\lambda,\mu$ for which the system has (i) a unique solution, (ii) no solution, (iii) infinitely many solutions. [2 M]</li>
 <li>In case (iii) write the general solution and the rank of the coefficient matrix. [2 M]</li></ol>`,
 hints:[R`Reduce symbolically: the parameters will end up only in the last row.`, R`$R_2\to R_2-2R_1$ and $R_3\to R_3-R_1$ first, then eliminate the second column.`, R`The last row is $[0\ 0\ \lambda-2\ |\ \mu-5]$. Split into cases on $\lambda-2$ and $\mu-5$.`],
 sol:R`<ol class="steps">
 <li><b>(a)</b> $[A|b]=\left(\begin{array}{ccc|c}1&2&-1&3\\2&5&1&8\\1&3&\lambda&\mu\end{array}\right)$. $R_2\to R_2-2R_1$, $R_3\to R_3-R_1$: $\left(\begin{array}{ccc|c}1&2&-1&3\\0&1&3&2\\0&1&\lambda+1&\mu-3\end{array}\right)$. Then $R_3\to R_3-R_2$: $\left(\begin{array}{ccc|c}1&2&-1&3\\0&1&3&2\\0&0&\lambda-2&\mu-5\end{array}\right)$. <span class="why">Why: only valid row operations, so the solution set is unchanged; the parameters are isolated in the last row.</span></li>
 <li><b>(b)</b> The last row says $(\lambda-2)z=\mu-5$.<br>(i) <b>Unique</b> iff $\lambda\ne2$ (then $z=\frac{\mu-5}{\lambda-2}$ whatever $\mu$ is; rank $=3=n$).<br>(ii) <b>No solution</b> iff $\lambda=2$ and $\mu\ne5$ (the row becomes $0=\mu-5\ne0$).<br>(iii) <b>Infinitely many</b> iff $\lambda=2$ and $\mu=5$ (last row $0=0$; rank $2<3$, one free variable).</li>
 <li><b>(c)</b> With $\lambda=2,\mu=5$: free variable $z=t$. Row 2: $y=2-3t$. Row 1: $x=3-2y+z=3-2(2-3t)+t=-1+7t$. So $(x,y,z)=(-1,2,0)+t(7,-3,1)$, $t\in\mathbb R$. <b>Rank of the coefficient matrix $=2$.</b> Check: $(−1,2,0)$ satisfies all three equations with $\lambda=2,\mu=5$: $-1+4=3$ ✓, $-2+10=8$ ✓, $-1+6=5$ ✓.</li></ol>`,
 ans:R`(a) echelon form above. (b) unique: $\lambda\ne2$; none: $\lambda=2,\mu\ne5$; infinite: $\lambda=2,\mu=5$. (c) $(x,y,z)=(-1,2,0)+t(7,-3,1)$; rank $=2$.`,
 provided:R`Same: $\lambda\ne2$ / $\lambda=2,\mu\ne5$ / $\lambda=2,\mu=5$; $x=(-1,2,0)+t(7,-3,1)$, rank 2.`, agree:'ok', note:'', marksLost:R`Saying $\mu$ matters when $\lambda\ne2$; sign slip in $x=3-2y+z$.`
},
{
 id:'PP-3', topic:'inner', kind:'course', src:SRC+', Q.3 (pp.1, 4–5)', aliases:[], session:3, marks:6, level:'medium', type:'weighted inner product, Gram–Schmidt',
 q:R`Let $A=\begin{pmatrix}2&1&0\\1&2&0\\0&0&3\end{pmatrix}$, $\langle x,y\rangle=x^TAy$, $v_1=(1,0,0)^T$, $v_2=(0,1,1)^T$.
 <ol type="a"><li>Show that $\langle\cdot,\cdot\rangle$ is an inner product on $\mathbb R^3$. [2 M]</li>
 <li>Are $v_1,v_2$ orthogonal (i) under the dot product, (ii) under $\langle\cdot,\cdot\rangle$? [1 M]</li>
 <li>Construct an orthonormal pair from $v_1,v_2$ with Gram–Schmidt under $\langle\cdot,\cdot\rangle$. [3 M]</li></ol>`,
 hints:[R`An inner product needs $A$ symmetric and positive definite; use Sylvester (leading minors).`, R`Orthogonal under $\langle\cdot,\cdot\rangle$ means $v_2^TAv_1=0$ – compute $Av_1$ first.`, R`Gram–Schmidt with the SAME inner product: $u_2=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1$, and normalise with $\sqrt{\langle u,u\rangle}$.`],
 sol:R`<ol class="steps">
 <li><b>(a)</b> $A=A^T$ ⇒ $\langle x,y\rangle$ is symmetric; it is bilinear because $x^TAy$ is linear in each argument. Positive definite by Sylvester: $D_1=2>0$; $D_2=\det\begin{pmatrix}2&1\\1&2\end{pmatrix}=3>0$; $D_3=\det A=3\cdot3=9>0$. All leading minors positive ⇒ $A$ is positive definite ⇒ $\langle x,x\rangle>0$ for $x\ne0$ ⇒ an inner product.</li>
 <li><b>(b)(i)</b> Dot product: $v_1\cdot v_2=0$ ⇒ <b>orthogonal</b>. <b>(ii)</b> $Av_1=(2,1,0)^T$; $\langle v_2,v_1\rangle=v_2^T(Av_1)=0\cdot2+1\cdot1+1\cdot0=1\ne0$ ⇒ <b>not orthogonal</b> under $\langle\cdot,\cdot\rangle$. <span class="why">Why: orthogonality depends on the inner product chosen.</span></li>
 <li><b>(c)</b> $u_1=v_1$; $\langle u_1,u_1\rangle=v_1^TAv_1=2$, so $e_1=\frac1{\sqrt2}(1,0,0)^T$.<br>$u_2=v_2-\frac{\langle v_2,u_1\rangle}{\langle u_1,u_1\rangle}u_1=(0,1,1)-\frac12(1,0,0)=(-\tfrac12,1,1)^T$.<br>$Au_2=(-1+1,\ -\tfrac12+2,\ 3)=(0,\tfrac32,3)$, so $\langle u_2,u_2\rangle=u_2^TAu_2=0+\tfrac32+3=\tfrac92$ and $\|u_2\|=\tfrac{3}{\sqrt2}$.<br>$e_2=\frac{u_2}{\|u_2\|}=\frac{\sqrt2}{3}(-\tfrac12,1,1)=\Big(-\tfrac{\sqrt2}{6},\tfrac{\sqrt2}{3},\tfrac{\sqrt2}{3}\Big)$.<br>Check $\langle e_1,e_2\rangle\propto\langle u_1,u_2\rangle=u_1^TAu_2=(1,0,0)\cdot(0,\tfrac32,3)=0$ ✓.</li></ol>`,
 ans:R`(a) $A$ symmetric with leading minors $2,3,9>0$. (b) (i) yes (ii) no ($\langle v_2,v_1\rangle=1$). (c) $e_1=\frac1{\sqrt2}(1,0,0)^T$, $e_2=\big(-\tfrac{\sqrt2}6,\tfrac{\sqrt2}3,\tfrac{\sqrt2}3\big)^T$.`,
 provided:R`Same.`, agree:'ok', note:'', marksLost:R`Concluding “orthogonal” under $\langle\cdot,\cdot\rangle$ because the dot product is $0$.`
},
{
 id:'PP-4', topic:'optim', kind:'course', src:SRC+', Q.4 (pp.2, 5–6)', aliases:[], session:11, marks:6, level:'exam', type:'convex loss, momentum iterations',
 q:R`Fit $\hat y=w_0+w_1x$ to the points $(1,1)$ and $(2,3)$ with $J=\tfrac12\sum_i(\hat y_i-y_i)^2$.
 <ol type="a"><li>Write $J$, its gradient and the Hessian; show $J$ is convex. [2 M]</li>
 <li>From $(0,0)$ do two momentum iterations with $\eta=0.05$, $\beta=0.5$, $v_0=0$ ($v_{t+1}=\beta v_t-\eta\nabla J(w_t)$, $w_{t+1}=w_t+v_{t+1}$). [3 M]</li>
 <li>Find the exact minimiser. [1 M]</li></ol>`,
 note:R`The printed form of $J$ is partly garbled in the extracted text; the solution fixes it as $J=\tfrac12[(w_0+w_1-1)^2+(w_0+2w_1-3)^2]$.`,
 hints:[R`Write $J$ explicitly in $(w_0,w_1)$, then the two partial derivatives.`, R`Convex iff the Hessian is positive semi-definite: check $D_1>0$ and $D_2>0$.`, R`Iteration 1 has $v_0=0$; iteration 2 must include $\beta v_1$.`],
 sol:R`<ol class="steps">
 <li><b>(a)</b> $J=\tfrac12\big[(w_0+w_1-1)^2+(w_0+2w_1-3)^2\big]$. $\dfrac{\partial J}{\partial w_0}=(w_0+w_1-1)+(w_0+2w_1-3)=2w_0+3w_1-4$; $\dfrac{\partial J}{\partial w_1}=(w_0+w_1-1)+2(w_0+2w_1-3)=3w_0+5w_1-7$. So $\nabla J=(2w_0+3w_1-4,\ 3w_0+5w_1-7)$ and $H=\begin{pmatrix}2&3\\3&5\end{pmatrix}$ (constant). $D_1=2>0$, $D_2=10-9=1>0$ ⇒ $H$ positive definite ⇒ $J$ is (strictly) convex.</li>
 <li><b>(b)</b> Rule: $v_{t+1}=\beta v_t-\eta\nabla J(w_t)$, $w_{t+1}=w_t+v_{t+1}$.<br>$t=0$: $w_0=(0,0)$, $\nabla J=(-4,-7)$, $v_1=0.5\cdot0-0.05(-4,-7)=(0.2,0.35)$, $w_1=(0.2,0.35)$.<br>$t=1$: $\nabla J(w_1)=(2\cdot0.2+3\cdot0.35-4,\ 3\cdot0.2+5\cdot0.35-7)=(-2.55,-4.65)$; $v_2=0.5(0.2,0.35)-0.05(-2.55,-4.65)=(0.1+0.1275,\ 0.175+0.2325)=(0.2275,0.4075)$; $w_2=(0.4275,\ 0.7575)$.</li>
 <li><b>(c)</b> $\nabla J=0$: $2w_0+3w_1=4$, $3w_0+5w_1=7$ ⇒ (multiply first by 3, second by 2 and subtract) $w_1=2$, $w_0=-1$. $J=0$: the line $y=-1+2x$ passes through both points. Minimiser $(w_0,w_1)=(-1,2)$.</li></ol>`,
 ans:R`(a) $\nabla J=(2w_0+3w_1-4,3w_0+5w_1-7)$, $H=\begin{pmatrix}2&3\\3&5\end{pmatrix}\succ0$. (b) $w_1=(0.2,0.35)$, $w_2=(0.4275,0.7575)$. (c) $(w_0,w_1)=(-1,2)$.`,
 provided:R`Same.`, agree:'ok', marksLost:R`Using $+\eta\nabla J$ in the velocity; forgetting $\beta v_1$ in iteration 2.`
},
{
 id:'PP-5', topic:'pca', kind:'course', src:SRC+', Q.5 (pp.2, 6–7)', aliases:[], session:12, marks:6, level:'medium', type:'PCA: scores and explained variance',
 q:R`Four observations of two features are $(2,0),(0,2),(3,3),(-1,-1)$. Use $S=\frac1NX_c^TX_c$.
 <ol type="a"><li>Find the mean vector and the centred data matrix $X_c$. [1 M]</li>
 <li>Compute the covariance matrix $S$. [1 M]</li>
 <li>Find the eigenvalues and unit eigenvectors of $S$. [2 M]</li>
 <li>Give the first principal component, the 1-D scores $z_n$ of all points, and the fraction of variance it explains. [2 M]</li></ol>`,
 hints:[R`Mean first; centred points must sum to zero.`, R`$S=\frac14X_c^TX_c$ with $N=4$ (the paper tells you the divisor).`, R`For a $2\times2$ symmetric matrix use $\lambda^2-\operatorname{tr}S\,\lambda+\det S=0$.`],
 sol:R`<ol class="steps">
 <li><b>Convention:</b> as instructed $S=\frac1NX_c^TX_c$ with $N=4$ (rows of $X_c$ are the centred observations).</li>
 <li><b>(a)</b> $\bar x=\frac14\big((2,0)+(0,2)+(3,3)+(-1,-1)\big)=\frac14(4,4)=(1,1)$. $X_c=\begin{pmatrix}1&-1\\-1&1\\2&2\\-2&-2\end{pmatrix}$ (rows sum to $(0,0)$ ✓).</li>
 <li><b>(b)</b> $X_c^TX_c=\begin{pmatrix}1+1+4+4&-1-1+4+4\\\cdot&1+1+4+4\end{pmatrix}=\begin{pmatrix}10&6\\6&10\end{pmatrix}$, so $S=\frac14\begin{pmatrix}10&6\\6&10\end{pmatrix}=\begin{pmatrix}2.5&1.5\\1.5&2.5\end{pmatrix}$.</li>
 <li><b>(c)</b> $\operatorname{tr}S=5$, $\det S=6.25-2.25=4$ ⇒ $\lambda^2-5\lambda+4=0$ ⇒ $\lambda_1=4,\ \lambda_2=1$. $\lambda_1=4$: $(S-4I)b=0$: $-1.5b_1+1.5b_2=0$ ⇒ $q_1=\frac1{\sqrt2}(1,1)^T$. $\lambda_2=1$: $q_2=\frac1{\sqrt2}(-1,1)^T$ (orthogonal ✓).</li>
 <li><b>(d)</b> PC1 $=q_1=\frac1{\sqrt2}(1,1)^T$ (largest eigenvalue). Scores $z_n=q_1^T(x_n-\bar x)$: $\frac{1}{\sqrt2}(1-1)=0$; $\frac1{\sqrt2}(-1+1)=0$; $\frac1{\sqrt2}(2+2)=2\sqrt2$; $\frac1{\sqrt2}(-2-2)=-2\sqrt2$. Check: sum $=0$ ✓, $\frac14\sum z^2=\frac14(8+8)=4=\lambda_1$ ✓. Fraction of variance $=\dfrac{\lambda_1}{\lambda_1+\lambda_2}=\dfrac45=80\%$.</li></ol>`,
 ans:R`$\bar x=(1,1)$; $S=\begin{pmatrix}2.5&1.5\\1.5&2.5\end{pmatrix}$; $\lambda=4,1$; PC1 $=\frac1{\sqrt2}(1,1)^T$; scores $0,0,2\sqrt2,-2\sqrt2$; explained variance $80\%$.`,
 provided:R`Same.`, agree:'ok', note:R`With the sample covariance $\frac1{N-1}$ the eigenvalues would be $5.33$ and $1.33$ but the PC and the 80% are unchanged.`, marksLost:R`Building $S$ from uncentred data; mixing $1/N$ and $1/(N-1)$; non-unit eigenvector.`
},
{
 id:'PP-6', topic:'svm', kind:'course', src:SRC+', Q.6 (pp.2, 7)', aliases:[], session:15, marks:5, level:'medium', type:'hard-margin SVM: verify and use',
 q:R`Training data $(2,2)^+,(4,3)^+,(0,0)^-,(-1,0)^-$. A solver returns $w=(\tfrac12,\tfrac12)$, $b=-1$.
 <ol type="a"><li>Write the primal problem with its four constraints. [1 M]</li>
 <li>Check all constraints, name the support vectors, and find the multipliers $\alpha_i$ from KKT. [2 M]</li>
 <li>Find the margin $1/\|w\|$. [1 M]</li>
 <li>Classify $(3,0)$ and $(1,0.5)$. [1 M]</li></ol>`,
 hints:[R`Primal: $\min\frac12\|w\|^2$ s.t. $y_i(w^Tx_i+b)\ge1$.`, R`Compute $y_i(w^Tx_i+b)$ for each point: equal to 1 ⇒ support vector, bigger ⇒ $\alpha_i=0$.`, R`Use $w=\sum\alpha_iy_ix_i$ with only the support vectors; $\sum\alpha_iy_i=0$ makes the two $\alpha$'s equal.`],
 sol:R`<ol class="steps">
 <li><b>(a)</b> $\min_{w,b}\tfrac12(w_1^2+w_2^2)$ s.t. $2w_1+2w_2+b\ge1$; $4w_1+3w_2+b\ge1$; $-b\ge1$ (point $(0,0)$, $y=-1$); $-(-w_1+b)\ge1$ (point $(-1,0)$).</li>
 <li><b>(b)</b> Scores $y_i(w^Tx_i+b)$ with $w=(\frac12,\frac12)$, $b=-1$: $(2,2)$: $1\cdot(2-1)=1$; $(4,3)$: $3.5-1=2.5$; $(0,0)$: $-(0-1)=1$; $(-1,0)$: $-(-0.5-1)=1.5$. All $\ge1$ ⇒ feasible. Scores equal to 1: $(2,2)$ and $(0,0)$ are the <b>support vectors</b>; by complementary slackness $\alpha_2=\alpha_4=0$.<br>$\sum\alpha_iy_i=0$: $\alpha_1-\alpha_3=0$, so $\alpha_1=\alpha_3=\alpha$. Stationarity $w=\sum\alpha_iy_ix_i=\alpha(2,2)-\alpha(0,0)=(2\alpha,2\alpha)=(\frac12,\frac12)$ ⇒ $\alpha=\frac14$. So $\alpha=(\tfrac14,0,\tfrac14,0)\ge0$ ✓ ⇒ KKT satisfied ⇒ optimal (convex problem).</li>
 <li><b>(c)</b> $\|w\|=\sqrt{\tfrac14+\tfrac14}=\tfrac1{\sqrt2}$ ⇒ margin $1/\|w\|=\sqrt2\approx1.4142$ (the full street width would be $2/\|w\|=2\sqrt2$).</li>
 <li><b>(d)</b> $(3,0)$: $w^Tx+b=1.5-1=0.5>0$ ⇒ class $+1$. $(1,0.5)$: $0.5+0.25-1=-0.25<0$ ⇒ class $-1$.</li></ol>`,
 ans:R`$\alpha=(\tfrac14,0,\tfrac14,0)$, support vectors $(2,2)$ and $(0,0)$; margin $1/\|w\|=\sqrt2$; $(3,0)\to+1$, $(1,0.5)\to-1$.`,
 provided:R`Same.`, agree:'ok', note:R`This paper defines “margin” as $1/\|w\|$ (distance from the boundary to the nearest point), not the street width $2/\|w\|$.`, marksLost:R`Giving non-zero $\alpha$ to $(4,3)$ or $(-1,0)$.`
},
{
 id:'PP-7', topic:'svm', kind:'course', src:SRC+', Q.7 (pp.2, 8)', aliases:[], session:16, marks:5, level:'exam', type:'kernel SVM on a line',
 q:R`1-D data: $x=-2\,(+1)$, $x=0\,(-1)$, $x=2\,(+1)$; kernel $K(x,z)=(xz+1)^2$.
 <ol type="a"><li>Compute the kernel matrix. [1 M]</li>
 <li>Taking $\alpha_1=\alpha_3=a$, use $\sum\alpha_iy_i=0$ and $y_if(x_i)=1$ at all three points to find $a$, $\alpha_2$ and $b$. [2 M]</li>
 <li>Show $f(x)=\tfrac12x^2-1$ and give the decision thresholds. [1 M]</li>
 <li>Classify $x=1$ and $x=-3$. [1 M]</li></ol>`,
 note:R`The constant in part (c) is not legible in the extracted text; the solution below (verified) forces $f(x)=\tfrac12x^2-1$ with thresholds $\pm\sqrt2$.`,
 hints:[R`Dot products first: $xz$, then add 1 and square.`, R`$\sum\alpha_iy_i=0$ with $y=(+,-,+)$ and $\alpha_1=\alpha_3=a$ gives $\alpha_2=2a$.`, R`$f(x)=\sum\alpha_iy_iK(x_i,x)+b$; use $y_if(x_i)=1$ at $x=0$ (gives $b$) and at $x=2$ (gives $a$).`],
 sol:R`<ol class="steps">
 <li><b>(a)</b> Dot products $x_iz_j$: $(-2)(-2)=4$, $(-2)(0)=0$, $(-2)(2)=-4$, $0$, $0$, $4$. Add 1 and square: $K=\begin{pmatrix}25&1&9\\1&1&1\\9&1&25\end{pmatrix}$. <span class="why">Note $K(-2,2)=(-4+1)^2=9$ (positive), not $-9$.</span></li>
 <li><b>(b)</b> $\sum\alpha_iy_i=0$: $a-\alpha_2+a=0\Rightarrow\alpha_2=2a$.<br>$f(x_i)=\sum_j\alpha_jy_jK(x_j,x_i)+b$. At $x_2=0$ (label $-1$): $f(0)=a\cdot1-2a\cdot1+a\cdot1+b=b$ and $y_2f(0)=1\Rightarrow-b=1\Rightarrow b=-1$.<br>At $x_3=2$ (label $+1$): $f(2)=a\cdot9-2a\cdot1+a\cdot25+b=32a-1=1\Rightarrow a=\tfrac1{16}$. So $\alpha=(\tfrac1{16},\tfrac18,\tfrac1{16})$, $b=-1$ (all $\alpha_i>0$: all three are support vectors).</li>
 <li><b>(c)</b> $f(x)=\tfrac1{16}(-2x+1)^2-\tfrac18(1)+\tfrac1{16}(2x+1)^2-1$, using $K(x_1,x)=(-2x+1)^2$, $K(x_2,x)=1$, $K(x_3,x)=(2x+1)^2$ and $y=(+,-,+)$. $(1-2x)^2+(1+2x)^2=2+8x^2$, so $f(x)=\tfrac1{16}(2+8x^2)-\tfrac18-1=\tfrac12x^2-1$. Check: $f(\pm2)=1$ ✓, $f(0)=-1$ ✓. Decision boundary $f=0\Rightarrow x=\pm\sqrt2\approx\pm1.4142$: class $+1$ for $|x|>\sqrt2$, class $-1$ for $|x|<\sqrt2$.</li>
 <li><b>(d)</b> $x=1$: $f=\tfrac12-1=-0.5<0$ ⇒ class $-1$. $x=-3$: $f=4.5-1=3.5>0$ ⇒ class $+1$.</li></ol>`,
 ans:R`$K=\begin{pmatrix}25&1&9\\1&1&1\\9&1&25\end{pmatrix}$; $a=\tfrac1{16}$, $\alpha_2=\tfrac18$, $b=-1$; $f(x)=\tfrac12x^2-1$, thresholds $\pm\sqrt2$; $x=1\to-1$, $x=-3\to+1$.`,
 provided:R`Same.`, agree:'ok', marksLost:R`Writing $K(-2,2)=(-4+1)^2=9$ as $-9$; assuming $b=0$.`
}
]);
})();
