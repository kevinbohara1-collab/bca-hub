"""Independent numerical checks for identified examples in the current guides.

This is an enumerated check set, not a claim that all narrative arithmetic has
been verified. Uses the Python standard library and records numeric evidence.
"""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, perm, factorial, sqrt, exp, isclose, prod, log2, pi
from pathlib import Path
from statistics import mean, median, mode, variance, pvariance
import json

checks = []
def verify(course, unit, claim, computed, expected, tolerance=1e-10):
    if not isclose(float(computed), float(expected), rel_tol=tolerance, abs_tol=tolerance):
        raise AssertionError((course, unit, claim, computed, expected))
    checks.append(dict(course=course, unit=unit, claim=claim,
                       computed=float(computed), expected=float(expected), tolerance=tolerance))

for n, percentage, angle in [(20,50,180),(12,30,108),(8,20,72)]:
    verify('BCAN111',7,f'{n} of 40: percentage',n/40*100,percentage)
    verify('BCAN111',7,f'{n} of 40: pie sector',n/40*360,angle)
verify('BCAC113',1,'Unsigned binary 1011',int('1011',2),11)
verify('BCAC113',1,'Marks calculator',42+38,80)
verify('BCAC113',3,'Sum of sample marks',sum([12,15,18]),45)
verify('BCAC113',3,'Average of sample marks',mean([12,15,18]),15)
for score, pct in [(12,48),(15,60),(18,72)]:verify('BCAC113',3,f'{score} out of revised maximum 25',100*score/25,pct)
verify('BCAC114',2,'Missing marker excluded from mean',mean(m for m in [60,-1,80] if m>=0),70)
verify('BCAC114',3,'Mean rounded to two decimals',round(mean([60,70,85]),2),71.67)
verify('BCAC114',6,'Record-weighted mean',mean([60,80,75]),215/3)
verify('BCAC114',6,'Unweighted group-mean average',mean([mean([60,80]),75]),72.5)
verify('BCAC115',2,'CPU A execution time in seconds',1e9*2/3e9,F(2,3))
verify('BCAC115',2,'CPU B execution time in seconds',1e9/2e9,.5)
verify('BCAM112',2,'Substitute x=2,y=1 into 2x+y',2*2+1,5)
verify('BCAM112',2,'Substitute x=2,y=1 into x+y',2+1,3)
verify('BCAM112',3,'Ordered officers chosen from six',perm(6,3),120)
verify('BCAM112',3,'Unordered committee chosen from six',comb(6,3),20)
verify('BCAM112',3,'Pair and representative from disjoint pools',comb(5,2)*comb(4,1),40)
verify('BCAM112',3,'T(16)=T(8)+1, base T(1)=1',1+log2(16),5)
verify('BCAM112',4,'Undirected degree sum',sum([2,3,2,1,1,1]),10)
verify('BCAM112',5,'Normalized vector squared length',F(3,5)**2+F(4,5)**2,1)
verify('BCAM112',5,'Volume of perpendicular triple',1*2*3,6)
verify('BCAM112',6,'Linear objective at optimal feasible vertex',max(3*x+2*y for x,y in [(0,0),(2,0),(2,2),(0,4)]),10)
w=0-.1*2*(0-3)
verify('BCAM112',6,'First gradient step',w,.6)
verify('BCAM112',6,'Loss after first gradient step',(w-3)**2,5.76)
verify('BCAC124',1,'Three-Boolean truth table size',len(list(product([True,False],repeat=3))),8)
verify('BCAC124',2,'Club members in at least one group',24+18-9,33)
verify('BCAC124',2,'Students in neither group',40-(24+18-9),7)
verify('BCAC124',4,'Two-symbol codes with repetition',len(list(product(range(4),repeat=2))),16)
verify('BCAC124',5,'Moves for three disks',2**3-1,7)
verify('BCAC125',2,'Fixed-width representation of -5 plus 7',(((-5)&255)+7)&255,2)
verify('BCAC125',2,'Hex representation of 25',int('19',16),25)
verify('BCAC125',2,'Octal representation of 25',int('31',8),25)
verify('BCAC125',3,'Word address of index three',1000+3*4,1012)
verify('BCAC125',5,'Four instructions through five ideal stages',5+4-1,8)
verify('BCAC125',6,'Address page number',0x12345ABC>>12,0x12345)
verify('BCAC125',6,'Address page offset',0x12345ABC&0xfff,0xABC)
verify('BCAC125',6,'Average memory access time (ns)',2+.05*60,5)
verify('BCAC125',6,'Amdahl speedup',1/(.5+.5/4),1.6)
verify('BCAM122',2,'First derivative of (x^2+1)/x at 2',1-F(1,4),F(3,4))
verify('BCAM122',3,'Maximum area at x=5',10*5-5**2,25)
verify('BCAM122',3,'Local maximum x^3-3x at -1',(-1)**3-3*(-1),2)
verify('BCAM122',3,'Local minimum x^3-3x at 1',1**3-3, -2)
verify('BCAM122',4,'Substitution definite integral',(2**4-1**4)/4,F(15,4))
verify('BCAM122',4,'Area: x minus x squared on [0,1]',F(1,2)-F(1,3),F(1,6))
verify('BCAM122',4,'Washer volume',pi*(F(1,3)-F(1,5)),2*pi/15)
verify('BCAM122',5,'Newton root step from 1.5',1.5-(1.5**2-2)/(2*1.5),F(17,12))
verify('BCAM122',5,'Two-interval trapezoid',(0+2*1+4)/2,3)
verify('BCAM122',5,'Two-interval Simpson estimate',(0+4*1+4)/3,F(8,3))
verify('BCAM122',6,'Degree-two exp approximation',1+.1+.1**2/2,1.105)
verify('BCAM122',6,'Taylor error bounded by stated remainder',exp(.1)-1.105<=exp(.1)*.1**3/factorial(3),True)
verify('BCAM122',6,'Infinite geometric sum',3/(1-.5),6)
x=[2,4,4,6]
for name,actual,val in [('mean',mean(x),4),('median',median(x),4),('mode',mode(x),4),('range',max(x)-min(x),4),('population variance',pvariance(x),2),('sample variance',variance(x),F(8,3)),('mean absolute deviation',mean(abs(a-mean(x)) for a in x),1)]:
    verify('BCAS232',2,name,actual,val)
x,y=[1,2,3],[2,4,3]
sxx=sum((v-mean(x))**2 for v in x);syy=sum((v-mean(y))**2 for v in y);sxy=sum((i-mean(x))*(j-mean(y)) for i,j in zip(x,y));b=sxy/sxx;a=mean(y)-b*mean(x)
verify('BCAS232',3,'Least-squares slope',b,.5);verify('BCAS232',3,'Least-squares intercept',a,2)
verify('BCAS232',3,'Pearson r',sxy/sqrt(sxx*syy),.5);verify('BCAS232',3,'Residual at x=2',4-(a+2*b),1)
verify('BCAS232',4,'Fault given flag',90/(90+90),.5)
verify('BCAS232',4,'P(R given club)',10/16,.625)
verify('BCAS232',5,'Exactly two on-time submissions',comb(3,2)*.8**2*.2,.384)
verify('BCAS232',5,'At least one Poisson event in 20 minutes',1-exp(-3*20/60),.6321,.0001)
verify('BCAS232',6,'One-sample t with n=16 and s=8',(52-50)/(8/sqrt(16)),1)
verify('BCAS232',6,'95% interval lower endpoint using stated critical value',52-2.131*(8/sqrt(16)),47.738)
verify('BCAS232',6,'95% interval upper endpoint using stated critical value',52+2.131*(8/sqrt(16)),56.262)
verify('BCAM233',1,'L1 norm',abs(-3)+abs(4),7);verify('BCAM233',1,'L2 norm',sqrt(9+16),5)
verify('BCAM233',2,'Muller quadratic step',2-4/(4+sqrt(8)),sqrt(2))
verify('BCAM233',2,'Nine-halving midpoint bound',1/2**10,F(1,1024))
verify('BCAM233',3,'Central interpolation at 1.5',1+.5*3+.5*(-.5)/2*2,2.25)
verify('BCAM233',3,'LU solution first equation',4*1.4+3.4,9);verify('BCAM233',3,'LU solution second equation',2*1.4+3*3.4,13)
xs,ys=[0,1,3],[1,2,10]
verify('BCAM233',4,'Interpolation from unequal nodes',sum(yi*prod((2-xj)/(xi-xj) for j,xj in enumerate(xs) if j!=i) for i,(xi,yi) in enumerate(zip(xs,ys))),5)
verify('BCAM233',5,'Two Euler steps at h=.1',1.1**2,1.21);verify('BCAM233',5,'Two second-order Taylor steps',1.105**2,1.221025)
verify('BCAM233',5,'Five-point Laplace centre',mean([10,20,30,40]),25)
verify('BCAM233',6,'3/8 rule for x cubed',3/8*(0+3+24+27),20.25)
verify('BCAM233',6,'Composite trapezoid, n=6',F(1,6)*(F(4,1)+sum(2*F(i,3)**2 for i in range(1,6))),F(73,27))
verify('BCAC234',3,'IT mean after targeted update',mean([74,80]),77)
verify('BCAC235',1,'Unordered pairs for sixteen students',len(list(combinations(range(16),2))),120)
verify('BCAC235',2,'Mean of three negative inputs',mean([-4,-2,-9]),-5)
verify('BCAC235',5,'Weight of the stated spanning tree',sum([1,2,5]),8)
checks_path=Path(__file__).resolve().parents[1]/'reports/worked-number-checks.json'
checks_path.write_text(json.dumps(checks,indent=2)+'\n')
print('Passed',len(checks),'identified numerical checks. The exact checked claims and results are in',checks_path.name)