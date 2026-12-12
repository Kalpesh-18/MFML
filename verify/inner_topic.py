import numpy as np, sympy as sp
from sympy import Matrix, Rational as Q, sqrt, symbols
x=Matrix([1,2,2]); y=Matrix([2,0,1])
assert x.dot(y)==4 and x.norm()==3 and y.norm()==sqrt(5) and (x-y).norm()==sqrt(6)
print("cos", float(4/(3*sqrt(5))), "deg", float(sp.acos(4/(3*sqrt(5)))*180/sp.pi))
a=symbols('a',real=True); A=Matrix([[2,a],[a,3]]); assert A.det()==6-a**2
assert all(v>0 for v in Matrix([[2,1],[1,3]]).eigenvals())
A=Matrix([[2,1],[1,2]]); e1=Matrix([1,0]); e2=Matrix([0,1]); assert (e1.T*A*e2)[0]==1 and (e1.T*A*e1)[0]==2
assert sp.acos(Q(1,2))==sp.pi/3
v1=Matrix([1,1,0]); v2=Matrix([1,0,1]); u2=v2-(v2.dot(v1)/v1.dot(v1))*v1
assert u2==Matrix([Q(1,2),-Q(1,2),1]) and v1.dot(u2)==0 and u2.dot(u2)==Q(3,2)
e2v=u2/sqrt(Q(3,2)); assert sp.simplify(e2v-Matrix([1,-1,2])/sqrt(6))==sp.zeros(3,1)
# slide-style elimination
Am=Matrix([[1,1],[1,0],[0,1]]); M=(Am.T*Am).row_join(Am.T); M[1,:]=M[1,:]-Q(1,2)*M[0,:]
assert M[1,2:]==u2.T and M[1,1]==Q(3,2)
# weighted
A=sp.diag(2,1); ip=lambda a,b:(a.T*A*b)[0]
v1=Matrix([1,1]); v2=Matrix([1,0]); u2=v2-(ip(v2,v1)/ip(v1,v1))*v1
assert ip(v1,v1)==3 and ip(v2,v1)==2 and u2==Matrix([Q(1,3),-Q(2,3)]) and ip(u2,v1)==0 and ip(u2,u2)==Q(2,3)
assert u2.dot(v1)!=0
# angle example from slide L3 p17
A=sp.diag(2,1); xx=Matrix([1,1]); yy=Matrix([-1,1]); assert (xx.T*A*yy)[0]/sqrt((xx.T*A*xx)[0]*(yy.T*A*yy)[0])==-Q(1,3)
# slide GS example
A=Matrix([[3,2],[1,2]]); M=(A.T*A).row_join(A.T); assert M==Matrix([[10,8,3,1],[8,8,2,2]])
print("OK inner examples")
