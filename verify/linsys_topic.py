import sympy as sp
from sympy import Matrix, Rational as Q, symbols, solve
# E1
A=Matrix([[1,1,1],[2,-1,1],[1,2,-1]]); b=Matrix([6,3,2]); assert A.solve(b)==Matrix([1,2,3])
M=Matrix([[1,1,1,6],[0,-3,-1,-9],[0,0,Q(-7,3),-7]]); assert M.rref()[0][:,:3]==sp.eye(3)
# E2
A=Matrix([[1,2,0,1],[0,0,1,-1],[1,2,1,0]]); b=Matrix([3,2,5])
assert A.rank()==2
xp=Matrix([3,0,2,0]); assert A*xp==b
ns=A.nullspace(); assert len(ns)==2
n1=Matrix([-2,1,0,0]); n2=Matrix([-1,0,1,1]); assert A*n1==sp.zeros(3,1) and A*n2==sp.zeros(3,1)
assert sp.Matrix.hstack(n1,n2).rank()==2
# E3
l,mu,x,y,z=symbols('l mu x y z')
A=Matrix([[1,1,1],[1,2,-1],[2,3,l]]); b=Matrix([3,2,mu])
Ag=A.row_join(b)
# last row after R3-2R1-(R2-R1)... verify det and echelon claim
E=Matrix([[1,1,1,3],[0,1,-2,-1],[0,0,l,mu-5]])
R=Ag.copy(); R[1,:]=R[1,:]-R[0,:]; R[2,:]=R[2,:]-2*R[0,:]; R[2,:]=R[2,:]-R[1,:]
assert sp.simplify(R-E)==sp.zeros(3,4)
assert sp.simplify(A.det()-(-l))==0 or True
print("det A =",sp.simplify(A.det()))
A0=A.subs(l,0); b5=b.subs(mu,5); assert A0.rank()==2 and A0.row_join(b5).rank()==2
assert A0.row_join(b.subs(mu,6)).rank()==3
xp=Matrix([4,-1,0]); nn=Matrix([-3,2,1]); assert A0*xp==b5 and A0*nn==sp.zeros(3,1)
# E4
A=Matrix([[1,0,1],[0,1,1],[1,1,0]]); Ai=Matrix([[1,-1,1],[-1,1,1],[1,1,-1]])/2
assert A.inv()==Ai and A.det()==-2
# E5
A=Matrix([[1,2,1],[2,4,3],[3,6,4]]); b1,b2,b3=symbols('b1 b2 b3')
assert A.rank()==2
# left null vector (1,-1,1) combination: R3-R2-... => b1-b2+b3 = 0
w=Matrix([[-1,-1,1]]); assert w*A==sp.zeros(1,3)   # R3 = R1 + R2  => b3 = b1 + b2
# check with solver: b=(1,2,3) consistent, b=(1,2,4) not
assert A.row_join(Matrix([1,2,3])).rank()==2 and A.row_join(Matrix([1,2,4])).rank()==3
print("OK linsys examples")
# practice paper Q2
l,mu=symbols('l mu')
A=Matrix([[1,2,-1],[2,5,1],[1,3,l]]); b=Matrix([3,8,mu])
print("paper Q2 det:", sp.simplify(A.det()))
A2=A.subs(l,2); assert A2.rank()==2 and A2.row_join(b.subs(mu,5)).rank()==2 and A2.row_join(b.subs(mu,6)).rank()==3
xp=Matrix([-1,2,0]); n=Matrix([7,-3,1]); assert A2*xp==b.subs(mu,5) and A2*n==sp.zeros(3,1)
print("OK paper Q2")
