## 1 | Limits and continuity | 4 hours
When a formula fails at a particular input, nearby outputs can still approach a definite value. Limits describe that approach; continuity asks whether the value actually assigned at the point agrees with it.
### Approaching a point from both sides
For f(x)=2x+1 near x=3, inputs 2.9 and 2.99 give 6.8 and 6.98; inputs 3.1 and 3.01 give 7.2 and 7.02. The values approach 7 from both sides. We write that the limit as x approaches 3 is 7. This statement concerns nearby x, not the one calculation f(3).

A finite two-sided limit requires matching left and right limits. A table is a useful prediction, but finitely many observations cannot rule out an abrupt change or oscillation between sampled points. Use an algebraic argument, a known limit, or an appropriate theorem to justify the value.
### Evaluating limits and using them in computing
For a polynomial, direct substitution works because the function is continuous. For a quotient, check the denominator. If substitution gives 0/0, do not report zero or infinity. Look for a common factor or a conjugate that removes the difficulty for nearby, nonzero differences.

1. For (x^2-9)/(x-3), factor the numerator as (x-3)(x+3).
2. For x not equal to 3, cancel x-3. The expression at nearby points is x+3.
3. Let x approach 3 to obtain 6. The cancellation did not define the original expression at 3.
4. Interpret it as an average change of x^2 per unit change from x=3. As the interval shrinks, it gives an instantaneous rate.

For (sqrt(1+h)-1)/h, multiply by the conjugate to get 1/(sqrt(1+h)+1) when h is nonzero. Its limit at zero is 1/2. The rearrangement also avoids subtracting nearly equal values in numerical calculations.
### Continuity and types of discontinuity
At an interior point a, check three requirements: f(a) exists; the two-sided limit exists; that limit equals f(a). Changing the value at one point can fix a removable gap or a mismatched value. It cannot fix a jump with different side limits. An infinite discontinuity, such as 1/x near zero, involves unbounded behaviour rather than a missing finite value.

Suppose a service charges 10 per unit up to a threshold, then applies an extra fixed fee immediately above it. Plot the cost on both sides: the fee can produce a genuine jump. Do not cancel it as if it were a removable algebraic hole. At an endpoint of a restricted domain, assess continuity using the applicable one-sided limit.
### Example
For f(x)=(x^2-4)/(x-2), cancel (x-2) for x not equal to 2. The resulting x+2 approaches 4. The original formula is undefined at 2; its limit is still 4. Assigning f(2)=4 makes the extended function continuous.
### Practice
Let g(x)=x+1 for x<1 and g(x)=3 for x>=1. Find both one-sided limits at 1 and decide whether redefining g(1) alone can restore continuity.
### Solution
The left limit is 2; the right limit is 3. The two-sided limit does not exist, so no choice of the single value g(1) can repair this jump.
### Check
If a formula gives 0/0 during substitution, what follows?
The limit is zero.
*Further analysis is required.
The limit certainly does not exist.
An indeterminate form can hide a finite limit, divergence, or different one-sided limits.

## 2 | Derivatives and differentiation rules | 9 hours
A derivative answers: if the input changes slightly near this point, how fast does the output change? Build that meaning from average rates before using shortcut rules.
### Average change, tangent slope, and units
Between inputs a and a+h, the average rate is [f(a+h)-f(a)]/h. On a graph this is the slope of a secant through two points. As h approaches zero, the secant may approach a tangent slope. That limiting slope is f'(a). A positive value means the function is increasing locally at that differentiable point; its size measures sensitivity.

If s(t) is distance in metres and t is seconds, s'(t) has units metres per second. A derivative is not the original output: s(3)=9 metres and s'(3)=6 metres/second can both be correct. In a small-step approximation, change in s is about s'(3) times the small change in time.
### Differentiation from first principles
Let f(x)=x^2. Substitute x+h into the whole function, not only into part of it. Subtract the entire old value, divide by the nonzero increment, simplify, then take the limit. Setting h to zero before simplification would create the meaningless expression 0/0.

1. Expand f(x+h)=(x+h)^2=x^2+2xh+h^2.
2. Subtract f(x)=x^2, leaving 2xh+h^2.
3. Divide by h, obtaining 2x+h for h nonzero.
4. Take the limit as h approaches zero: f'(x)=2x. At x=3 the slope is 6.

This also shows why adding a constant to f does not change its derivative: the constant cancels in the difference. A continuous graph may still have a corner; |x| at zero has unequal one-sided slopes and no derivative there.
### Chain, product, and quotient rules
Choose a rule by the expression's structure. A product u*v needs u'*v+u*v', not merely u'*v'. A quotient u/v needs (u'*v-u*v')/v^2 where v is nonzero. A composition f(g(x)) needs f'(g(x))*g'(x). The inner derivative accounts for how quickly the input to the outer function changes.

For (3x+1)^2, call u=3x+1. The derivative of u^2 is 2u with respect to u, and du/dx=3. Thus the result is 6(3x+1). For x^2*(3x+1)^2 use the product rule first, then the chain rule in the second factor. Expanding the polynomial provides an independent check.
### Trigonometric, exponential, and logarithmic derivatives
For angles in radians, sin x differentiates to cos x and cos x to -sin x. Exponential exp(x) differentiates to itself. For x>0, ln(x) differentiates to 1/x. These rules often appear inside a chain rule: d/dx of ln(2x+1) is 2/(2x+1), valid where 2x+1>0.

For 2^x, write exp(x*ln 2). Differentiation gives 2^x*ln 2. Contrast this with x^2, whose exponent is constant and whose derivative is 2x. Looking only at the printed superscript can cause the wrong rule; identify whether the variable is in the base or exponent.
### Higher derivatives up to third order
The second derivative is the derivative of the first, written f'' or d^2y/dx^2. The third derivative differentiates again. For y=x^3, y'=3x^2, y''=6x, y'''=6. If y is displacement and x is time, these represent velocity, acceleration, and change of acceleration, with different units at each level.

Do not confuse (f')^2 with f'': squaring a slope is not differentiating it again. At x=0 for x^3, the first and second derivatives are zero, but the third is not. This example is useful when a later extrema test is inconclusive.
### Example
For f(x)=x^2 exp(3x), the product rule gives 2x exp(3x)+x^2*3 exp(3x). The factor 3 comes from the chain rule. At x=1 this equals 5 exp(3). Ignoring the inner derivative would underestimate the exponential term's rate of change.
### Practice
Find the first three derivatives of f(x)=(2x+1)^3. Then compute the derivative of (x^2+1)/x at x=2 using a simpler equivalent expression.
### Solution
f'=6(2x+1)^2, f''=24(2x+1), and f'''=48. For x nonzero the quotient is x+1/x, with derivative 1-1/x^2. At x=2 it is 3/4.
### Check
What is the derivative of sin(4x), with x in radians?
cos(4x)
4 sin(4x)
*4 cos(4x)
The derivative of the outer sine is cosine and the derivative of the inner 4x supplies the factor four.

## 3 | Applications of derivatives | 6 hours
A rate tells you more than one number. Its sign explains where a quantity increases, its changes describe the curve's shape, and its zeros provide candidates for optimization rather than automatic answers.
### Increasing, decreasing, and critical points
Restrict attention to the function's domain. A critical number is an interior domain point where f'=0 or the derivative does not exist. Split the domain at candidates and test the sign of f' in each interval. Positive derivative throughout an interval gives increasing behaviour; negative gives decreasing behaviour.

For f=x^2-4x+1, f'=2x-4 vanishes at 2. Test x=1: f'=-2. Test x=3: f'=2. The function changes from decreasing to increasing, so x=2 is a local minimum with value -3. A plus-to-minus change would give a local maximum. No sign change means no such extremum from this test. A corner such as |x| may still be a minimum without f'=0.
### Concavity and the second-derivative test
Concavity describes whether slopes are increasing or decreasing. If f''>0 on an interval, the curve is concave up there; f''<0 gives concave down. A decreasing function can be concave up: for exp(-x), the first derivative is negative but the second is positive, so the downward slope becomes less steep.

At a stationary point a, f''(a)>0 implies a local minimum and f''(a)<0 a local maximum under the usual differentiability conditions. If f''(a)=0, the test says nothing definite. Do not label all such points maxima, minima, or saddle points. Return to sign charts or another justified test.
### Inflection points
An inflection point requires a change in concavity across a point of the graph. Solving f''=0 gives candidates, not confirmed inflections. Check the sign on both sides and report coordinates (a,f(a)), not only a root of an equation.

For f=x^3, f''=6x is negative left of zero and positive right of zero; (0,0) is an inflection with a horizontal tangent. For g=x^4, g''=12x^2 stays nonnegative and has no sign change at zero. Here (0,0) is a minimum, not an inflection. In a population graph, an inflection can signal a change from increasing growth rate to decreasing growth rate while the population itself still rises.
### Maximization, minimization, and rates of change
Translate the situation into variables with units and a constraint. Use the constraint to express the objective in one variable, identify the feasible interval, find interior candidates, and compare endpoints. A maximum of an algebraic expression outside the feasible domain is not a solution to the practical problem.

1. A rectangle has perimeter 20 m. If its width is x, its length is 10-x and 0<x<10.
2. Its area is A(x)=10x-x^2. A'=10-2x gives the candidate x=5.
3. A''=-2; the area increases then decreases, and the limiting endpoint areas are zero. The maximum is 25 square metres.
4. Check units and both dimensions: the answer is a 5 m by 5 m square, not "25 metres."

For related rates, distinguish the derivative with respect to radius from the derivative with respect to time. If A=pi*r^2, then dA/dt=2*pi*r*dr/dt. At r=3 cm growing at 2 cm/s, the area increases at 12*pi square cm/s. Differentiate before substituting the instant's radius.
### Example
A rectangle of perimeter 20 has sides x and 10-x. Its area A=10x-x^2 has derivative 10-2x, zero at x=5. A''=-2 and the endpoint areas are zero, so the absolute maximum is 25 square units at a 5 by 5 square.
### Practice
For f(x)=x^3-3x, identify local maxima, minima, and inflection points. Explain why the two stationary points have different roles.
### Solution
f'=3(x-1)(x+1) is positive before -1, negative between -1 and 1, and positive after 1. Thus (-1,2) is a local maximum and (1,-2) a local minimum. f''=6x changes sign at (0,0), an inflection point that is not stationary.
### Check
At an interior point f'=0 and f''=0. What can you conclude from those values alone?
There must be a local minimum.
*The second-derivative test is inconclusive.
There must be an inflection point.
Sign changes or other evidence are needed; different functions have different behaviour with these same derivative values.

## 4 | Integration and its applications | 10 hours
An antiderivative reverses differentiation. A definite integral accumulates signed contributions over an interval, making it useful for area, volume, distance, and total change.
### Indefinite and definite integrals
If F'=f, then the indefinite integral of f is F+C. For continuous f on [a,b], the fundamental theorem gives the definite integral F(b)-F(a). The constant cancels. The power rule integrates x^n to x^(n+1)/(n+1) for n not equal to -1; the exceptional 1/x gives ln|x|+C on an interval avoiding zero.

Substitution reverses the chain rule: choose u so its differential is present. Change the bounds when using a definite integral in u. Integration by parts follows from the product rule: integral u dv = uv - integral v du. Partial fractions split a proper rational function into simpler terms; divide first if the numerator degree is too large.
### Geometry from accumulation
Area between curves is the integral of top minus bottom after splitting where they cross. Signed integral alone can cancel positive and negative regions. For rotation around the x-axis, washers have area pi*(R^2-r^2); integrate that area along x. A smooth graph's arc length is the integral of sqrt(1+[f'(x)]^2), not the integral of the height.
### Example
Integrate 2x(x^2+1)^3 from 0 to 1. Let u=x^2+1, du=2x dx, and change bounds from 1 to 2. The integral is [u^4/4] from 1 to 2=(16-1)/4=15/4. Differentiating the antiderivative verifies the substitution.
### Practice
Find the area between y=x and y=x^2 on [0,1]. Then find the volume formed by rotating that region about the x-axis.
### Solution
The line is above the parabola on this interval, so area is integral(x-x^2)=1/2-1/3=1/6. The washer radii are x and x^2; volume is pi*integral(x^2-x^4)=pi*(1/3-1/5)=2pi/15. Area and volume have different units.
### Check
Why must a geometric-area calculation sometimes be split at a crossing?
*The upper and lower curves can exchange roles.
Every integral needs two substitutions.
The integration constant changes the area.
Area requires a nonnegative vertical difference; a single signed integral may cancel regions.

## 5 | Numerical computing | 10 hours
Numerical methods approximate quantities that may not have convenient exact forms. State the assumptions, error measure, and stopping criterion alongside every reported approximation.
### Roots, errors, and convergence
Round-off comes from finite precision; truncation comes from replacing an infinite or exact process with a finite approximation. For a continuous function with opposite signs at two endpoints, bisection retains the half containing a sign change. After k halvings the bracket width is (b-a)/2^k. Newton's method uses x_new=x-f(x)/f'(x). It can converge rapidly near a simple root but can fail for a poor start or a zero derivative.
### Interpolation, fitting, and quadrature
Interpolation passes through the supplied data points. Lagrange constructs basis polynomials that equal one at one node and zero at every other node. Least squares instead chooses a model minimizing the sum of squared residuals; it need not pass through each noisy observation. Extrapolating outside the sampled interval is more uncertain.

Composite trapezoidal integration sums linear segments. Simpson's 1/3 rule fits quadratics in pairs of equal-width subintervals and needs an even interval count. For sufficiently smooth functions, composite errors scale as h^2 and h^4 respectively. These rates require bounded appropriate derivatives and do not remove round-off.
### Example
For f(x)=x^2-2 on [1,2], f(1.5)=0.25, so bisection retains [1,1.5]. Newton's update from 1.5 is 1.5-0.25/3=1.4166667. The Newton estimate is closer to sqrt(2), but bisection supplies a guaranteed bracket under its assumptions.
### Practice
Estimate the integral of x^2 from 0 to 2 using two equal intervals with both trapezoidal and Simpson's 1/3 rules. Compare with the exact integral.
### Solution
With h=1, f values are 0,1,4. Trapezoidal gives (0+2*1+4)/2=3. Simpson gives (0+4*1+4)/3=8/3, which equals the exact integral. This exactness for a quadratic does not mean Simpson is exact for every function.
### Check
Which task fits a line to noisy data without requiring every point to lie on it?
Lagrange interpolation
*Least squares regression
Bisection
Least squares minimizes squared deviations between the model's predictions and observed responses.

## 6 | Sequences, series, and expansions | 9 hours
A sequence is an ordered list of terms; a series is the sum of terms. Infinite-series convergence is a statement about the limit of partial sums.
### Progressions and convergence
An arithmetic progression has a_n=a_1+(n-1)d and S_n=n(a_1+a_n)/2. A geometric progression has a_n=a_1*r^(n-1) and, for r not equal to 1, S_n=a_1(1-r^n)/(1-r). For |r|<1 its infinite sum is a_1/(1-r).

A necessary condition for a series to converge is a_n approaching zero, but this alone is not sufficient: the harmonic series diverges. For a ratio test, a limiting absolute ratio below one implies absolute convergence, above one divergence, and exactly one is inconclusive.
### Binomial theorem, induction, and recursion
For a nonnegative integer n, the coefficient of a^(n-k)b^k in (a+b)^n is n choose k. Induction proves a claim for all integers from a starting point by proving a base case and the implication from k to k+1. A recurrence similarly defines a term from earlier terms, but a computed example is not an inductive proof.
### Taylor and Maclaurin approximations
Taylor expands f near a using f(a), f'(a)(x-a), f''(a)(x-a)^2/2!, and higher derivatives. Maclaurin is Taylor with a=0. More terms improve an approximation only where the expansion behaves appropriately; check the interval and remainder. Local approximations describe the slope and curvature of a loss in optimization.
### Example
At x=0.1, the degree-two Maclaurin polynomial of exp(x) is 1+x+x^2/2=1.105. The next term is about 0.0001667. A remainder bound on [0,0.1] is exp(0.1)*0.1^3/6, about 0.0001842. Reporting a bound distinguishes a justified approximation from simply truncating digits.
### Practice
Prove 1+2+...+n=n(n+1)/2 by induction. Then find the infinite sum 3+1.5+0.75+... and justify convergence.
### Solution
At n=1 both sides equal 1. Assuming the formula at k, add k+1: k(k+1)/2+(k+1)=(k+1)(k+2)/2. This proves the next case. The geometric series has a_1=3 and ratio 0.5, so it converges to 3/(1-0.5)=6.
### Check
What makes a Taylor expansion a Maclaurin expansion?
It contains exactly three terms.
It is used only for polynomials.
*Its expansion point is zero.
Maclaurin denotes the choice a=0, not a particular degree or function.