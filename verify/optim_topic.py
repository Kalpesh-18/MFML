import numpy as np
# Ex1
w=3.; v=0.; a=0.1; b=0.5
g=2*w; v=b*v-a*g; w1=w+v; assert abs(v+0.6)<1e-12 and abs(w1-2.4)<1e-12
g=2*w1; v2=b*v-a*g; w2=w1+v2; assert abs(v2+0.78)<1e-12 and abs(w2-1.62)<1e-12
x0=3.; x1=x0-a*6; x2=x1-a*2*x1+b*(x1-x0); assert abs(x2-1.62)<1e-12
assert abs((2.4-0.1*4.8)-1.92)<1e-12
# Ex2
alpha=0.5; A=np.array([16.,1.]); g1=np.array([4,1.]); assert np.allclose(alpha*g1/np.sqrt(A),[.5,.5])
g2=np.array([2,.5]); A=A+g2**2-0*A; # A after step2 = 16+4,1+0.25
A=np.array([16,1.])+g2**2; assert np.allclose(A,[20,1.25]); assert np.allclose(alpha*g2/np.sqrt(A),[0.2236,0.2236],atol=1e-4)
# Ex3
rho=0.9; al=0.01; gg=2.; Ar=(1-rho)*gg**2; assert abs(Ar-0.4)<1e-12; st=al*gg/np.sqrt(Ar); assert abs(st-0.03162)<1e-5 and abs(al/np.sqrt(1-rho)-st)<1e-12
# Ex4
rf,r,al=0.9,0.999,0.01; g1,g2=2.,1.
F=(1-rf)*g1; A=(1-r)*g1**2; a1=al*np.sqrt(1-r)/(1-rf); st1=a1*F/np.sqrt(A); assert abs(st1-al)<1e-12 and abs(a1-0.003162)<1e-6
F2=rf*F+(1-rf)*g2; A2=r*A+(1-r)*g2**2; assert abs(F2-0.28)<1e-12 and abs(A2-0.004996)<1e-12
a2=al*np.sqrt(1-r**2)/(1-rf**2); st2=a2*F2/np.sqrt(A2); assert abs(a2-0.002353)<1e-6 and abs(st2-0.009322)<2e-6
# practice paper Q4(b)
w=np.zeros(2); v=np.zeros(2); eta,beta=0.05,0.5
grad=lambda w: np.array([2*w[0]+3*w[1]-4, 3*w[0]+5*w[1]-7])
for t in range(2):
    gq=grad(w); v=beta*v-eta*gq; w=w+v
assert np.allclose(w,[0.4275,0.7575]) and np.allclose(v,[0.2275,0.4075])
# Adam first step if neither corrected: alpha/ sqrt(1-rho) * (1-rf)/sqrt(...)?  F=0.1g, A=0.001 g^2: step=alpha*0.1g/(sqrt(0.001)|g|)=3.162 alpha
assert abs(0.1/np.sqrt(0.001)-3.1623)<1e-3
print("OK optim examples")
