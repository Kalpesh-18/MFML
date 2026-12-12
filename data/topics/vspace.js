(function(){
const R = String.raw;
MFML.addTopic({
id:'vspace',
title:'Vector spaces, independence, basis, rank',
sessions:'Session 2 (handout M2; MML §2.4–2.6, 2.8)',
slides:'L2 slides p.4–43 (groups p.4–5, vector spaces p.6–9, subspaces p.10–13, independence p.15–30, basis/dimension later in the deck)',
visuals:[],

intuition: R`
<div class="card"><h3>The one-sentence idea</h3>
<p>A <b>vector space</b> is any collection of objects you can <b>add</b> and <b>scale</b> and stay inside the collection (closure). A <b>subspace</b> is a vector space sitting inside another: it must contain $0$ and be closed under addition and scaling – lines or planes through the origin. <b>Linear independence</b> means no vector is redundant. A <b>basis</b> is a smallest set of vectors that builds everything; its size is the <b>dimension</b>. <b>Rank</b> = number of independent columns = dimension of the column space.</p></div>
<div class="card"><h3>Why ML needs it</h3><ul>
<li>Features = coordinates in a vector space; independent features carry independent information (redundant ones inflate dimension).</li>
<li>Rank tells whether $Ax=b$ is solvable and unique (topic 5), and how many principal components are non-trivial (PCA/SVD).</li>
<li>Null space and column space are the two subspaces behind regression and SVD.</li></ul></div>`,

essentials: R`
<h3>1. Definitions <span class="small">(L2 p.4–11)</span></h3>
<div class="def"><b class="h">Vector space</b> $(V,+,\cdot)$: $(V,+)$ is an Abelian group (closure, associativity, zero vector, inverses, commutativity) and scalar multiplication satisfies $\lambda(x+y)=\lambda x+\lambda y$, $(\lambda+\psi)x=\lambda x+\psi x$, $\lambda(\psi x)=(\lambda\psi)x$, $1\cdot x=x$. Examples: $\mathbb R^n$, $\mathbb R^{m\times n}$, polynomials.</div>
<div class="thm"><b class="h">Subspace test (L2 p.11).</b> $U\subseteq V$ is a subspace iff (i) $U\ne\emptyset$ (equivalently $0\in U$), (ii) closed under addition, (iii) closed under scalar multiplication. To <b>disprove</b>: give one counter-example (e.g. $0\notin U$, or $u\in U$ but $-u\notin U$, or $u,v\in U$ but $u+v\notin U$).<br>
Standard subspaces: lines/planes through the origin; the null space $\{x:Ax=0\}$ (because $A0=0$, $A(x+y)=0$, $A(\lambda x)=0$).</div>

<h3>2. Linear independence <span class="small">(L2 p.15–30)</span></h3>
<div class="def">$x_1,\dots,x_k$ are <b>linearly independent</b> if $\sum\lambda_ix_i=0\Rightarrow$ all $\lambda_i=0$; otherwise dependent (some vector is a combination of the others). Any set containing $0$ is dependent.<br>
<b>Test (L2 p.19):</b> put the vectors as <b>columns</b> of a matrix and row-reduce. Pivot columns are independent; a non-pivot column is a combination of the pivot columns to its left. All columns pivots ⇔ independent. Square case: independent ⇔ $\det\ne0$.<br>
More than $n$ vectors in $\mathbb R^n$ are always dependent.</div>

<h3>3. Basis, dimension, rank <span class="small">(L2 later slides; T1 §2.6)</span></h3>
<div class="def"><b>Basis</b> = linearly independent <b>spanning</b> set. All bases of a space have the same size = <b>dimension</b>. In $\mathbb R^n$ any $n$ independent vectors form a basis (size argument). Coordinates of $v$ in basis $B$: solve $\sum\lambda_ib_i=v$.<br>
<b>Rank</b> of $A$ = number of pivots = dimension of the column space = dimension of the row space; $\operatorname{rank}A\le\min(m,n)$. <b>Rank–nullity:</b> $\operatorname{rank}A+\dim\operatorname{null}A=n$ (number of columns). <b>Basis of a span / column space:</b> the pivot columns <i>of the original matrix</i>.</div>
<div class="warn">The slides do <b>not</b> define rank formally or treat affine spaces (they are in the handout and the textbook). Rank–nullity is standard; state it when you use it. <b>Affine subspace:</b> $x_0+U$ with $U$ a subspace – the solution set of $Ax=b$ is an affine subspace, not a subspace (unless $b=0$).</div>
`,

types:[
{name:'A. Is $W$ a subspace? (prove or disprove)',
 recognise:'“Show that $W=\\{\\dots\\}$ is a subspace”, “is $W$ a subspace?”',
 steps:R`<ol class="steps"><li>Check $0\in W$ (quick disproof if not).</li><li><b>Prove:</b> take general $u,v\in W$ and $c\in\mathbb R$; show $u+v\in W$ and $cu\in W$ using the defining condition.</li><li><b>Disprove:</b> a single explicit counter-example for closure (state the vectors and the failing condition).</li></ol>`,
 pitfall:'Giving an example to “prove” closure (examples only disprove). Forgetting scalars can be negative or zero.'},
{name:'B. Are the vectors linearly independent? (find a dependency)',
 recognise:'“Determine whether … are linearly independent; if not, express one as a combination.”',
 steps:R`<ol class="steps"><li>Columns of a matrix; reduce to echelon form (or $\det$ if square).</li><li>All columns pivots ⇒ independent. Otherwise non-pivot columns give the dependency (solve $Ax=0$; read the coefficients).</li></ol>`},
{name:'C. Basis and dimension of a span / subspace',
 recognise:'“Find a basis and the dimension of span$\\{\\dots\\}$ / of $W$.”',
 steps:R`<ol class="steps"><li>Span: columns of $A$; pivot columns of the <b>original</b> $A$ form a basis; dimension $=$ rank.</li><li>Subspace given by equations: solve to get free variables; one basis vector per free variable.</li></ol>`},
{name:'D. Is the set a basis? / coordinates',
 recognise:'“Show that … form a basis of $\\mathbb R^3$”, “find the coordinates of $v$”.',
 steps:R`<ol class="steps"><li>Size must equal the dimension; then independence suffices ($\det\ne0$).</li><li>Coordinates: solve $[b_1\ \dots\ b_n]\lambda=v$.</li></ol>`},
{name:'E. Rank, null space, rank–nullity',
 recognise:'“Rank of $A$; dimension of the null space.”',
 steps:R`<ol class="steps"><li>Row-reduce; rank = number of pivots; $\dim\operatorname{null}A=n-\operatorname{rank}A$.</li></ol>`},
{name:'F. Vector-space axioms / group questions',
 recognise:'“Is $(\\mathbb Z,\\cdot)$ a group?”, “is this set with these operations a vector space?”',
 steps:R`<ol class="steps"><li>Go through the axioms; find the first that fails (usually a missing inverse or closure) and give a concrete counter-example.</li></ol>`}
],

examples:[
{title:'Example 1 – prove and disprove subspaces', level:'easy', body:R`
<p>(a) $W=\{(x,y):y=2x\}$. (b) $U=\{(x,y):xy\ge0\}$.</p>
<ol class="steps">
<li>(a) $0=(0,0)\in W$. Take $(a,2a),(b,2b)\in W$ and $c\in\mathbb R$: $(a+b,\,2a+2b)=(a+b,2(a+b))\in W$; $c(a,2a)=(ca,2ca)\in W$. <b>Subspace</b> (a line through the origin).</li>
<li>(b) $0\in U$, but $u=(1,0)\in U$ and $v=(0,-1)\in U$ while $u+v=(1,-1)$ has $xy=-1<0$ ⇒ <b>not closed under addition</b>: not a subspace.</li></ol>`},
{title:'Example 2 – dependence by elimination', level:'medium', body:R`
<p>$v_1=(1,0,2)^T$, $v_2=(0,1,1)^T$, $v_3=(1,1,3)^T$.</p>
<ol class="steps">
<li>$[v_1\,v_2\,v_3]=\begin{pmatrix}1&0&1\\0&1&1\\2&1&3\end{pmatrix}$; $R_3\to R_3-2R_1$: $(0,1,1)$; $R_3\to R_3-R_2$: $(0,0,0)$. Pivots in columns 1,2 only ⇒ <b>dependent</b>, rank 2.</li>
<li>Column 3 $=1\cdot$column 1 $+1\cdot$column 2: $v_3=v_1+v_2$ (check: $(1,0,2)+(0,1,1)=(1,1,3)$ ✓). Equivalent: $v_1+v_2-v_3=0$.</li></ol>`},
{title:'Example 3 – basis of a span and its dimension', level:'medium', body:R`
<p>$c_1=(1,2,1)^T$, $c_2=(2,4,2)^T$, $c_3=(1,1,0)^T$, $c_4=(0,1,1)^T$. Basis of the span?</p>
<ol class="steps">
<li>$A=[c_1\,c_2\,c_3\,c_4]\to$ echelon: pivots in columns 1 and 3 (since $c_2=2c_1$ and $c_4=c_1-c_3$).</li>
<li>Basis $\{c_1,c_3\}$ (pivot columns of the <b>original</b> matrix); $\dim=2=\operatorname{rank}A$. <span class="why">Why original columns: row operations change the columns, but the dependencies between columns are preserved.</span></li></ol>`},
{title:'Example 4 – coordinates and basis check', level:'easy', body:R`
<p>$b_1=(1,1)^T$, $b_2=(1,-1)^T$, $v=(5,3)^T$.</p>
<ol class="steps">
<li>Two independent vectors in $\mathbb R^2$ ($\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2\ne0$) ⇒ a basis.</li>
<li>Solve $\lambda_1+\lambda_2=5$, $\lambda_1-\lambda_2=3$: $\lambda_1=4$, $\lambda_2=1$. Coordinates $(4,1)$; check $4(1,1)+1(1,-1)=(5,3)$ ✓.</li></ol>`},
{title:'Example 5 – rank–nullity and dimension of a subspace', level:'medium', body:R`
<ol class="steps">
<li>$A$ is $3\times5$ with rank $2$ ⇒ $\dim\operatorname{null}A=5-2=3$.</li>
<li>$U=\{x\in\mathbb R^4:x_1+x_2+x_3+x_4=0\}$: one equation ⇒ 3 free variables ⇒ $\dim U=3$; basis $(-1,1,0,0),(-1,0,1,0),(-1,0,0,1)$.</li></ol>`},
{title:'Example 6 – is it a basis of $\\mathbb R^3$?', level:'easy', body:R`
<p>$(1,0,1),(0,1,1),(1,1,0)$.</p>
<ol class="steps">
<li>Three vectors in $\mathbb R^3$, so independence ⇔ $\det\ne0$. $\det\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}=1(0-1)-0+1(0-1)=-2\ne0$ ⇒ a basis.</li></ol>`}
],

mistakes: R`
<div class="mistake"><b>1. “Proving” a subspace with an example.</b> Use general $u,v,c$. Examples are for disproving.</div>
<div class="mistake"><b>2. Forgetting $0\in W$</b> (e.g. $x+y=1$ is not a subspace).</div>
<div class="mistake"><b>3. Basis from the echelon form’s columns</b> instead of the <i>original</i> pivot columns.</div>
<div class="mistake"><b>4. Calling a set a basis</b> without checking both independence and size/spanning.</div>
<div class="mistake"><b>5. Treating $\{x:Ax=b\}$ ($b\neq0$) as a subspace.</b> It is an affine subspace.</div>
<div class="mistake"><b>6. More than $n$ vectors in $\mathbb R^n$ are always dependent</b> – say it instead of computing.</div>
<div class="tip">Dependence ⇔ rank $<$ number of vectors. Compute the rank once; answer all parts from it.</div>`,

revision: R`
<div class="card"><h3>Vector spaces – one page</h3>
<table class="tbl">
<tr><th>Item</th><th>Rule</th></tr>
<tr><td>Subspace</td><td>$0\in U$; closed under $+$ and scalar $\cdot$. Disprove with one counter-example</td></tr>
<tr><td>Null space</td><td>$\{x:Ax=0\}$ is a subspace</td></tr>
<tr><td>Independent</td><td>$\sum\lambda_ix_i=0\Rightarrow\lambda=0$; columns all pivots; square: $\det\ne0$</td></tr>
<tr><td>Basis / dim</td><td>independent + spanning; $n$ independent vectors in $\mathbb R^n$ = basis; dim = size</td></tr>
<tr><td>Rank</td><td>#pivots = dim col space; rank + nullity $=n$</td></tr>
<tr><td>Basis of span</td><td>pivot columns of the <b>original</b> matrix</td></tr>
<tr><td>Affine</td><td>$x_0+U$; solutions of $Ax=b$</td></tr>
</table>
<div class="mistake"><b>Marks lost:</b> proof by example; missing $0\in W$; wrong basis columns.</div></div>`
});
MFML.addFormulas([
{topic:'vspace', name:'Subspace test', tex:R`0\in U,\ \ u,v\in U\Rightarrow u+v\in U,\ \ \lambda u\in U`, cond:R``, slide:'L2 p.10–11', tags:'subspace closure'},
{topic:'vspace', name:'Linear independence', tex:R`\sum_i\lambda_ix_i=0\Rightarrow\lambda_i=0\ \forall i`, cond:R`test: columns all pivots`, slide:'L2 p.15–19', tags:'dependence'},
{topic:'vspace', name:'Rank–nullity', tex:R`\operatorname{rank}A+\dim\operatorname{null}A=n`, cond:R`$n$ = number of columns; not on slides`, slide:'', tags:'rank'},
{topic:'vspace', name:'Basis of a span', tex:R`\text{pivot columns of the original }A`, cond:R`dim = rank`, slide:'L2 p.19', tags:'basis dimension'}
]);
MFML.addQuiz([
{topic:'vspace', q:R`Which is a subspace of $\mathbb R^2$?`, opts:[R`$\{(x,y):x+y=1\}$`, R`$\{(x,y):x\ge0\}$`, R`$\{(x,y):x+y=0\}$`, R`$\{(x,y):xy=1\}$`], ans:2, why:'Contains 0 and closed; the others fail.'},
{topic:'vspace', q:R`Four vectors in $\mathbb R^3$ are…`, opts:['always independent','always dependent','a basis','a subspace only'], ans:1, why:'More than $n$ vectors in $\\mathbb R^n$.'},
{topic:'vspace', q:R`$A$ is $4\times6$ of rank 3. $\dim\operatorname{null}A=$`, opts:['1','2','3','6'], ans:2, why:'$6-3=3$.'},
{topic:'vspace', q:R`A basis of the column space of $A$ is given by…`, opts:['the pivot columns of the echelon form','the pivot columns of the original $A$','all columns','the rows'], ans:1, why:'Original columns.'},
{topic:'vspace', q:R`Three vectors in $\mathbb R^3$ with $\det=0$ are…`, opts:['independent','dependent','orthogonal','a basis'], ans:1, why:'Singular matrix.'}
]);
})();
