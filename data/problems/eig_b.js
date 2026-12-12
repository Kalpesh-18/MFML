(function(){
const R = String.raw;
MFML.addProblems([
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
  q: R`Find an eigendecomposition $A=PDP^{-1}$ of the non-symmetric matrix $A=\begin{pmatrix}5&-1\\2&2\end{pmatrix}$, giving $P$, $D$ and $P^{-1}$ explicitly, and verify the factorisation.`,
  hints: [
    R`$A$ is not symmetric, so $P$ is NOT orthogonal: you must compute $P^{-1}$ properly (not $P^T$). Start with $\det(A-\lambda I)=0$.`,
    R`The characteristic polynomial is $\lambda^2-7\lambda+12$, so the eigenvalues are $3$ and $4$. Solve $(A-\lambda I)p=0$ for each.`,
    R`$p_1=(1,2)^T$ for $\lambda=3$ and $p_2=(1,1)^T$ for $\lambda=4$. Put them as columns of $P$ in the same order as $3,4$ in $D$.`
  ],
  sol: R`<ol class="steps">
<li><b>Eigenvalues.</b> $\det(A-\lambda I)=(5-\lambda)(2-\lambda)-(-1)(2)=\lambda^2-7\lambda+12=(\lambda-3)(\lambda-4)$, so $\lambda_1=3,\ \lambda_2=4$. <span class="why">Why: eigenvalues are the roots of $\det(A-\lambda I)=0$. Check: trace $=5+2=7=3+4$, det $=10+2=12=3\cdot4$.</span></li>
<li><b>Eigenvector for $\lambda_1=3$.</b> $A-3I=\begin{pmatrix}2&-1\\2&-1\end{pmatrix}$, so $2x-y=0\Rightarrow y=2x$. Take $p_1=\begin{pmatrix}1\\2\end{pmatrix}$.</li>
<li><b>Eigenvector for $\lambda_2=4$.</b> $A-4I=\begin{pmatrix}1&-1\\2&-2\end{pmatrix}$, so $x-y=0\Rightarrow x=y$. Take $p_2=\begin{pmatrix}1\\1\end{pmatrix}$.</li>
<li><b>Assemble.</b> $P=[p_1\ p_2]=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&4\end{pmatrix}$. <span class="why">Why: columns of $P$ and diagonal entries of $D$ must be in the same order, because $AP=PD$ means $Ap_i=\lambda_ip_i$. The two eigenvalues are distinct, so $p_1,p_2$ are independent and $P$ is invertible.</span></li>
<li><b>Inverse.</b> $\det P=1\cdot1-1\cdot2=-1$, so $P^{-1}=\dfrac1{-1}\begin{pmatrix}1&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$. <span class="why">Why: 2x2 inverse formula $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</span></li>
<li><b>Verify.</b> $PD=\begin{pmatrix}3&4\\6&4\end{pmatrix}$ and $PDP^{-1}=\begin{pmatrix}3&4\\6&4\end{pmatrix}\begin{pmatrix}-1&1\\2&-1\end{pmatrix}=\begin{pmatrix}-3+8&3-4\\-6+8&6-4\end{pmatrix}=\begin{pmatrix}5&-1\\2&2\end{pmatrix}=A$. &#10003;</li>
</ol>
<div class="write">Write: characteristic equation, each eigenvector, $P$, $D$, $P^{-1}$, and the one-line check $PDP^{-1}=A$.</div>`,
  ans: R`$\lambda=3,4$; $P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&4\end{pmatrix}$, $P^{-1}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$, and $PDP^{-1}=A$.`,
  provided: R`$P=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $D=\operatorname{diag}(3,4)$, $P^{-1}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$ ($\det P=-1$).`,
  agree: 'ok',
  note: R`Eigenvectors can be scaled (any non-zero multiple), so another correct $P$ exists; $D$ must then keep the matching order.`,
  marksLost: R`Using $P^T$ instead of $P^{-1}$ (only valid for symmetric $A$), or writing the columns of $P$ in a different order from the eigenvalues in $D$.`
},
{
  id: 'PP45-10',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 10, p.8',
  aliases: [],
  session: 5,
  marks: 4,
  level: 'medium',
  type: 'matrix-power-diag',
  q: R`Using diagonalisation, derive a closed form for $A^n$ and evaluate $A^4$, where $A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.`,
  hints: [
    R`$A$ is symmetric, so $A=PDP^T$ with $P$ orthogonal. Then $A^n=PD^nP^T$ because the inner $P^TP$ cancels.`,
    R`$\det(A-\lambda I)=(2-\lambda)^2-1=(\lambda-1)(\lambda-3)$, so $D=\operatorname{diag}(1,3)$.`,
    R`Orthonormal eigenvectors: $\frac1{\sqrt2}(1,1)^T$ for $\lambda=1$ and $\frac1{\sqrt2}(1,-1)^T$ for $\lambda=3$. Then $D^n=\operatorname{diag}(1,3^n)$.`
  ],
  sol: R`<ol class="steps">
<li><b>Eigenvalues.</b> $\det(A-\lambda I)=(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)$, so $\lambda=1,3$.</li>
<li><b>Eigenvectors.</b> $\lambda=1$: $(A-I)v=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}v=0\Rightarrow v=(1,1)^T$. $\lambda=3$: $\begin{pmatrix}-1&-1\\-1&-1\end{pmatrix}v=0\Rightarrow v=(1,-1)^T$. Normalise each by $\sqrt2$. <span class="why">Why: $A$ is symmetric, so eigenvectors of different eigenvalues are orthogonal; dividing by their length makes $P$ orthogonal, $P^{-1}=P^T$.</span></li>
<li>$P=\dfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $D=\begin{pmatrix}1&0\\0&3\end{pmatrix}$, $A=PDP^T$ (here $P^T=P$).</li>
<li><b>Power.</b> $A^n=(PDP^T)(PDP^T)\cdots=PD^nP^T$ since $P^TP=I$. <span class="why">Why: the inner factors cancel; and $D^n$ is just the diagonal entries to the power $n$.</span> $$A^n=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}1&0\\0&3^n\end{pmatrix}\begin{pmatrix}1&1\\1&-1\end{pmatrix}=\frac12\begin{pmatrix}1+3^n&1-3^n\\1-3^n&1+3^n\end{pmatrix}.$$</li>
<li><b>Check.</b> $n=1$: $\frac12\begin{pmatrix}4&-2\\-2&4\end{pmatrix}=A$ &#10003;; $n=0$: $I$ &#10003;.</li>
<li><b>$A^4$.</b> $3^4=81$: $A^4=\frac12\begin{pmatrix}82&-80\\-80&82\end{pmatrix}=\begin{pmatrix}41&-40\\-40&41\end{pmatrix}$. (Check: $A^2=\begin{pmatrix}5&-4\\-4&5\end{pmatrix}$, and $(A^2)^2=\begin{pmatrix}25+16&-20-20\\-40&41\end{pmatrix}$ &#10003;.)</li>
</ol>`,
  ans: R`$A^n=\dfrac12\begin{pmatrix}1+3^n&1-3^n\\1-3^n&1+3^n\end{pmatrix}$, so $A^4=\begin{pmatrix}41&-40\\-40&41\end{pmatrix}$.`,
  provided: R`$A^n=\frac12\begin{pmatrix}1+3^n&1-3^n\\1-3^n&1+3^n\end{pmatrix}$, $A^4=\begin{pmatrix}41&-40\\-40&41\end{pmatrix}$.`,
  agree: 'ok',
  note: R``,
  marksLost: R`Forgetting the factor $\frac12$ (from $\frac1{\sqrt2}\cdot\frac1{\sqrt2}$), or computing $D^n$ wrongly (the power applies to each diagonal entry, $1^n=1$ and $3^n$).`
},
{
  id: 'PP45-11',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 11, p.9',
  aliases: ['CPS1-33'],
  session: 5,
  marks: 6,
  level: 'exam',
  type: 'svd-full',
  q: R`Find a full singular value decomposition $A=U\Sigma V^T$ of $A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$, including the third column of $U$ obtained by orthogonal completion.`,
  hints: [
    R`$A$ is $3\times2$: $V$ is $2\times2$, $U$ is $3\times3$, $\Sigma$ is $3\times2$. Form the small matrix $A^TA$ ($2\times2$) and find its eigenvalues and eigenvectors.`,
    R`$A^TA=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ has eigenvalues $3,1$, so $\sigma_1=\sqrt3$, $\sigma_2=1$; $v_1=\frac1{\sqrt2}(1,1)^T$, $v_2=\frac1{\sqrt2}(1,-1)^T$.`,
    R`Use $u_i=\frac1{\sigma_i}Av_i$ for $u_1,u_2$. The third column $u_3$ has no formula: choose it orthogonal to both $u_1$ and $u_2$.`
  ],
  sol: R`<ol class="steps">
<li><b>Form $A^TA$.</b> $A^TA=\begin{pmatrix}1&1&0\\1&0&1\end{pmatrix}\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. <span class="why">Why: slide method. Eigenvectors of $A^TA$ are the right singular vectors $v_i$, and its eigenvalues are $\sigma_i^2$.</span></li>
<li><b>Eigenvalues.</b> $\det(A^TA-\lambda I)=(2-\lambda)^2-1=(\lambda-3)(\lambda-1)$, so $\lambda_1=3,\lambda_2=1$; $\sigma_1=\sqrt3,\ \sigma_2=1$.</li>
<li><b>Eigenvectors (this gives $V$).</b> $\lambda=3$: $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}v=0\Rightarrow v_1=\frac1{\sqrt2}(1,1)^T$. $\lambda=1$: $\begin{pmatrix}1&1\\1&1\end{pmatrix}v=0\Rightarrow v_2=\frac1{\sqrt2}(1,-1)^T$. So $V^T=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.</li>
<li><b>Left singular vectors from $\sigma_iu_i=Av_i$.</b> $u_1=\frac1{\sqrt3}A\,\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}=\frac1{\sqrt6}\begin{pmatrix}2\\1\\1\end{pmatrix}$, $\ u_2=\frac11A\,\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}0\\1\\-1\end{pmatrix}$.</li>
<li><b>Orthogonal completion for $u_3$.</b> Need $u_3=(p,q,r)^T$ with $u_3\cdot u_2=0\Rightarrow q=r$ and $u_3\cdot u_1=0\Rightarrow 2p+q+r=0\Rightarrow p=-q$. Take $(-1,1,1)^T$ and normalise: $u_3=\frac1{\sqrt3}(-1,1,1)^T$. <span class="why">Why: $U$ must be a $3\times3$ orthogonal matrix, but $A$ has rank 2, so only two columns come from $u_i=Av_i/\sigma_i$; the last one is any unit vector orthogonal to the first two (it is $\ker A^T$).</span></li>
<li><b>Assemble.</b> $$U=\begin{pmatrix}\frac2{\sqrt6}&0&-\frac1{\sqrt3}\\\frac1{\sqrt6}&\frac1{\sqrt2}&\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&\frac1{\sqrt3}\end{pmatrix},\quad \Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix},\quad V^T=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$</li>
<li><b>Check.</b> $\sigma_1u_1v_1^T=\begin{pmatrix}1&1\\\frac12&\frac12\\\frac12&\frac12\end{pmatrix}$, $\ \sigma_2u_2v_2^T=\begin{pmatrix}0&0\\\frac12&-\frac12\\-\frac12&\frac12\end{pmatrix}$; sum $=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}=A$ &#10003;.</li>
</ol>
<div class="write">Write: $A^TA$, eigenvalues, $\sigma_i$, $v_i$, $u_i=Av_i/\sigma_i$, how $u_3$ was chosen, then $U\Sigma V^T$ with correct shapes.</div>`,
  ans: R`$\sigma_1=\sqrt3,\ \sigma_2=1$; $U=\begin{pmatrix}2/\sqrt6&0&-1/\sqrt3\\1/\sqrt6&1/\sqrt2&1/\sqrt3\\1/\sqrt6&-1/\sqrt2&1/\sqrt3\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix}$, $V^T=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.`,
  provided: R`$\sigma_1=\sqrt3,\sigma_2=1$; $U=\begin{pmatrix}2/\sqrt6&0&-1/\sqrt3\\1/\sqrt6&1/\sqrt2&1/\sqrt3\\1/\sqrt6&-1/\sqrt2&1/\sqrt3\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt3&0\\0&1\\0&0\end{pmatrix}$, $V^T=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.`,
  agree: 'ok',
  note: R`Signs of paired $(u_i,v_i)$ can be flipped together, and $u_3$ can be negated, so other correct answers exist.`,
  marksLost: R`Leaving $U$ as $3\times2$ (omitting $u_3$), giving $\Sigma$ the wrong shape ($3\times2$, with a zero row), or flipping the sign of $v_i$ without flipping $u_i$.`
},
{
  id: 'PP45-12',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 12, pp.9-10',
  aliases: ['CPS1-34'],
  session: 5,
  marks: 6,
  level: 'exam',
  type: 'svd-full-AAT',
  q: R`Find the SVD of $A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$. (Hint: it is quicker to get $U$ and the singular values from the $2\times2$ matrix $AA^T$, then recover $V$ from $v_i=\frac1{\sigma_i}A^Tu_i$; the missing right singular vector spans $\ker(A^TA)$.)`,
  hints: [
    R`$A$ is $2\times3$, so $AA^T$ is only $2\times2$: eigenvectors of $AA^T$ are the columns of $U$.`,
    R`$AA^T=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ gives $\sigma_1=\sqrt3,\sigma_2=1$, $u_1=\frac1{\sqrt2}(1,1)^T$, $u_2=\frac1{\sqrt2}(1,-1)^T$.`,
    R`$v_1=\frac1{\sigma_1}A^Tu_1$, $v_2=\frac1{\sigma_2}A^Tu_2$; $v_3$ solves $Av_3=0$ (it is orthogonal to $v_1,v_2$).`
  ],
  sol: R`<ol class="steps">
<li><b>$AA^T$.</b> $AA^T=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. <span class="why">Why: eigenvectors of $AA^T$ are the left singular vectors, eigenvalues $\sigma_i^2$ (slide, "Construction of $U$"). The $2\times2$ matrix is smaller than $A^TA$ ($3\times3$).</span></li>
<li><b>Eigenvalues.</b> $(2-\lambda)^2-1=0\Rightarrow\lambda=3,1$; $\sigma_1=\sqrt3,\ \sigma_2=1$.</li>
<li><b>$U$.</b> $\lambda=3$: $u_1=\frac1{\sqrt2}(1,1)^T$; $\lambda=1$: $u_2=\frac1{\sqrt2}(1,-1)^T$. So $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.</li>
<li><b>First two right vectors from $\sigma_iv_i=A^Tu_i$.</b> $A^Tu_1=\frac1{\sqrt2}\begin{pmatrix}1&0\\1&1\\0&1\end{pmatrix}\begin{pmatrix}1\\1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1\\2\\1\end{pmatrix}$, so $v_1=\frac1{\sqrt3}\cdot\frac1{\sqrt2}(1,2,1)^T=\frac1{\sqrt6}(1,2,1)^T$. $A^Tu_2=\frac1{\sqrt2}(1,0,-1)^T$ and $\sigma_2=1$, so $v_2=\frac1{\sqrt2}(1,0,-1)^T$.</li>
<li><b>Third right vector.</b> $V$ must be $3\times3$ orthogonal. $v_3$ spans $\ker A$: $x+y=0,\ y+z=0\Rightarrow(x,y,z)=t(1,-1,1)$, so $v_3=\frac1{\sqrt3}(1,-1,1)^T$. <span class="why">Why: $\ker A=\ker A^TA$ is orthogonal to the row space spanned by $v_1,v_2$, and corresponds to the eigenvalue 0 of $A^TA$.</span></li>
<li><b>Result.</b> $\Sigma=\begin{pmatrix}\sqrt3&0&0\\0&1&0\end{pmatrix}$ ($2\times3$: zero column at the end), $V=\begin{pmatrix}\frac1{\sqrt6}&\frac1{\sqrt2}&\frac1{\sqrt3}\\\frac2{\sqrt6}&0&-\frac1{\sqrt3}\\\frac1{\sqrt6}&-\frac1{\sqrt2}&\frac1{\sqrt3}\end{pmatrix}$, $A=U\Sigma V^T$.</li>
<li><b>Check.</b> $Av_3=(1-1,\,-1+1)=(0,0)$ &#10003;; $\sigma_1u_1v_1^T+\sigma_2u_2v_2^T=\begin{pmatrix}\frac12&1&\frac12\\\frac12&1&\frac12\end{pmatrix}+\begin{pmatrix}\frac12&0&-\frac12\\-\frac12&0&\frac12\end{pmatrix}=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}=A$ &#10003;.</li>
</ol>`,
  ans: R`$\sigma_1=\sqrt3,\sigma_2=1$; $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt3&0&0\\0&1&0\end{pmatrix}$, $v_1=\frac1{\sqrt6}(1,2,1)^T$, $v_2=\frac1{\sqrt2}(1,0,-1)^T$, $v_3=\frac1{\sqrt3}(1,-1,1)^T$ (columns of $V$).`,
  provided: R`$\sigma_1=\sqrt3,\sigma_2=1$; $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt3&0&0\\0&1&0\end{pmatrix}$, $V$ with columns $\frac1{\sqrt6}(1,2,1)^T$, $\frac1{\sqrt2}(1,0,-1)^T$, $\frac1{\sqrt3}(1,-1,1)^T$.`,
  agree: 'ok',
  note: R`This $A$ is the transpose of the matrix in PP45-11, so its SVD is that one with $U$ and $V$ swapped. The slides use the $A^TA$ route ($V$ first, then $u_i=Av_i/\sigma_i$); the $AA^T$ route here is equally valid and used because $AA^T$ is smaller.`,
  marksLost: R`Forgetting $v_3$ (leaving $V$ as $3\times2$), or writing $\Sigma$ as $3\times3$ instead of $2\times3$.`
},
{
  id: 'PP45-13',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 13, pp.10-11',
  aliases: [],
  session: 5,
  marks: 6,
  level: 'exam',
  type: 'svd-rank-deficient',
  q: R`<ol type="a"><li>Find the SVD of $A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$.</li><li>Show that $A$ is not diagonalisable, yet its SVD still exists, and explain why.</li></ol>`,
  hints: [
    R`Rank of $A$ is 1, so expect one zero singular value. Start with $A^TA$.`,
    R`$A^TA=\begin{pmatrix}2&2\\2&2\end{pmatrix}$, eigenvalues $4$ and $0$; $\sigma_1=2,\ \sigma_2=0$; $v_1=\frac1{\sqrt2}(1,1)^T$, $v_2=\frac1{\sqrt2}(1,-1)^T$.`,
    R`$u_1=\frac1{\sigma_1}Av_1$. Since $\sigma_2=0$, $u_2$ cannot come from $Av_2/\sigma_2$: pick a unit vector orthogonal to $u_1$. For (b) compare algebraic and geometric multiplicity of $\lambda=0$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a) $A^TA$.</b> $A^TA=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}\begin{pmatrix}1&1\\-1&-1\end{pmatrix}=\begin{pmatrix}2&2\\2&2\end{pmatrix}$. Eigenvalues: trace $=4$, det $=0$, so $\lambda=4,0$. Hence $\sigma_1=2,\ \sigma_2=0$ (rank $A=1$).</li>
<li><b>Right singular vectors.</b> $\lambda=4$: $\begin{pmatrix}-2&2\\2&-2\end{pmatrix}v=0\Rightarrow v_1=\frac1{\sqrt2}(1,1)^T$. $\lambda=0$: $x+y=0\Rightarrow v_2=\frac1{\sqrt2}(1,-1)^T$.</li>
<li><b>Left singular vectors.</b> $u_1=\frac1{\sigma_1}Av_1=\frac12\cdot\frac1{\sqrt2}\begin{pmatrix}2\\-2\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}$. For $u_2$: $\sigma_2=0$ so the formula $u_2=Av_2/\sigma_2$ is not available (it is $0/0$); choose a unit vector orthogonal to $u_1$: $u_2=\frac1{\sqrt2}(1,1)^T$. <span class="why">Why: $U$ must be orthogonal; $u_2$ spans $\ker A^T$.</span></li>
<li>$U=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $\Sigma=\begin{pmatrix}2&0\\0&0\end{pmatrix}$, $V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Check: $U\Sigma V^T=\sigma_1u_1v_1^T=2\cdot\frac12\begin{pmatrix}1&1\\-1&-1\end{pmatrix}=A$ &#10003;.</li>
<li><b>(b) Not diagonalisable.</b> $\det(A-\lambda I)=(1-\lambda)(-1-\lambda)+1=\lambda^2$, so $\lambda=0$ with algebraic multiplicity 2. $Av=0\Rightarrow x+y=0$: eigenspace spanned by $(1,-1)^T$ only, geometric multiplicity 1 $<2$. So there is no basis of eigenvectors and $A=PDP^{-1}$ is impossible. <span class="why">Why: diagonalisable $\iff$ gm $=$ am for every eigenvalue.</span></li>
<li><b>Why the SVD still exists.</b> The SVD only uses the symmetric matrices $A^TA$ and $AA^T$, which are always orthogonally diagonalisable (spectral theorem) with real non-negative eigenvalues. It needs no eigenbasis of $A$ itself, and $A$ need not even be square.</li>
</ol>`,
  ans: R`(a) $\sigma_1=2,\ \sigma_2=0$; $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $\Sigma=\begin{pmatrix}2&0\\0&0\end{pmatrix}$, $V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. (b) $\lambda=0$ has am $=2$, gm $=1$, so $A$ is not diagonalisable; the SVD exists because $A^TA$ is symmetric.`,
  provided: R`$\sigma_1=2,\sigma_2=0$; $U=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$, $\Sigma=\begin{pmatrix}2&0\\0&0\end{pmatrix}$, $V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. $A$ not diagonalisable ($\lambda=0$: am 2, gm 1).`,
  agree: 'ok',
  note: R`The sign of $u_2$ is a free choice (any unit vector orthogonal to $u_1$ works).`,
  marksLost: R`Trying $u_2=Av_2/\sigma_2$ with $\sigma_2=0$ (division by zero), and in (b) giving only 'eigenvalue 0 repeated' without checking the geometric multiplicity.`
},
{
  id: 'PP45-14',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 14, p.11',
  aliases: [],
  session: 5,
  marks: 4,
  level: 'medium',
  type: 'svd-rank1-approx',
  q: R`For $A=\begin{pmatrix}2&2\\-1&1\end{pmatrix}$, find the singular values and the best rank-1 approximation $A_1=\sigma_1u_1v_1^T$.`,
  hints: [
    R`Singular values are square roots of the eigenvalues of $A^TA$. Compute $A^TA$ first.`,
    R`$A^TA=\begin{pmatrix}5&3\\3&5\end{pmatrix}$ has eigenvalues $8$ and $2$, so $\sigma_1=2\sqrt2$, $\sigma_2=\sqrt2$.`,
    R`Only the largest singular value is needed for $A_1$: $v_1=\frac1{\sqrt2}(1,1)^T$, $u_1=\frac1{\sigma_1}Av_1$.`
  ],
  sol: R`<ol class="steps">
<li>$A^TA=\begin{pmatrix}2&-1\\2&1\end{pmatrix}\begin{pmatrix}2&2\\-1&1\end{pmatrix}=\begin{pmatrix}5&3\\3&5\end{pmatrix}$.</li>
<li>$\det(A^TA-\lambda I)=(5-\lambda)^2-9=(\lambda-8)(\lambda-2)$. So $\sigma_1=\sqrt8=2\sqrt2$, $\sigma_2=\sqrt2$. <span class="why">Check: $\sigma_1\sigma_2=4=|\det A|=|2\cdot1-2\cdot(-1)|$ &#10003;.</span></li>
<li><b>Top right singular vector.</b> $\lambda=8$: $\begin{pmatrix}-3&3\\3&-3\end{pmatrix}v=0\Rightarrow v_1=\frac1{\sqrt2}(1,1)^T$.</li>
<li><b>Top left singular vector.</b> $u_1=\frac1{\sigma_1}Av_1=\frac1{2\sqrt2}\cdot\frac1{\sqrt2}\begin{pmatrix}4\\0\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}$.</li>
<li><b>Rank-1 approximation.</b> $A_1=\sigma_1u_1v_1^T=2\sqrt2\begin{pmatrix}1\\0\end{pmatrix}\frac1{\sqrt2}\begin{pmatrix}1&1\end{pmatrix}=\begin{pmatrix}2&2\\0&0\end{pmatrix}$. <span class="why">Why: $\hat A(k)=\sum_{i\le k}\sigma_iu_iv_i^T$ with $k=1$ is the best rank-$k$ approximation (Eckart-Young); the discarded part has spectral norm $\sigma_2=\sqrt2$.</span> Check: $A-A_1=\begin{pmatrix}0&0\\-1&1\end{pmatrix}$ has norm $\sqrt2=\sigma_2$ &#10003;.</li>
</ol>`,
  ans: R`$\sigma_1=2\sqrt2,\ \sigma_2=\sqrt2$; $u_1=(1,0)^T$, $v_1=\frac1{\sqrt2}(1,1)^T$, $A_1=\begin{pmatrix}2&2\\0&0\end{pmatrix}$.`,
  provided: R`$\sigma_1=2\sqrt2$, $\sigma_2=\sqrt2$; $A_1=\begin{pmatrix}2&2\\0&0\end{pmatrix}$, $u_1=(1,0)^T$, $v_1=\frac1{\sqrt2}(1,1)^T$.`,
  agree: 'ok',
  note: R`The Eckart-Young name is not on the slides; the slides only define $\hat A(k)=\sum_{i=1}^k\sigma_iu_iv_i^T$.`,
  marksLost: R`Using the smaller singular value (picking the wrong eigenvector), or dropping the factor $\sigma_1$ in $A_1$.`
},
{
  id: 'PP45-15',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 15, p.12',
  aliases: [],
  session: 5,
  marks: 4,
  level: 'easy',
  type: 'svd-rank1-sum',
  q: R`A matrix has the SVD data $\sigma_1=3,\ u_1=\frac1{\sqrt2}(1,1)^T,\ v_1=\frac1{\sqrt2}(1,1)^T;\ \sigma_2=1,\ u_2=\frac1{\sqrt2}(1,-1)^T,\ v_2=\frac1{\sqrt2}(1,-1)^T$.<ol type="a"><li>Reconstruct $A=\sigma_1u_1v_1^T+\sigma_2u_2v_2^T$.</li><li>Write down the best rank-1 approximation and the relative weight it keeps.</li></ol>`,
  hints: [
    R`Each term $\sigma_iu_iv_i^T$ is a column times a row (outer product), a $2\times2$ matrix of rank 1.`,
    R`$u_1v_1^T=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$ and $u_2v_2^T=\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.`,
    R`Best rank-1 = keep only the term with the largest $\sigma$. Relative weight $=\sigma_1^2/(\sigma_1^2+\sigma_2^2)$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> $\sigma_1u_1v_1^T=3\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $\quad\sigma_2u_2v_2^T=1\cdot\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.</li>
<li>Sum: $A=\begin{pmatrix}\frac32+\frac12&\frac32-\frac12\\\frac32-\frac12&\frac32+\frac12\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. <span class="why">Why: $A=\sum_{i=1}^r\sigma_iu_iv_i^T$ (sum of rank-1 pieces, slides on matrix approximation).</span></li>
<li><b>(b)</b> Rank-1 approximation: keep the largest singular value, $\hat A(1)=\sigma_1u_1v_1^T=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}$.</li>
<li><b>Relative weight kept</b> (energy): $\dfrac{\sigma_1^2}{\sigma_1^2+\sigma_2^2}=\dfrac9{10}=90\%$. <span class="why">Why: $\|A\|_F^2=\sum\sigma_i^2=10$; the first term carries $9$ of it. Check: $\|A\|_F^2=4+1+1+4=10$ &#10003;.</span></li>
</ol>`,
  ans: R`(a) $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. (b) $A_1=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}$, keeping $\sigma_1^2/(\sigma_1^2+\sigma_2^2)=90\%$ of the squared-singular-value (Frobenius) weight.`,
  provided: R`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$; $A_1=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}$; energy kept $9/10=90\%$.`,
  agree: 'ok',
  note: R`The 'relative weight / energy' idea is not on the Lecture 5 slides. It equals the fraction $\sigma_1^2/\sum\sigma_i^2=\|A_1\|_F^2/\|A\|_F^2$. If an exam wants the ratio of singular values instead, $\sigma_1/(\sigma_1+\sigma_2)=75\%$; state which definition you use.`,
  marksLost: R`Multiplying $u_iv_i^T$ without the scalar $\sigma_i$, or computing the energy fraction with $\sigma_i$ instead of $\sigma_i^2$.`
},
{
  id: 'PP45-16',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 16, pp.12-13',
  aliases: [],
  session: 5,
  marks: 4,
  level: 'medium',
  type: 'spectral-norm',
  q: R`Compute the spectral norm $\|A\|_2$ of $A=\begin{pmatrix}4&3\\0&5\end{pmatrix}$, and state the corresponding right singular vector.`,
  hints: [
    R`Spectral norm $=$ largest singular value $=\sqrt{\lambda_{\max}(A^TA)}$.`,
    R`$A^TA=\begin{pmatrix}16&12\\12&34\end{pmatrix}$; trace $50$, det $400$.`,
    R`$\lambda^2-50\lambda+400=0\Rightarrow\lambda=40,10$. The right singular vector is the eigenvector of $A^TA$ for $\lambda=40$.`
  ],
  sol: R`<ol class="steps">
<li>$A^TA=\begin{pmatrix}4&0\\3&5\end{pmatrix}\begin{pmatrix}4&3\\0&5\end{pmatrix}=\begin{pmatrix}16&12\\12&34\end{pmatrix}$.</li>
<li>Characteristic equation: $\lambda^2-(\operatorname{tr})\lambda+\det=\lambda^2-50\lambda+(16\cdot34-144)=\lambda^2-50\lambda+400=0\Rightarrow\lambda=\dfrac{50\pm30}2=40,\ 10$.</li>
<li>$\sigma_1=\sqrt{40}=2\sqrt{10}$, $\sigma_2=\sqrt{10}$. <span class="why">Check: $\sigma_1\sigma_2=\sqrt{400}=20=|\det A|=4\cdot5$ &#10003;.</span></li>
<li><b>Spectral norm.</b> $\|A\|_2=\max_{x\ne0}\|Ax\|_2/\|x\|_2=\sigma_{\max}=2\sqrt{10}\approx6.32$. <span class="why">Why: slide theorem, the spectral norm equals the largest singular value.</span></li>
<li><b>Right singular vector.</b> $(A^TA-40I)v=\begin{pmatrix}-24&12\\12&-6\end{pmatrix}v=0\Rightarrow y=2x$, so $v_1=\frac1{\sqrt5}(1,2)^T$. Check: $Av_1=\frac1{\sqrt5}(10,10)^T$, $\|Av_1\|=\sqrt{200/5}=\sqrt{40}$ &#10003;.</li>
</ol>`,
  ans: R`$\|A\|_2=\sigma_{\max}=2\sqrt{10}\approx6.32$, attained at $v_1=\frac1{\sqrt5}(1,2)^T$ (other singular value $\sqrt{10}$).`,
  provided: R`$\|A\|_2=\sigma_{\max}=2\sqrt{10}\approx6.32$ along $v_1=\frac1{\sqrt5}(1,2)^T$; other singular value $\sqrt{10}$.`,
  agree: 'ok',
  note: R``,
  marksLost: R`Reporting $\lambda_{\max}=40$ as the norm (forgetting the square root), or taking the eigenvalues of $A$ itself ($4,5$) instead of $A^TA$.`
},
{
  id: 'PP45-17',
  topic: 'eig',
  kind: 'course',
  src: 'practice_problems/Practice_Problems_Lectur1_4_and_5.pdf, Problem 17, p.13',
  aliases: ['CPS1-35'],
  session: 5,
  marks: 6,
  level: 'exam',
  type: 'evd-vs-svd',
  q: R`For $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$:<ol type="a"><li>find its eigendecomposition (note the negative eigenvalue);</li><li>find its SVD;</li><li>explain precisely how the two are related.</li></ol>`,
  hints: [
    R`$A$ is symmetric: orthogonal eigenvectors, $A=Q\Lambda Q^T$. One eigenvalue is negative.`,
    R`Eigenvalues $3$ and $-1$. For the SVD: $A^TA=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ has eigenvalues $9,1$, so singular values are $3,1$, the absolute values of the eigenvalues.`,
    R`Use $u_i=\frac1{\sigma_i}Av_i$: for the eigenvalue $-1$ you will get $u_2=-v_2$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a) Eigenvalues.</b> $\det(A-\lambda I)=(1-\lambda)^2-4=(\lambda-3)(\lambda+1)$, so $\lambda_1=3,\ \lambda_2=-1$.</li>
<li><b>Eigenvectors.</b> $\lambda=3$: $\begin{pmatrix}-2&2\\2&-2\end{pmatrix}q=0\Rightarrow q_1=\frac1{\sqrt2}(1,1)^T$. $\lambda=-1$: $\begin{pmatrix}2&2\\2&2\end{pmatrix}q=0\Rightarrow q_2=\frac1{\sqrt2}(1,-1)^T$. <span class="why">Why: symmetric $A$ has orthogonal eigenvectors, so $Q$ is orthogonal and $Q^{-1}=Q^T$.</span></li>
<li>$Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $\quad A=Q\begin{pmatrix}3&0\\0&-1\end{pmatrix}Q^T$.</li>
<li><b>(b) SVD.</b> $A^TA=\begin{pmatrix}5&4\\4&5\end{pmatrix}$, eigenvalues $9,1$ ($(5-\lambda)^2-16=0$), so $\sigma_1=3,\ \sigma_2=1$, $\Sigma=\operatorname{diag}(3,1)$. Eigenvectors of $A^TA$: $v_1=\frac1{\sqrt2}(1,1)^T$, $v_2=\frac1{\sqrt2}(1,-1)^T$, i.e. $V=Q$.</li>
<li>$u_1=\frac13Av_1=\frac1{3\sqrt2}(3,3)^T=\frac1{\sqrt2}(1,1)^T=v_1$; $\ u_2=\frac11Av_2=\frac1{\sqrt2}(-1,1)^T=-v_2$. So $U=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$ and $A=U\Sigma V^T$. Check: $3u_1v_1^T+u_2v_2^T=\frac32\begin{pmatrix}1&1\\1&1\end{pmatrix}+\frac12\begin{pmatrix}-1&1\\1&-1\end{pmatrix}=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ &#10003;.</li>
<li><b>(c) Relation.</b> For symmetric $A$: $A^TA=A^2$, so its eigenvalues are $\lambda_i^2$ and $\sigma_i=|\lambda_i|$; the right singular vectors are the eigenvectors of $A$. Since $Av_i=\lambda_iv_i$, $u_i=Av_i/\sigma_i=\operatorname{sign}(\lambda_i)v_i$: $u_i=v_i$ when $\lambda_i>0$ and $u_i=-v_i$ when $\lambda_i<0$. EVD and SVD coincide exactly when all eigenvalues are $\ge0$ (positive semi-definite); otherwise they differ by sign flips of the columns of $U$ (singular values are never negative, eigenvalues can be).</li>
</ol>`,
  ans: R`(a) $A=Q\operatorname{diag}(3,-1)Q^T$, $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. (b) $\Sigma=\operatorname{diag}(3,1)$, $V=Q$, $U=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$. (c) $\sigma_i=|\lambda_i|$, $v_i=q_i$, $u_i=\operatorname{sign}(\lambda_i)\,v_i$.`,
  provided: R`EVD $A=Q\operatorname{diag}(3,-1)Q^T$, $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. SVD: $\Sigma=\operatorname{diag}(3,1)=\operatorname{diag}(|\lambda_i|)$, $V=Q$, $U=\frac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$.`,
  agree: 'ok',
  note: R`Alternative valid SVD: $u_2=+v_2$ is NOT allowed here with $v_2$ unchanged (it would not reproduce $A$); you would need $v_2\to-v_2$ instead. Pairs $(u_i,v_i)$ flip together or not at all.`,
  marksLost: R`Writing $\Sigma=\operatorname{diag}(3,-1)$ (singular values cannot be negative), or taking $U=V$ and getting a wrong reconstruction.`
},
{
  id: 'CPS1-32',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Topic 6 (Eigen Decomposition), Problem CPS1-32, pp.49-50',
  aliases: [],
  session: 5,
  marks: 4,
  level: 'medium',
  type: 'sym-diag-power',
  q: R`The "data matrix" $A=\begin{pmatrix}1&2&0\\2&4&0\\0&0&5\end{pmatrix}$.<ol type="a"><li>Compute $P$ and $D$ with $A=PDP^{-1}$, choosing $P$ orthogonal ($P^{-1}=P^T$). [2.5 M]</li><li>Read off the rank of $A$ from the eigenvalues. [0.5 M]</li><li>Show that $A^n=5^{n-1}A$ for every $n\ge1$ and write down $A^{10}$. [1 M]</li></ol>`,
  hints: [
    R`$A$ is block diagonal: a $2\times2$ block $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ and the entry $5$. Find the eigenvalues of the block (trace 5, det 0).`,
    R`Eigenvalues $0,5,5$. For $\lambda=0$ solve $x+2y=0$; for $\lambda=5$ you get two independent, orthogonal eigenvectors.`,
    R`$A^n=PD^nP^T$ and $D^n=5^{n-1}D$ (since $0^n=0$, $5^n=5\cdot5^{n-1}$), so $A^n=5^{n-1}A$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a) Eigenvalues.</b> $\det(A-\lambda I)=(5-\lambda)\big[(1-\lambda)(4-\lambda)-4\big]=(5-\lambda)(\lambda^2-5\lambda)=-\lambda(\lambda-5)^2$, so $\lambda=0$ (am 1) and $\lambda=5$ (am 2).</li>
<li><b>$\lambda=0$.</b> $Av=0$: $x+2y=0$, $z=0$, so $v=(2,-1,0)^T$, normalised $p_1=\frac1{\sqrt5}(2,-1,0)^T$.</li>
<li><b>$\lambda=5$.</b> $(A-5I)v=\begin{pmatrix}-4&2&0\\2&-1&0\\0&0&0\end{pmatrix}v=0\Rightarrow y=2x$, $z$ free. Two independent eigenvectors: $(1,2,0)^T$ and $(0,0,1)^T$, which are already orthogonal. $p_2=\frac1{\sqrt5}(1,2,0)^T$, $p_3=(0,0,1)^T$. <span class="why">Why: for a repeated eigenvalue of a symmetric matrix the eigenspace has dimension equal to the multiplicity (gm $=$ am $=2$), and we pick an orthonormal basis of it. $p_1\perp p_2,p_3$ automatically (different eigenvalues).</span></li>
<li>$P=\begin{pmatrix}\frac2{\sqrt5}&\frac1{\sqrt5}&0\\-\frac1{\sqrt5}&\frac2{\sqrt5}&0\\0&0&1\end{pmatrix}$, $D=\operatorname{diag}(0,5,5)$, $A=PDP^T$.</li>
<li><b>(b) Rank.</b> Rank $=$ number of non-zero eigenvalues (counted with multiplicity, for a symmetric/diagonalisable matrix) $=2$.</li>
<li><b>(c) Powers.</b> $A^n=PD^nP^T$ with $D^n=\operatorname{diag}(0,5^n,5^n)=5^{n-1}\operatorname{diag}(0,5,5)=5^{n-1}D$ for $n\ge1$. Hence $A^n=P(5^{n-1}D)P^T=5^{n-1}A$. Check $n=2$: $A^2=5A$ (e.g. entry $(1,1)$: $1+4=5=5\cdot1$) &#10003;.</li>
<li>$A^{10}=5^9A=1\,953\,125\,A=\begin{pmatrix}1953125&3906250&0\\3906250&7812500&0\\0&0&9765625\end{pmatrix}$.</li>
</ol>`,
  ans: R`(a) $\lambda=0,5,5$; $P=[p_1\,p_2\,p_3]$ with $p_1=\frac1{\sqrt5}(2,-1,0)^T$, $p_2=\frac1{\sqrt5}(1,2,0)^T$, $p_3=(0,0,1)^T$; $D=\operatorname{diag}(0,5,5)$. (b) rank $2$. (c) $A^n=5^{n-1}A$; $A^{10}=1\,953\,125\,A$.`,
  provided: R`$\lambda=0,5,5$; $p_1=\frac1{\sqrt5}(2,-1,0)^T$, $p_2=\frac1{\sqrt5}(1,2,0)^T$, $p_3=(0,0,1)^T$; $D=\operatorname{diag}(0,5,5)$; rank 2; $A^n=5^{n-1}A$, $A^{10}=5^9A=1\,953\,125\,A$.`,
  agree: 'ok',
  note: R`Any orthonormal basis of the $\lambda=5$ eigenspace is acceptable, so $P$ is not unique.`,
  marksLost: R`Choosing two non-orthogonal eigenvectors for $\lambda=5$ when an orthogonal $P$ was asked, or stating rank 3 (counting the repeated eigenvalue 5 but missing the zero).`
},
{
  id: 'CPS1-36',
  topic: 'eig',
  kind: 'course',
  src: 'MFML_Combined_Practice_Set_1.pdf, Topic 7 (SVD & Singular Values), Problem CPS1-36, pp.55-56',
  aliases: [],
  session: 5,
  marks: 3.5,
  level: 'medium',
  type: 'svd-norms',
  q: R`Let $A=\begin{pmatrix}1&1&2\\1&1&-2\end{pmatrix}$.<ol type="a"><li>Compute $AA^T$ and its eigenvalues; hence find the singular values of $A$. [1.5 M]</li><li>State the rank of $A$, the spectral norm $\|A\|_2$ and the Frobenius norm $\|A\|_F$; check that $\|A\|_F^2=\sigma_1^2+\sigma_2^2$. [1 M]</li><li>Find the first left singular vector $u_1$ and, using $v_1=\frac1{\sigma_1}A^Tu_1$, the first right singular vector $v_1$. [1 M]</li></ol>`,
  hints: [
    R`$A$ is $2\times3$, so use the $2\times2$ matrix $AA^T$.`,
    R`$AA^T=\begin{pmatrix}6&-2\\-2&6\end{pmatrix}$; eigenvalues $6\pm2=8,4$.`,
    R`$u_1$ is the eigenvector for the largest eigenvalue $8$; then $v_1=\frac1{\sigma_1}A^Tu_1$. $\|A\|_2=\sigma_1$ and $\|A\|_F^2=\sum a_{ij}^2$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> $AA^T=\begin{pmatrix}1+1+4&1+1-4\\1+1-4&1+1+4\end{pmatrix}=\begin{pmatrix}6&-2\\-2&6\end{pmatrix}$. $\det(AA^T-\lambda I)=(6-\lambda)^2-4=0\Rightarrow\lambda=8,4$. Singular values $\sigma_1=\sqrt8=2\sqrt2,\ \sigma_2=\sqrt4=2$. <span class="why">Why: $\sigma_i^2$ are the eigenvalues of $AA^T$ (same non-zero eigenvalues as $A^TA$).</span></li>
<li><b>(b) Rank</b> $=$ number of non-zero singular values $=2$. $\|A\|_2=\sigma_1=2\sqrt2$. $\|A\|_F^2=1+1+4+1+1+4=12$, so $\|A\|_F=\sqrt{12}=2\sqrt3$. Check: $\sigma_1^2+\sigma_2^2=8+4=12$ &#10003;.</li>
<li><b>(c)</b> $\lambda=8$: $(AA^T-8I)u=\begin{pmatrix}-2&-2\\-2&-2\end{pmatrix}u=0\Rightarrow u_1=\frac1{\sqrt2}(1,-1)^T$.</li>
<li>$A^Tu_1=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&1\\2&-2\end{pmatrix}\begin{pmatrix}1\\-1\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}0\\0\\4\end{pmatrix}$, so $v_1=\frac1{2\sqrt2}\cdot\frac4{\sqrt2}(0,0,1)^T=(0,0,1)^T$. Check: $Av_1=(2,-2)^T=2\sqrt2\cdot\frac1{\sqrt2}(1,-1)^T=\sigma_1u_1$ &#10003;.</li>
</ol>`,
  ans: R`(a) $AA^T=\begin{pmatrix}6&-2\\-2&6\end{pmatrix}$, eigenvalues $8,4$; $\sigma_1=2\sqrt2,\ \sigma_2=2$. (b) rank $2$, $\|A\|_2=2\sqrt2$, $\|A\|_F=2\sqrt3$ ($8+4=12$). (c) $u_1=\frac1{\sqrt2}(1,-1)^T$, $v_1=(0,0,1)^T$.`,
  provided: R`(a) $AA^T=\begin{pmatrix}6&-2\\-2&6\end{pmatrix}$, $\lambda=8,4$, $\sigma=2\sqrt2,2$. (b) rank 2, $\|A\|_2=2\sqrt2$, $\|A\|_F=2\sqrt3$. (c) $u_1=\frac1{\sqrt2}(1,-1)^T$, $v_1=(0,0,1)^T$.`,
  agree: 'ok',
  note: R`Marks printed as [1.5], [1], [1] (total 3.5). Sign of $(u_1,v_1)$ may be flipped together.`,
  marksLost: R`Forgetting the square root (giving $\|A\|_2=8$), or computing $\|A\|_F$ as $\sigma_1$ only instead of $\sqrt{\sigma_1^2+\sigma_2^2}$.`
},
{
  id: 'W2-4',
  topic: 'eig',
  kind: 'course',
  src: 'WEBINAR2.pdf, Problem 4 (WE-5-1), pp.22-31',
  aliases: [],
  session: 5,
  marks: null,
  level: 'exam',
  type: 'svd-full',
  q: R`Find the singular value decomposition $A=U_{3\times3}\Sigma_{3\times2}V^T_{2\times2}$ of $A=\begin{pmatrix}-3&1\\6&-2\\6&-2\end{pmatrix}$.`,
  hints: [
    R`Compute $A^TA$ ($2\times2$). Its eigenvalues are $\sigma_i^2$; the matrix has rank 1 (columns are proportional), so expect one zero eigenvalue.`,
    R`$A^TA=\begin{pmatrix}81&-27\\-27&9\end{pmatrix}$, $\lambda^2-90\lambda=0$, $\lambda=90,0$. $v_1=\frac1{\sqrt{10}}(-3,1)^T$, $v_2=\frac1{\sqrt{10}}(1,3)^T$.`,
    R`$u_1=\frac1{\sigma_1}Av_1=\frac13(1,-2,-2)^T$. For $u_2,u_3$ (as $\sigma_2=0$) find two orthonormal vectors orthogonal to $u_1$ (Gram-Schmidt).`
  ],
  sol: R`<ol class="steps">
<li><b>$A^TA$.</b> $A^TA=\begin{pmatrix}9+36+36&-3-12-12\\-3-12-12&1+4+4\end{pmatrix}=\begin{pmatrix}81&-27\\-27&9\end{pmatrix}$.</li>
<li><b>Eigenvalues.</b> $\lambda^2-(\operatorname{tr})\lambda+\det=\lambda^2-90\lambda+(729-729)=\lambda^2-90\lambda=0\Rightarrow\lambda_1=90,\ \lambda_2=0$. So $\sigma_1=\sqrt{90}=3\sqrt{10}$, $\sigma_2=0$ and $\Sigma=\begin{pmatrix}\sqrt{90}&0\\0&0\\0&0\end{pmatrix}$ ($3\times2$).</li>
<li><b>Right singular vectors.</b> $\lambda=90$: $\begin{pmatrix}-9&-27\\-27&-81\end{pmatrix}v=0\Rightarrow x=-3y$, $v_1=\frac1{\sqrt{10}}(-3,1)^T$. $\lambda=0$: $81x-27y=0\Rightarrow y=3x$, $v_2=\frac1{\sqrt{10}}(1,3)^T$. So $V^T=\begin{pmatrix}-\frac3{\sqrt{10}}&\frac1{\sqrt{10}}\\\frac1{\sqrt{10}}&\frac3{\sqrt{10}}\end{pmatrix}$ (rows $v_1^T,v_2^T$).</li>
<li><b>$u_1$.</b> $\sigma_1u_1=Av_1=\frac1{\sqrt{10}}\begin{pmatrix}9+1\\-18-2\\-18-2\end{pmatrix}=\frac1{\sqrt{10}}\begin{pmatrix}10\\-20\\-20\end{pmatrix}$, so $u_1=\dfrac{1}{\sqrt{90}\sqrt{10}}(10,-20,-20)^T=\dfrac{(10,-20,-20)^T}{\sqrt{900}}=\left(\tfrac13,-\tfrac23,-\tfrac23\right)^T$.</li>
<li><b>Complete $U$ (since $\sigma_2=0$, $u_2=Av_2/\sigma_2$ is not available).</b> Need $w\perp u_1$: $10x-20y-20z=0\iff x=2y+2z$. Spanning vectors $w_1=(2,1,0)^T$, $w_2=(2,0,1)^T$. Gram-Schmidt: $u_2=\frac1{\sqrt5}(2,1,0)^T$; $\ w_2-\frac{\langle w_2,w_1\rangle}{\langle w_1,w_1\rangle}w_1=(2,0,1)-\frac45(2,1,0)=\frac15(2,-4,5)$, so $u_3=\frac1{\sqrt{45}}(2,-4,5)^T$. <span class="why">Why: $U$ must be $3\times3$ orthogonal; the extra two columns span the orthogonal complement of $u_1$.</span> Check $u_1\cdot u_3\propto2+8-10=0$ &#10003;.</li>
<li><b>Result.</b> $$U=\begin{pmatrix}\frac13&\frac2{\sqrt5}&\frac2{\sqrt{45}}\\-\frac23&\frac1{\sqrt5}&-\frac4{\sqrt{45}}\\-\frac23&0&\frac5{\sqrt{45}}\end{pmatrix},\quad\Sigma=\begin{pmatrix}\sqrt{90}&0\\0&0\\0&0\end{pmatrix},\quad V^T=\begin{pmatrix}-\frac3{\sqrt{10}}&\frac1{\sqrt{10}}\\\frac1{\sqrt{10}}&\frac3{\sqrt{10}}\end{pmatrix}.$$ Check: $\sigma_1u_1v_1^T=\sqrt{90}\cdot\frac13\cdot\frac1{\sqrt{10}}\begin{pmatrix}1\\-2\\-2\end{pmatrix}(-3,1)=\begin{pmatrix}-3&1\\6&-2\\6&-2\end{pmatrix}=A$ &#10003;.</li>
</ol>`,
  ans: R`$\sigma_1=\sqrt{90},\sigma_2=0$; $U=\begin{pmatrix}\frac13&\frac2{\sqrt5}&\frac2{\sqrt{45}}\\-\frac23&\frac1{\sqrt5}&-\frac4{\sqrt{45}}\\-\frac23&0&\frac5{\sqrt{45}}\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt{90}&0\\0&0\\0&0\end{pmatrix}$, $V^T=\begin{pmatrix}-\frac3{\sqrt{10}}&\frac1{\sqrt{10}}\\\frac1{\sqrt{10}}&\frac3{\sqrt{10}}\end{pmatrix}$.`,
  provided: R`$U=\begin{pmatrix}\frac{10}{\sqrt{900}}&\frac2{\sqrt5}&\frac2{\sqrt{45}}\\-\frac{20}{\sqrt{900}}&\frac1{\sqrt5}&-\frac4{\sqrt{45}}\\-\frac{20}{\sqrt{900}}&0&\frac5{\sqrt{45}}\end{pmatrix}$, $\Sigma=\begin{pmatrix}\sqrt{90}&0\\0&0\\0&0\end{pmatrix}$, $V^T=\begin{pmatrix}-\frac3{\sqrt{10}}&\frac1{\sqrt{10}}\\\frac1{\sqrt{10}}&\frac3{\sqrt{10}}\end{pmatrix}$.`,
  agree: 'ok',
  note: R`Sign inconsistency in the webinar slides: on p.28 the computation uses $v=(3,-1)/\sqrt{10}$ (opposite sign to the $V$ printed) and gets $u_1=(-10,20,20)/\sqrt{900}$, but the final $U$ on p.31 has first column $(10,-20,-20)/\sqrt{900}=(\tfrac13,-\tfrac23,-\tfrac23)$, which is consistent with $v_1=(-3,1)/\sqrt{10}$. The p.31 final answer is the correct one (it reproduces $A$); this solution follows it. Also $10/\sqrt{900}=\tfrac13$. $v_2$ is shown on the slide as $(\tfrac13,1)$, i.e. proportional to $(1,3)$.`,
  marksLost: R`Pairing the wrong signs of $u_1$ and $v_1$ (they must flip together), trying $u_2=Av_2/\sigma_2$ with $\sigma_2=0$, and not completing $U$ to a $3\times3$ orthogonal matrix.`
},
{
  id: 'W2-6',
  topic: 'eig',
  kind: 'course',
  src: 'WEBINAR2.pdf, Problem 6 (WE-5-2), pp.37-38',
  aliases: [],
  session: 5,
  marks: null,
  level: 'medium',
  type: 'svd-missing-entries',
  q: R`The matrix $A=\begin{pmatrix}3&2&2\\2&3&-2\end{pmatrix}$ has an SVD $A=U\Sigma V^T$ in which some entries are missing:
$$A=\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}\\\frac1{\sqrt2}&e_{22}\end{pmatrix}\begin{pmatrix}5&0&0\\0&\lambda_2&\gamma_2\end{pmatrix}\begin{pmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}&0\\\frac1{3\sqrt2}&-\frac1{3\sqrt2}&\frac{2\sqrt2}3\\-\frac23&\frac23&\frac13\end{pmatrix}.$$<ol type="a"><li>Find $e_{22}$.</li><li>Find $\lambda_2$.</li></ol>`,
  hints: [
    R`$U$ is an orthogonal matrix, so its two columns are orthonormal.`,
    R`(a) Set the dot product of the two columns of $U$ to $0$: $\frac12+\frac1{\sqrt2}e_{22}=0$.`,
    R`(b) $\Sigma$ is diagonal, so $\gamma_2=0$. Compare an entry of $U\Sigma V^T$ with $A$ (e.g. the $(1,1)$ entry), or use $AA^T$.`
  ],
  sol: R`<ol class="steps">
<li><b>(a)</b> The columns of $U$ are orthonormal: $u_1\cdot u_2=\frac1{\sqrt2}\cdot\frac1{\sqrt2}+\frac1{\sqrt2}e_{22}=\frac12+\frac{e_{22}}{\sqrt2}=0\Rightarrow e_{22}=-\frac1{\sqrt2}$. <span class="why">Why: $U$ is orthogonal; the unit-length condition only gives $e_{22}=\pm\frac1{\sqrt2}$, orthogonality fixes the minus sign. Then $u_2=\frac1{\sqrt2}(1,-1)^T$.</span></li>
<li><b>(b)</b> $\Sigma$ is a "diagonal" $2\times3$ matrix, so its only non-zero entries are $\Sigma_{11}=5$ and $\Sigma_{22}=\lambda_2$; hence $\gamma_2=0$.</li>
<li>Compare entry $(1,1)$ of $U\Sigma V^T=\sigma_1u_1v_1^T+\lambda_2u_2v_2^T$ with $A_{11}=3$: $\ \frac1{\sqrt2}\cdot5\cdot\frac1{\sqrt2}+\frac1{\sqrt2}\cdot\lambda_2\cdot\frac1{3\sqrt2}=\frac52+\frac{\lambda_2}6=3\Rightarrow\lambda_2=3$.</li>
<li><b>Check by $AA^T$.</b> $AA^T=\begin{pmatrix}17&8\\8&17\end{pmatrix}$ has eigenvalues $25,9$, so the singular values are $5$ and $3$, i.e. $\lambda_2=3$ &#10003;. Full reconstruction: $\frac52\begin{pmatrix}1&1&0\\1&1&0\end{pmatrix}+3\cdot\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}\left(\frac1{3\sqrt2},-\frac1{3\sqrt2},\frac{2\sqrt2}3\right)=\begin{pmatrix}\frac52+\frac12&\frac52-\frac12&2\\\frac52-\frac12&\frac52+\frac12&-2\end{pmatrix}=\begin{pmatrix}3&2&2\\2&3&-2\end{pmatrix}$ &#10003;.</li>
</ol>`,
  ans: R`(a) $e_{22}=-\dfrac1{\sqrt2}$. (b) $\lambda_2=3$ (and $\gamma_2=0$); the singular values are $5$ and $3$.`,
  provided: R`(a) $e_{22}=-\frac1{\sqrt2}$. (b) $\lambda_2=3$ (from entry $(1,1)$: $\frac52+\frac{\lambda_2}6=3$).`,
  agree: 'ok',
  note: R`The slide's solution compares entry $(1,1)$ without mentioning $\gamma_2$; strictly the $(1,1)$ entry also contains a term $\gamma_2\cdot(-\frac23)$, which vanishes because $\Sigma$ is diagonal ($\gamma_2=0$). I also confirmed the reading of the $V^T$ entries (placement of $\frac1{3\sqrt2}$): its three rows are orthonormal and the reconstruction gives exactly $A$. (Inventory flagged this layout as unsure because the text layer was flattened.)`,
  marksLost: R`Choosing $e_{22}=+\frac1{\sqrt2}$ (using only unit length), or forgetting that $\gamma_2$ must be $0$ before solving for $\lambda_2$.`
},
{
  id: 'W2-7',
  topic: 'eig',
  kind: 'course',
  src: 'WEBINAR2.pdf, Problem 7 (WE-5-3), pp.39-43',
  aliases: [],
  session: 5,
  marks: null,
  level: 'medium',
  type: 'svd-left-right',
  q: R`For $A=\begin{pmatrix}2&1\\1&0\\0&1\end{pmatrix}$:<ol type="a"><li>find the left singular vectors;</li><li>find the right singular vectors;</li><li>find $\Sigma$ and the spectral norm of $A$.</li></ol>`,
  hints: [
    R`Left singular vectors are eigenvectors of $AA^T$ ($3\times3$); the eigenvalues are $\sigma_i^2$.`,
    R`$AA^T=\begin{pmatrix}5&2&1\\2&1&0\\1&0&1\end{pmatrix}$ has eigenvalues $6,1,0$ with eigenvectors $(5,2,1)^T$, $(0,-1,2)^T$, $(-1,2,1)^T$.`,
    R`Right singular vectors: $v_i=\frac1{\sigma_i}A^Tu_i$ for $i=1,2$. Spectral norm $=\sigma_1$.`
  ],
  sol: R`<ol class="steps">
<li><b>$AA^T$.</b> $AA^T=\begin{pmatrix}2&1\\1&0\\0&1\end{pmatrix}\begin{pmatrix}2&1&0\\1&0&1\end{pmatrix}=\begin{pmatrix}5&2&1\\2&1&0\\1&0&1\end{pmatrix}$. Characteristic polynomial: trace $=7$, sum of principal $2\times2$ minors $=(5-4)+(5-1)+(1-0)=6$, det $=0$, so $\lambda^3-7\lambda^2+6\lambda=\lambda(\lambda-1)(\lambda-6)$ and $\lambda=6,1,0$. Hence $\sigma_1=\sqrt6,\ \sigma_2=1,\ \sigma_3=0$ (rank 2).</li>
<li><b>(a) Left singular vectors (eigenvectors of $AA^T$).</b> $\lambda=6$: $(5,2,1)^T$, since $AA^T(5,2,1)^T=(30,12,6)^T=6(5,2,1)^T$. $\lambda=1$: $(0,-1,2)^T$ (equivalently $(0,-\frac12,1)^T$), since $AA^T(0,-1,2)^T=(0,-1,2)^T$. $\lambda=0$: $(-1,2,1)^T$, since $AA^T(-1,2,1)^T=(0,0,0)^T$. Normalising: $$u_1=\tfrac1{\sqrt{30}}(5,2,1)^T,\quad u_2=\tfrac1{\sqrt5}(0,-1,2)^T,\quad u_3=\tfrac1{\sqrt6}(-1,2,1)^T.$$ <span class="why">Why: $AA^T$ is symmetric so these eigenvectors are mutually orthogonal (check $u_1\cdot u_3\propto-5+4+1=0$).</span></li>
<li><b>(b) Right singular vectors</b> from $\sigma_iv_i=A^Tu_i$: $A^Tu_1=\frac1{\sqrt{30}}\begin{pmatrix}2&1&0\\1&0&1\end{pmatrix}\begin{pmatrix}5\\2\\1\end{pmatrix}=\frac1{\sqrt{30}}\begin{pmatrix}12\\6\end{pmatrix}$, so $v_1=\frac1{\sqrt6}\cdot\frac{6}{\sqrt{30}}(2,1)^T=\frac1{\sqrt5}(2,1)^T$. $A^Tu_2=\frac1{\sqrt5}\begin{pmatrix}-1\\2\end{pmatrix}$ and $\sigma_2=1$, so $v_2=\frac1{\sqrt5}(-1,2)^T$. (Orthogonal: $-2+2=0$ &#10003;.)</li>
<li><b>(c) $\Sigma$ and norm.</b> $\Sigma=\begin{pmatrix}\sqrt6&0\\0&1\\0&0\end{pmatrix}$ ($3\times2$). Spectral norm $\|A\|_2=\sigma_{\max}=\sqrt6\approx2.449$. <span class="why">Why: slide theorem, the spectral norm equals the largest singular value.</span></li>
<li><b>Check.</b> $Av_1=\frac1{\sqrt5}(5,2,1)^T=\sqrt6\,u_1$ &#10003;; $\sigma_1^2+\sigma_2^2=7=\|A\|_F^2=4+1+1+1$ &#10003;.</li>
</ol>
<div class="final">$A=U\Sigma V^T$ with $U=[u_1\,u_2\,u_3]$, $V=[v_1\,v_2]$.</div>`,
  ans: R`$u_1=\frac1{\sqrt{30}}(5,2,1)^T$, $u_2=\frac1{\sqrt5}(0,-1,2)^T$, $u_3=\frac1{\sqrt6}(-1,2,1)^T$; $v_1=\frac1{\sqrt5}(2,1)^T$, $v_2=\frac1{\sqrt5}(-1,2)^T$; $\Sigma=\begin{pmatrix}\sqrt6&0\\0&1\\0&0\end{pmatrix}$, $\|A\|_2=\sqrt6$.`,
  provided: R`Eigenvalues of $AA^T$: $6,1,0$; $\Sigma=\begin{pmatrix}\sqrt6&0\\0&1\\0&0\end{pmatrix}$; $v_1=(\frac2{\sqrt5},\frac1{\sqrt5})$, $v_2=(-\frac1{\sqrt5},\frac2{\sqrt5})$. Spectral norm $\sqrt6$ (the slide gives parts a and b; (c) follows from $\Sigma$).`,
  agree: 'ok',
  note: R`The slides have no printed solution line for part (c); the spectral norm is read off from $\Sigma$. The slide writes $u_2'=(0,-\frac12,1)^T$ (norm $\frac{\sqrt5}2$), which is the same direction as $(0,-1,2)^T$.`,
  marksLost: R`Writing $\Sigma$ as $2\times2$ instead of $3\times2$, and not normalising eigenvectors; also giving the spectral norm as $6$ instead of $\sqrt6$.`
},
]);
})();
