# MFML study site – progress file (resume point)

Open: `MFML\study-site\index.html` (works offline; KaTeX bundled in assets/katex; progress saved in browser localStorage).

## Built (13 Dec 2026)
- Framework: assets/app.js, core.js, style.css; data/meta.js (topics, plan, strategy, errors table), data/mocks.js, data/expected.js (coverage list generated from reader inventories).
- 11 topics with intuition / essentials / problem types / worked examples / mistakes / one-page sheet / formulas / diagnostic quiz:
  eig, pca, svm, kkt, linsys, inner, gd, optim, taylor, grad, vspace  (data/topics/*.js)
- Interactive visuals: eigenViz, pcaViz, svmViz, gdViz (data/visuals*.js)
- Problems: 240 course problems, all source IDs present (coverage page shows 0 missing).
  - 36 hand-written with full exam-style solutions, machine-checked: data/problems/eig_a.js, eig_b.js, hand_paper.js (practice paper PP-1..PP-7)
  - ~204 auto-imported (fmt:'md'): statement + course-provided solution, condensed: data/problems/auto_*.js (regenerate with _scratch\... convert.py; hand-written files win)
- Verification scripts: verify/*.py (SymPy/NumPy), all passing when last run.

## Not done / known gaps
- Browser rendering was never confirmed by me (automation calls were interrupted); user confirmed maths renders on the eig page only.
- Condensed problems have no fully written exam-style solution and were NOT re-derived by me (only hand-checked by the readers).
- Diagnostic: 5–6 MCQs per topic (56 total). Mock 2/3 use condensed-solution problems.
- Not machine-verified: auto-imported answers; slide figures and companion figures were mostly not viewed.
- Latent-variable PCA and affine spaces: minimal (not in slides/companions).

## Source inventories and scratch (not part of the site)
`C:\Users\KAhire\Downloads\EC3\_scratch` (inventory\*.md, text\, img\). Safe to delete after the exam.
