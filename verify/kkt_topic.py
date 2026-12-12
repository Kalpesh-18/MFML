import numpy as np, sympy as sp
x,y,l=sp.symbols('x y l',real=True)
# E1
sol=sp.solve([2*x-l,2*y-l,x+y-2],[x,y,l],dict=True)[0]; assert sol=={x:1,y:1,l:2}
# E2
sol=sp.solve([y-2*l,x-l,2*x+y-40],[x,y,l],dict=True)[0]; assert sol=={x:10,y:20,l:10} and sol[x]*sol[y]==200
# E3
m=sp.symbols('m')
s=sp.solve([2*(x-3)+m,2*(y-2)+m,x+y-2],[x,y,m],dict=True)[0]; assert s=={x:sp.Rational(3,2),y:sp.Rational(1,2),m:3}
assert ((s[x]-3)**2+(s[y]-2)**2)==sp.Rational(9,2)
# brute-force check E3 numerically
from scipy.optimize import minimize
r=minimize(lambda v:(v[0]-3)**2+(v[1]-2)**2,[0,0],constraints=[{'type':'ineq','fun':lambda v:2-v[0]-v[1]}]); assert np.allclose(r.x,[1.5,.5],atol=1e-4)
# E4
m1,m2=sp.symbols('m1 m2')
s=sp.solve([2*x-m1+m2,2*y-m1,x-sp.Rational(1,2),2-x-y],[x,y,m1,m2],dict=True)[0]
assert s=={x:sp.Rational(1,2),y:sp.Rational(3,2),m1:3,m2:2}
r=minimize(lambda v:v[0]**2+v[1]**2,[0,0],constraints=[{'type':'ineq','fun':lambda v:v[0]+v[1]-2},{'type':'ineq','fun':lambda v:.5-v[0]}]); assert np.allclose(r.x,[.5,1.5],atol=1e-4)
# case rejections
assert (0+0)<2           # none active violates g1
assert 1>0.5             # only g1 active (1,1) violates g2
assert 0.5+0<2           # only g2 active (0.5,0) violates g1
# E5
lam=sp.symbols('lam')
D=sp.simplify(sp.Rational(1,2)*lam**2+lam-lam**2); assert sp.simplify(D-(lam-lam**2/2))==0
assert sp.solve(sp.diff(D,lam),lam)==[1] and D.subs(lam,1)==sp.Rational(1,2) and D.subs(lam,sp.Rational(1,2))==sp.Rational(3,8)
# E6
from scipy.optimize import linprog
c=[2,3]; res=linprog(c,A_ub=[[-1,-1]],b_ub=[-4],bounds=[(0,None),(0,None)]); assert abs(res.fun-8)<1e-8
# dual: max 4*l1 s.t. l2=2-l1>=0, l3=3-l1>=0
resd=linprog([-4,0,0],A_eq=[[1,1,0],[1,0,1]],b_eq=[2,3],bounds=[(0,None)]*3); assert abs(-resd.fun-8)<1e-8
# E7
Ha=sp.Matrix([[2,1],[1,2]]); assert sorted(Ha.eigenvals().keys())==[1,3]
Hb=sp.Matrix([[2,0],[0,-2]]); assert sorted(Hb.eigenvals().keys())==[-2,2]
# L14 p10 example: x^4+y^4 s.t. x^2+y^2<=3 -> optimum (0,0), g(0,0)=-3<0
print("OK all kkt examples")
