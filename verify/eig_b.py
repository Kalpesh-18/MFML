"""Independent re-computation of every numeric answer in data/problems/eig_b.js (exact, SymPy)."""
import sympy as sp
from sympy import Matrix, Rational as Q, sqrt, eye, zeros, simplify, diag

def eq(A, B):
    return simplify(A - B) == zeros(*A.shape)

def is_orth(M):
    return eq(M.T * M, eye(M.shape[1])) and eq(M * M.T, eye(M.shape[0]))

def check_svd(A, U, S, V, sing):
    m, n = A.shape
    assert U.shape == (m, m) and V.shape == (n, n) and S.shape == (m, n)
    assert is_orth(U) and is_orth(V)
    assert eq(U * S * V.T, A)
    for i, s in enumerate(sing):
        assert simplify(S[i, i] - s) == 0
    # singular values independently from A^T A
    got = sorted([simplify(sqrt(e)) for e, k in (A.T * A).eigenvals().items() for _ in range(k)], key=lambda x: -float(x))
    k = min(m, n)
    got = got + [0] * (k - len(got))
    for g, s in zip(got[:len(sing)], sing):
        assert simplify(g - s) == 0, (g, s)

# ---------------- PP45-8 (= CPS1-31)
A = Matrix([[5, -1], [2, 2]])
P = Matrix([[1, 1], [2, 1]]); D = diag(3, 4); Pinv = Matrix([[-1, 1], [2, -1]])
assert P.det() == -1 and eq(P.inv(), Pinv) and eq(P * D * Pinv, A)
assert sorted(A.eigenvals().keys()) == [3, 4]
print("OK PP45-8")

# ---------------- PP45-10
A = Matrix([[2, -1], [-1, 2]])
P = Matrix([[1, 1], [1, -1]]) / sqrt(2); D = diag(1, 3)
assert eq(P * D * P.T, A)
n = sp.symbols('n', integer=True, positive=True)
for k in range(0, 7):
    Ak = Matrix([[1 + 3**k, 1 - 3**k], [1 - 3**k, 1 + 3**k]]) / 2
    assert eq(A**k, Ak)
assert eq(A**4, Matrix([[41, -40], [-40, 41]]))
print("OK PP45-10")

# ---------------- PP45-11 (= CPS1-33)
A = Matrix([[1, 1], [1, 0], [0, 1]])
U = Matrix([[2/sqrt(6), 0, -1/sqrt(3)], [1/sqrt(6), 1/sqrt(2), 1/sqrt(3)], [1/sqrt(6), -1/sqrt(2), 1/sqrt(3)]])
S = Matrix([[sqrt(3), 0], [0, 1], [0, 0]])
V = Matrix([[1, 1], [1, -1]]) / sqrt(2)   # V^T = (1/sqrt2)[[1,1],[1,-1]] is symmetric, so V = V^T
assert eq(A.T * A, Matrix([[2, 1], [1, 2]]))
check_svd(A, U, S, V, [sqrt(3), 1])
print("OK PP45-11")

# ---------------- PP45-12 (= CPS1-34)
A = Matrix([[1, 1, 0], [0, 1, 1]])
U = Matrix([[1, 1], [1, -1]]) / sqrt(2)
S = Matrix([[sqrt(3), 0, 0], [0, 1, 0]])
V = Matrix([[1/sqrt(6), 1/sqrt(2), 1/sqrt(3)], [2/sqrt(6), 0, -1/sqrt(3)], [1/sqrt(6), -1/sqrt(2), 1/sqrt(3)]])
assert eq(A * A.T, Matrix([[2, 1], [1, 2]]))
check_svd(A, U, S, V, [sqrt(3), 1])
assert eq(A * V[:, 2], zeros(2, 1))
assert eq(A.T * U[:, 0] / sqrt(3), V[:, 0]) and eq(A.T * U[:, 1], V[:, 1])
print("OK PP45-12")

# ---------------- PP45-13
A = Matrix([[1, 1], [-1, -1]])
U = Matrix([[1, 1], [-1, 1]]) / sqrt(2)
S = Matrix([[2, 0], [0, 0]])
V = Matrix([[1, 1], [1, -1]]) / sqrt(2)
assert eq(A.T * A, Matrix([[2, 2], [2, 2]]))
check_svd(A, U, S, V, [2, 0])
lam = sp.symbols('lam')
assert sp.expand((A - lam * eye(2)).det()) == lam**2
assert A.eigenvects()[0][1] == 2 and len(A.eigenvects()[0][2]) == 1   # am 2, gm 1
print("OK PP45-13")

# ---------------- PP45-14
A = Matrix([[2, 2], [-1, 1]])
assert eq(A.T * A, Matrix([[5, 3], [3, 5]]))
assert sorted((A.T * A).eigenvals().keys()) == [2, 8]
s1, s2 = 2 * sqrt(2), sqrt(2)
v1 = Matrix([1, 1]) / sqrt(2)
u1 = A * v1 / s1
assert eq(u1, Matrix([1, 0]))
A1 = s1 * u1 * v1.T
assert eq(A1, Matrix([[2, 2], [0, 0]]))
assert simplify(s1 * s2 - abs(A.det())) == 0
# Eckart-Young check: ||A-A1||_2 = sigma_2
Dm = A - A1
assert simplify(sqrt(max((Dm.T * Dm).eigenvals().keys())) - s2) == 0
print("OK PP45-14")

# ---------------- PP45-15
u1 = Matrix([1, 1]) / sqrt(2); v1 = u1
u2 = Matrix([1, -1]) / sqrt(2); v2 = u2
A = 3 * u1 * v1.T + 1 * u2 * v2.T
assert eq(A, Matrix([[2, 1], [1, 2]]))
A1 = 3 * u1 * v1.T
assert eq(A1, Q(3, 2) * Matrix([[1, 1], [1, 1]]))
assert Q(9, 10) == Q(9) / (9 + 1)
assert sum(x**2 for x in A) == 10
print("OK PP45-15")

# ---------------- PP45-16
A = Matrix([[4, 3], [0, 5]])
G = A.T * A
assert eq(G, Matrix([[16, 12], [12, 34]]))
assert G.trace() == 50 and G.det() == 400
assert sorted(G.eigenvals().keys()) == [10, 40]
assert simplify(sqrt(40) - 2 * sqrt(10)) == 0
v1 = Matrix([1, 2]) / sqrt(5)
assert eq(G * v1, 40 * v1)
assert simplify((A * v1).norm() - sqrt(40)) == 0
# spectral norm = max ||Ax|| over unit circle (numeric)
import numpy as np
An = np.array([[4, 3], [0, 5]], float)
assert abs(np.linalg.norm(An, 2) - 2 * 10**0.5) < 1e-9
print("OK PP45-16")

# ---------------- PP45-17 (= CPS1-35)
A = Matrix([[1, 2], [2, 1]])
Qm = Matrix([[1, 1], [1, -1]]) / sqrt(2)
assert eq(Qm * diag(3, -1) * Qm.T, A)
assert sorted(A.eigenvals().keys()) == [-1, 3]
U = Matrix([[1, -1], [1, 1]]) / sqrt(2)
check_svd(A, U, diag(3, 1), Qm, [3, 1])
assert eq(U[:, 0], Qm[:, 0]) and eq(U[:, 1], -Qm[:, 1])
assert eq(A.T * A, Matrix([[5, 4], [4, 5]]))
print("OK PP45-17")

# ---------------- CPS1-32
A = Matrix([[1, 2, 0], [2, 4, 0], [0, 0, 5]])
assert A.eigenvals() == {0: 1, 5: 2}
P = Matrix([[2/sqrt(5), 1/sqrt(5), 0], [-1/sqrt(5), 2/sqrt(5), 0], [0, 0, 1]])
D = diag(0, 5, 5)
assert is_orth(P) and eq(P * D * P.T, A)
assert A.rank() == 2
for k in range(1, 8):
    assert eq(A**k, 5**(k - 1) * A)
assert eq(A**10, 5**9 * A) and 5**9 == 1953125
assert eq(A**10, Matrix([[1953125, 3906250, 0], [3906250, 7812500, 0], [0, 0, 9765625]]))
print("OK CPS1-32")

# ---------------- CPS1-36
A = Matrix([[1, 1, 2], [1, 1, -2]])
G = A * A.T
assert eq(G, Matrix([[6, -2], [-2, 6]]))
assert sorted(G.eigenvals().keys()) == [4, 8]
assert A.rank() == 2
assert sum(x**2 for x in A) == 12
assert simplify(sqrt(12) - 2 * sqrt(3)) == 0 and simplify(sqrt(8) - 2 * sqrt(2)) == 0
u1 = Matrix([1, -1]) / sqrt(2)
assert eq(G * u1, 8 * u1)
v1 = A.T * u1 / (2 * sqrt(2))
assert eq(v1, Matrix([0, 0, 1]))
assert eq(A * v1, 2 * sqrt(2) * u1)
assert abs(np.linalg.norm(np.array([[1, 1, 2], [1, 1, -2]], float), 2) - 2 * 2**0.5) < 1e-9
print("OK CPS1-36")

# ---------------- W2-4
A = Matrix([[-3, 1], [6, -2], [6, -2]])
assert eq(A.T * A, Matrix([[81, -27], [-27, 9]]))
U = Matrix([[Q(1, 3), 2/sqrt(5), 2/sqrt(45)],
            [-Q(2, 3), 1/sqrt(5), -4/sqrt(45)],
            [-Q(2, 3), 0, 5/sqrt(45)]])
S = Matrix([[sqrt(90), 0], [0, 0], [0, 0]])
Vt = Matrix([[-3/sqrt(10), 1/sqrt(10)], [1/sqrt(10), 3/sqrt(10)]])
V = Vt.T
assert is_orth(U) and is_orth(V)
assert eq(U * S * Vt, A)
assert sorted((A.T * A).eigenvals().keys()) == [0, 90]
assert simplify(10 / sqrt(900) - Q(1, 3)) == 0
# u1 = A v1 / sigma1 (note sign pairing)
v1 = V[:, 0]
assert eq(A * v1 / sqrt(90), U[:, 0])
assert eq(A * V[:, 1], zeros(3, 1))
print("OK W2-4")

# ---------------- W2-6
A = Matrix([[3, 2, 2], [2, 3, -2]])
e22 = -1 / sqrt(2)
lam2 = 3
U = Matrix([[1/sqrt(2), 1/sqrt(2)], [1/sqrt(2), e22]])
S = Matrix([[5, 0, 0], [0, lam2, 0]])
Vt = Matrix([[1/sqrt(2), 1/sqrt(2), 0],
             [1/(3*sqrt(2)), -1/(3*sqrt(2)), 2*sqrt(2)/3],
             [-Q(2, 3), Q(2, 3), Q(1, 3)]])
assert is_orth(U) and is_orth(Vt)
assert eq(U * S * Vt, A)
assert simplify(U[:, 0].dot(U[:, 1])) == 0
assert A * A.T == Matrix([[17, 8], [8, 17]]) and sorted((A * A.T).eigenvals().keys()) == [9, 25]
# lam2 unique: (1,1) entry 5/2 + lam2/6 = 3
l = sp.symbols('l')
assert sp.solve(sp.Rational(5, 2) + l / 6 - 3, l) == [3]
print("OK W2-6")

# ---------------- W2-7
A = Matrix([[2, 1], [1, 0], [0, 1]])
G = A * A.T
assert eq(G, Matrix([[5, 2, 1], [2, 1, 0], [1, 0, 1]]))
assert G.eigenvals() == {6: 1, 1: 1, 0: 1}
us = [Matrix([5, 2, 1]) / sqrt(30), Matrix([0, -1, 2]) / sqrt(5), Matrix([-1, 2, 1]) / sqrt(6)]
for u, lam_ in zip(us, [6, 1, 0]):
    assert eq(G * u, lam_ * u) and simplify(u.norm() - 1) == 0
U = Matrix.hstack(*us)
assert is_orth(U)
v1 = A.T * us[0] / sqrt(6); v2 = A.T * us[1] / 1
assert eq(v1, Matrix([2, 1]) / sqrt(5)) and eq(v2, Matrix([-1, 2]) / sqrt(5))
S = Matrix([[sqrt(6), 0], [0, 1], [0, 0]])
V = Matrix.hstack(v1, v2)
assert eq(U * S * V.T, A)
assert sum(x**2 for x in A) == 7
assert abs(np.linalg.norm(np.array([[2, 1], [1, 0], [0, 1]], float), 2) - 6**0.5) < 1e-9
print("OK W2-7")
