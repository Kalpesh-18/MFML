import numpy as np, sympy as sp
from sympy import Matrix, Rational as Q, sqrt
# PP-2
l,mu=sp.symbols('l mu')
A=Matrix([[1,2,-1],[2,5,1],[1,3,l]]); b=Matrix([3,8,mu]); Ag=A.row_join(b)
R=Ag.copy(); R[1,:]=R[1,:]-2*R[0,:]; R[2,:]=R[2,:]-R[0,:]; assert R[1,:]==Matrix([[0,1,3,2]]) and sp.simplify(R[2,:]-Matrix([[0,1,l+1,mu-3]]))==sp.zeros(1,4)
R[2,:]=R[2,:]-R[1,:]; assert sp.simplify(R[2,:]-Matrix([[0,0,l-2,mu-5]]))==sp.zeros(1,4)
A2=A.subs(l,2); xp=Matrix([-1,2,0]); n=Matrix([7,-3,1]); assert A2*xp==b.subs(mu,5) and A2*n==sp.zeros(3,1) and A2.rank()==2
assert A2.row_join(b.subs(mu,5)).rank()==2 and A2.row_join(b.subs(mu,6)).rank()==3
# PP-3
A=Matrix([[2,1,0],[1,2,0],[0,0,3]]); assert [A[:k,:k].det() for k in (1,2,3)]==[2,3,9]
v1=Matrix([1,0,0]); v2=Matrix([0,1,1]); ip=lambda a,c:(a.T*A*c)[0]
assert ip(v2,v1)==1 and v1.dot(v2)==0
u2=v2-(ip(v2,v1)/ip(v1,v1))*v1; assert u2==Matrix([-Q(1,2),1,1]) and (A*u2)==Matrix([0,Q(3,2),3]) and ip(u2,u2)==Q(9,2) and ip(v1,u2)==0
e2=u2/sqrt(Q(9,2)); assert sp.simplify(e2-Matrix([-sqrt(2)/6,sqrt(2)/3,sqrt(2)/3]))==sp.zeros(3,1)
# PP-4
w=np.zeros(2); v=np.zeros(2)
grad=lambda w: np.array([2*w[0]+3*w[1]-4,3*w[0]+5*w[1]-7])
for t in range(2): v=0.5*v-0.05*grad(w); w=w+v
assert np.allclose(w,[0.4275,0.7575]) and np.allclose(v,[0.2275,0.4075])
H=np.array([[2,3],[3,5]]); assert abs(np.linalg.det(H)-1)<1e-9 and np.all(np.linalg.eigvalsh(H)>0)
assert np.allclose(np.linalg.solve(H,[4,7]),[-1,2]) and np.allclose(grad(np.array([0.2,0.35])),[-2.55,-4.65])
# PP-5
P=np.array([[2,0],[0,2],[3,3],[-1,-1.]]); mu_=P.mean(0); C=P-mu_; S=C.T@C/4
assert np.allclose(mu_,[1,1]) and np.allclose(S,[[2.5,1.5],[1.5,2.5]]) and np.allclose(np.sort(np.linalg.eigvalsh(S)),[1,4])
z=C@(np.array([1,1])/np.sqrt(2)); assert np.allclose(z,[0,0,2*np.sqrt(2),-2*np.sqrt(2)])
assert np.allclose(np.sort(np.linalg.eigvalsh(C.T@C/3)),[4/3,16/3])
print("OK PP-2..PP-5 (PP-6, PP-7 verified in svm_topic.py)")
