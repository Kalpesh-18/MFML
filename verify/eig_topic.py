import sympy as sp
from sympy import Matrix, sqrt, Rational, eye, simplify

# Example 1
A = Matrix([[4,1],[2,3]])
assert sorted(A.eigenvals().keys()) == [2,5]
assert A*Matrix([1,1]) == 5*Matrix([1,1]) and A*Matrix([1,-2]) == 2*Matrix([1,-2])
print("OK example 1")

# Example 2
A = Matrix([[3,1,0],[1,3,0],[0,0,2]])
assert A.eigenvals() == {4:1, 2:2}
Q = Matrix([[1/sqrt(2),1/sqrt(2),0],[1/sqrt(2),-1/sqrt(2),0],[0,0,1]])
assert simplify(Q.T*Q - eye(3)) == sp.zeros(3,3)
assert simplify(Q*sp.diag(4,2,2)*Q.T - A) == sp.zeros(3,3)
assert A.trace()==8 and A.det()==16
print("OK example 2")

# Example 3
A = Matrix([[3,0],[4,5]])
AtA = A.T*A
assert AtA == Matrix([[25,20],[20,25]])
assert AtA.eigenvals() == {45:1, 5:1}
s1, s2 = 3*sqrt(5), sqrt(5)
U = Matrix([[1,3],[3,-1]])/sqrt(10)
V = Matrix([[1,1],[1,-1]])/sqrt(2)
S = sp.diag(s1,s2)
assert simplify(U*S*V.T - A) == sp.zeros(2,2)
assert simplify(U.T*U-eye(2))==sp.zeros(2,2)
assert s1*s2 == 15 == abs(A.det())
print("OK example 3")

# Example 4 Cholesky
A = Matrix([[4,2,2],[2,5,3],[2,3,6]])
L = Matrix([[2,0,0],[1,2,0],[1,1,2]])
assert L*L.T == A
assert A.cholesky() == L
assert A.det() == 64
print("OK example 4")

# Example 5
A = Matrix([[1,2],[2,4],[0,0]])
AtA = A.T*A
assert AtA == Matrix([[5,10],[10,20]]) and AtA.eigenvals() == {25:1, 0:1}
U = Matrix([[1,-2,0],[2,1,0],[0,0,sqrt(5)]])/sqrt(5)
V = Matrix([[1,-2],[2,1]])/sqrt(5)
S = Matrix([[5,0],[0,0],[0,0]])
assert simplify(U*S*V.T - A) == sp.zeros(3,2)
assert simplify(U.T*U - eye(3)) == sp.zeros(3,3)
assert simplify(V.T*V - eye(2)) == sp.zeros(2,2)
assert sp.sqrt(sum(x**2 for x in A)) == 5
print("OK example 5")

# SVD of [[1,2],[3,4]] values quoted on slides
import numpy as np
sv = np.linalg.svd(np.array([[1,2],[3,4]],float), compute_uv=False)
assert abs(sv[0]-5.4650)<1e-4 and abs(sv[1]-0.3660)<1e-4
print("OK slide L5 p30 values", sv)
# L5 slide p6: P^-1 A P = diag(-1,5)
A = Matrix([[1,4],[2,3]]); P = Matrix([[-2,1],[1,1]])
assert P.inv()*A*P == sp.diag(-1,5)
print("OK slide L5 p6")
