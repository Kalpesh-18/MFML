(function(){
MFML.meta = {
  examDefault: '2026-12-13T09:30',
  topics: [
    {id:'eig',    priority:1,  short:'1 · Eigen, diag., SVD',      title:'Eigenvalues, diagonalisation & SVD',            sessions:'Sessions 4–5'},
    {id:'pca',    priority:2,  short:'2 · PCA',                    title:'Dimensionality reduction & PCA',                sessions:'Sessions 12–13'},
    {id:'svm',    priority:3,  short:'3 · SVM & kernels',          title:'Support vector machines & kernels',             sessions:'Sessions 15–16'},
    {id:'kkt',    priority:4,  short:'4 · Lagrange, KKT, duality', title:'Constrained optimisation: Lagrange, KKT, duality, convexity', sessions:'Sessions 9, 11, 14'},
    {id:'linsys', priority:5,  short:'5 · Linear systems',         title:'Systems of linear equations',                   sessions:'Session 1'},
    {id:'inner',  priority:6,  short:'6 · Inner products, G–S',    title:'Inner products, norms, orthogonality, Gram–Schmidt', sessions:'Session 3'},
    {id:'gd',     priority:7,  short:'7 · Gradient descent',       title:'Gradient descent, line search, learning rate, SGD', sessions:'Sessions 9–10'},
    {id:'optim',  priority:8,  short:'8 · Momentum, Adam',         title:'Momentum, AdaGrad, RMSProp, Adam',              sessions:'Session 11'},
    {id:'taylor', priority:9,  short:'9 · Taylor, Hessian',        title:'Taylor series, Hessian, unconstrained optima',  sessions:'Session 8'},
    {id:'grad',   priority:10, short:'10 · Gradients, backprop',   title:'Gradients, Jacobians, chain rule, backpropagation', sessions:'Sessions 6–7'},
    {id:'vspace', priority:11, short:'11 · Vector spaces',         title:'Vector spaces, independence, basis, rank',      sessions:'Session 2'}
  ],
  plan: {
    advice: 'The exam is hours away. The most valuable thing you can do for your marks is to practise the <b>recipes</b> for the question types that repeat (eigen/SVD, PCA, SVM/kernel, KKT, linear-system cases, inner-product/Gram–Schmidt, momentum updates) and to <b>sleep at least 5–6 hours</b>. Do not try to cover all 11 topics in depth tonight; cover the top 4–6 well and skim the rest through the one-page sheets.',
    sprint: `<h3>Final-sprint schedule (≈ time budget, not clock times)</h3>
    <div class="card"><ol>
      <li><b>10 min</b> – <a href="#/strategy">Exam strategy</a> (how to use 150 minutes and slides-only).</li>
      <li><b>60 min</b> – <a href="#/topic/eig">Eigen/diagonalisation/SVD</a>: read “Problem types”, do 4 problems (one eigen 3×3, one symmetric diagonalisation, one SVD, one parametric).</li>
      <li><b>45 min</b> – PCA: the 4-step recipe + the practice-paper Q5 type.</li>
      <li><b>45 min</b> – SVM + kernels + KKT: the hard-margin “verify and find α” and the 3-point kernel dual.</li>
      <li><b>30 min</b> – Linear systems (parameter cases) and inner products/Gram–Schmidt: these are the cheapest marks.</li>
      <li><b>20 min</b> – Momentum/Adam update arithmetic.</li>
      <li><b>Sleep (5–6 h minimum).</b></li>
      <li><b>Morning, 45 min</b> – read the one-page sheets for topics 1–6 only; flag the slides pages you will need (see each topic's “slides” list).</li>
    </ol></div>`,
    long: `<h3>Day-by-day (more than 36 h left)</h3><div class="card"><ol>
      <li>Day 1: Diagnostic → Eigen/SVD → Linear systems → Inner products.</li>
      <li>Day 2: PCA → SVM/kernels → KKT/duality.</li>
      <li>Day 3: GD → Momentum/Adam → Taylor/Hessian → Gradients/backprop → Vector spaces.</li>
      <li>Last day: two timed mock exams + redo-my-mistakes list + one-page sheets only.</li></ol></div>`,
    always: `<div class="card"><h3>Every session</h3><ul><li>Attempt before you open hints; hints are progressive.</li><li>Mark each problem ✔ / ✘; the ✘ ones go to <a href="#/mistakes">Redo my mistakes</a>.</li><li>In the last hour use only the <a href="#/revision">one-page sheets</a> and the <a href="#/formulas">formula sheet</a>.</li></ul></div>`
  },
  strategy: `
  <div class="card"><h3>Time and marks</h3>
  <p>150 minutes for about 40 marks ⇒ ≈ <b>3.75 min per mark</b>. Reserve 10 minutes at the end to re-check arithmetic. A 6-mark question deserves ≈ 22 minutes, a 5-mark question ≈ 19 minutes.</p>
  <p>The practice paper in your folder (unofficial, but the closest template) has 7 questions: eigen-structure 6, parametric linear system 6, inner product + Gram–Schmidt 6, convexity + momentum 6, PCA 6, hard-margin SVM 5, kernel SVM 5.</p></div>
  <div class="card"><h3>Order of attack</h3><ol>
  <li>Read the whole paper (3 min). Mark the questions you can do cold.</li>
  <li>Do the mechanical ones first: linear system with parameters, eigenvalues, Gram–Schmidt, momentum steps.</li>
  <li>Leave the longest PCA/kernel arithmetic for when the easy marks are banked, but never leave a question blank: write the formula and set-up – method marks are usually given.</li></ol></div>
  <div class="card"><h3>How to write for marks</h3><ul>
  <li>State the method or theorem in one line before using it (“A is symmetric ⇒ real eigenvalues, orthogonal eigenvectors”).</li>
  <li>Show every intermediate matrix. Keep exact values (fractions, surds) unless the question says round; if so use <b>4 decimal places</b> (the practice paper's instruction).</li>
  <li>State assumptions at the start (e.g. “covariance with 1/N as in the lectures”).</li>
  <li>Finish with a boxed answer and a one-line check (trace, determinant, plug back in).</li></ul></div>
  <div class="card"><h3>Open book with slides only</h3>
  <p>Your slides cover sessions 1–15. <b>There are no slides for session 16 (nonlinear SVM/kernels)</b>, and Cholesky, the latent-variable view of PCA and the soft-margin dual only get light treatment, so learn those recipes from this site beforehand. Slides are best used for <i>looking up the formula/notation</i>, not for learning. Flag in advance the slide pages for: SVD recipe, PCA formulas, SVM primal/dual and KKT, momentum/Adam update rules.</p>
  <p class="small">The handout says loose sheets are not allowed and class notes/slides must be in filed or bound form. Check with your invigilator what you may annotate.</p></div>`,
  issues: `
  <table class="tbl"><tr><th>Where</th><th>What is wrong</th><th>Correct</th></tr>
  <tr><td>Lecture 2 companion p.23–24</td><td>R⁵ example claims x₄ = 3x₁ − 2x₂, dim U = 2</td><td>Basis {x₁,x₂,x₄}, dim 3 (the printed relation does not hold)</td></tr>
  <tr><td>Lecture 2 companion p.19</td><td>Wrong sign in the x₄ relation</td><td>7x₁ + 15x₂ + 18x₃ + x₄ = 0 (as on the slides)</td></tr>
  <tr><td>Lecture 4 companion p.14</td><td>xᵀx printed as 6+3i for x=(1+i, 2+i)</td><td>3+6i (the slides are right)</td></tr>
  <tr><td>Lecture 6 slide 9</td><td>Taylor expansion of x⁴ at 1 omits the 1/k! factors</td><td>1+4(x−1)+6(x−1)²+4(x−1)³+(x−1)⁴</td></tr>
  <tr><td>Lecture 8 companion (example at x=2)</td><td>cos(58.6)≈0.83, f≈8.49, df/dx≈−2.224</td><td>cos≈−0.46, f≈7.19, df/dx≈−182.8 (method fine, numbers wrong)</td></tr>
  <tr><td>Lecture 10 slide 9</td><td>Overfitting solution given as w₂=7 (row 1 predicts 49 not 59)</td><td>w₂=12 (the Lecture 10 companion corrects it)</td></tr>
  <tr><td>Lecture 10 companion WE-10-1</td><td>J values at steps 1–3: 15.19, 2.99, 0.79</td><td>15.27, 3.13, 0.78 (w and slope columns are right)</td></tr>
  <tr><td>Lecture 12 companion WE-12-1</td><td>Eigenvalues 6.43, 0.22, 0.05 and v₂, v₃ not orthogonal to v₁</td><td>≈ 6.285, 0.366, 0.049; v₁≈(0.60,0.62,0.50). Also uses 1/(n−1), but the slides use 1/N</td></tr>
  <tr><td>Lecture 14 slide 7</td><td>x = Q⁻¹(c+Aᵀλ) missing a minus sign</td><td>x = −Q⁻¹(c+Aᵀλ)</td></tr>
  <tr><td>Lecture 15 slide 26</td><td>Labels (+,−,+,−), opposite to slides 24–25 and the code on slide 27</td><td>Follow slides 24–25</td></tr>
  <tr><td>Webinar 2, Problem 2</td><td>AᵀA entry (2,3) printed +1</td><td>−1</td></tr>
  <tr><td>Webinar 2, Problem 4</td><td>Sign of u₁ on p.28 differs from the final U on p.31</td><td>p.31 is consistent</td></tr>
  <tr><td>Webinar 3, Problem 1</td><td>Iteration-3 gradient (1.5, 4.5), y₃=−0.375</td><td>Slide typo; y₃=+0.375</td></tr>
  <tr><td>GD optimizers set, GDO-6 “marks lost” box</td><td>Says skipping the bias correction on v gives a first Adam step of 0.316</td><td>This depends on which of m, v are corrected and on β₁, β₂. With the slides' defaults (ρ_f=0.9, ρ=0.999) I get: nothing corrected 3.16α, only F corrected 31.6α, only A corrected 0.1α, both corrected α. Recompute rather than trust that note.</td></tr>
  <tr><td>Combined set p.5 (RREF example)</td><td>(1,5) entry looks like 2/5</td><td>Hand reduction gives −2 (unconfirmed, image not checked)</td></tr>
  </table>
  <h3>Notation differences to be aware of</h3><ul>
  <li><b>Gradient:</b> slides use a ROW vector; the Lecture 6 companion uses a column.</li>
  <li><b>PCA:</b> slides use X ∈ ℝ^{D×N} (points as columns) and S = (1/N)XXᵀ; some companions use rows and 1/(n−1).</li>
  <li><b>Multipliers:</b> Lecture 14 uses λ (inequality) and ν (equality); Lecture 15 uses α; the KKT practice set uses μ, λ. Always follow your slides.</li>
  <li><b>Learning rate:</b> γ, α_t, η, ε all occur. Use whatever the question uses.</li></ul>`
};
})();
