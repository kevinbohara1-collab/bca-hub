## 1 | Numerical analysis, error, and convergence | 4T + 4P
A calculator can print many digits and still give a poor approximation. Numerical analysis asks what problem was solved, how close the computed answer is, and how much work was needed to obtain it.
### Numerical problems and approximations
An analytical solution describes a result exactly, such as sqrt(2). A numerical solution gives a usable approximation, such as 1.4142. This is useful when an exact expression is unavailable, expensive, or not the required output. State the input, sought result, method, tolerance, and verification.

Absolute error is |approximation-exact|. Relative error divides this by |exact| when the exact value is nonzero. A 0.1-unit error is small compared with 1000 but large compared with 0.2. If the exact answer is unknown, distinguish an estimated error or bound from a measured true error. A residual tells how well an equation is satisfied, not always how close the estimate is to the true answer.
### Floating-point representation and arithmetic
A floating-point number uses a finite significand and exponent. Binary64 can represent many useful values but not every real number. Decimal 0.1 has no finite binary fraction representation, so storing it requires rounding. Therefore `0.1 + 0.2` may display 0.30000000000000004. Printing fewer digits changes presentation, not the underlying stored value.

Arithmetic is not exactly associative in finite precision. Adding a tiny value to a very large number can lose the increment at that precision. Subtracting two nearly equal approximations can amplify their relative error in the small difference. Use a tolerance appropriate to the scale and the calculation, not exact equality for every computed real-valued result.
### Significant digits and honest reporting
Significant digits communicate meaningful precision. Leading zeros locate a decimal point but are not significant: 0.00450 has three significant digits when written as a measured value. The final zero conveys precision, unlike simply writing 0.0045. Scientific notation makes claims explicit: 1.20 times 10^3 communicates three significant digits.

If sqrt(2) is approximated by 1.41, the absolute error is about 0.00421356 and relative error about 0.00298, or 0.298%. Extra zeros in 1.410000 do not improve the approximation. Carry adequate working precision, and round for reporting after the calculation unless a stated algorithm requires intermediate rounding.
### Round-off, local truncation, and global truncation
Round-off error arises from finite representation and arithmetic. Truncation error arises from replacing an exact process with a finite approximation, even with perfect arithmetic. For exp(x), retaining 1+x and dropping higher powers introduces truncation; rounding the resulting sum introduces a separate error.

In a stepping method, local error measures error in one step started from the exact previous state. Global error compares the accumulated numerical state after several steps with the exact state at that time. For Euler's method on a smooth well-behaved problem, one-step state error is O(h^2) and global error over a fixed interval is O(h). Some books divide local error by h; state the convention. Global error includes propagation, not just a simple unqualified sum of absolute local errors.
### Norms and convergence criteria
A norm gives one nonnegative size to a vector. For (-3,4), the 1-norm is 3+4=7, the 2-norm is sqrt(9+16)=5, and the infinity norm is max(3,4)=4. Label the norm when reporting a tolerance because the same vector has different numerical sizes under different norms.

For an iterative solve, examine both change in the estimate and equation residual. In Ax=b the residual is b-Ax. A scaled update test might compare the change with absolute tolerance plus relative tolerance times the current magnitude. An absolute component matters near zero. Stop after a maximum iteration count and report failure to reach tolerance rather than returning a misleading success. A small residual can coexist with noticeable solution error when a problem is ill-conditioned.
### Efficient and stable computation
Efficiency concerns time and memory; stability concerns how calculation amplifies numerical errors. They are related but not identical. Horner's form evaluates a polynomial such as 2x^3+3x^2-4x+5 as ((2x+3)x-4)x+5, reusing intermediate work without computing each power independently.

For sqrt(1+x)-1 near x=0, multiply numerator and denominator by sqrt(1+x)+1 to get x/(sqrt(1+x)+1). The second form avoids subtracting nearly equal numbers. Test both at x=1e-12 and compare with the leading approximation x/2. A more accurate formula can use the same precision as a less reliable one; buying more digits is not the only solution.
### Example
For small x, sqrt(1+x)-1 loses significant digits through cancellation. Rationalizing gives x/(sqrt(1+x)+1), mathematically equivalent where defined but often more accurate near zero. Compare both at x=1e-12 instead of trusting the expression with more printed digits.
### Practice
Compute the three vector norms of v=(-3,4). In Python, compare 0.1+0.2 with 0.3 exactly and with a reasonable tolerance.
### Solution
The norms are 7, 5, and 4 respectively. On typical IEEE binary64 Python, `0.1+0.2 == 0.3` is False. `math.isclose(0.1+0.2, 0.3)` is True. Choose tolerances according to the problem's scale; a tolerance acceptable for a survey may be unsuitable for a small physical measurement.
### Check
Which error arises because an infinite Taylor series is replaced by finitely many terms?
Input transcription only
*Truncation error
Network latency
The mathematical process is truncated even if every retained arithmetic operation were exact.

## 2 | Computation of roots | 6T + 6P
A root is an input where f(x)=0. Some methods keep a guaranteed interval containing a root; others use a curve's local shape to take faster but less secure steps. Choose and justify the method before reporting digits.
### Locating candidate roots graphically
Plot f(x) and look for crossings or contacts with the horizontal axis. Alternatively, a solution of g(x)=h(x) is an intersection of their graphs; define f=g-h to turn it into a root problem. A graph helps select a starting interval and notice multiple roots, but pixel resolution and plot range can conceal important behaviour.

For f=x^2-2, f(1)=-1 and f(2)=2 suggest a positive root between 1 and 2, while symmetry gives a negative one. An even-multiplicity root such as (x-1)^2 touches the axis without a sign change. A sign change across a discontinuity such as 1/x does not establish a zero: check continuity.
### Bisection: preserve a bracket
For continuous f with opposite endpoint signs, the intermediate value theorem guarantees at least one root in [a,b]. Compute the midpoint m and keep the half whose endpoints have opposite signs, returning immediately if f(m)=0. After each halving the width decreases predictably regardless of curve steepness.

```table
Bisection trace for f(x)=x squared minus 2
Current interval | Midpoint | Sign at midpoint | Retained interval
[1, 2] | 1.5 | Positive | [1, 1.5]
[1, 1.5] | 1.25 | Negative | [1.25, 1.5]
[1.25, 1.5] | 1.375 | Negative | [1.375, 1.5]
```

After k halvings the midpoint of the remaining bracket has an absolute error no greater than (b-a)/2^(k+1). Be clear whether a reported iteration counts the original midpoint evaluation or the number of completed halvings.
### Fixed-point iteration
Rewrite f(x)=0 as x=g(x), then update x_next=g(x). Algebraically equivalent choices of g can behave differently. If g maps a closed interval into itself and |g'| is bounded by q<1 there, distances shrink and the iteration converges to the interval's unique fixed point. A rearrangement alone is not a convergence proof.

For sqrt(2), g(x)=(x+2/x)/2 gives 1.5, 1.416667, 1.414216 from initial x=1. In contrast g(x)=2/x cycles between 1 and 2 from the same start. Both have a positive fixed point sqrt(2), but only the first sequence approaches it. Examine the residual x^2-2 and impose a finite iteration limit.
### Muller's method: a quadratic through three points
Muller's method uses three recent points to fit a quadratic, then chooses a root of the fitted curve as the next estimate. Let h1=x1-x0 and h2=x2-x1. Compute slopes d1=(f1-f0)/h1 and d2=(f2-f1)/h2. Around x2 use a=(d2-d1)/(h2+h1), b=d2+h2*a, c=f2. For the step h, solve a*h^2+b*h+c=0.

Use h=-2c/[b plus or minus sqrt(b^2-4ac)], choosing the denominator with larger magnitude to reduce cancellation. Check repeated nodes, zero denominators, and the linear case a=0. A negative discriminant requires complex arithmetic or a different strategy for a real-only solver.

For f=x^2-2 at 0,1,2, the fitted shifted coefficients are a=1,b=4,c=2. The chosen step is -4/(4+sqrt(8)), approximately -0.585786. Adding it to 2 gives 1.414214. One step succeeds because f itself is exactly the fitted quadratic; general functions will usually require more.
### Newton-Raphson and its limitations
A tangent at x_n has height f(x_n) and slope f'(x_n). Where that tangent reaches zero is x_next=x_n-f(x_n)/f'(x_n). This explains both the update and the risk: a nearly horizontal tangent creates a huge step. Near a simple root with a sufficiently smooth function and suitable starting point, convergence can be quadratic.

For x^2-2 starting from 1.5, f=0.25 and f'=3. The next estimate is 1.4166667; the following estimate is about 1.4142157. Check the actual function after each update. If a derivative vanishes, the estimate leaves the permitted domain, or the residual stops improving, a bracketed alternative may be more dependable.
### Generalized Newton formulas for multiple roots
At a root with multiplicity m>1, ordinary Newton steps generally converge more slowly because the function flattens near the root. When m is known, use x_next=x-m*f/f'. With f=(x-2)^2, at x=3 ordinary Newton gives 2.5, while the modified step with m=2 gives exactly 2. Test for a root before dividing by f' at the next step.

When multiplicity is not known, applying Newton to u=f/f' leads to x_next=x-(f*f')/[(f')^2-f*f'']. This needs a second derivative and a safe denominator; it is not automatically superior in finite precision. State the assumptions and stopping checks, and do not insert an arbitrary multiplicity merely to accelerate an example.
### Example
To solve x^2-2=0 begin with [1,2]. Midpoints 1.5, 1.25, 1.375 give signs positive, negative, negative, leaving [1.375,1.5]. The next midpoint estimate has error at most 0.0625. The midpoint need not have a smaller residual at every individual step; the interval guarantee is the important invariant.
### Practice
How many bisection halvings of [1,2] guarantee a final midpoint error at most 0.001? Implement the method with a finite iteration limit.
### Solution
After k halvings the bound is 1/2^(k+1). Nine halvings suffice, since 1/1024 is below 0.001.

```python
def bisect(f, a, b, tol=0.001):
    fa, fb = f(a), f(b)
    if fa == 0: return a, 0
    if fb == 0: return b, 0
    if fa * fb > 0 or a >= b or tol <= 0:
        raise ValueError("Need an ordered bracket and positive tolerance")
    for k in range(101):
        m = (a + b) / 2
        fm = f(m)
        if fm == 0 or (b-a)/2 <= tol: return m, k
        if fa * fm < 0: b = m
        else: a, fa = m, fm
    raise RuntimeError("Iteration limit reached")
```
### Check
Which condition supports bisection's sign-change guarantee?
The function is strictly positive throughout.
The derivative is always one.
*The function is continuous on the bracket with opposite endpoint signs.
The intermediate value theorem guarantees a zero in that interval when these conditions hold.

## 3 | Systems of linear algebraic equations | 6T + 8P
A linear system asks for one vector satisfying several equations at once. Begin with a small system you can verify by substitution, then distinguish direct elimination from methods that build progressively better estimates.
### Gauss central differences: distinguish the two Gauss topics
The supplied outline lists the Gauss central difference formula here. It is an interpolation technique for equally spaced data, not Gaussian elimination for Ax=b. Around a central node x0, let p=(x-x0)/h. A quadratic Gauss-forward central interpolation uses y0+p*Delta y0+[p(p-1)/2]*Delta^2 y_minus1. Higher-degree formulas take further differences near the centre.

For y=x^2 at x=0,1,2 choose central node 1 and h=1. Then y0=1, Delta y0=4-1=3, and Delta^2 y_minus1=4-2*1+0=2. At x=1.5, p=0.5; the estimate is 1+1.5-0.25=2.25. The equal-spacing interpolation unit develops these tables further. Do not try to row-reduce these differences as though they were an equation system.
### Gaussian elimination and back substitution
Write [A | b] so every row operation acts on coefficients and right-hand side together. Select a nonzero pivot, eliminate entries below it, then solve the triangular system from the bottom upward. Partial pivoting swaps in a largest available absolute pivot from the current column to improve numerical behaviour.

1. For 2x+y=5 and 4x+3y=11, retain the first row for this exact hand calculation.
2. Replace row 2 by row 2 minus twice row 1: [0,1 | 1].
3. Read y=1, then solve 2x+1=5 to get x=2.
4. Check 4*2+3*1=11. A row [0,0 | nonzero] would instead signal inconsistency; a free variable may signal non-uniqueness when the system is consistent.
### Gauss-Jordan reduction
Gaussian elimination stops at triangular form. Gauss-Jordan normalizes pivots to one and eliminates above each pivot as well as below, producing reduced row-echelon form. For a nonsingular square matrix, reducing [A | b] gives [I | x], so no final back substitution is required.

Continue the example [2,1 | 5]; [0,1 | 1]. Subtract row 2 from row 1 to get [2,0 | 4], then divide row 1 by 2 to get [1,0 | 2]. The second row says y=1. Extra elimination makes the result explicit but also entails extra arithmetic compared with a simple one-right-hand-side solve.
### Jacobi iteration
Isolate each unknown on the diagonal and update every component using only the previous vector. Keep a separate new vector; changing the old values in place changes the algorithm. Suitable convergence conditions matter: strict row diagonal dominance is sufficient, not necessary for every converging system.

For 4x+y=9 and x+3y=7, write x_new=(9-y_old)/4 and y_new=(7-x_old)/3. From (0,0), the first vector is (2.25,2.33333). The second is ((9-2.33333)/4,(7-2.25)/3), approximately (1.66667,1.58333). Both equations in the second sweep used the same first vector.
### Gauss-Seidel iteration
Sweep through the unknowns in a stated order and reuse each newly calculated value immediately. For the same system, x starts at 2.25, then y=(7-2.25)/3=1.58333 in the first sweep. This is already different from Jacobi, even though both methods aim for (20/11,19/11).

Gauss-Seidel may require fewer iterations for suitable matrices but does not always converge. Reordering equations or unknowns can affect the process. When comparing iteration counts, hold the initial vector, residual norm, tolerance, precision, and stopping cap fixed. Different stopping conditions can make a poor comparison appear convincing.
### Matrix inversion method
If A is square and nonsingular, x=A_inverse*b. One way to compute the inverse is to row-reduce [A | I] to [I | A_inverse]. For a two-by-two matrix use the determinant formula only when the determinant is nonzero. Check A*A_inverse against the identity; satisfying just one entry is not enough.

For A=[[2,1],[1,1]], its inverse is [[1,-1],[-1,2]]. With b=(5,3), multiplication gives x=(2,1). An inverse is useful for understanding the transformation, but forming it explicitly generally costs more and can be less numerically attractive than directly solving for x. Do not interpret a software-produced number as evidence of invertibility when the matrix is singular or badly conditioned.
### Factorization and repeated right-hand sides
LU decomposition stores elimination work as lower and upper triangular factors. With pivoting the relation is PA=LU. Solve Ly=Pb by forward substitution, then Ux=y by back substitution. If a second b arrives with the same A, reuse the factors rather than repeating elimination.

For A=[[4,1],[2,3]], multiplier 0.5 gives L=[[1,0],[0.5,1]], U=[[4,1],[0,2.5]]. Multiply the factors to confirm the original A. The saved multiplier belongs in L, not in the zeroed position of U. The worked practice below applies these factors to b=(9,13).
### General iteration and stopping rules
Many stationary schemes can be written x_next=B*x+c. Define the error as the current vector minus an exact fixed point; the next error is B times the current error. This explains why some updates shrink error and others amplify it. A matrix norm of B below one is a useful sufficient contraction condition; more advanced analysis uses its spectral radius.

For a practical report, log the iteration number, current vector, maximum component change, and norm of b-Ax. Use a positive tolerance and a finite cap. If the cap is reached, report nonconvergence instead of printing the final vector as an exact solution. Verify a successful result in the original equations, not only in a rearranged formula.
### Partition methods and block elimination
Partition a large system into blocks of unknowns u and v. In Au+Bv=f and Cu+Dv=g, solve the first block relation for u in terms of v when A is invertible. Substitution gives (D-C*A_inverse*B)v=g-C*A_inverse*f. This smaller coefficient block is the Schur complement. In computation, solve systems with A rather than explicitly forming its inverse.

The scalar example 2u+v=5, u+2v=4 shows the same idea. From the first equation u=(5-v)/2. Substituting into the second gives 5/2+(3/2)v=4, so v=1 and u=2. A block method repeats the same elimination with compatible matrices instead of scalars. Check block dimensions and invertibility before performing the reduction.
### Example
For 4x+y=9 and x+3y=7 start at (0,0). One Jacobi sweep gives (9/4,7/3). One Gauss-Seidel sweep gives x=2.25 then y=(7-2.25)/3=1.58333. Both aim at the exact solution (20/11,19/11). Check with a residual rather than comparing just the last update.
### Practice
Factor A=[[4,1],[2,3]] into unit-lower L and upper U, then solve for b=(9,13). Verify the original equations.
### Solution
The multiplier is 2/4=0.5. L=[[1,0],[0.5,1]], U=[[4,1],[0,2.5]]. Forward substitution gives y=(9,8.5); back substitution gives x2=3.4 and x1=1.4. Check: 4*1.4+3.4=9 and 2*1.4+3*3.4=13.
### Check
What distinguishes a Gauss-Seidel sweep from a Jacobi sweep?
*It uses updated components within the same sweep.
It always constructs the full inverse.
It works only for a diagonal matrix.
Jacobi uses a complete old vector; Gauss-Seidel incorporates the newest available values.

## 4 | Interpolation at equal and unequal intervals | 7T + 3P
Interpolation constructs a function matching observed values at given nodes. State node spacing, interpolation degree, and where the requested point lies relative to the data.
### Equal spacing and finite differences
For step h, forward difference Delta y_i=y_(i+1)-y_i and backward difference nabla y_i=y_i-y_(i-1). Build higher differences by repeating subtraction. Newton-Gregory forward uses p=(x-x0)/h and y0+p*Delta y0+p(p-1)*Delta^2 y0/2!+... . Use a backward expansion around the final node with p=(x-xn)/h and coefficients p(p+1)/2! for the second difference.

Gauss forward/backward central formulas choose differences around an interior node. Stirling averages suitable central expansions and is useful near a central node. Bessel uses differences about two middle nodes and is useful near their midpoint. These finite-difference formulas assume equal spacing; do not substitute an average h for genuinely unequal intervals.
### Divided differences and error
For distinct unequal nodes, first divided difference f[x0,x1]=(y1-y0)/(x1-x0). Recursively subtract adjacent lower-order divided differences and divide by the full node span. Newton's polynomial is f[x0]+(x-x0)f[x0,x1]+(x-x0)(x-x1)f[x0,x1,x2]+... . At equal spacing the kth divided difference equals the kth forward difference divided by k!*h^k.

Two nodes give a linear interpolant, three give a quadratic (possibly of lower degree). More nodes do not automatically improve accuracy: oscillation, noise, and extrapolation matter.
### Example
Use nodes (0,1),(1,2),(3,10). First divided differences are 1 and 4. The second is (4-1)/(3-0)=1. Thus P(x)=1+x+x(x-1)=1+x^2, so P(2)=5. All three nodes are matched even though the spacings differ.
### Practice
Interpolate through (0,1),(1,4),(2,9) at x=1.5 using forward differences. Check with a general Lagrange implementation.
### Solution
The differences are 3,5 and second difference 2. P=1+1.5*3+[1.5*0.5/2]*2=6.25.

```python
from math import prod
def lagrange(xs, ys, x):
    if len(xs) != len(ys) or not xs or len(set(xs)) != len(xs):
        raise ValueError("Use distinct nodes and paired observations")
    return sum(ys[i] * prod((x-xj)/(xs[i]-xj)
               for j, xj in enumerate(xs) if j != i)
               for i in range(len(xs)))
```
### Check
Which method naturally accommodates unequally spaced distinct nodes?
Unmodified Newton-Gregory forward with one fixed h
*Newton divided differences
A central table assuming constant spacing
Divided differences use the actual separation of each pair or group of nodes.

## 5 | Ordinary and partial differential equations | 5T + 5P
An ordinary differential equation describes change in one independent variable. A partial differential equation relates derivatives across multiple variables, often space and time.
### Initial value problems and stepping
For y'=f(t,y) with y(t0)=y0, Euler advances by y_next=y+h*f(t,y). It follows the tangent over one step, then recomputes the slope. Under standard smoothness and stability conditions its one-step state error is O(h^2) and its global error over a fixed interval is O(h). A small step improves resolution but increases computational work.

Taylor methods include higher derivatives: y_next=y+h*y'+h^2*y''/2+... . For y'=f(t,y), the total derivative y''=f_t+f_y*f; replacing it by f_t alone loses the dependence on y. Higher-order methods require more derivative information.
### Laplace and Poisson equations
In two dimensions the Laplacian is u_xx+u_yy. Laplace's equation sets it to zero; Poisson's sets it to a prescribed source g, subject to a chosen sign convention. Boundary conditions determine a boundary-value problem, unlike an initial value alone. On a uniform square grid, the five-point approximation is (east+west+north+south-4*centre)/h^2=g. For g=0 the interior value is the mean of its four neighbours.
### Example
For y'=y, y(0)=1, take h=0.1. Euler gives 1.1 then 1.21 at t=0.2. The exact value exp(0.2) is approximately 1.22140. A second-order Taylor step multiplies by 1+h+h^2/2=1.105, so two steps give 1.221025, closer for this smooth example.
### Practice
Implement Euler for a supplied function. For a Laplace-grid point with neighbour values 10,20,30,40, estimate the centre and state the assumption behind the average.
### Solution
```python
def euler(f, t, y, h, steps):
    for _ in range(steps):
        y = y + h * f(t, y)
        t = t + h
    return t, y
print(euler(lambda t, y: y, 0, 1, 0.1, 2))
```
The grid centre is 25 under a uniform square spacing, zero source, and the five-point stencil. For Poisson with nonzero g the centre is (sum of neighbours - h^2*g)/4.
### Check
Which extra condition selects a particular solution of a first-order initial value problem?
*The value of y at a specified starting t
Only the printer resolution
The number of decimal places displayed
The differential equation specifies a rate; the initial value anchors the particular trajectory.

## 6 | Numerical differentiation and integration | 4T + 6P
Finite differences estimate derivatives from samples; quadrature estimates integrals from weighted sample values. The best rule depends on spacing, smoothness, and available observations.
### Difference estimates
Forward derivative is [f(x+h)-f(x)]/h; backward uses [f(x)-f(x-h)]/h. Both are normally first-order accurate. Central difference [f(x+h)-f(x-h)]/(2h) cancels leading terms and is second-order for sufficiently smooth f. Boundaries may force a one-sided stencil. Making h arbitrarily tiny amplifies cancellation and measurement noise.
### Composite quadrature rules
For n equal intervals, h=(b-a)/n. Trapezoidal weights are 1,2,...,2,1 times h/2. Simpson's 1/3 weights are 1,4,2,4,...,4,1 times h/3 and require even n. Simpson's 3/8 requires n divisible by 3: endpoints weight 1, internal multiples of 3 weight 2, other interior nodes weight 3, with factor 3h/8.

These rules integrate local interpolation polynomials. Under smoothness assumptions trapezoidal composite error scales as h^2, while both composite Simpson rules scale as h^4. A discontinuity or irregular spacing invalidates a rote application of those guarantees. Compare refined estimates and, where possible, an exact integral.
### Example
Integrate x^3 from 0 to 3 using Simpson's 3/8 with h=1. Values are 0,1,8,27. The estimate is (3/8)*(0+3*1+3*8+27)=20.25, equal to 3^4/4. Three intervals suit the 3/8 rule but not the composite 1/3 rule.
### Practice
Write one composite routine that validates n before choosing trapezoidal, Simpson 1/3, or Simpson 3/8. Check it on x^2 over [0,2] using n=6.
### Solution
```python
def integrate(f, a, b, n, rule):
    if not isinstance(n, int) or n <= 0: raise ValueError("Positive interval count required")
    h = (b-a)/n
    y = [f(a+i*h) for i in range(n+1)]
    ends = y[0]+y[-1]
    if rule == "trap": return h/2*(ends+2*sum(y[1:-1]))
    if rule == "1/3" and n%2 == 0:
        return h/3*(ends+sum((4 if i%2 else 2)*y[i] for i in range(1,n)))
    if rule == "3/8" and n%3 == 0:
        return 3*h/8*(ends+sum((3 if i%3 else 2)*y[i] for i in range(1,n)))
    raise ValueError("Rule and interval count are incompatible")
```
Both Simpson estimates are 8/3 up to rounding. The trapezoidal estimate is 73/27, slightly larger because the curve is convex.
### Check
Can a five-interval uniform grid use the ordinary composite Simpson 1/3 rule over the entire grid?
Yes, because five nodes are always enough.
*No, the interval count must be even.
Yes, after rounding the final result.
The 1/3 rule uses intervals in pairs. Choose a valid partition or an appropriate combination of methods.