import numpy as np
from itertools import product

def f_lin(w,b,x): return np.dot(w,x)+b

# Ex1
x1=np.array([1,1.]); x2=np.array([3,1.])
a=2/np.sum((x1-x2)**2); assert a==0.5
w=a*x1-a*x2; assert np.allclose(w,[-1,0])
b=1-w@x1; assert b==2 and abs(w@x2+b+1)<1e-12
assert abs((2*a-0.5*a*a*4)-0.5*(w@w))<1e-12 and abs(2/np.linalg.norm(w)-np.linalg.norm(x1-x2))<1e-12
print("OK ex1")

# Ex2
X=np.array([[3,0],[4,3],[1,0],[0,1.]]); y=np.array([1,1,-1,-1]); w=np.array([1,0.]); b=-2
sc=y*(X@w+b); assert np.allclose(sc,[1,2,1,2])
al=np.array([.5,0,.5,0]); assert np.allclose((al*y)@X,w) and abs((al*y).sum())<1e-12
assert (np.array([2.5,5])@w+b)>0
# confirm optimality with a QP-ish brute force: dual objective equals primal
dual=al.sum()-0.5*((al*y)@X@((al*y)@X)); assert abs(dual-0.5*w@w)<1e-12
print("OK ex2")

# Ex3 kernel 1-D
xs=np.array([-1,0,1.]); y=np.array([1,-1,1.])
K=(np.outer(xs,xs)+1)**2
assert np.allclose(K,[[4,1,0],[1,1,1],[0,1,4]])
al=np.array([1,2,1.])
beta=al*y
D=lambda a_: 4*a_-2*a_**2
assert abs(al.sum()-4)<1e-12 and abs(beta@K@beta-4)<1e-12
b=-1
f=lambda x: sum(al[i]*y[i]*(xs[i]*x+1)**2 for i in range(3))+b
for i in range(3): assert abs(y[i]*f(xs[i])-1)<1e-12
assert abs(f(0.5)+0.5)<1e-12 and abs(f(-2)-7)<1e-12
for x in [-3,-1.5,0.3,2.2]: assert abs(f(x)-(2*x*x-1))<1e-12
# check dual optimality numerically against scipy-free QP via gradient: maximise over feasible a
best=max(((D(a_),a_) for a_ in np.linspace(0,3,3001)))
assert abs(best[1]-1)<1e-3
print("OK ex3")

# Ex4 soft margin
w=np.array([1,1.]); b=-2
P=np.array([[2,2],[1.5,1],[0,0],[1.5,1.5]]); y=np.array([1,1,-1,-1])
z=y*(P@w+b); assert np.allclose(z,[2,0.5,2,-1])
xi=np.maximum(0,1-z); assert np.allclose(xi,[0,.5,0,2])
assert 0.5*w@w+1*xi.sum()==3.5 and 0.5*w@w+10*xi.sum()==26
print("OK ex4")

# Ex5
X=np.array([[2,0],[0,2],[0,0.]]); y=np.array([1,1,-1.])
G=X@X.T
A=np.zeros((4,4)); r=np.zeros(4)
for j in range(3):
    A[j,:3]=G[:,j]; A[j,3]=1; r[j]=y[j]
A[3,:3]=1; r[3]=0
sol=np.linalg.solve(A,r); beta=sol[:3]; b=sol[3]
assert np.allclose(beta,[.5,.5,-1]) and abs(b+1)<1e-12
w=beta@X; assert np.allclose(w,[1,1]) and abs(2/np.linalg.norm(w)-np.sqrt(2))<1e-12
assert np.allclose(beta*y,[.5,.5,1])
print("OK ex5")

# slide L15 WE-1: 3 SVs
X=np.array([[1,2],[2,1],[4,4.]]); y=np.array([-1,-1,1.]); G=X@X.T
A=np.zeros((4,4)); r=np.zeros(4)
for j in range(3): A[j,:3]=G[:,j]; A[j,3]=1; r[j]=y[j]
A[3,:3]=1
s=np.linalg.solve(A,r); assert np.allclose(s,[-.08,-.08,.16,-2.2]); assert np.allclose(s[:3]@X,[.4,.4])
print("OK slide L15 3-SV example")

# practice paper Q7 kernel check
xs=np.array([-2,0,2.]); y=np.array([1,-1,1.]); K=(np.outer(xs,xs)+1)**2
assert np.allclose(K,[[25,1,9],[1,1,1],[9,1,25]])
a_=1/16; al=np.array([a_,2*a_,a_]); b=-1
f=lambda x: sum(al[i]*y[i]*(xs[i]*x+1)**2 for i in range(3))+b
for x in [-2,0,2]: assert abs(f(x)-y[list(xs).index(x)])<1e-12
assert abs(f(1)+0.5)<1e-12 and abs(f(-3)-3.5)<1e-12 and abs(f(1.3)-(0.5*1.3**2-1))<1e-12
print("OK practice paper Q7 numbers")
# Q6
X=np.array([[2,2],[4,3],[0,0],[-1,0.]]); y=np.array([1,1,-1,-1]); w=np.array([.5,.5]); b=-1
assert np.allclose(y*(X@w+b),[1,2.5,1,1.5]); al=np.array([.25,0,.25,0]); assert np.allclose((al*y)@X,w)
assert abs(1/np.linalg.norm(w)-np.sqrt(2))<1e-12 and (np.array([3,0])@w+b)>0 and (np.array([1,.5])@w+b)<0
print("OK practice paper Q6 numbers")
# feature counts
from math import comb
assert comb(7,4)==35 and comb(6,4)==15 and comb(10+4,4)==1001 and comb(10+4-1,4)==715
print("OK counts")
