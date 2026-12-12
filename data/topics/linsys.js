(function(){
const R = String.raw;
MFML.addTopic({
id:'linsys',
title:'Systems of linear equations',
sessions:'Session 1 (handout M1; MML §2.1–2.3) – rank and null space reappear in session 2',
slides:'L1 slides p.8–12 (0/1/∞ solutions), p.28–37 (Ax=b, general solution), p.38–57 (Gaussian elimination, REF/RREF), p.58–62 (inverse)',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>Each equation is a constraint (a line in 2-D, a plane in 3-D). Solving the system means finding the points that satisfy <b>all</b> constraints at once. Three things can happen: the constraints cross at <b>one point</b> (unique solution), they are <b>inconsistent</b> (parallel lines – no solution), or they <b>overlap</b> (a whole line/plane of solutions – infinitely many).</p>
<p><b>Gaussian elimination</b> is just a systematic way to combine equations (never changing the solution set) until the answer can be read off.</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Linear regression: fitting a line to many points is an <i>over-determined</i> system with no exact solution (L1 p.8); least squares gives the best approximate one.</li>
<li>Inverting matrices, finding null spaces and ranks (eigenvectors are null-space problems: $(A-\lambda I)x=0$) all use row reduction.</li>
<li>The parametric question “for which values of $a$ is there a unique / no / infinitely many solutions?” is a classic exam question (practice paper Q2).</li></ul></div>`,

essentials: R`
<h3>1. Matrix form and solution types <span class="small">(L1 p.8, p.28–37)</span></h3>
<div class="def">A system of $m$ equations in $n$ unknowns is $Ax=b$, $A\in\mathbb R^{m\times n}$. It has <b>0, 1 or infinitely many</b> solutions. <b>General solution</b> = one <b>particular solution</b> of $Ax=b$ + the <b>general solution of $Ax=0$</b> (L1 p.37).</div>
<div class="thm"><b class="h">Rank criteria</b> <span class="small">(rank is formally treated in session 2; use it freely)</span>. Let $r=\operatorname{rank}(A)$ and $[A\,|\,b]$ the augmented matrix.
<ul><li><b>Consistent</b> $\iff r=\operatorname{rank}[A|b]$ (equivalently, no row of the form $[0\ \cdots\ 0\,|\,c]$ with $c\ne0$).</li>
<li>Consistent and $r=n$ ⇒ <b>unique</b> solution. Consistent and $r<n$ ⇒ <b>infinitely many</b>, with $n-r$ free variables.</li></ul></div>

<h3>2. Elementary row operations and echelon forms <span class="small">(L1 p.39–40, p.50–53)</span></h3>
<div class="def"><b class="h">Allowed operations</b> (they do not change the solution set): swap two rows; multiply a row by a <b>non-zero</b> number; add a multiple of one row to another.<br>
<b>Row-echelon form (REF):</b> zero rows at the bottom; each pivot (first non-zero entry of a row) lies strictly to the right of the pivot above. Pivot columns ↔ <b>basic variables</b>; the others ↔ <b>free variables</b>.<br>
<b>Reduced REF (RREF):</b> every pivot $=1$ and is the only non-zero entry in its column.</div>
<div class="warn"><b>Parameter rule:</b> never divide by an expression that might be $0$. If the pivot contains $a$, split into the cases $a=0$ and $a\ne0$ (and similarly for $\lambda,\mu$).</div>

<h3>3. Particular + general solution from an RREF <span class="small">(L1 p.30–37, p.51–57)</span></h3>
<div class="def"><ol>
<li>Reduce $[A|b]$ to RREF.</li>
<li><b>Particular solution:</b> set all free variables to $0$; the basic variables are the entries of the last column.</li>
<li><b>Null space of $A$:</b> for each free variable, set it to $1$ (others $0$) and solve for the basic variables; each gives a basis vector of $\{x:Ax=0\}$.</li>
<li>General solution $x=x_p+\sum_{\text{free}}t_k\,n_k$.</li></ol></div>

<h3>4. Inverse <span class="small">(L1 p.22–25, 58–62)</span></h3>
<div class="def">$A$ ($n\times n$) is invertible iff $\det A\ne0$ iff RREF$(A)=I$. Compute by row-reducing $[A\,|\,I_n]\to[I_n\,|\,A^{-1}]$. $2\times2$: $A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Rules: $(AB)^{-1}=B^{-1}A^{-1}$, $(AB)^T=B^TA^T$, $(A+B)^{-1}\ne A^{-1}+B^{-1}$.</div>
`,

types:[
{name:'A. Solve a system by Gaussian / Gauss–Jordan elimination',
 recognise:'“Solve the system”, “reduce the augmented matrix to REF/RREF”.',
 steps:R`<ol class="steps"><li>Write the augmented matrix $[A|b]$.</li><li>Eliminate below each pivot (forward), then (for RREF) above each pivot and scale pivots to 1. Write each operation next to the row ($R_2\to R_2-2R_1$). <span class="why">Why: the marks are for visible, valid operations.</span></li><li>Read the solution; <b>substitute back into the original equations</b> as a check.</li></ol>`,
 pitfall:'Arithmetic slip in a row operation; forgetting to apply an operation to the right-hand side.'},
{name:'B. Classify: no / unique / infinitely many solutions',
 recognise:'“Does the system have a solution? Is it unique?”',
 steps:R`<ol class="steps"><li>Reduce to REF.</li><li>A row $[0\ 0\ 0\,|\,c]$ with $c\ne0$ ⇒ <b>no solution</b>.</li><li>Otherwise count pivots $r$: $r=n$ ⇒ unique; $r<n$ ⇒ infinitely many with $n-r$ free variables.</li></ol>`},
{name:'C. Parametric systems ($\\lambda,\\mu,a,b,k$) – practice paper Q2',
 recognise:'“For which values of $\\lambda,\\mu$ does the system have (i) a unique solution, (ii) none, (iii) infinitely many?”',
 steps:R`<ol class="steps"><li>Reduce $[A|b]$ <b>symbolically</b> to REF; the parameters end up in the last row(s), e.g. $[0\ 0\ \lambda-2\,|\,\mu-5]$.</li><li>Case analysis on the last row: coefficient $\ne0$ ⇒ unique (the right-hand side is irrelevant); coefficient $=0$ and RHS $\ne0$ ⇒ none; both $=0$ ⇒ infinitely many.</li><li>In the infinite case write the general solution and state $\operatorname{rank}(A)$.</li></ol>`,
 pitfall:'Saying the RHS ($\\mu$) matters when the coefficient is non-zero; dividing by a parameter.'},
{name:'D. General solution of $Ax=b$ (particular + null space)',
 recognise:'“Find the general solution”, “write in the form $x_p+t\\,n$”.',
 steps:R`<ol class="steps"><li>RREF; identify basic and free variables.</li><li>$x_p$: free variables $=0$.</li><li>Null-space basis: one vector per free variable.</li><li>$x=x_p+t_1n_1+\dots$ Verify $Ax_p=b$ and $An_k=0$.</li></ol>`},
{name:'E. Homogeneous system $Ax=0$ / null space',
 recognise:'“Find a basis of the null space”, “non-trivial solution?”',
 steps:R`<ol class="steps"><li>RREF of $A$ (no right-hand side needed).</li><li>One basis vector per free variable; $\dim\operatorname{null}A=n-\operatorname{rank}A$.</li><li>Non-trivial solutions exist iff $r<n$ iff (square case) $\det A=0$.</li></ol>`},
{name:'F. Inverse by $[A|I]\\to[I|A^{-1}]$',
 recognise:'“Find $A^{-1}$ using Gauss–Jordan.”',
 steps:R`<ol class="steps"><li>Form $[A|I_n]$; row-reduce so the left block becomes $I_n$ (use only valid operations, apply to the whole row).</li><li>Right block $=A^{-1}$. Check $AA^{-1}=I$ on one row.</li><li>If a zero row appears on the left, $A$ is singular.</li></ol>`},
{name:'G. Consistency condition on the right-hand side',
 recognise:'“For which $b$ is $Ax=b$ solvable?”',
 steps:R`<ol class="steps"><li>Reduce $[A|b]$ with symbolic $b_1,b_2,\dots$.</li><li>Zero rows of the reduced $A$ must have zero RHS: this gives the condition(s) on $b$.</li></ol>`}
],

examples:[
{title:'Example 1 – unique solution', level:'easy', body:R`
<p>$x+y+z=6,\ 2x-y+z=3,\ x+2y-z=2$.</p>
<ol class="steps">
<li>$[A|b]=\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)$. $R_2\to R_2-2R_1$, $R_3\to R_3-R_1$: $\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right)$.</li>
<li>$R_3\to R_3+\tfrac13R_2$: $\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&0&-\tfrac73&-7\end{array}\right)$. Three pivots ⇒ unique solution. <span class="why">Why: rank $=3=n$.</span></li>
<li>Back-substitute: $z=3$; $-3y-3=-9\Rightarrow y=2$; $x+2+3=6\Rightarrow x=1$. Check in equation 2: $2-2+3=3$ ✓.</li></ol>`},
{title:'Example 2 – general solution (infinitely many)', level:'medium', body:R`
<p>$\begin{aligned}x_1+2x_2+x_4&=3\\x_3-x_4&=2\\x_1+2x_2+x_3&=5\end{aligned}$ (4 unknowns).</p>
<ol class="steps">
<li>$R_3\to R_3-R_1$: $x_3-x_4=2$, the same as row 2 ⇒ $R_3\to R_3-R_2$ gives $0=0$. RREF: $\left(\begin{array}{cccc|c}1&2&0&1&3\\0&0&1&-1&2\\0&0&0&0&0\end{array}\right)$. Pivots in columns 1,3; free variables $x_2,x_4$; rank $2<4$.</li>
<li>Particular solution (free $=0$): $x_p=(3,0,2,0)^T$.</li>
<li>Null space: $x_2=1,x_4=0$: $(-2,1,0,0)^T$; $x_2=0,x_4=1$: $x_1=-1,x_3=1$: $(-1,0,1,1)^T$.</li>
<li>General solution $x=(3,0,2,0)^T+s(-2,1,0,0)^T+t(-1,0,1,1)^T$, $s,t\in\mathbb R$.</li></ol>`},
{title:'Example 3 – parametric system (the Q2 pattern)', level:'exam', body:R`
<p>$x+y+z=3,\ x+2y-z=2,\ 2x+3y+\lambda z=\mu$.</p>
<ol class="steps">
<li>$\left(\begin{array}{ccc|c}1&1&1&3\\1&2&-1&2\\2&3&\lambda&\mu\end{array}\right)$. $R_2\to R_2-R_1$: $(0,1,-2\,|\,-1)$; $R_3\to R_3-2R_1$: $(0,1,\lambda-2\,|\,\mu-6)$.</li>
<li>$R_3\to R_3-R_2$: $(0,0,\lambda\,|\,\mu-5)$. Echelon form: $\left(\begin{array}{ccc|c}1&1&1&3\\0&1&-2&-1\\0&0&\lambda&\mu-5\end{array}\right)$.</li>
<li><b>(i) Unique:</b> $\lambda\ne0$ (any $\mu$). <b>(ii) None:</b> $\lambda=0,\ \mu\ne5$ (row $0=\mu-5\ne0$). <b>(iii) Infinitely many:</b> $\lambda=0,\ \mu=5$.</li>
<li>Case (iii): $z=t$, $y=-1+2t$, $x=3-y-z=4-3t$: $x=(4,-1,0)^T+t(-3,2,1)^T$; rank of $A$ is $2$.</li></ol>`},
{title:'Example 4 – inverse by Gauss–Jordan', level:'medium', body:R`
<p>$A=\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}$.</p>
<ol class="steps">
<li>$[A|I]$; $R_3\to R_3-R_1$: $(0,1,-1\,|\,-1,0,1)$; $R_3\to R_3-R_2$: $(0,0,-2\,|\,-1,-1,1)$.</li>
<li>$R_3\to-\tfrac12R_3$: $(0,0,1\,|\,\tfrac12,\tfrac12,-\tfrac12)$. $R_1\to R_1-R_3$: $(1,0,0\,|\,\tfrac12,-\tfrac12,\tfrac12)$; $R_2\to R_2-R_3$: $(0,1,0\,|\,-\tfrac12,\tfrac12,\tfrac12)$.</li>
<li>$A^{-1}=\tfrac12\begin{pmatrix}1&-1&1\\-1&1&1\\1&1&-1\end{pmatrix}$. Check: first row of $A$ times first column of $A^{-1}$: $\tfrac12(1\cdot1+0+1\cdot1)=1$ ✓. $\det A=-2\ne0$ ✓.</li></ol>`},
{title:'Example 5 – consistency condition on $b$', level:'exam', body:R`
<p>$x+2y+z=b_1,\ 2x+4y+3z=b_2,\ 3x+6y+4z=b_3$. For which $b$ is the system solvable?</p>
<ol class="steps">
<li>$R_2\to R_2-2R_1$: $z=b_2-2b_1$. $R_3\to R_3-3R_1$: $z=b_3-3b_1$.</li>
<li>$R_3\to R_3-R_2$: $0=(b_3-3b_1)-(b_2-2b_1)=b_3-b_2-b_1$. Consistent iff $b_3=b_1+b_2$. <span class="why">Why: row 3 of $A$ equals row 1 + row 2, so the same must hold for the right-hand sides.</span></li>
<li>Then rank $=2<3$: infinitely many solutions (free variable $y$).</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. Dividing by a parameter</b> (split into cases instead).</div>
<div class="mistake"><b>2. Saying $\mu$ matters when $\lambda\neq2$</b>-type coefficient is non-zero: the last equation then fixes the last variable whatever the RHS is.</div>
<div class="mistake"><b>3. Row-operation slips</b> – write the operation beside each row and re-check the first non-zero entries.</div>
<div class="mistake"><b>4. Back-substitution sign errors</b> (practice paper: $x=3-2y+z$).</div>
<div class="mistake"><b>5. Missing a free variable</b> / giving a particular solution but not the null-space part.</div>
<div class="mistake"><b>6. Not checking</b> the solution in an original equation.</div>
<div class="mistake"><b>7. $(A+B)^{-1}=A^{-1}+B^{-1}$</b> is false; $(AB)^{-1}=B^{-1}A^{-1}$ (order reverses).</div>
<div class="tip">State at the end: “rank $=\dots$, $n=\dots$, so …”. It shows you know why the answer is unique/none/infinite.</div>`,

revision: R`
<div class="card"><h3>Linear systems – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>Types</td><td>0, 1 or ∞ solutions. No solution ⇔ row $[0..0|c\ne0]$. Unique ⇔ rank $=n$. ∞ ⇔ rank $<n$ (free vars $=n-r$)</td></tr>
<tr><td>Row ops</td><td>swap; scale by non-zero; add multiple of another row</td></tr>
<tr><td>REF / RREF</td><td>staircase pivots / pivots 1 and alone in column</td></tr>
<tr><td>General solution</td><td>$x_p$ (free vars $=0$) + null-space basis (one vector per free variable)</td></tr>
<tr><td>Parameters</td><td>reduce symbolically; case split on last row; never divide by a parameter</td></tr>
<tr><td>Inverse</td><td>$[A|I]\to[I|A^{-1}]$; $2\times2$ formula; exists iff $\det\ne0$</td></tr>
<tr><td>Transposes</td><td>$(AB)^T=B^TA^T$, $(AB)^{-1}=B^{-1}A^{-1}$</td></tr>
</table>
<div class="note"><b>Practice-paper pattern (Q2, 6 M):</b> (a) echelon form [2] (b) values of $\lambda,\mu$ for unique/none/∞ [2] (c) general solution and rank [2].</div></div>`
});
})();
