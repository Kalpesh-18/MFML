import numpy as np, sympy as sp
from sympy import Rational as Q, Matrix, symbols
# Ex1
f=lambda x:x**2-4*x+5; x=0.; xs=[x]
for _ in range(3): x=x-0.25*(2*x-4); xs.append(x)
assert xs==[0,1,1.5,1.75] and [f(v) for v in xs]==[5,2,1.25,1.0625]
# Ex2
x=symbols('x'); F=x**3-3*x**2; assert sp.solve(sp.diff(F,x),x)==[0,2] and sp.diff(F,x,2).subs(x,0)==-6 and sp.diff(F,x,2).subs(x,2)==6 and F.subs(x,2)==-4
# Ex3
g_=symbols('g'); X0=Matrix([2,2]); grad=lambda v: Matrix([2*v[0],6*v[1]])
g0=grad(X0); h=lambda t:(X0-t*g0); fh=lambda v: v[0]**2+3*v[1]**2
t=symbols('t'); sol=sp.solve(sp.diff(fh(h(t)),t),t)[0]; assert sol==Q(5,28)
x1=h(sol); assert x1==Matrix([Q(9,7),-Q(1,7)]) and fh(x1)==Q(12,7) and g0.dot(grad(x1))==0
assert Q(40,224)==Q(5,28)
# Ex4
for gm,expect in [(0.1,True),(0.19,True),(0.25,False)]:
    assert (abs(1-10*gm)<1)==expect
# Ex5
X=np.array([1,2.]); Y=np.array([2,3.]); w=0.; grad=2*np.sum((w*X-Y)*X); assert grad==-16
w1=w-0.05*grad; assert abs(w1-0.8)<1e-12 and abs(np.sum((w*X-Y)**2)-13)<1e-12 and abs(np.sum((w1*X-Y)**2)-3.4)<1e-12
assert abs((X@Y)/(X@X)-1.6)<1e-12
# Ex6
a0,k=0.4,0.5
assert np.allclose([a0*np.exp(-k*t) for t in range(3)],[0.4,0.24261,0.14715],atol=1e-4)
assert np.allclose([a0/(1+k*t) for t in range(3)],[0.4,0.26667,0.2],atol=1e-4)
# Ex7: binary search logic
hh=lambda a:(a-3)**2; eps=1e-6
a,b=0,8; m=(a+b)/2; assert hh(m+eps)>hh(m); b=m+eps/2
m=(a+b)/2; assert abs(m-2)<1e-3 and hh(m+eps)<hh(m); a=m
assert a>1.99 and b<4.001
# Ex8
v=np.array([10,20,40.]); assert np.allclose((v-10)/30,[0,1/3,1]) and abs(v.mean()-70/3)<1e-12
print("OK gd examples")
