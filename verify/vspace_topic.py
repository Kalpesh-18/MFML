import sympy as sp
from sympy import Matrix
# Ex2
A=Matrix([[1,0,1],[0,1,1],[2,1,3]]); assert A.rank()==2 and A[:,2]==A[:,0]+A[:,1]
assert A.rref()[1]==(0,1)
# Ex3
A=Matrix([[1,2,1,0],[2,4,1,1],[1,2,0,1]]); assert A.rank()==2 and A.rref()[1]==(0,2)
c1,c2,c3,c4=[A[:,i] for i in range(4)]; assert c2==2*c1 and c4==c1-c3
# Ex4
B=Matrix([[1,1],[1,-1]]); assert B.det()==-2 and B.solve(Matrix([5,3]))==Matrix([4,1])
# Ex5
A=Matrix([[1,0,1,0,2],[0,1,1,0,1],[1,1,2,0,3]]); assert A.rank()==2 and len(A.nullspace())==3
U=Matrix([[1,1,1,1]]); assert len(U.nullspace())==3
for v in [(-1,1,0,0),(-1,0,1,0),(-1,0,0,1)]: assert (U*Matrix(v))[0]==0
# Ex6
assert Matrix([[1,0,1],[0,1,1],[1,1,0]]).det()==-2
# Ex1 (b)
u=(1,0); v=(0,-1); s=(u[0]+v[0],u[1]+v[1]); assert s[0]*s[1]<0
print("OK vspace examples")
