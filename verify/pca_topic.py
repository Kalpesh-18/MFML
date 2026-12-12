import numpy as np, sympy as sp
from sympy import Matrix, sqrt, Rational, simplify

# Example 1
P = np.array([[6,4],[4,6],[2,0],[0,2]], float)
mu = P.mean(0); C = P-mu
assert np.allclose(mu,[3,3])
S = C.T@C/4
assert np.allclose(S,[[5,3],[3,5]])
w, V = np.linalg.eigh(S)
assert np.allclose(sorted(w),[2,8])
b1 = np.array([1,1])/np.sqrt(2)
z = C@b1
assert np.allclose(z,[2*np.sqrt(2),2*np.sqrt(2),-2*np.sqrt(2),-2*np.sqrt(2)])
assert abs((z**2).mean()-8)<1e-9 and abs(z.sum())<1e-9
print("OK example 1 (80% =", 8/10, ")")

# Example 2
x = np.array([6,4.]); zz = b1@(x-mu); xt = mu+b1*zz
assert np.allclose(xt,[5,5]) and abs(((x-xt)**2).sum()-2)<1e-9
b2 = np.array([1,-1])/np.sqrt(2); assert abs((b2@(x-mu))**2-2)<1e-9
zs = C@b2; assert abs((zs**2).mean()-2)<1e-9
print("OK example 2")

# Example 3
X = C.T
assert np.allclose(X@X.T,[[20,12],[12,20]])
sv = np.linalg.svd(X,compute_uv=False)
assert np.allclose(sv**2,[32,8]) and np.allclose(sv**2/4,[8,2])
print("OK example 3")

# Example 4
x1 = np.array([1,2,2.]); Xm = np.stack([x1,-x1],1)
G = Xm.T@Xm/2
assert np.allclose(G,[[4.5,-4.5],[-4.5,4.5]])
wg, Vg = np.linalg.eigh(G); assert np.allclose(sorted(wg),[0,9])
c1 = np.array([1,-1])/np.sqrt(2); b = Xm@c1
assert abs(np.linalg.norm(b)-3*np.sqrt(2))<1e-9
bn = b/np.linalg.norm(b); assert np.allclose(bn,[1/3,2/3,2/3])
S3 = Xm@Xm.T/2; assert np.allclose(S3@bn, 9*bn)
print("OK example 4")

# Example 5
S5 = np.array([[5,0,0],[0,3,1],[0,1,3.]])
w5 = np.sort(np.linalg.eigvalsh(S5))[::-1]
assert np.allclose(w5,[5,4,2])
cum = np.cumsum(w5)/w5.sum(); assert abs(cum[0]-5/11)<1e-12 and abs(cum[1]-9/11)<1e-12 and cum[1]<0.9
xx = np.array([2,4,2.]); assert abs(xx@np.array([1,0,0])-2)<1e-12 and abs(xx@np.array([0,1,1])/np.sqrt(2)-3*np.sqrt(2))<1e-12
print("OK example 5")

# Slide L12 p25-27 example (9 points)
x1r = np.array([1.11,1.21,1.36,1.49,1.63,1.68,1.83,1.88,1.95]); x2r = np.array([10,12,13,15,16,17,18,19,20.])
Xs = np.stack([x1r-x1r.mean(), x2r-x2r.mean()])
Ss = Xs@Xs.T/9
print("S =", Ss)
ws, Vs = np.linalg.eigh(Ss); print("lambda_max", ws[-1], "b1", Vs[:,-1]*np.sign(Vs[1,-1]))
assert abs(ws[-1]-10.103)<2e-3
zs9 = (Vs[:,-1]*np.sign(Vs[1,-1]))@Xs; print("z =", np.round(zs9,2))
assert abs(zs9[0]+5.57)<0.01 and abs(zs9[-1]-4.46)<0.01
print("OK slide L12 example")
