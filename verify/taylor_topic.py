import numpy as np, sympy as sp
from sympy import symbols, Matrix, Rational as Q, exp, sin, cos, sqrt, diff, factorial
x,y,h,k=symbols('x y h k')
# Ex1
T3=lambda v:1+v+v**2/2+v**3/6
assert abs(T3(0.2)-1.2213333)<1e-6; err=abs(np.exp(0.2)-T3(0.2)); bound=np.exp(0.2)*0.2**4/24
assert err<bound and abs(bound-8.14e-5)<1e-6 and abs(err-7.0e-5)<2e-6
# Ex2
f=sqrt(x); T2=2+(x-4)/4-(x-4)**2/64
assert [sp.simplify(diff(f,x,n).subs(x,4)) for n in (1,2)]==[Q(1,4),-Q(1,32)]
assert abs(float(T2.subs(x,4.2))-2.049375)<1e-12 and abs(float(sqrt(4.2))-2.049390)<1e-5
# Ex3
F=x**2*y+y**3
vals=[F.subs({x:1,y:1}),diff(F,x).subs({x:1,y:1}),diff(F,y).subs({x:1,y:1}),diff(F,x,2).subs({x:1,y:1}),diff(F,x,y).subs({x:1,y:1}),diff(F,y,2).subs({x:1,y:1})]
assert vals==[2,2,4,2,2,6]
T=2+2*h+4*k+h**2+2*h*k+3*k**2; assert abs(float(T.subs({h:0.1,k:-0.1}))-1.82)<1e-12
assert abs(float(F.subs({x:1.1,y:0.9}))-1.818)<1e-12
# Ex4
G=x**3-3*x+y**2-2*y
sol=sp.solve([diff(G,x),diff(G,y)],[x,y],dict=True); assert {(s[x],s[y]) for s in sol}=={(1,1),(-1,1)}
H=sp.hessian(G,(x,y)); assert H.subs({x:1,y:1}).det()==12 and H.subs({x:-1,y:1}).det()==-12
assert G.subs({x:1,y:1})==-3 and G.subs({x:-1,y:1})==1
# Ex5/6
H5=Matrix([[2,4],[4,10]]); assert H5.det()==4 and all(v>0 for v in H5.eigenvals())
H6=Matrix([[2,4],[4,2]]); assert H6.det()==-12 and sorted(H6.eigenvals().keys())==[-2,6]
# Ex7
f=sqrt(x**2+y**2); fx=diff(f,x).subs({x:3,y:4}); fy=diff(f,y).subs({x:3,y:4}); assert (fx,fy)==(Q(3,5),Q(4,5))
assert abs(5+0.6*0.1-0.8*0.1-4.98)<1e-12 and abs(float(f.subs({x:3.1,y:3.9}))-4.98197)<1e-5
# slide L6 p9
t=symbols('t'); assert sp.expand(sp.series(t**4,t,1,7).removeO()-t**4)==0
tp=1+4*(t-1)+6*(t-1)**2+4*(t-1)**3+(t-1)**4; assert sp.expand(tp-t**4)==0
print("OK taylor examples")
