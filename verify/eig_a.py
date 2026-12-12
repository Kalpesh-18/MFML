"""Independent re-computation of every numeric answer in data/problems/eig_a.js.
Run:  python -I verify\\eig_a.py   (from a directory other than the data folder)
"""
import sympy as sp
from sympy import Matrix, Rational as Q, sqrt, symbols, simplify, eye, zeros, I, exp, pi

lam = symbols('lambda')


def cp(M):
    return (M - lam * eye(M.shape[0])).det()   # slides: p_A = det(A - lambda I)


def eq(a, b):
    assert sp.simplify(a - b) == 0, (a, b)


def charpoly_factored(M):
    return sp.factor(cp(M))


def eigsys(M):
    return M.eigenvals()


# ---------------------------------------------------------------- PP45-1
A = Matrix([[3, 1], [0, 3]]); B = Matrix([[3, 0], [0, 3]]); C = Matrix([[3, 1, 0], [0, 3, 1], [0, 0, 3]])
for M, am, gm in [(A, 2, 1), (B, 2, 2), (C, 3, 1)]:
    assert M.eigenvals() == {3: am}
    n = M.shape[0]
    assert n - (M - 3 * eye(n)).rank() == gm
    assert M.is_diagonalizable() == (gm == am)
print('OK PP45-1')

# ---------------------------------------------------------------- PP45-2
A = Matrix([[4, 1, 1], [1, 4, 1], [1, 1, 4]])
assert sp.expand(cp(A) - sp.expand(-(lam - 6) * (lam - 3) ** 2)) == 0
assert A.eigenvals() == {6: 1, 3: 2}
assert (A - 6 * eye(3)).nullspace()[0].T.tolist()[0] in ([1, 1, 1],)
assert len((A - 3 * eye(3)).nullspace()) == 2
for v in ([-1, 1, 0], [-1, 0, 1]):
    assert A * Matrix(v) == 3 * Matrix(v)
assert A * Matrix([1, 1, 1]) == 6 * Matrix([1, 1, 1])
assert A.trace() == 12 and A.det() == 54 and A.is_diagonalizable()
print('OK PP45-2')

# ---------------------------------------------------------------- PP45-3
A = Matrix([[3, -2], [4, -1]])
assert sp.expand(cp(A) - (lam ** 2 - 2 * lam + 5)) == 0
assert set(A.eigenvals().keys()) == {1 + 2 * I, 1 - 2 * I}
for l, v in [(1 + 2 * I, Matrix([1, 1 - I])), (1 - 2 * I, Matrix([1, 1 + I]))]:
    assert sp.simplify(A * v - l * v) == zeros(2, 1)
print('OK PP45-3')

# ---------------------------------------------------------------- PP45-4
a, b, c = symbols('a b c', real=True)
A = Matrix([[a, b], [0, c]])
v1 = Matrix([1, 0]); v2 = Matrix([-b, a - c])
assert sp.simplify(A * v1 - a * v1) == zeros(2, 1)
assert sp.simplify(A * v2 - c * v2) == zeros(2, 1)
assert sp.simplify(Matrix.hstack(v1, v2).det() - (a - c)) == 0
# a == c, b != 0: rank(A - aI) = 1 -> gm = 1
assert (Matrix([[a, b], [0, a]]) - a * eye(2)).subs({a: 2, b: 5}).rank() == 1
print('OK PP45-4')

# ---------------------------------------------------------------- PP45-5
A = Matrix([[2, 1, 0], [0, 2, 0], [0, 0, 3]])
assert A.eigenvals() == {2: 2, 3: 1}
assert (A - 2 * eye(3)).rank() == 2 and 3 - 2 == 1
assert not A.is_diagonalizable()
assert (A - 2 * eye(3)).nullspace()[0].T.tolist()[0] == [1, 0, 0]
print('OK PP45-5')

# ---------------------------------------------------------------- PP45-6
A = Matrix([[2, -1, 1], [1, 0, 3], [1, -1, 4]])
assert sp.expand(cp(A) + sp.expand((lam - 1) * (lam - 2) * (lam - 3))) == 0   # given poly is the monic det(lam I - A)
assert A.det() == 6 and A.trace() == 6
assert (A ** 8).det() == 6 ** 8 == 1679616
assert (A ** 6).trace() == 794
assert (A ** 2).trace() == 14
assert (A ** 6 - 7 * A ** 2).trace() == 696
print('OK PP45-6')

# ---------------------------------------------------------------- PP45-7
p = lambda t: t ** 2 - 5 * t + 6
vals = [p(1), p(2), p(4)]
assert vals == [2, 0, 2] and sum(vals) == 4 and vals[0] * vals[1] * vals[2] == 0
assert sp.factor(lam ** 2 - 5 * lam + 6) == (lam - 2) * (lam - 3)
# concrete matrix with eigenvalues 1,2,4 as a sanity check of the spectral mapping
Am = Matrix([[1, 0, 0], [0, 2, 0], [0, 0, 4]]); Bm = Am ** 2 - 5 * Am + 6 * eye(3)
assert Bm.eigenvals() == {2: 2, 0: 1} and Bm.trace() == 4 and Bm.det() == 0
for Mc in (Matrix([[0, 1], [-4, 5]]), Matrix([[4, 5], [0, 1]])):
    assert Mc ** 2 - 5 * Mc + 6 * eye(2) == 2 * eye(2)
print('OK PP45-7')

# ---------------------------------------------------------------- PP45-8
A = Matrix([[5, -1], [2, 2]])
P = Matrix([[1, 1], [2, 1]]); D = sp.diag(3, 4); Pinv = Matrix([[-1, 1], [2, -1]])
assert A.eigenvals() == {3: 1, 4: 1}
assert P.inv() == Pinv and P * D * Pinv == A and P.det() == -1
print('OK PP45-8')

# ---------------------------------------------------------------- PP45-9
A = Matrix([[2, 1, 0], [1, 2, 1], [0, 1, 2]])
ev = A.eigenvals()
assert ev == {2 + sqrt(2): 1, 2: 1, 2 - sqrt(2): 1}
q1 = Matrix([1, sqrt(2), 1]) / 2; q2 = Matrix([1, 0, -1]) / sqrt(2); q3 = Matrix([1, -sqrt(2), 1]) / 2
Pm = Matrix.hstack(q1, q2, q3)
Dm = sp.diag(2 + sqrt(2), 2, 2 - sqrt(2))
assert sp.simplify(Pm.T * Pm - eye(3)) == zeros(3, 3)
assert sp.simplify(Pm * Dm * Pm.T - A) == zeros(3, 3)
Pprinted = Matrix([[Q(1, 2), 1 / sqrt(2), Q(1, 2)], [sqrt(2) / 2, 0, -sqrt(2) / 2], [Q(1, 2), -1 / sqrt(2), Q(1, 2)]])
assert sp.simplify(Pprinted - Pm) == zeros(3, 3)
assert sp.simplify(A.trace() - 6) == 0 and A.det() == 4
print('OK PP45-9')

# ---------------------------------------------------------------- CPS1-29
A = Matrix([[1, 2], [0, 1]]); B = Matrix([[1, 0], [2, 1]])
AB = A * B; BA = B * A
assert AB == Matrix([[5, 2], [2, 1]]) and BA == Matrix([[1, 2], [2, 5]])
target = lam ** 2 - 6 * lam + 1
assert sp.expand(cp(AB) - target) == 0
assert sp.expand(cp(BA) - target) == 0
assert set(AB.eigenvals()) == {3 + 2 * sqrt(2), 3 - 2 * sqrt(2)} == set(BA.eigenvals())
# eigenvector transfer v -> Bv
for l, mult in AB.eigenvals().items():
    v = (AB - l * eye(2)).nullspace()[0]
    w = B * v
    assert sp.simplify(BA * w - l * w) == zeros(2, 1) and w != zeros(2, 1)
print('OK CPS1-29')

# ---------------------------------------------------------------- CPS1-30
th = pi / 3
Rm = Matrix([[sp.cos(th), -sp.sin(th)], [sp.sin(th), sp.cos(th)]])
assert sp.expand(cp(Rm) - (lam ** 2 - lam + 1)) == 0
l1 = (1 + I * sqrt(3)) / 2
assert set(sp.simplify(x) for x in Rm.eigenvals()) == {l1, sp.conjugate(l1)}
assert sp.simplify(Rm * Matrix([1, -I]) - l1 * Matrix([1, -I])) == zeros(2, 1)
assert sp.simplify(Rm * Matrix([1, I]) - sp.conjugate(l1) * Matrix([1, I])) == zeros(2, 1)
assert sp.simplify(sp.expand(l1 ** 6) - 1) == 0
assert sp.simplify(Rm ** 6 - eye(2)) == zeros(2, 2)
R180 = Matrix([[sp.cos(pi), -sp.sin(pi)], [sp.sin(pi), sp.cos(pi)]])
assert R180 == -eye(2) and R180.eigenvals() == {-1: 2} and (R180 + eye(2)).rank() == 0
print('OK CPS1-30')

# ---------------------------------------------------------------- CPS1-37
B = Matrix([[1, 2, 1], [2, 13, 8], [1, 8, 9]])
L = Matrix([[1, 0, 0], [2, 3, 0], [1, 2, 2]])
assert L * L.T == B
assert sp.Matrix(B).cholesky() == L          # sympy's cholesky returns lower L with B = L L^T
assert L.eigenvals() == {1: 1, 3: 1, 2: 1}
assert B.det() == 36 == (L.det()) ** 2
bvec = Matrix([4, 23, 18])
y = L.solve(bvec); assert y == Matrix([4, 5, 2])
x = L.T.solve(y); assert x == Matrix([1, 1, 1]) and B * x == bvec
assert all(sp.re(sp.N(ev)) > 0 for ev in B.eigenvals())
print('OK CPS1-37')

# ---------------------------------------------------------------- CPS1-38
t = symbols('t', real=True)
At = Matrix([[4, 6], [6, t]])
assert sp.simplify(At.det() - (4 * t - 36)) == 0
assert sp.solve(sp.Eq(4 * t - 36, 0), t) == [9]
L13 = Matrix([[2, 0], [3, 2]])
assert L13 * L13.T == At.subs(t, 13)
A9 = At.subs(t, 9)
assert A9.eigenvals() == {0: 1, 13: 1}
v = Matrix([3, -2]); assert A9 * v == zeros(2, 1) and (v.T * A9 * v)[0] == 0
assert sp.sqrt(9 - 3 ** 2) == 0
print('OK CPS1-38')

# ---------------------------------------------------------------- W2-3
S = Matrix([[2, 0, 1], [0, 1, 0], [1, 0, 2]])
assert S.eigenvals() == {3: 1, 1: 2}
q1 = Matrix([1, 0, 1]) / sqrt(2); q2 = Matrix([0, 1, 0]); q3 = Matrix([-1, 0, 1]) / sqrt(2)
Qm = Matrix.hstack(q1, q2, q3)
assert sp.simplify(Qm.T * Qm - eye(3)) == zeros(3, 3)
assert sp.simplify(Qm * sp.diag(3, 1, 1) * Qm.T - S) == zeros(3, 3)
assert S.trace() == 5
print('OK W2-3')

# ---------------------------------------------------------------- W2-5
a_, b_ = symbols('a b', real=True)
Ag = Matrix([[1, 0, a_], [0, 2, 0], [a_, 0, b_]])
e3 = Matrix([1, 0, -sqrt(2)])
assert sp.solve(sp.Eq(Ag.trace(), 3), b_) == [0]                        # (a)
Ab = Ag.subs(b_, 0)
sol_a = sp.solve(list(sp.simplify((Ab + eye(3)) * e3)), a_)               # (e)
assert sol_a == {a_: sqrt(2)}
Af = Ab.subs(a_, sqrt(2))
assert Af.eigenvals() == {2: 2, -1: 1}                                    # (b)
assert Af.is_diagonalizable()
e1 = Matrix([0, 1, 0]); e2 = Matrix([sqrt(2), 0, 1])                     # (c)
assert Af * e1 == 2 * e1 and sp.simplify(Af * e2 - 2 * e2) == zeros(3, 1) and sp.simplify(Af * e3 + e3) == zeros(3, 1)
assert (e1.T * e2)[0] == 0 and sp.simplify((e2.T * e3)[0]) == 0 and (e1.T * e3)[0] == 0
Qw = Matrix.hstack(e1, e2 / sqrt(3), e3 / sqrt(3))                        # (d)
Qprinted = Matrix([[0, sqrt(2) / sqrt(3), 1 / sqrt(3)], [1, 0, 0], [0, 1 / sqrt(3), -sqrt(2) / sqrt(3)]])
assert sp.simplify(Qw - Qprinted) == zeros(3, 3)
assert sp.simplify(Qw * sp.diag(2, 2, -1) * Qw.T - Af) == zeros(3, 3)
assert sp.simplify(Ab.det().subs(a_, sqrt(2)) + 4) == 0 and sp.solve(sp.Eq(-2 * a_ ** 2, -4), a_) in ([-sqrt(2), sqrt(2)], [sqrt(2), -sqrt(2)])
print('OK W2-5')

# ---------------------------------------------------------------- PP-1
A = Matrix([[4, 0, 2], [0, 3, 0], [2, 0, 1]])
assert sp.expand(cp(A) - sp.expand(-(lam - 5) * lam * (lam - 3))) == 0
assert A.eigenvals() == {5: 1, 3: 1, 0: 1}
for l, v in [(5, [2, 0, 1]), (3, [0, 1, 0]), (0, [1, 0, -2])]:
    assert A * Matrix(v) == l * Matrix(v)
Qp = Matrix([[2 / sqrt(5), 0, 1 / sqrt(5)], [0, 1, 0], [1 / sqrt(5), 0, -2 / sqrt(5)]])
assert sp.simplify(Qp.T * Qp - eye(3)) == zeros(3, 3)
assert sp.simplify(Qp * sp.diag(5, 3, 0) * Qp.T - A) == zeros(3, 3)
assert A.rank() == 2 and A.nullspace()[0].T.tolist()[0] in ([1, 0, -2], [-Q(1, 2), 0, 1])
sv = sorted([sp.sqrt(x) for x in (A.T * A).eigenvals()], reverse=True)
assert sv == [5, 3, 0]
assert sum(x ** 2 for x in A) == 34 and sp.sqrt(34).evalf() - 5.831 < 1e-3
print('OK PP-1')




