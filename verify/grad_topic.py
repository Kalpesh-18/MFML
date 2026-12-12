import numpy as np, sympy as sp
from sympy import symbols, Matrix, exp, sin, cos, diff, simplify
x,y,t,x1,x2=symbols('x y t x1 x2')
# Ex1
f=x*exp(x*y); g=[diff(f,x),diff(f,y)]; assert [simplify(g[0]-(1+x*y)*exp(x*y)),simplify(g[1]-x**2*exp(x*y))]==[0,0]
assert [v.subs({x:1,y:0}) for v in g]==[1,1]
# Ex2
F=x1**2*x2; dfdt=diff(F,x1)*2*t+diff(F,x2)*cos(t); dfdt=dfdt.subs({x1:t**2,x2:sin(t)})
assert simplify(dfdt-(4*t**3*sin(t)+t**4*cos(t)))==0 and simplify(diff(t**4*sin(t),t)-dfdt)==0
# Ex3
Fv=Matrix([x1*x2,x1+x2**2,sin(x1)]); J=Fv.jacobian([x1,x2]); assert J.subs({x1:0,x2:1})==Matrix([[1,0],[1,2],[1,0]])
# Ex4
B=Matrix([[1,2],[0,3]]); xv=Matrix([x1,x2]); q=(xv.T*B*xv)[0]; gr=Matrix([[diff(q,x1),diff(q,x2)]])
assert gr==(xv.T*(B+B.T)) and gr==Matrix([[2*x1+2*x2,2*x1+6*x2]])
# Ex5
f=(x+y)*sin(x); assert diff(f,x).subs({x:0,y:2})==2 and diff(f,y).subs({x:0,y:2})==0
# Ex6
sig=lambda z:1/(1+np.exp(-z)); w=np.array([2,-1.]); xx=np.array([1,2.]); b=0.5; yt=1.
z=w@xx+b; a=sig(z); L=(yt-a)**2
assert abs(z-0.5)<1e-12 and abs(a-0.62246)<1e-5 and abs(L-0.14253)<1e-5
da=2*(a-yt); sp_=a*(1-a); dz=da*sp_
assert abs(da+0.75508)<1e-5 and abs(sp_-0.23500)<1e-5 and abs(dz+0.17745)<1e-5
gw=dz*xx; gb=dz; gx=dz*w
assert np.allclose(gw,[-0.17745,-0.35489],atol=1e-5) and np.allclose(gx,[-0.35489,0.17745],atol=1e-5)
wn=w-gw; bn=b-gb; zn=wn@xx+bn
assert np.allclose(wn,[2.17745,-0.64511],atol=1e-5) and abs(bn-0.67745)<1e-5 and abs(zn-1.56468)<2e-5
# numerical gradient check
def loss(w,b): return (yt-sig(w@xx+b))**2
eps=1e-6; num=np.array([(loss(w+eps*np.eye(2)[i],b)-loss(w-eps*np.eye(2)[i],b))/(2*eps) for i in range(2)])
assert np.allclose(num,gw,atol=1e-6)
print("OK grad examples")
