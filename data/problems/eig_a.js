(function(){
const R = String.raw;
MFML.addProblems([
{
  id: 'PP45-1',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 1, p.2',
  aliases: [],
  session: 4,
  marks: 3,
  level: 'easy',
  type: 'am-gm',
  q: R`For each matrix, state the eigenvalue(s), their algebraic multiplicity (am) and geometric multiplicity (gm), and decide whether the matrix is diagonalizable.
$$A=\begin{pmatrix}3&1\\0&3\end{pmatrix},\qquad B=\begin{pmatrix}3&0\\0&3\end{pmatrix},\qquad C=\begin{pmatrix}3&1&0\\0&3&1\\0&0&3\end{pmatrix}.$$`,
  hints: [
    R`All three matrices are triangular, so the eigenvalues can be read off the diagonal. The deciding quantity is gm $=n-\operatorname{rank}(M-\lambda I)$, compared with am.`,
    R`Write down $M-3I$ for each matrix and count its rank (number of non-zero rows after elimination).`,
    R`$A-3I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has rank 1; $B-3I=0$ has rank 0; $C-3I$ has two non-zero rows, rank 2.`
  ],
  sol: R`<ol class="steps">
<li><b>Eigenvalues.</b> For a triangular matrix $\det(M-\lambda I)=\prod_i(m_{ii}-\lambda)$, so the eigenvalues are the diagonal entries. Here $\det(A-\lambda I)=(3-\lambda)^2$, $\det(B-\lambda I)=(3-\lambda)^2$, $\det(C-\lambda I)=(3-\lambda)^3$. So every matrix has the single eigenvalue $\lambda=3$, with $\mathrm{am}(A)=2$, $\mathrm{am}(B)=2$, $\mathrm{am}(C)=3$. <span class="why">Why: am = multiplicity of $\lambda$ as a root of the characteristic polynomial $p_M(\lambda)=\det(M-\lambda I)$.</span></li>
<li><b>Geometric multiplicity</b> $=\dim E_\lambda=\dim\operatorname{null}(M-\lambda I)=n-\operatorname{rank}(M-\lambda I)$. <span class="why">Why: the eigenspace is $E_\lambda=\operatorname{null}(M-\lambda I)$ (slide: $E_\lambda=\text{null}(A-\lambda I)$), and rank-nullity gives its dimension.</span></li>
<li>$A-3I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ has rank 1, so $\mathrm{gm}(A)=2-1=1<2=\mathrm{am}$. The only eigenvectors are multiples of $(1,0)^T$.</li>
<li>$B-3I=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ has rank 0, so $\mathrm{gm}(B)=2-0=2=\mathrm{am}$. (Every non-zero vector is an eigenvector, $B=3I$.)</li>
<li>$C-3I=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ has rank 2, so $\mathrm{gm}(C)=3-2=1<3=\mathrm{am}$. Only multiples of $(1,0,0)^T$.</li>
<li><b>Decision rule.</b> A matrix is diagonalizable iff it has $n$ linearly independent eigenvectors, i.e. iff $\mathrm{gm}(\lambda)=\mathrm{am}(\lambda)$ for every eigenvalue (always $1\le\mathrm{gm}\le\mathrm{am}$). So $A$ and $C$ are defective (not diagonalizable) and $B$ is diagonalizable (it is already diagonal).</li>
</ol>
<div class="write">Write: "gm $=n-\operatorname{rank}(M-3I)$" and compare with am for each matrix; the conclusion follows from gm vs am.</div>`,
  ans: R`$A$: $\lambda=3$, am $=2$, gm $=1$, not diagonalizable. $B$: $\lambda=3$, am $=$ gm $=2$, diagonalizable. $C$: $\lambda=3$, am $=3$, gm $=1$, not diagonalizable.`,
  provided: R`A: $\lambda=3$, am $=2$, gm $=1$, not diagonalizable. B: $\lambda=3$, am $=$ gm $=2$, diagonalizable. C: $\lambda=3$, am $=3$, gm $=1$, not diagonalizable.`,
  agree: 'ok',
  note: R`The slides do not use the abbreviations am/gm; they say "eigenspace dimension" and "number of times $\lambda$ is a root" (Lecture 4 slides 23-24, 29). Same idea. Slide 19 shows $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ as the standard example of a matrix without a full set of eigenvectors.`,
  marksLost: R`Marks go when students stop at "eigenvalue 3 repeated" without computing the rank of $M-3I$, or declare $B=3I$ defective because the eigenvalue is repeated.`
},
{
  id: 'PP45-2',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 2, p.3',
  aliases: ['CPS1-24'],
  session: 4,
  marks: 6,
  level: 'medium',
  type: 'eig-3x3',
  q: R`Consider $A=\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}$.
<ol type="a">
<li>Find the characteristic polynomial and all eigenvalues with their algebraic multiplicities.</li>
<li>For every eigenvalue find a basis of its eigenspace and state the geometric multiplicity.</li>
<li>Hence decide, with reason, whether $A$ is diagonalizable.</li>
</ol>`,
  hints: [
    R`Form $\det(A-\lambda I)$; put $t=4-\lambda$ so the matrix has $t$ on the diagonal and 1 elsewhere. Add all rows into row 1 to pull out a common factor.`,
    R`Adding rows 2 and 3 to row 1 gives row 1 $=(t+2)(1,1,1)$. Take $(t+2)$ out and subtract row 1 from rows 2, 3: the matrix becomes triangular.`,
    R`$\det=(t+2)(t-1)^2$ with $t=4-\lambda$, so the eigenvalues are $6$ (once) and $3$ (twice). Check: trace $12=6+3+3$.`,
    R`For $\lambda=3$ the matrix $A-3I$ has all entries 1, so there is only one equation $x+y+z=0$ in three unknowns.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> Put $t=4-\lambda$: $\det(A-\lambda I)=\begin{vmatrix}t&1&1\\1&t&1\\1&1&t\end{vmatrix}$. Add rows 2 and 3 to row 1: row 1 becomes $(t+2)(1,1,1)$. Factor out $(t+2)$, then do $R_2\to R_2-R_1$, $R_3\to R_3-R_1$:
$$\det=(t+2)\begin{vmatrix}1&1&1\\0&t-1&0\\0&0&t-1\end{vmatrix}=(t+2)(t-1)^2=(6-\lambda)(3-\lambda)^2.$$
<span class="why">Why: adding a multiple of a row to another row does not change a determinant (Lecture 4 slide 7-10); the determinant of a triangular matrix is the product of the diagonal entries.</span></li>
<li>So $p_A(\lambda)=-(\lambda-6)(\lambda-3)^2$. Eigenvalues: $\lambda=6$ with $\mathrm{am}=1$, and $\lambda=3$ with $\mathrm{am}=2$. <span class="why">Check: $\operatorname{tr}A=12=6+3+3$ and $\det A=6\cdot3\cdot3=54$ (slide 31: $\sum\lambda_i=\operatorname{tr}A$, $\prod\lambda_i=\det A$).</span></li>
<li><b>(b) $\lambda=6$:</b> $A-6I=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$, i.e. $-2x+y+z=0$, $x-2y+z=0$, $x+y-2z=0$. Subtracting the first two equations gives $-3x+3y=0$, so $x=y$; then $z=x$. Eigenspace $E_6=\operatorname{span}\{(1,1,1)^T\}$, $\mathrm{gm}=1$.</li>
<li><b>$\lambda=3$:</b> $A-3I=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$ has rank 1, so the only equation is $x+y+z=0$. Free variables $y,z$: $(x,y,z)=(-y-z,\,y,\,z)=y(-1,1,0)+z(-1,0,1)$. Basis $\{(-1,1,0)^T,(-1,0,1)^T\}$, so $\mathrm{gm}=3-1=2$.</li>
<li><b>(c)</b> $\mathrm{gm}(6)=1=\mathrm{am}(6)$ and $\mathrm{gm}(3)=2=\mathrm{am}(3)$. Three independent eigenvectors exist ($(1,1,1)^T,(-1,1,0)^T,(-1,0,1)^T$), so $A$ is diagonalizable. <span class="why">Also: $A$ is symmetric, and the spectral theorem (slide 23) guarantees an orthonormal eigenbasis, so gm = am automatically.</span></li>
</ol>`,
  ans: R`$p_A(\lambda)=-(\lambda-6)(\lambda-3)^2$; $\lambda=6$ (am 1, eigenvector $(1,1,1)^T$, gm 1); $\lambda=3$ (am 2, eigenspace $x+y+z=0$ with basis $(-1,1,0)^T,(-1,0,1)^T$, gm 2). $A$ is diagonalizable.`,
  provided: R`$\det(A-\lambda I)=-(\lambda-6)(\lambda-3)^2$; $\lambda=6$ mult 1 eigenvector $(1,1,1)^T$; $\lambda=3$ mult 2, eigenspace $\{x+y+z=0\}$, basis $(-1,1,0)^T,(-1,0,1)^T$; diagonalizable.`,
  agree: 'ok',
  note: R`If an orthonormal eigenbasis is asked (spectral decomposition), the two eigenvectors for $\lambda=3$ must be made orthogonal by Gram-Schmidt: here $(-1,1,0)\cdot(-1,0,1)=1\ne0$. For this question that is not needed.`,
  marksLost: R`Students lose marks by taking only one vector for $\lambda=3$ (forgetting that gm $=2$), by wrong signs when expanding the $3\times3$ determinant, and by not checking trace $=12$.`
},
{
  id: 'PP45-3',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 3, pp.3-4',
  aliases: [],
  session: 4,
  marks: 4,
  level: 'medium',
  type: 'eig-complex',
  q: R`Find all eigenvalues and corresponding eigenvectors of $A=\begin{pmatrix}3&-2\\4&-1\end{pmatrix}$, and explain geometrically why no real eigenvector exists.`,
  hints: [
    R`Use $p_A(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A)$ for a $2\times2$ matrix and solve the quadratic (complex roots are allowed).`,
    R`$\operatorname{tr}A=2$, $\det A=-3+8=5$, so $\lambda^2-2\lambda+5=0$ and the discriminant is negative.`,
    R`For $\lambda=1+2i$ use the first row of $(A-\lambda I)v=0$: $(3-\lambda)x-2y=0$. The eigenvector for $1-2i$ is the complex conjugate.`
  ],
  sol: R`<ol class="steps">
<li><b>Characteristic polynomial.</b> $\det(A-\lambda I)=(3-\lambda)(-1-\lambda)-(-2)(4)=\lambda^2-2\lambda-3+8=\lambda^2-2\lambda+5$. <span class="why">Check with trace/det: $\operatorname{tr}A=2$, $\det A=-3+8=5$.</span></li>
<li>$\lambda=\dfrac{2\pm\sqrt{4-20}}{2}=1\pm2i$. The eigenvalues are a complex-conjugate pair. <span class="why">Real matrices with negative discriminant have no real roots; we must work over $\mathbb C$ (the slides define eigenvalues as real, but note slides 25-26 move to complex vectors).</span></li>
<li><b>$\lambda_1=1+2i$.</b> $A-\lambda_1I=\begin{pmatrix}2-2i&-2\\4&-2-2i\end{pmatrix}$. First row: $(2-2i)x-2y=0\Rightarrow y=(1-i)x$. Take $x=1$: $v_1=\begin{pmatrix}1\\1-i\end{pmatrix}$. <span class="why">Check second row: $4\cdot1+(-2-2i)(1-i)=4+(-2+2i-2i+2i^2)=4-4=0$. The two rows are dependent because $\det(A-\lambda I)=0$.</span></li>
<li><b>$\lambda_2=1-2i=\overline{\lambda_1}$.</b> Since $A$ is real, $A\bar v_1=\overline{Av_1}=\overline{\lambda_1}\bar v_1$, so $v_2=\bar v_1=\begin{pmatrix}1\\1+i\end{pmatrix}$.</li>
<li><b>Geometric reason.</b> A real eigenvector $x$ would satisfy $Ax=\lambda x$ with real $\lambda$, i.e. $A$ would map $x$ onto the same line through the origin. The characteristic equation has no real root (discriminant $-16<0$), so no real line is mapped into itself: the map turns every real direction (it acts like a rotation combined with scaling), so there is no real eigenvector. (Same reason a plane rotation by an angle other than $0$ or $\pi$ has none; slide 19 "point to ponder".)</li>
</ol>`,
  ans: R`$\lambda=1\pm2i$; eigenvectors $v=\begin{pmatrix}1\\1\mp i\end{pmatrix}$ (any non-zero complex multiple), i.e. $(1,1-i)^T$ for $1+2i$ and $(1,1+i)^T$ for $1-2i$. No real eigenvector because the eigenvalues are not real: the map rotates (and scales) the plane.`,
  provided: R`$\lambda=1\pm2i$ with eigenvectors $v=(1,1\mp i)^T$; no real eigenvector because eigenvalues non-real (map rotates the plane).`,
  agree: 'ok',
  note: R`"Rotation plus scaling" is true up to a change of basis; it is the intended exam-level explanation. In the exam the safest sentence is: "$p_A(\lambda)=\lambda^2-2\lambda+5$ has negative discriminant, so there is no real eigenvalue and hence no real eigenvector."`,
  marksLost: R`Marks are lost by stopping at the eigenvalues, by arithmetic slips with $i^2=-1$ in the eigenvector, and by omitting the geometric explanation.`
},
{
  id: 'PP45-4',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 4, p.4',
  aliases: ['CPS1-25'],
  session: 4,
  marks: 4,
  level: 'medium',
  type: 'eig-param',
  q: R`Let $a,b,c\in\mathbb R$ with $b\ne0$ and $A=\begin{pmatrix}a&b\\0&c\end{pmatrix}$.
<ol type="a">
<li>Find the eigenvalues and an eigenvector for each (in terms of $a,b,c$).</li>
<li>State, with justification, exactly when $A$ is diagonalizable.</li>
</ol>`,
  hints: [
    R`$A$ is upper triangular, so its eigenvalues are the diagonal entries. Treat the cases $a\ne c$ and $a=c$ separately.`,
    R`For $\lambda=a$: $A-aI=\begin{pmatrix}0&b\\0&c-a\end{pmatrix}$. For $\lambda=c$: $A-cI=\begin{pmatrix}a-c&b\\0&0\end{pmatrix}$.`,
    R`Diagonalizable iff there are 2 independent eigenvectors. If $a=c$ the matrix $A-aI=\begin{pmatrix}0&b\\0&0\end{pmatrix}$ has rank 1 (because $b\neq 0$).`
  ],
  sol: R`<ol class="steps">
<li><b>(a) Eigenvalues.</b> $\det(A-\lambda I)=(a-\lambda)(c-\lambda)$, so $\lambda_1=a$, $\lambda_2=c$. <span class="why">Triangular matrix: eigenvalues are the diagonal entries.</span></li>
<li><b>$\lambda_1=a$:</b> $A-aI=\begin{pmatrix}0&b\\0&c-a\end{pmatrix}$. Equations: $by=0$ and $(c-a)y=0$. Since $b\ne0$, $y=0$ and $x$ is free. Eigenvector $v_1=\begin{pmatrix}1\\0\end{pmatrix}$.</li>
<li><b>$\lambda_2=c$ (take $c\ne a$):</b> $A-cI=\begin{pmatrix}a-c&b\\0&0\end{pmatrix}$. Equation: $(a-c)x+by=0\Rightarrow x=-\dfrac{b}{a-c}\,y$. Choose $y=a-c$ to clear the fraction: $v_2=\begin{pmatrix}-b\\a-c\end{pmatrix}$. <span class="why">Check: $(A-cI)v_2=\big((a-c)(-b)+b(a-c),\,0\big)^T=0$.</span></li>
<li><b>(b) Case $a\ne c$:</b> two distinct eigenvalues give two independent eigenvectors ($\det[v_1\ v_2]=a-c\ne0$), so $A$ is diagonalizable. <span class="why">Eigenvectors for distinct eigenvalues are linearly independent (slide 22).</span></li>
<li><b>Case $a=c$:</b> the only eigenvalue is $a$ with $\mathrm{am}=2$. $A-aI=\begin{pmatrix}0&b\\0&0\end{pmatrix}$ has rank 1 (as $b\ne0$), so $\mathrm{gm}=2-1=1<2$: $A$ is defective, not diagonalizable.</li>
<li><b>Conclusion:</b> $A$ is diagonalizable $\iff a\ne c$.</li>
</ol>`,
  ans: R`$\lambda_1=a$, $v_1=(1,0)^T$; $\lambda_2=c$, $v_2=(-b,\,a-c)^T$ (for $c\neq a$). $A$ is diagonalizable if and only if $a\ne c$ (for $a=c$: gm $=1<$ am $=2$).`,
  provided: R`$\lambda_1=a$, $v_1=(1,0)^T$; $\lambda_2=c$, $v_2=(-b,a-c)^T$; diagonalizable $\iff a\ne c$.`,
  agree: 'ok',
  note: R`When $a=c$ the formula $v_2=(-b,0)^T$ is just a multiple of $v_1$: it does not give a second independent vector. Condition $b\ne0$ is essential; for $b=0$ the matrix is diagonal.`,
  marksLost: R`Students forget the case $a=c$ in (b), or divide by $a-c$ without assuming $a\ne c$.`
},
{
  id: 'PP45-5',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 5, p.5',
  aliases: ['CPS1-26'],
  session: 4,
  marks: 4,
  level: 'easy',
  type: 'diag-test',
  q: R`Decide whether $A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix}$ is diagonalizable. Justify using eigenvalues, algebraic and geometric multiplicities.`,
  hints: [
    R`$A$ is upper triangular: read the eigenvalues and their algebraic multiplicities from the diagonal.`,
    R`For the repeated eigenvalue compute $\operatorname{rank}(A-2I)$; the geometric multiplicity is $3-\operatorname{rank}$.`,
    R`$A-2I=\begin{pmatrix}0&1&0\\0&0&0\\0&0&1\end{pmatrix}$ has rank 2.`
  ],
  sol: R`<ol class="steps">
<li>$A$ is upper triangular, so $p_A(\lambda)=(2-\lambda)^2(3-\lambda)$. Eigenvalues: $\lambda=2$ with $\mathrm{am}=2$, and $\lambda=3$ with $\mathrm{am}=1$.</li>
<li>$\lambda=3$: $\mathrm{gm}\ge1$ and $\mathrm{gm}\le\mathrm{am}=1$, so $\mathrm{gm}(3)=1$. <span class="why">Always $1\le\mathrm{gm}\le\mathrm{am}$.</span></li>
<li>$\lambda=2$: $A-2I=\begin{pmatrix}0&1&0\\0&0&0\\0&0&1\end{pmatrix}$. Rows 1 and 3 are independent, so rank $=2$ and $\mathrm{gm}(2)=3-2=1$. Solving: $y=0$, $z=0$, $x$ free, so $E_2=\operatorname{span}\{(1,0,0)^T\}$.</li>
<li>Since $\mathrm{gm}(2)=1<2=\mathrm{am}(2)$, there are only $1+1=2$ independent eigenvectors in $\mathbb R^3$, fewer than $n=3$. <b>$A$ is not diagonalizable</b> (defective). <span class="why">Diagonalizable iff gm = am for every eigenvalue; equivalently $n$ independent eigenvectors.</span> The block $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ is the reason (a Jordan block).</li>
</ol>`,
  ans: R`Not diagonalizable: $\lambda=2$ has am $=2$ but gm $=1$ (only eigenvector $(1,0,0)^T$); $\lambda=3$ has am $=$ gm $=1$.`,
  provided: R`Not diagonalizable: $\lambda=2$ has gm 1 < am 2 (only eigenvector $(1,0,0)^T$); the block $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ is a defective Jordan block.`,
  agree: 'ok',
  note: '',
  marksLost: R`Marks go if you only say "repeated eigenvalue so not diagonalizable" without the rank computation (a repeated eigenvalue can still be diagonalizable, e.g. $2I$).`
},
{
  id: 'PP45-6',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 6, pp.5-6',
  aliases: ['CPS1-27'],
  session: 4,
  marks: 4,
  level: 'medium',
  type: 'eig-power-trace',
  q: R`Consider $A=\begin{pmatrix}2&-1&1\\1&0&3\\1&-1&4\end{pmatrix}$, whose characteristic polynomial is $(\lambda-1)(\lambda-2)(\lambda-3)$. Without forming any matrix power explicitly, compute
<ol type="a">
<li>$\det(A^8)$,</li>
<li>$\operatorname{tr}(A^6)$,</li>
<li>$\operatorname{tr}(A^6-7A^2)$.</li>
</ol>`,
  hints: [
    R`Read the eigenvalues from the characteristic polynomial. Use $\det A=\prod\lambda_i$ and $\operatorname{tr}A=\sum\lambda_i$, and $A^kv=\lambda^kv$.`,
    R`The eigenvalues of $A^k$ are $\lambda_i^k$, so $\det(A^k)=\prod\lambda_i^k=(\det A)^k$ and $\operatorname{tr}(A^k)=\sum\lambda_i^k$.`,
    R`The trace is linear: $\operatorname{tr}(A^6-7A^2)=\operatorname{tr}(A^6)-7\operatorname{tr}(A^2)$.`
  ],
  sol: R`<ol class="steps">
<li>Eigenvalues: $\lambda_1=1,\lambda_2=2,\lambda_3=3$. <span class="why">Sanity check with the slides' formulas (slide 31): $\operatorname{tr}A=2+0+4=6=1+2+3$ and $\det A=6=1\cdot2\cdot3$.</span></li>
<li><b>Key fact.</b> If $Av=\lambda v$ then $A^kv=\lambda^kv$, so $A^k$ has eigenvalues $\lambda_i^k$. Then $\det(A^k)=\prod\lambda_i^k$ and $\operatorname{tr}(A^k)=\sum\lambda_i^k$ (determinant = product, trace = sum of eigenvalues).</li>
<li><b>(a)</b> $\det(A^8)=(1\cdot2\cdot3)^8=6^8=1\,679\,616$.</li>
<li><b>(b)</b> $\operatorname{tr}(A^6)=1^6+2^6+3^6=1+64+729=794$.</li>
<li><b>(c)</b> $\operatorname{tr}(A^2)=1+4+9=14$. By linearity of trace, $\operatorname{tr}(A^6-7A^2)=794-7\cdot14=794-98=696$. <span class="why">Same as summing $\lambda^6-7\lambda^2$ over the eigenvalues: $(1-7)+(64-28)+(729-63)=-6+36+666=696$.</span></li>
</ol>`,
  ans: R`(a) $6^8=1\,679\,616$; (b) $794$; (c) $696$.`,
  provided: R`(a) $6^8=1\,679\,616$; (b) 794; (c) 696.`,
  agree: 'ok',
  note: R`Check that the given characteristic polynomial matches $A$: $\operatorname{tr}A=6$, $\det A=6$, sum of principal $2\times2$ minors $=11=1\cdot2+1\cdot3+2\cdot3$. Consistent.`,
  marksLost: R`Marks are lost by trying to compute $A^6$ directly, writing $\operatorname{tr}(A^k)=(\operatorname{tr}A)^k$ (wrong), or forgetting $6^8$ arithmetic.`
},
{
  id: 'PP45-7',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 7, p.6',
  aliases: ['CPS1-28'],
  session: 4,
  marks: 4,
  level: 'medium',
  type: 'eig-poly',
  q: R`Let $A$ be a $3\times3$ matrix whose eigenvalues are $1,2,4$, and define $B=A^2-5A+6I$.
<ol type="a">
<li>Show that if $\lambda$ is an eigenvalue of $A$ (with eigenvector $v$), then $\lambda^2-5\lambda+6$ is an eigenvalue of $B$ (with the same eigenvector).</li>
<li>Hence find the eigenvalues of $B$, then $\det(B)$ and $\operatorname{tr}(B)$, and state whether $B$ is invertible.</li>
<li>For which eigenvalues of $A$ would $B$ fail to be invertible?</li>
</ol>`,
  hints: [
    R`Apply $B$ to the eigenvector $v$: use $A^2v=A(Av)=\lambda Av=\lambda^2v$.`,
    R`$p(t)=t^2-5t+6$; eigenvalues of $B=p(A)$ are $p(1),p(2),p(4)$.`,
    R`det = product and trace = sum of eigenvalues. $B$ is invertible iff $0$ is not an eigenvalue, i.e. iff $\det B\neq 0$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> Let $Av=\lambda v$, $v\ne0$. Then $A^2v=A(\lambda v)=\lambda Av=\lambda^2v$. Hence
$$Bv=A^2v-5Av+6v=\lambda^2v-5\lambda v+6v=(\lambda^2-5\lambda+6)\,v.$$
So $v$ is an eigenvector of $B$ with eigenvalue $p(\lambda)=\lambda^2-5\lambda+6$.</li>
<li><b>(b)</b> $p(1)=1-5+6=2$, $p(2)=4-10+6=0$, $p(4)=16-20+6=2$. Eigenvalues of $B$: $2,\,0,\,2$. <span class="why">$B$ is $3\times3$ and these are three eigenvalues, so they are all of them.</span></li>
<li>$\det B=2\cdot0\cdot2=0$ and $\operatorname{tr}B=2+0+2=4$. Since $\det B=0$ (eigenvalue $0$), $B$ is <b>not invertible</b>, even though $A$ is invertible (none of its eigenvalues is $0$).</li>
<li><b>(c)</b> $B$ is singular iff $p(\lambda)=0$ for some eigenvalue $\lambda$ of $A$. $p(\lambda)=(\lambda-2)(\lambda-3)$, so iff $A$ has eigenvalue $2$ or $3$. Here $\lambda=2$ does occur, which is why $B$ is singular.</li>
</ol>`,
  ans: R`Eigenvalues of $B$: $2,0,2$; $\det B=0$; $\operatorname{tr}B=4$; $B$ is not invertible. $B$ is singular exactly when $A$ has eigenvalue $2$ or $3$ (here $\lambda=2$).`,
  provided: R`eigenvalues of $B$: $2,0,2$; $\det B=0$; $\operatorname{tr}B=4$; $B$ not invertible; singular iff $A$ has eigenvalue 2 or 3.`,
  agree: 'ok',
  note: R`The course file adds a Cayley-Hamilton remark with an example matrix; the two files use different example matrices for it ($\begin{pmatrix}0&1\\-4&5\end{pmatrix}$ vs $\begin{pmatrix}4&5\\0&1\end{pmatrix}$). Both have characteristic polynomial $\lambda^2-5\lambda+4$ so both give $A^2-5A+6I=2I$. Not needed for this problem.`,
  marksLost: R`Marks are lost by writing $\lambda$ instead of $p(\lambda)$ (e.g. giving eigenvalues of $B$ as $1,2,4$), or by evaluating $p$ arithmetic wrongly ($p(4)=2$).`
},
{
  id: 'PP45-8',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 8, pp.6-7',
  aliases: ['CPS1-31'],
  session: 5,
  marks: 4,
  level: 'medium',
  type: 'evd-nonsym',
  q: R`Find an eigendecomposition $A=PDP^{-1}$ of the non-symmetric matrix $A=\begin{pmatrix}5&-1\\2&2\end{pmatrix}$, giving $P$, $D$, $P^{-1}$ explicitly, and verify the factorization.`,
  hints: [
    R`Find the eigenvalues from $\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0$, then an eigenvector for each. Put the eigenvectors in the columns of $P$ in the same order as the eigenvalues in $D$.`,
    R`$\operatorname{tr}A=7$, $\det A=12$, so $\lambda=3,4$.`,
    R`$P^{-1}$ for a $2\times2$ matrix $\begin{pmatrix}p&q\\r&s\end{pmatrix}$ is $\frac1{ps-qr}\begin{pmatrix}s&-q\\-r&p\end{pmatrix}$. Verify by multiplying $PDP^{-1}$.`
  ],
  sol: R`<ol class="steps">
<li><b>Eigenvalues.</b> $\det(A-\lambda I)=(5-\lambda)(2-\lambda)+2=\lambda^2-7\lambda+12=(\lambda-3)(\lambda-4)$. So $\lambda_1=3$, $\lambda_2=4$. <span class="why">Check: sum $=7=\operatorname{tr}A$, product $=12=\det A$.</span></li>
<li><b>$\lambda_1=3$:</b> $A-3I=\begin{pmatrix}2&-1\\2&-1\end{pmatrix}$, so $2x-y=0$, $y=2x$: $p_1=\begin{pmatrix}1\\2\end{pmatrix}$.</li>
<li><b>$\lambda_2=4$:</b> $A-4I=\begin{pmatrix}1&-1\\2&-2\end{pmatrix}$, so $x=y$: $p_2=\begin{pmatrix}1\\1\end{pmatrix}$.</li>
<li><b>Assemble.</b> $P=[p_1\ p_2]=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&4\end{pmatrix}$. $\det P=1\cdot1-1\cdot2=-1\ne0$ so $P$ is invertible (the eigenvectors are independent, as they must be for distinct eigenvalues).
$$P^{-1}=\frac1{-1}\begin{pmatrix}1&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}.$$</li>
<li><b>Verify.</b> $PD=\begin{pmatrix}1\cdot3&1\cdot4\\2\cdot3&1\cdot4\end{pmatrix}=\begin{pmatrix}3&4\\6&4\end{pmatrix}$ and
$$PDP^{-1}=\begin{pmatrix}3&4\\6&4\end{pmatrix}\begin{pmatrix}-1&1\\2&-1\end{pmatrix}=\begin{pmatrix}-3+8&3-4\\-6+8&6-4\end{pmatrix}=\begin{pmatrix}5&-1\\2&2\end{pmatrix}=A.\ \checkmark$$</li>
</ol>
<div class="write">$A$ is not symmetric, so $P$ is not orthogonal and you must use $P^{-1}$, not $P^T$ (the slides' $Q\Lambda Q^T$ form is only for symmetric matrices).</div>`,
  ans: R`$P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&4\end{pmatrix}$, $P^{-1}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$, and $PDP^{-1}=A$.`,
  provided: R`$P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&4\end{pmatrix}$, $P^{-1}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$.`,
  agree: 'ok',
  note: R`Eigenvectors can be scaled, and the order of columns of $P$ can change (then reorder $D$ accordingly); any such valid $P$ is correct. This problem also appears as CPS1-31 in the Combined Practice Set.`,
  marksLost: R`Marks are lost by putting the eigenvectors in $P$ in a different order from the eigenvalues in $D$, using $P^T$ instead of $P^{-1}$, and not verifying.`
},
{
  id: 'PP45-9',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 9, pp.7-8',
  aliases: [],
  session: 4,
  marks: 6,
  level: 'exam',
  type: 'spectral-sym',
  q: R`For the symmetric tridiagonal matrix $A=\begin{pmatrix}2&1&0\\1&2&1\\0&1&2\end{pmatrix}$, find its eigenvalues, an orthonormal set of eigenvectors, and hence write $A=PDP^T$ with $P$ orthogonal.`,
  hints: [
    R`Expand $\det(A-\lambda I)$ along the first row. A factor $(2-\lambda)$ appears in both terms.`,
    R`$\det(A-\lambda I)=(2-\lambda)\big[(2-\lambda)^2-2\big]$, so $\lambda=2$ and $\lambda=2\pm\sqrt2$.`,
    R`For $\lambda=2+\sqrt2$ the equations are $-\sqrt2x+y=0$ and $y-\sqrt2z=0$. The three eigenvalues are distinct, so the eigenvectors are automatically orthogonal; only normalisation is left.`
  ],
  sol: R`<ol class="steps">
<li><b>Characteristic polynomial.</b> Expand along row 1:
$$\det(A-\lambda I)=(2-\lambda)\big[(2-\lambda)^2-1\big]-1\cdot\big[1\cdot(2-\lambda)-0\big]=(2-\lambda)\big[(2-\lambda)^2-2\big].$$
Roots: $\lambda=2$, and $(2-\lambda)^2=2\Rightarrow\lambda=2\pm\sqrt2$. <span class="why">Check: sum $=(2+\sqrt2)+2+(2-\sqrt2)=6=\operatorname{tr}A$; product $=2(4-2)=4=\det A$.</span></li>
<li><b>$\lambda_1=2+\sqrt2$:</b> $A-\lambda_1I=\begin{pmatrix}-\sqrt2&1&0\\1&-\sqrt2&1\\0&1&-\sqrt2\end{pmatrix}$. Row 1: $y=\sqrt2x$. Row 3: $y=\sqrt2z\Rightarrow z=x$. So $v_1=(1,\sqrt2,1)^T$ (row 2: $1-2+1=0$ OK). $\|v_1\|=\sqrt{1+2+1}=2$.</li>
<li><b>$\lambda_2=2$:</b> $A-2I=\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$: $y=0$, $x+z=0$. $v_2=(1,0,-1)^T$, $\|v_2\|=\sqrt2$.</li>
<li><b>$\lambda_3=2-\sqrt2$:</b> $A-\lambda_3I=\begin{pmatrix}\sqrt2&1&0\\1&\sqrt2&1\\0&1&\sqrt2\end{pmatrix}$: $y=-\sqrt2x$, $z=x$. $v_3=(1,-\sqrt2,1)^T$, $\|v_3\|=2$.</li>
<li><b>Orthogonality check.</b> $v_1\cdot v_2=1-1=0$, $v_2\cdot v_3=1-1=0$, $v_1\cdot v_3=1-2+1=0$. <span class="why">$A$ is symmetric, so eigenvectors of different eigenvalues are orthogonal (slide 28); this is a check on the arithmetic.</span></li>
<li><b>Normalise:</b> $q_1=\tfrac12(1,\sqrt2,1)^T$, $q_2=\tfrac1{\sqrt2}(1,0,-1)^T$, $q_3=\tfrac12(1,-\sqrt2,1)^T$.</li>
<li><b>Spectral decomposition</b> (slides: $A=Q\Lambda Q^T$; here $P=Q$, $D=\Lambda$), columns in the same order as the eigenvalues:
$$P=\begin{pmatrix}\tfrac12&\tfrac1{\sqrt2}&\tfrac12\\[2pt]\tfrac{\sqrt2}2&0&-\tfrac{\sqrt2}2\\[2pt]\tfrac12&-\tfrac1{\sqrt2}&\tfrac12\end{pmatrix},\quad D=\begin{pmatrix}2+\sqrt2&0&0\\0&2&0\\0&0&2-\sqrt2\end{pmatrix},\quad A=PDP^T,\ P^TP=I.$$</li>
</ol>`,
  ans: R`$\lambda=2+\sqrt2,\ 2,\ 2-\sqrt2$ with orthonormal eigenvectors $\tfrac12(1,\sqrt2,1)^T$, $\tfrac1{\sqrt2}(1,0,-1)^T$, $\tfrac12(1,-\sqrt2,1)^T$; $A=PDP^T$ with $P$ and $D$ as above.`,
  provided: R`eigenvalues $2+\sqrt2,\ 2,\ 2-\sqrt2$; orthonormal eigenvectors $\frac12(1,\sqrt2,1)^T,\ \frac1{\sqrt2}(1,0,-1)^T,\ \frac12(1,-\sqrt2,1)^T$; $P=\begin{pmatrix}\frac12&\frac1{\sqrt2}&\frac12\\\frac{\sqrt2}2&0&-\frac{\sqrt2}2\\\frac12&-\frac1{\sqrt2}&\frac12\end{pmatrix}$, $D=\operatorname{diag}(2+\sqrt2,2,2-\sqrt2)$, $A=PDP^T$, $P^TP=I$.`,
  agree: 'ok',
  note: R`The course file writes $PDP^T$; the slides write $Q\Lambda Q^T$. Same thing. Signs of the eigenvectors are free.`,
  marksLost: R`Marks are lost by forgetting the eigenvalue $2$ (cancelling the common factor $(2-\lambda)$), by not normalising the columns of $P$, and by mismatching the column order of $P$ with the order in $D$.`
},
{
  id: 'CPS1-29',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Problem 29, pp.45-46',
  aliases: [],
  session: 4,
  marks: 3,
  level: 'exam',
  type: 'ab-ba',
  q: R`Let $A,B\in\mathbb R^{n\times n}$.
<ol type="a">
<li>Prove: if $\lambda\ne0$ is an eigenvalue of $AB$ with eigenvector $v$, then $\lambda$ is an eigenvalue of $BA$; give its eigenvector. [1.5 M]</li>
<li>Prove that if $0$ is an eigenvalue of $AB$ then $0$ is an eigenvalue of $BA$. [0.5 M]</li>
<li>Verify numerically for $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$: compute $AB$, $BA$, both characteristic polynomials and eigenvalues. [1 M]</li>
</ol>`,
  hints: [
    R`Start from $ABv=\lambda v$ and multiply on the left by $B$. Try the vector $Bv$ as an eigenvector of $BA$.`,
    R`You must show $Bv\ne0$ (an eigenvector must be non-zero). Suppose $Bv=0$; what does $ABv=\lambda v$ say then?`,
    R`For (b) use determinants: $\det(AB)=\det(A)\det(B)=\det(BA)$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> Given $ABv=\lambda v$ with $v\ne0$, $\lambda\ne0$. Multiply by $B$ on the left: $B(ABv)=\lambda Bv$, i.e. $(BA)(Bv)=\lambda(Bv)$ (associativity).</li>
<li>$Bv\ne0$: if $Bv=0$, then $\lambda v=ABv=A0=0$, so $v=0$ (as $\lambda\ne0$), a contradiction. Hence $Bv$ is a non-zero vector with $(BA)(Bv)=\lambda(Bv)$: $\lambda$ is an eigenvalue of $BA$ with eigenvector $Bv$.</li>
<li><b>(b)</b> $0$ is an eigenvalue of a square matrix $M$ iff $\det M=0$ (slide 17: $\det(M-\lambda I)=0$ at $\lambda=0$). Now $\det(BA)=\det B\det A=\det A\det B=\det(AB)=0$, so $0$ is an eigenvalue of $BA$. <span class="why">The vector argument of (a) fails for $\lambda=0$ because $Bv$ could be $0$; the determinant avoids this.</span></li>
<li><b>(c)</b> $AB=\begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}1+4&0+2\\0+2&0+1\end{pmatrix}=\begin{pmatrix}5&2\\2&1\end{pmatrix}$; $BA=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&2\\2&5\end{pmatrix}$.</li>
<li>Characteristic polynomials (2x2: $\lambda^2-\operatorname{tr}\lambda+\det$): for both, $\operatorname{tr}=6$, $\det=5-4=1$, so $p(\lambda)=\lambda^2-6\lambda+1$. Roots $\lambda=\dfrac{6\pm\sqrt{36-4}}2=3\pm2\sqrt2$. The same for $AB$ and $BA$, as part (a) predicts. <span class="why">Note $AB\ne BA$ (different matrices) but they have the same eigenvalues.</span></li>
</ol>`,
  ans: R`(a) $(BA)(Bv)=\lambda(Bv)$ and $Bv\neq 0$ since $\lambda\ne0$. (b) $\det(BA)=\det(AB)=0$. (c) $AB=\begin{pmatrix}5&2\\2&1\end{pmatrix}$, $BA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$, both with $p(\lambda)=\lambda^2-6\lambda+1$ and eigenvalues $3\pm2\sqrt2$.`,
  provided: R`(a) $(BA)(Bv)=\lambda(Bv)$, and $Bv\ne0$ since $\lambda\ne0$. (b) $\det(BA)=\det(AB)=0$. (c) $AB=\begin{pmatrix}5&2\\2&1\end{pmatrix}$, $BA=\begin{pmatrix}1&2\\2&5\end{pmatrix}$, both $\lambda^2-6\lambda+1$, eigenvalues $3\pm2\sqrt2$.`,
  agree: 'ok',
  note: '',
  marksLost: R`The usual loss is not proving that $Bv\neq 0$ (an eigenvector must be non-zero), and treating $\lambda=0$ with the same argument.`
},
{
  id: 'CPS1-30',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Problem 30, pp.46-47',
  aliases: [],
  session: 4,
  marks: 3,
  level: 'exam',
  type: 'rotation-eig',
  q: R`Let $A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
<ol type="a">
<li>For $\theta=60^\circ$ find all eigenvalues. [1 M]</li>
<li>Find the corresponding eigenvectors. [1.5 M]</li>
<li>Use the eigenvalues to show $A(60^\circ)^6=I$; for $\theta=180^\circ$ state the eigenvalues and eigenspace(s). [0.5 M]</li>
</ol>`,
  hints: [
    R`For $\theta=60^\circ$: $\cos\theta=\tfrac12$, $\sin\theta=\tfrac{\sqrt3}2$. Use $p(\lambda)=\lambda^2-\operatorname{tr}\lambda+\det$; here $\operatorname{tr}=2\cos\theta=1$, $\det=1$.`,
    R`The roots are $\frac{1\pm i\sqrt3}2=e^{\pm i\pi/3}$. For the eigenvector, put $\lambda=\cos\theta+i\sin\theta$ into the first row of $A-\lambda I$.`,
    R`If $A$ has eigenvalues $\lambda_i$ then $A^6$ has eigenvalues $\lambda_i^6$; compute $(e^{i\pi/3})^6$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> $\theta=60^\circ$: $A=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}2\\\tfrac{\sqrt3}2&\tfrac12\end{pmatrix}$. $\operatorname{tr}A=1$, $\det A=\tfrac14+\tfrac34=1$. So $\lambda^2-\lambda+1=0$ and
$$\lambda=\frac{1\pm\sqrt{1-4}}2=\frac{1\pm i\sqrt3}2=\cos60^\circ\pm i\sin60^\circ=e^{\pm i\pi/3}.$$ <span class="why">A real rotation has no real eigenvalue unless $\theta=0,\pi$; the eigenvalues are complex conjugates.</span></li>
<li><b>(b)</b> $\lambda_1=\tfrac{1+i\sqrt3}2=c+is$ ($c=\cos\theta$, $s=\sin\theta$). $A-\lambda_1I=\begin{pmatrix}-is&-s\\s&-is\end{pmatrix}$. Row 1: $-is\,x-s\,y=0\Rightarrow y=-ix$. Eigenvector $v_1=\alpha\begin{pmatrix}1\\-i\end{pmatrix}$. <span class="why">Check: $A(1,-i)^T=(c+is,\ s-ic)^T=(c+is)(1,-i)^T$ since $-i(c+is)=-ic+s$. OK.</span></li>
<li>$\lambda_2=\overline{\lambda_1}$ has eigenvector the conjugate: $v_2=\beta\begin{pmatrix}1\\i\end{pmatrix}$.</li>
<li><b>(c)</b> $\lambda^6=e^{\pm i6\pi/3}=e^{\pm2\pi i}=1$ for both eigenvalues. $A$ is diagonalizable over $\mathbb C$ ($A=PDP^{-1}$ with $D=\operatorname{diag}(\lambda_1,\lambda_2)$), so $A^6=PD^6P^{-1}=PIP^{-1}=I$. (Geometrically: six rotations by $60^\circ$ make a full turn.)</li>
<li><b>$\theta=180^\circ$:</b> $A=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$. Characteristic polynomial $(\lambda+1)^2$: eigenvalue $\lambda=-1$ (twice), and $A+I=0$ so the eigenspace is all of $\mathbb R^2$ (gm $=2$).</li>
</ol>`,
  ans: R`(a) $\lambda=\frac{1\pm i\sqrt3}2=e^{\pm i\pi/3}$. (b) $\lambda_1$: $\alpha(1,-i)^T$; $\lambda_2=\bar\lambda_1$: $\beta(1,i)^T$. (c) $\lambda^6=e^{\pm2\pi i}=1\Rightarrow A^6=I$. At $180^\circ$: $A=-I$, $\lambda=-1$ (double), eigenspace $=\mathbb R^2$.`,
  provided: R`(a) $\lambda^2-\lambda+1=0$, $\lambda=\frac{1\pm i\sqrt3}{2}=e^{\pm i\pi/3}$. (b) $\lambda_1$: $\alpha(1,-i)^\top$; $\lambda_2=\bar\lambda_1$: $\beta(1,i)^\top$. (c) $\lambda^6=e^{\pm2\pi i}=1\Rightarrow A^6=I$; at $180^\circ$: $A=-I$, $\lambda=-1$ (twice), eigenspace all of $\mathbb R^2$.`,
  agree: 'ok',
  note: R`Complex eigenvalues are outside the real-only definition on Lecture 4 slide 17, but slide 19 ("point to ponder": does a rotation have eigenvalues?) and the Lecture 4 Companion (Sec. 7: $e^{\pm i\theta}$) cover exactly this.`,
  marksLost: R`Marks are lost for saying "no eigenvalues" for the rotation, for arithmetic slips with $i$, and for not mentioning that at $180^\circ$ every vector is an eigenvector.`
},
{
  id: 'CPS1-37',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Problem 37, pp.57-58',
  aliases: [],
  session: 4,
  marks: 4,
  level: 'exam',
  type: 'cholesky-3x3',
  q: R`Let $B=\begin{pmatrix}1&2&1\\2&13&8\\1&8&9\end{pmatrix}$.
<ol type="a">
<li>Derive the lower-triangular $L$ with $B=LL^\top$ (positive diagonal). [2 M]</li>
<li>Write down the eigenvalues of $L$ and compute $\det B$ from $L$. [0.5 M]</li>
<li>Solve $Bx=b$ for $b=(4,23,18)^\top$ using $L$ only. [1 M]</li>
<li>Explain from $L$ why $B$ is positive definite. [0.5 M]</li>
</ol>`,
  hints: [
    R`Use the slide formulas: $l_{11}=\sqrt{a_{11}}$, $l_{i1}=a_{i1}/l_{11}$, $l_{22}=\sqrt{a_{22}-l_{21}^2}$, $l_{32}=(a_{32}-l_{31}l_{21})/l_{22}$, $l_{33}=\sqrt{a_{33}-(l_{31}^2+l_{32}^2)}$.`,
    R`$l_{11}=1$, $l_{21}=2$, $l_{31}=1$, $l_{22}=\sqrt{13-4}=3$.`,
    R`$\det B=\det(L)\det(L^T)=(\det L)^2=(\prod l_{ii})^2$. To solve $Bx=b$: forward substitution $Ly=b$, then back substitution $L^Tx=y$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a) Cholesky entries</b> (slide 32), $B=LL^T$ with $L=\begin{pmatrix}l_{11}&0&0\\l_{21}&l_{22}&0\\l_{31}&l_{32}&l_{33}\end{pmatrix}$:
<br>$l_{11}=\sqrt{1}=1$; $l_{21}=b_{21}/l_{11}=2$; $l_{31}=b_{31}/l_{11}=1$;
<br>$l_{22}=\sqrt{b_{22}-l_{21}^2}=\sqrt{13-4}=3$;
<br>$l_{32}=(b_{32}-l_{31}l_{21})/l_{22}=(8-1\cdot2)/3=2$;
<br>$l_{33}=\sqrt{b_{33}-(l_{31}^2+l_{32}^2)}=\sqrt{9-(1+4)}=2$.
$$L=\begin{pmatrix}1&0&0\\2&3&0\\1&2&2\end{pmatrix}.$$
<span class="why">Check: $LL^T$ row 2: $(2,\ 4+9,\ 2+6)=(2,13,8)$; row 3: $(1,\ 2+6,\ 1+4+4)=(1,8,9)$. Matches $B$.</span></li>
<li><b>(b)</b> $L$ is triangular, so its eigenvalues are its diagonal entries: $1,3,2$. $\det B=\det L\cdot\det L^T=(1\cdot3\cdot2)^2=36$. <span class="why">The eigenvalues of $L$ are not eigenvalues of $B$; they are only used for $\det L$.</span></li>
<li><b>(c)</b> $Bx=LL^Tx=b$. Let $y=L^Tx$. Forward substitution $Ly=b$: $y_1=4$; $2y_1+3y_2=23\Rightarrow y_2=5$; $y_1+2y_2+2y_3=18\Rightarrow 4+10+2y_3=18\Rightarrow y_3=2$. So $y=(4,5,2)^T$.</li>
<li>Back substitution $L^Tx=y$, with $L^T=\begin{pmatrix}1&2&1\\0&3&2\\0&0&2\end{pmatrix}$: $2x_3=2\Rightarrow x_3=1$; $3x_2+2x_3=5\Rightarrow x_2=1$; $x_1+2x_2+x_3=4\Rightarrow x_1=1$. So $x=(1,1,1)^T$. <span class="why">Check: $B(1,1,1)^T=(4,23,18)^T$. Yes.</span></li>
<li><b>(d)</b> $B$ is symmetric and for any $x\ne0$: $x^TBx=x^TLL^Tx=\|L^Tx\|^2>0$, because $L^T$ is invertible (non-zero diagonal) so $L^Tx\ne0$. Hence $B$ is positive definite. (Equivalently the algorithm needed only positive numbers under the square roots.)</li>
</ol>`,
  ans: R`$L=\begin{pmatrix}1&0&0\\2&3&0\\1&2&2\end{pmatrix}$; eigenvalues of $L$: $1,3,2$; $\det B=36$; $y=(4,5,2)^T$, $x=(1,1,1)^T$; $B$ is positive definite since $x^TBx=\|L^Tx\|^2>0$.`,
  provided: R`(a) $L=\begin{pmatrix}1&0&0\\2&3&0\\1&2&2\end{pmatrix}$. (b) eigenvalues of L: 1,3,2; $\det B=(1\cdot3\cdot2)^2=36$. (c) $y=(4,5,2)$, $x=(1,1,1)^\top$. (d) $x^\top Bx=\|L^\top x\|^2>0$ since $L^\top$ invertible.`,
  agree: 'ok',
  note: R`Convention: $B=LL^T$ with $L$ lower triangular with positive diagonal (slide 32 and the MML textbook). Do not use the $LDL^T$ or upper-triangular $R^TR$ forms unless the question asks.`,
  marksLost: R`Marks are lost by arithmetic slips in $l_{32}$ (forgetting to subtract $l_{31}l_{21}$) and $l_{33}$ (forgetting to subtract both squares), and by reversing the order of the two substitutions.`
},
{
  id: 'CPS1-38',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Problem 38, pp.59-60',
  aliases: [],
  session: 4,
  marks: 3,
  level: 'exam',
  type: 'cholesky-exist',
  q: R`Let $A(t)=\begin{pmatrix}4&6\\6&t\end{pmatrix}$, $t\in\mathbb R$.
<ol type="a">
<li>Find all $t$ for which $A(t)$ has a Cholesky factorisation $A=LL^\top$ with positive diagonal. [1 M]</li>
<li>For $t=13$ derive $L$ and verify $LL^\top=A$. [1.5 M]</li>
<li>What happens to the algorithm at $t=9$? Classify $A(9)$ and exhibit a non-zero $v$ with $v^\top A(9)v=0$. [0.5 M]</li>
</ol>`,
  hints: [
    R`A Cholesky factor with positive diagonal exists exactly when $A$ is symmetric positive definite. Run the algorithm symbolically: the numbers under the square roots must be positive.`,
    R`$l_{11}=2$, $l_{21}=6/2=3$, $l_{22}=\sqrt{t-9}$.`,
    R`At $t=9$ the second pivot is $0$. Look for a null vector of $\begin{pmatrix}4&6\\6&9\end{pmatrix}$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> $A(t)$ is symmetric. Algorithm: $l_{11}=\sqrt4=2$, $l_{21}=6/2=3$, $l_{22}=\sqrt{t-l_{21}^2}=\sqrt{t-9}$. A positive real $l_{22}$ exists iff $t-9>0$. So the factorisation exists iff $t>9$. <span class="why">Same as positive definiteness: leading minors $\Delta_1=4>0$, $\Delta_2=4t-36>0\iff t>9$.</span></li>
<li><b>(b)</b> $t=13$: $l_{22}=\sqrt{13-9}=2$, so $L=\begin{pmatrix}2&0\\3&2\end{pmatrix}$. Verify: $LL^T=\begin{pmatrix}2&0\\3&2\end{pmatrix}\begin{pmatrix}2&3\\0&2\end{pmatrix}=\begin{pmatrix}4&6\\6&9+4\end{pmatrix}=\begin{pmatrix}4&6\\6&13\end{pmatrix}=A(13).\ \checkmark$</li>
<li><b>(c) $t=9$:</b> $l_{22}=\sqrt{9-9}=0$, which violates "positive diagonal" (and any further step that divides by $l_{22}$ would break). $A(9)=\begin{pmatrix}4&6\\6&9\end{pmatrix}$ has $\operatorname{tr}=13$, $\det=36-36=0$, so eigenvalues $0$ and $13$: it is positive <b>semi</b>definite, not positive definite.</li>
<li>A null vector: $v=(3,-2)^T$ gives $A(9)v=(12-12,\ 18-18)^T=0$, so $v^TA(9)v=0$ with $v\ne0$. Positive definiteness would require $v^TAv>0$ for all $v\ne0$, so it fails.</li>
</ol>`,
  ans: R`(a) $t>9$. (b) $L=\begin{pmatrix}2&0\\3&2\end{pmatrix}$ and $LL^T=A(13)$. (c) $l_{22}=0$; $A(9)$ is positive semidefinite (eigenvalues $0,13$), and $v=(3,-2)^T$ gives $v^TA(9)v=0$.`,
  provided: R`(a) $t>9$ ($\Delta_1=4$, $\Delta_2=4t-36>0$). (b) $L=\begin{pmatrix}2&0\\3&2\end{pmatrix}$. (c) $l_{22}=0$; A(9) positive semidefinite, eigenvalues 0 and 13; $v=(3,-2)^\top$ gives $v^\top Av=0$.`,
  agree: 'ok',
  note: R`For a positive semidefinite singular matrix a Cholesky factor with zero on the diagonal can exist (here $L=\begin{pmatrix}2&0\\3&0\end{pmatrix}$ works), but it is not covered by the slides' theorem, which needs positive definite $A$ and positive diagonal of $L$.`,
  marksLost: R`Marks are lost for writing $t\ge9$ in (a) (equality gives $l_{22}=0$, not positive), and for not exhibiting an explicit null vector in (c).`
},
{
  id: 'W2-3',
  topic: 'eig',
  kind: 'course',
  src: 'WEBINAR2.pdf, Problem 3, pp.13-17',
  aliases: [],
  session: 4,
  marks: null,
  level: 'medium',
  type: 'spectral-sym',
  q: R`Let $S=\begin{pmatrix}2&0&1\\0&1&0\\1&0&2\end{pmatrix}$. Find an orthogonal matrix $Q$ and a diagonal matrix $D$ with $S=QDQ^T$.`,
  hints: [
    R`$S$ is symmetric, so an orthonormal basis of eigenvectors exists (spectral theorem). Find eigenvalues from $\det(S-\lambda I)=0$.`,
    R`Expand along the middle row: $(1-\lambda)\big[(2-\lambda)^2-1\big]=0$, so $\lambda=1$ (twice) and $\lambda=3$.`,
    R`For $\lambda=1$ the eigenspace is 2-dimensional ($x_1=-x_3$); choose two orthogonal vectors in it. For $\lambda=3$: $x_2=0$, $x_1=x_3$.`
  ],
  sol: R`<ol class="steps">
<li><b>Characteristic equation.</b> Expand along row 2: $\det(S-\lambda I)=(1-\lambda)\big[(2-\lambda)^2-1\big]=(1-\lambda)(\lambda^2-4\lambda+3)=(1-\lambda)(\lambda-1)(\lambda-3)$. Eigenvalues $\lambda=3$ (am 1) and $\lambda=1$ (am 2). <span class="why">Check: trace $5=3+1+1$.</span></li>
<li><b>$\lambda=3$:</b> $S-3I=\begin{pmatrix}-1&0&1\\0&-2&0\\1&0&-1\end{pmatrix}$: $x_2=0$ and $x_1=x_3$. $v_1=(1,0,1)^T$.</li>
<li><b>$\lambda=1$:</b> $S-I=\begin{pmatrix}1&0&1\\0&0&0\\1&0&1\end{pmatrix}$: one equation $x_1+x_3=0$, so $(x_1,x_2,x_3)=(-t_2,t_1,t_2)$. Two free parameters: $t_1=1,t_2=0$ gives $(0,1,0)^T$; $t_1=0,t_2=1$ gives $(-1,0,1)^T$. These two are already orthogonal ($0\cdot(-1)+1\cdot0+0\cdot1=0$) and orthogonal to $v_1$ ($(0,1,0)\cdot(1,0,1)=0$, $(-1,0,1)\cdot(1,0,1)=0$). <span class="why">If the two $\lambda=1$ vectors were not orthogonal we would apply Gram-Schmidt within the eigenspace.</span></li>
<li><b>Normalise:</b> $q_1=\tfrac1{\sqrt2}(1,0,1)^T$, $q_2=(0,1,0)^T$, $q_3=\tfrac1{\sqrt2}(-1,0,1)^T$.</li>
<li>$$Q=\begin{pmatrix}\tfrac1{\sqrt2}&0&-\tfrac1{\sqrt2}\\0&1&0\\\tfrac1{\sqrt2}&0&\tfrac1{\sqrt2}\end{pmatrix},\qquad D=\begin{pmatrix}3&0&0\\0&1&0\\0&0&1\end{pmatrix},\qquad S=QDQ^T,\ Q^TQ=I.$$</li>
</ol>`,
  ans: R`$D=\operatorname{diag}(3,1,1)$, $Q=[q_1\ q_2\ q_3]$ with $q_1=\tfrac1{\sqrt2}(1,0,1)^T$, $q_2=(0,1,0)^T$, $q_3=\tfrac1{\sqrt2}(-1,0,1)^T$.`,
  provided: R`$D=\mathrm{diag}(3,1,1)$, $Q=P$ with $p_1=(\tfrac1{\sqrt2},0,\tfrac1{\sqrt2})$, $p_2=(0,1,0)$, $p_3=(-\tfrac1{\sqrt2},0,\tfrac1{\sqrt2})$, $P^{-1}=P^T$.`,
  agree: 'ok',
  note: R`The webinar slide writes $P=[p_1\,p_2\,p_3]$ and calls it $Q$ at the end; the slides' Lecture 4 notation is $Q\Lambda Q^T$. Any orthonormal basis of the $\lambda=1$ eigenspace is acceptable.`,
  marksLost: R`Marks are lost for not orthogonalising the two eigenvectors of the repeated eigenvalue when they are not already orthogonal, and for missing the normalisation factor $1/\sqrt2$.`
},
{
  id: 'W2-5',
  topic: 'eig',
  kind: 'course',
  src: 'WEBINAR2.pdf, Problem 5, pp.32-36',
  aliases: [],
  session: 4,
  marks: null,
  level: 'exam',
  type: 'eig-unknowns',
  q: R`The matrix $A=\begin{pmatrix}1&0&a\\0&2&0\\a&0&b\end{pmatrix}$, $a,b\in\mathbb R$, has eigenvalues $2$ and $-1$ with algebraic multiplicity $2$ and $1$ respectively. An eigenvector for $-1$ is $e_3=(1,0,-\sqrt2)^T$.
<ol type="a">
<li>Find $b$.</li>
<li>Find all eigenvalues and their geometric multiplicities.</li>
<li>By observation, using properties of symmetric matrices, find the other two eigenvectors $e_1,e_2$.</li>
<li>Write down the spectral decomposition of $A$.</li>
<li>Find $a$.</li>
</ol>`,
  hints: [
    R`Use $\operatorname{tr}A=\sum\lambda_i$ (counted with multiplicity) for (a), and $\det A=\prod\lambda_i$ or $(A+I)e_3=0$ for (e).`,
    R`$A$ is symmetric, so it is diagonalizable: gm = am for every eigenvalue. Eigenvectors for different eigenvalues are orthogonal.`,
    R`The eigenvectors for $\lambda=2$ lie in the plane $e_3^Tx=0$, i.e. $x_1-\sqrt2x_3=0$; pick two orthogonal vectors in it.`,
    R`For (e): $(A+I)e_3=0$ with $A+I=\begin{pmatrix}2&0&a\\0&3&0\\a&0&b+1\end{pmatrix}$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> The eigenvalues are $2,2,-1$, so $\operatorname{tr}A=2+2-1=3$. Also $\operatorname{tr}A=1+2+b$. Hence $1+2+b=3\Rightarrow b=0$. <span class="why">Slide 31: $\sum\lambda_i=\operatorname{tr}A$, counting each eigenvalue by its algebraic multiplicity.</span></li>
<li><b>(b)</b> $A$ is real symmetric, so by the spectral theorem it is diagonalizable and gm = am for each eigenvalue. Thus $\lambda=2$: gm $=2$; $\lambda=-1$: gm $=1$.</li>
<li><b>(c)</b> $A$ is symmetric, so eigenvectors for different eigenvalues are orthogonal (slide 28): the eigenspace $E_2$ is the plane orthogonal to $e_3$, namely $x_1-\sqrt2x_3=0$. Choose two orthogonal vectors in it: $e_1=(0,1,0)^T$ and $e_2=(\sqrt2,0,1)^T$ (check: $e_1\cdot e_3=0$, $e_2\cdot e_3=\sqrt2-\sqrt2=0$, $e_1\cdot e_2=0$).</li>
<li><b>(d)</b> Normalise: $\|e_1\|=1$, $\|e_2\|=\|e_3\|=\sqrt3$. $Q=\Big[\,e_1,\ \tfrac{e_2}{\sqrt3},\ \tfrac{e_3}{\sqrt3}\Big]$ and $D=\operatorname{diag}(2,2,-1)$:
$$A=QDQ^T=\begin{pmatrix}0&\tfrac{\sqrt2}{\sqrt3}&\tfrac1{\sqrt3}\\1&0&0\\0&\tfrac1{\sqrt3}&-\tfrac{\sqrt2}{\sqrt3}\end{pmatrix}\begin{pmatrix}2&0&0\\0&2&0\\0&0&-1\end{pmatrix}\begin{pmatrix}0&1&0\\\tfrac{\sqrt2}{\sqrt3}&0&\tfrac1{\sqrt3}\\\tfrac1{\sqrt3}&0&-\tfrac{\sqrt2}{\sqrt3}\end{pmatrix}.$$</li>
<li><b>(e)</b> $Ae_3=-e_3\iff(A+I)e_3=0$. With $b=0$: $\begin{pmatrix}2&0&a\\0&3&0\\a&0&1\end{pmatrix}\begin{pmatrix}1\\0\\-\sqrt2\end{pmatrix}=\begin{pmatrix}2-\sqrt2a\\0\\a-\sqrt2\end{pmatrix}=0\Rightarrow a=\sqrt2$.
<span class="why">Check with the determinant: $\det A=2b-2a^2=-2a^2$ must equal $2\cdot2\cdot(-1)=-4$, so $a^2=2$ ($a=\pm\sqrt2$); the eigenvector $e_3$ selects $a=+\sqrt2$.</span> Then $A=\begin{pmatrix}1&0&\sqrt2\\0&2&0\\\sqrt2&0&0\end{pmatrix}$ and $Ae_2=2e_2$ ($A(\sqrt2,0,1)^T=(2\sqrt2,0,2)^T$). </li>
</ol>`,
  ans: R`(a) $b=0$. (b) $\lambda=2$ (gm 2), $\lambda=-1$ (gm 1). (c) $e_1=(0,1,0)^T$, $e_2=(\sqrt2,0,1)^T$. (d) $A=QDQ^T$ with $D=\operatorname{diag}(2,2,-1)$ and $Q$ as above. (e) $a=\sqrt2$.`,
  provided: R`(a) $b=0$. (b) GM = AM: eigenvalue 2 has GM 2, eigenvalue $-1$ has GM 1. (c) $e_1=(0,1,0)^T$, $e_2=(\sqrt2,0,1)^T$. (d) the $Q D Q^T$ product with $D=\operatorname{diag}(2,2,-1)$. (e) $a=\sqrt2$.`,
  agree: 'ok',
  note: R`Part (d) of the webinar prints the factorisation without computing the product; it uses the normalised $e_1,e_2,e_3$ as columns. Part (c) does not depend on $a$. In the slide, "algebraic multiplicity 2 and 1" refers to eigenvalues $2$ and $-1$ respectively.`,
  marksLost: R`Marks are lost by forgetting to count the repeated eigenvalue $2$ twice in the trace, and by not normalising $e_2,e_3$ (length $\sqrt3$) in $Q$.`
},
{
  id: 'PP-1',
  topic: 'eig',
  kind: 'course',
  src: 'Endsem Practice materials/MFML_ZC416_Practice_Paper.pdf Q.1',
  aliases: [],
  session: 5,
  marks: 6,
  level: 'exam',
  type: 'eig-sym-full',
  q: R`Consider $A=\begin{pmatrix}4&0&2\\0&3&0\\2&0&1\end{pmatrix}$.
<ol type="a">
<li>Find all eigenvalues of $A$ and an eigenvector for each. [3 M]</li>
<li>Write an orthogonal $Q$ and diagonal $\Lambda$ with $A=Q\Lambda Q^T$. [1 M]</li>
<li>State $\operatorname{rank}(A)$ and a basis of $\operatorname{Null}(A)$. [1 M]</li>
<li>Find the singular values of $A$ and $\|A\|_F$. [1 M]</li>
</ol>`,
  hints: [
    R`Expand $\det(A-\lambda I)$ along the middle row (it has only one non-zero entry).`,
    R`$\det(A-\lambda I)=(3-\lambda)\big[(4-\lambda)(1-\lambda)-4\big]=(3-\lambda)(\lambda^2-5\lambda)$; do not lose the root $\lambda=0$.`,
    R`$A$ is symmetric, so the eigenvectors are orthogonal; normalise them for $Q$. Rank = number of non-zero eigenvalues; $\operatorname{Null}(A)$ is the eigenspace of $\lambda=0$.`,
    R`For symmetric $A$: singular values $=|\lambda_i|$, and $\|A\|_F^2=\sum a_{ij}^2=\sum\sigma_i^2$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a) Characteristic polynomial.</b> Expanding along row 2: $\det(A-\lambda I)=(3-\lambda)\big[(4-\lambda)(1-\lambda)-4\big]=(3-\lambda)(\lambda^2-5\lambda+4-4)=(3-\lambda)\lambda(\lambda-5)$. Eigenvalues: $\lambda=5,\ 3,\ 0$. <span class="why">Check: trace $5=5+3+0$; $\det A=0$ (rows 1 and 3 are proportional: $(4,0,2)=2(2,0,1)$).</span></li>
<li>$\lambda=5$: $A-5I=\begin{pmatrix}-1&0&2\\0&-2&0\\2&0&-4\end{pmatrix}$: $x_2=0$, $x_1=2x_3$. $v_1=(2,0,1)^T$.</li>
<li>$\lambda=3$: $A-3I=\begin{pmatrix}1&0&2\\0&0&0\\2&0&-2\end{pmatrix}$: $x_1+2x_3=0$ and $2x_1-2x_3=0$ give $x_1=x_3=0$, $x_2$ free. $v_2=(0,1,0)^T$.</li>
<li>$\lambda=0$: $A v=0$: $4x_1+2x_3=0$, $3x_2=0$. $v_3=(1,0,-2)^T$.</li>
<li><b>(b)</b> Orthogonality check (symmetric $A$): $v_1\cdot v_3=2-2=0$, $v_2\cdot v_1=v_2\cdot v_3=0$. Normalise: $\|v_1\|=\|v_3\|=\sqrt5$, $\|v_2\|=1$.
$$Q=\begin{pmatrix}\tfrac2{\sqrt5}&0&\tfrac1{\sqrt5}\\0&1&0\\\tfrac1{\sqrt5}&0&-\tfrac2{\sqrt5}\end{pmatrix},\qquad\Lambda=\begin{pmatrix}5&0&0\\0&3&0\\0&0&0\end{pmatrix},\qquad A=Q\Lambda Q^T.$$</li>
<li><b>(c)</b> $A$ is diagonalizable (symmetric), so $\operatorname{rank}A=$ number of non-zero eigenvalues $=2$. $\operatorname{Null}(A)=E_0=\operatorname{span}\{(1,0,-2)^T\}$ (dimension $3-2=1$). <span class="why">Check: $A(1,0,-2)^T=(4-4,\,0,\,2-2)^T=0$.</span></li>
<li><b>(d)</b> For a symmetric matrix $A^TA=A^2$ has eigenvalues $\lambda_i^2=25,9,0$, so the singular values are $\sigma_i=\sqrt{\lambda_i^2}=|\lambda_i|=5,\,3,\,0$. $\|A\|_F^2=\sum\sigma_i^2=25+9+0=34$, so $\|A\|_F=\sqrt{34}\approx5.831$. <span class="why">Check from entries: $16+9+1+4+4=34$.</span></li>
</ol>`,
  ans: R`(a) $\lambda=5,3,0$ with eigenvectors $(2,0,1)^T,(0,1,0)^T,(1,0,-2)^T$. (b) $Q$ as above (columns normalised), $\Lambda=\operatorname{diag}(5,3,0)$. (c) $\operatorname{rank}A=2$, $\operatorname{Null}(A)=\operatorname{span}\{(1,0,-2)^T\}$. (d) $\sigma=5,3,0$; $\|A\|_F=\sqrt{34}\approx5.831$.`,
  provided: R`$\lambda=5,3,0$; eigenvectors $(2,0,1),(0,1,0),(1,0,-2)$; $Q=\begin{pmatrix}2/\sqrt5&0&1/\sqrt5\\0&1&0\\1/\sqrt5&0&-2/\sqrt5\end{pmatrix}$, $\Lambda=\mathrm{diag}(5,3,0)$; rank 2; Null$(A)=\mathrm{span}\{(1,0,-2)^T\}$; singular values $5,3,0$; $\|A\|_F=\sqrt{34}\approx5.831$.`,
  agree: 'ok',
  note: R`The practice paper is unofficial (no author/institution printed). The matrix was read from the text layer: entries $4,0,2;0,3,0;2,0,1$; it is symmetric and consistent with the printed solution.`,
  marksLost: R`The paper's own solution notes the typical losses: missing $\lambda=0$ after factoring $\lambda^2-5\lambda$, and not normalising the columns of $Q$.`
},
]);
})();
