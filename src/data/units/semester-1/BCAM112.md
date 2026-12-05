## 1 | Logic and discrete structures | 10 hours
Imagine writing the rule that lets a student register for a class. You need to say who is eligible, combine conditions, and match each student to a record. Logic, sets, relations, and functions give these everyday decisions precise meanings.
### Propositional and predicate logic
A proposition is a statement that can be true or false. Let P mean "the form is complete" and Q mean "the fee is paid." P AND Q requires both; P OR Q allows either or both. NOT P reverses the first condition. "If P then Q" promises that a true P will not occur with a false Q. It does not promise that Q can happen only because of P.

A predicate has an input: Passed(x) is not a complete claim until x is specified or quantified. "Every student passed" ranges over all students in a stated class. One failing student disproves it. Its negation is "at least one student did not pass," not "no student passed." When translating a sentence, write the domain first, then the property, then the quantifier.
### Sets and operations on membership
A set records which objects belong. The lists 1,2,2 and 2,1 describe the same set {1,2}; neither repetition nor order adds a member. Let P={Asha,Bina} be a Python club and M={Bina,Chandra} a maths club. Their union is {Asha,Bina,Chandra}; their intersection is {Bina}. P minus M is {Asha}, while M minus P is {Chandra}.

For a complement, state the universal set. If the class also includes Dipak, the complement of P in this four-person class is {Chandra,Dipak}. An empty set has zero members; {0} has one. These distinctions matter when a search returns no records rather than one record containing the value zero.
### Ordered pairs and relations
An ordered pair assigns meaning to position: (student,course) is not interchangeable with (course,student). If S={A,B} and C={IT,Math}, the Cartesian product contains four possible enrolments. A relation R is any subset: {(A,IT),(A,Math),(B,IT)} records three actual enrolments. Draw students on the left, courses on the right, and one arrow per pair.

The domain represented in R is {A,B}; the set of reached course values is {IT,Math}. A relation can associate A with two courses. This is allowed for a relation, but not for a function from a student to one enrolled course. In a database, each pair may become a row, not another column in the student's name record.
### Functions: one-to-one, onto, and bijective
A function gives exactly one output for every input in its domain. Three separate tests help. **Well-defined:** does every input have one result? **Injective:** do any two different inputs share a result? **Surjective:** is every declared codomain member reached? An injective and surjective function is bijective, so each output identifies exactly one input.

1. For f:{1,2,3} to {2,4,6,8}, with f(x)=2x, list outputs 2,4,6.
2. None repeats, so the rule is injective.
3. The value 8 is missed, so it is not surjective onto this codomain.
4. Restrict the codomain to {2,4,6}; the same calculation is now bijective. Its inverse there is y/2.
### Boolean algebra, gates, and truth tables
A gate implements a Boolean rule on bit values. Wire two switches to an AND gate to light a lamp only when both switches are on. A truth table tests every possible input instead of one convenient example. With two inputs there are four rows, and with n independent inputs there are 2^n.

```table
Testing an AND gate and its negation
A | B | A AND B | NOT(A AND B)
0 | 0 | 0 | 1
0 | 1 | 0 | 1
1 | 0 | 0 | 1
1 | 1 | 1 | 0
```

To check De Morgan's law, compute (NOT A) OR (NOT B) for each row. Its column is also 1,1,1,0, proving equivalence for Boolean inputs. In a program, "not both checks passed" therefore means "at least one check failed," not "both checks failed."
### Example
Let f map {1,2,3} into {2,4,6,8} by f(x)=2x. The outputs 2,4,6 are distinct, so f is injective. It misses 8, so it is not surjective. Changing the codomain to {2,4,6} makes the mapping bijective without changing any computed output.
### Practice
Let A={1,3,5} and B={3,4,5}. Find the intersection and A minus B. Express "not in both" with OR and NOT.
### Solution
The intersection is {3,5}; A minus B is {1}. For any candidate x, not(x in A and x in B) is equivalent to (x not in A) or (x not in B). An element may still belong to one of the two sets.
### Check
Which condition makes a mapping surjective?
All inputs are different numbers.
*Every codomain element is an output.
There is only one possible output.
Onto is a coverage condition on the specified codomain, not a condition on the number of inputs alone.

## 2 | Linear algebra for computing | 10 hours
A matrix is a rectangular arrangement of numbers with a defined purpose. The same array might hold pixel values, coefficients of equations, or a transformation. Label rows and columns before performing arithmetic.
### Matrices, dimensions, and entries
A matrix with m rows and n columns has dimension m by n. Entry a_ij is in row i and column j. A row vector has one row; a column vector has one column. A square matrix has equally many rows and columns. The identity matrix has ones on its main diagonal and zeros elsewhere, so multiplying by it leaves compatible vectors unchanged.

For A=[[2,1],[1,3]] and x=(u,v) as a column, Ax is (2u+v,u+3v). Read one row at a time: the first row specifies the first output. This connects what looks like a table of four numbers to a machine that transforms two inputs into two outputs.
### Addition, multiplication, and transpose
Addition combines corresponding entries and needs matching dimensions. Transpose exchanges rows and columns: [[1,2,3],[4,5,6]] becomes [[1,4],[2,5],[3,6]]. Multiplication is not entry-by-entry: take a row from the left matrix and a column from the right, multiply paired entries and sum.

Multiply [[1,2],[0,1]] by [[3],[4]]: the outputs are 1*3+2*4=11 and 0*3+1*4=4. The inner dimensions, 2 and 2, must agree. The outer dimensions, 2 and 1, describe the result. Swapping factors can change the result or make the product undefined.
### Determinants and singularity
For [[a,b],[c,d]], compute determinant ad-bc. Geometrically its absolute value scales area; its sign distinguishes orientation. For [[2,0],[0,3]], the unit square becomes a rectangle of area 6, and the determinant is 6. For [[1,2],[2,4]], the second row is twice the first, so the determinant is 4-4=0.

A zero determinant in a square coefficient matrix means there is no unique solution. It does not always mean no solution: x+2y=3 and 2x+4y=6 describe the same line, whereas changing the second right-hand side to 7 creates incompatible lines. Always inspect the right-hand side too.
### Matrix inverses
An inverse reverses a transformation, so A_inverse*A and A*A_inverse both give the identity. For a two-by-two matrix with nonzero determinant, swap a and d, change the signs of b and c, and divide every resulting entry by ad-bc. This is not the same as taking the reciprocal of each entry.

For [[2,1],[1,1]] the determinant is 1, so the inverse is [[1,-1],[-1,2]]. Check the first row of the product: 2*1+1*(-1)=1 and 2*(-1)+1*2=0. The other row gives 0,1. A matrix collapsing different inputs to the same output cannot be reversed uniquely.
### Rank and independent information
Rank counts the number of independent row directions, equivalently independent column directions. To find it, reduce the matrix using valid row operations and count pivot positions. Do not count nonzero entries: many entries may express the same relationship.

For [[1,2,3],[2,4,6],[0,1,1]], subtract twice row 1 from row 2. That row becomes zero; rows 1 and 3 still provide different pivot positions. Rank is 2. In a set of measurements, a column equal to twice another adds a value but not an independent direction of variation.
### Linear systems: eliminate or use an inverse
Write coefficients as A, unknowns as x, and known totals as b. In Gaussian elimination the augmented row includes its right-hand side; apply every operation to the entire row. A nonzero pivot permits elimination below it. Swap rows if necessary, then back-substitute. For floating-point computation a tiny pivot can amplify error; partial pivoting chooses a larger available magnitude.

1. Solve x+y=3 and 2x+y=5. Start with augmented rows [1,1 | 3] and [2,1 | 5].
2. Replace row 2 by row 2 minus 2 times row 1: [0,-1 | -1]. Therefore y=1.
3. Substitute into row 1 to get x=2. Both original equations check.
4. Alternatively, when A is invertible, x=A_inverse*b. For a single numerical solve, elimination avoids explicitly calculating the whole inverse.
### Eigenvalues and eigenvectors
Usually a transformation changes both a vector's length and its direction. An eigenvector is a nonzero vector whose image stays on its original line: Av=lambda*v. Lambda is the eigenvalue and can be negative, zero, or positive. The zero vector is excluded because it would satisfy the equation for every lambda without identifying a direction.

For A=[[2,1],[0,3]], det(A-lambda*I)=(2-lambda)(3-lambda). For lambda=2 solve (A-2I)v=0: the second component is zero, so (1,0) is an eigenvector. For lambda=3 the first equation gives -x+y=0, so (1,1) works. Verify A(1,1)=(3,3). Repeated applications amplify the second direction by powers of three, a useful intuition in graphics and iterative computations.
### Example
Solve 2x+y=5 and x+y=3. Subtract the second equation from the first to obtain x=2, then y=1. The determinant of [[2,1],[1,1]] is 1, so the solution is unique. Substituting (2,1) gives both original right-hand sides, an inexpensive verification.
### Practice
For A=[[3,0],[0,2]], find its rank, inverse, and the result of applying it to v=(0,4). Is v an eigenvector?
### Solution
Both rows have a pivot, so rank=2. The inverse is diag(1/3,1/2). Av=(0,8)=2v, hence v is an eigenvector for eigenvalue 2. The vector's magnitude doubles without changing its direction.
### Check
What does a row [0,0 | 5] in an augmented system mean?
An arbitrary free variable
A unique solution equal to five
*An inconsistent system
The row asserts 0=5, which no assignment can satisfy.

## 3 | Combinatorics and recurrence relations | 6 hours
Counting is easier when you describe one outcome before writing a formula. Choosing three people for the same job and assigning three people different jobs are not the same experiment.
### Counting principles and factorials
Add counts for mutually exclusive alternatives. Multiply the number of choices for successive decisions when the counts for each stage are known. A two-course timetable with three morning options and two afternoon options has 3*2=6 pairs. Drawing a short choice tree makes the multiplication visible.

The factorial n! multiplies integers from 1 to n. Four distinct books have 4 choices for the first place, then 3, then 2, then 1: 4!=24 orders. The convention 0!=1 represents one empty arrangement. Where alternatives overlap, remove double counting: |A union B|=|A|+|B|-|A intersection B|.
### Permutations: selecting in order
For r distinct positions filled from n distinct objects without replacement, use nPr=n!/(n-r)!. The first slot has n choices and later slots have fewer. From six students choose a chair, recorder, and presenter: 6*5*4=120. Swapping chair and recorder gives a different assignment, so divide by nothing.

With replacement the count changes. A three-character code using four symbols has 4^3=64 possibilities if repeats are allowed, but 4*3*2=24 if not. Clarify whether leading zero is permitted: a three-digit integer cannot start with zero, but a three-character access code may.
### Combinations: selecting a group
When order does not matter, permutations count each group more than once. Three chosen people can be internally ordered in 3!=6 ways. Divide 120 ordered selections by 6 to get 20 committees. In general nCr=n!/[r!(n-r)!]. Choosing a group of r and choosing the n-r people left out are equivalent descriptions, so nCr=nC(n-r).

For two Python representatives from five and one Java representative from four disjoint candidates, choose 5C2=10 pairs and multiply by 4C1=4. There are 40 groups. This multiplication assumes the two pools are disjoint; overlapping candidates need a rule about whether one person may fill both roles.
### Recurrences, base cases, and programming
A recurrence defines a quantity using smaller cases. A base case supplies the first known value and prevents an endless chain. For a routine that reduces n by one and performs two extra operations, T(1)=1 and T(n)=T(n-1)+2. Write the first values: 1,3,5,7. Unrolling gives T(n)=1+2(n-1)=2n-1.

For a problem halved each time, T(n)=T(n/2)+1 with T(1)=1 gives T(8)=T(4)+1=T(2)+2=T(1)+3=4. The number of halvings is log2(n) for powers of two. This explains why binary search grows much more slowly than a full scan. Distinguish a recurrence for a value, such as Fibonacci numbers, from the recurrence counting time spent by one particular implementation.
### Example
From six students, a three-person committee can be chosen in 6*5*4/(3*2*1)=20 ways. If the roles are chair, secretary, and presenter, assigning three distinct roles gives 6*5*4=120 outcomes. Identical people can make six different role assignments.
### Practice
An algorithm satisfies T(1)=1 and T(n)=T(n/2)+1 for powers of two. Expand T(16) and name the growth rate.
### Solution
T(16)=T(8)+1=T(4)+2=T(2)+3=T(1)+4=5. There are four halvings. More generally T(n)=1+log2(n), so its growth is logarithmic.
### Check
Which task counts combinations rather than permutations?
*Selecting two representatives with identical duties
Choosing a captain and a deputy
Ordering three lab presentations
Swapping the two representatives does not change the selected group.

## 4 | Graph theory and traversal | 8 hours
A graph models entities as vertices and connections as edges. Choose the representation according to what the edges mean and which operations must be efficient.
### Types, degrees, paths, and cycles
Friendship is naturally undirected; a prerequisite relation is directed. Weighted edges can represent time or cost. The degree counts incident edge ends; a loop contributes two in an undirected graph. The sum of all degrees equals twice the edge count. In directed graphs distinguish indegree from outdegree.

A path visits a sequence of adjacent vertices without repeating vertices in a simple path. A cycle returns to its start. A graph may contain several connected components; a traversal from one source cannot visit a disconnected component without restarting.
### Matrices, lists, DFS, and BFS
An adjacency matrix uses V squared entries and tests a proposed edge in constant time. An adjacency list stores neighbours and uses space proportional to V+E for a sparse graph. A simple undirected graph's adjacency matrix is symmetric.

BFS uses a queue and marks vertices when enqueued; it discovers increasing distance in edge count. DFS uses recursion or a stack, finishing a branch before returning. With adjacency lists both visit a component in O(V+E) time. The actual order depends on neighbour ordering. BFS does not generally minimize weighted travel cost.
### Example
Use undirected edges A-B, A-C, B-D, B-E, C-F. With alphabetical neighbours, BFS from A visits A,B,C,D,E,F. Recursive DFS visits A,B,D,E,C,F. BFS reaches D along A-B-D at distance two. The graph has five edges and degree sum ten.
### Practice
Write the adjacency list for the example. Remove B-D and decide whether a search from A still covers all six vertices.
### Solution
A:B,C; B:A,D,E; C:A,F; D:B; E:B; F:C. Removing B-D isolates D. A search from A now visits five vertices; an outer loop over unvisited vertices is required to visit D as well.
### Check
Which structure is required by ordinary breadth-first traversal?
A last-in-first-out stack
*A first-in-first-out queue
A sorted list of edge weights
The queue processes all vertices at the current distance before vertices farther away.

## 5 | Vectors and vector spaces | 8 hours
A vector may represent a displacement geometrically or an ordered tuple algebraically. Addition and scalar multiplication are the operations that matter in a vector space.
### Products and geometric meaning
The zero vector has length zero; a unit vector has length one. A position vector runs from an origin to a point; co-initial vectors share a start. Normalize a nonzero vector by dividing by its length. Never normalize the zero vector.

The dot product sums componentwise products and equals |a||b|cos(theta). A zero dot product of nonzero vectors indicates perpendicular directions. In 3D, a cross b is perpendicular to both; its magnitude gives their parallelogram's area. Reversing the order changes its sign. The scalar triple product a dot (b cross c) gives signed volume. The vector triple product a cross (b cross c)=b(a dot c)-c(a dot b); parentheses matter.
### Span, independence, basis, and dimension
The span consists of every linear combination of the given vectors. Independence means the zero combination is possible only with all coefficients zero. A basis is an independent spanning set, and its size is the dimension. A subspace must contain zero and be closed under addition and scalar multiplication. A line through the origin in the plane is a subspace; a translated non-origin line is not.
### Example
Let a=(1,0,0), b=(0,2,0), c=(0,0,3). Then a dot b=0, a cross b=(0,0,2), and (a cross b) dot c=6. They are independent, span three-dimensional space, and form a basis even though b and c are not unit vectors.
### Practice
Are (1,2) and (2,4) a basis of the plane? Find a unit vector pointing in the direction (3,4).
### Solution
The second vector is twice the first, so the pair is dependent and spans only a line. The length of (3,4) is 5. Dividing by 5 gives (3/5,4/5), which has squared length 9/25+16/25=1.
### Check
Which set is a subspace of the real plane?
The points satisfying x+y=1
The points satisfying x>0
*The points satisfying y=2x
The line y=2x includes zero and remains on the same line under addition and scalar multiplication.

## 6 | Linear programming and optimization | 6 hours
An optimization model needs decision variables, an objective, and constraints. First decide what choices are allowed, then ask which feasible choice is best.
### Graphical linear programming
Write the objective and every restriction using consistent units. In two variables, draw each boundary, shade the correct half-plane, and intersect all feasible regions. For a bounded feasible polygon a linear objective attains an optimum at a vertex; a whole edge can also be optimal. An empty intersection is infeasible. An unbounded feasible region does not by itself prove that the objective is unbounded.
### Simplex and gradient descent
Simplex moves between basic feasible solutions. For suitable less-than constraints with nonnegative right-hand sides, slack variables convert inequalities to equations. An entering variable improves the objective; a minimum-ratio test over positive pivot-column entries selects a leaving variable while preserving feasibility. Pivoting updates the tableau. A valid starting basis or a separate initialization phase is necessary.

Gradient descent instead updates continuous parameters by stepping against the gradient: new w = w - learning_rate * gradient. Too large a step may overshoot; too small a step is slow. In machine learning the objective might be average squared prediction error. A local stationary point need not be a global minimum for a nonconvex loss.
### Example
Maximize 3x+2y with x+y<=4, x<=2, x,y>=0. The vertices (0,0), (2,0), (2,2), (0,4) give 0,6,10,8. The best is (2,2). Slack in x+y<=4 is zero there, so the resource is fully used.
### Practice
For L(w)=(w-3)^2, begin at w=0 and use learning rate 0.1. Calculate one update and compare the old and new loss.
### Solution
The gradient is 2(w-3), initially -6. The new w is 0-0.1*(-6)=0.6. Loss decreases from 9 to (0.6-3)^2=5.76. This confirms improvement for this step, not for every possible learning rate.
### Check
What does a positive slack variable represent in a resource upper bound?
*Unused capacity
An infeasible solution
The objective value
Slack is the resource limit minus the amount consumed by the chosen decision variables.