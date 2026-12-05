## 1 | Mathematical logic | 8 hours
Begin with one claim: "If a file has been saved successfully, a saved copy exists." Logic studies exactly what a statement asserts and which conclusions follow, without relying on how confident a speaker sounds.
### Propositions and logical connectives
A proposition has a truth value. "Seven is odd" is a proposition; "Open the file" is a request. "x is odd" depends on x and needs a value or quantifier. A simple proposition can be named P. A compound proposition combines claims using NOT, AND, OR, implication, or equivalence.

AND requires both inputs. Inclusive OR accepts either or both; exclusive OR accepts exactly one. P implies Q rules out P true with Q false. It is not the same as Q implies P. "If the switch is broken, the lamp is off" does not imply that every unlit lamp has a broken switch: it could be unplugged.
### Constructing a truth table
Write one column per independent proposition, enumerate every input combination, then add a column for each operation from the innermost expression outward. With n Boolean inputs there are 2^n rows. Missing the row where both conditions hold can make OR and exclusive OR look falsely identical.

```table
Testing an implication against its converse
P | Q | P implies Q | Q implies P
False | False | True | True
False | True | True | False
True | False | False | True
True | True | True | True
```

The second row is a counterexample to equivalence. In Python, use Boolean values rather than the strings "False" and "True": any nonempty string is truthy, including the word False in quotation marks.
### Tautologies, contradictions, and contingencies
A tautology is true under every assignment, such as P OR NOT P in classical two-valued logic. A contradiction is false under every assignment, such as P AND NOT P. A contingency is true in some rows and false in others. To classify one expression, inspect its final column rather than judging a single situation.

Satisfiable means at least one assignment makes the expression true; it does not mean true for every input. An access rule requiring "registered AND not registered" can never succeed. An accidentally tautological validation check accepts every input. These logical errors may produce no compiler warning.
### Logical equivalence and valid reasoning
Two expressions are logically equivalent if their final columns match on all assignments. P implies Q is equivalent to NOT P OR Q. Its contrapositive, NOT Q implies NOT P, has the same truth values. The converse generally does not. De Morgan's rules distribute NOT across AND/OR while switching the connective.

For "not both submitted and approved," write NOT(S AND A), then rewrite as NOT S OR NOT A. Try S=true and A=false: the original and correct rewrite are true. NOT S AND NOT A would be false and would hide a submitted document still awaiting approval.
### Logic in ICT and Python
Validation, filters, and search conditions are executable logical statements. Decide what each variable means before coding. A document is editable only if the user is signed in and has permission. A saved session name alone is not proof of either condition; the example below models two already determined Boolean values.

```python
from itertools import product
for signed_in, permitted in product([False, True], repeat=2):
    editable = signed_in and permitted
    denied = (not signed_in) or (not permitted)
    print(signed_in, permitted, editable, denied)
    assert denied == (not editable)
```

This lab checks all four truth assignments. For each row explain the human meaning of the result, not only its printed spelling. The table tests this Boolean rule, not the correctness of an entire authentication system.
### Example
```python
from itertools import product
for p, q in product([False, True], repeat=2):
    implication = (not p) or q
    contraposition = q or (not p)
    print(p, q, implication, implication == contraposition)
```
Only p=True, q=False makes the implication false. The final comparison is true in all four rows.
### Practice
Classify P AND NOT P, P OR NOT P, and P AND Q. Give a counterexample to treating an implication and its converse as equivalent.
### Solution
The expressions are respectively a contradiction, a tautology, and a contingency. Set P=False and Q=True: P implies Q is true but Q implies P is false. One differing row disproves equivalence.
### Check
How many rows does a full truth table for three independent propositions require?
3
6
*8
There are two choices for each of three variables: 2*2*2=8.

## 2 | Set theory | 10 hours
A set is useful when the question is "which distinct things are present?" A list is useful when order or repeated observations also matter. Convert between them only after choosing the question you intend to answer.
### Sets and types of sets
Write a finite set by listing its distinct elements, or describe a set by a rule. {2,4,6} is the set of positive even integers below eight. The empty set has no members; {0} is a singleton. A is a subset of B if every member of A belongs to B. It is a proper subset if B also has an element outside A.

Equal sets contain the same elements, irrespective of order. Disjoint sets have no common member. A universal set fixes the context for complements. A power set contains every subset: for {a,b}, these are {},{a},{b},{a,b}. There are 2^n subsets of an n-element set because each element is either selected or not.
### Union, intersection, and difference
Let A={101,102,103} and B={102,104}. Union combines unique IDs: {101,102,103,104}. Intersection retains IDs in both: {102}. Difference A-B retains {101,103}; reversing the operands gives {104}. Symmetric difference contains elements in exactly one set.

In Python, `A | B`, `A & B`, and `A - B` implement these operations on sets. A list cannot be subtracted from another list using this notation. When reading IDs from text, normalize their representation consistently. The string "101" and integer 101 are different elements even if a printed report makes them look similar.
### Venn diagrams and counting without duplication
Draw the universal set as a rectangle and overlapping categories as circles. Always fill the intersection first. The number labelled "members of A" includes the overlap, whereas "A only" excludes it. This is why adding |A| and |B| counts common members twice.

1. Suppose 20 students study Python, 12 study Java, and 5 study both in a class of 35.
2. Put 5 in the overlap, then 15 in Python only and 7 in Java only.
3. The union contains 15+5+7=27 students. The remaining 8 go outside both circles but inside the class rectangle.
4. Check 15+5=20 and 7+5=12 against the original totals. Without the class size, the outside count would be unknown.
### Cartesian products
A cross B pairs every first component from A with every second component from B. With A={1,2} and B={IT,Math}, the four possible pairs are (1,IT),(1,Math),(2,IT),(2,Math). The product contains pairs, not four individual names and numbers added into a common set.

Use nested loops to generate it: `[(s,c) for s in students for c in courses]`. A Cartesian product describes possible registrations, not evidence of actual registrations. One empty input set yields an empty product. For finite sets its size is the product of their sizes.
### Set applications in databases and programs
Suppose a register records [101,102,101,103]. Its length 4 counts recorded events. `len(set(register))` gives 3 distinct students. To find participants missing from an assignment submission, subtract the set of submitters from the enrolled set, not the other way round. Check for identifiers with whitespace or incompatible types before interpreting the answer.

Relational algebra uses sets of tuples. SQL tables and results may contain duplicate rows unless constraints or DISTINCT remove them. A report asking "who attended at least once?" and a report asking "how many visits occurred?" need different treatment of duplicates. Preserve the event list if future questions require frequency.
### Example
```python
python_club = {101, 102, 104}
math_club = {102, 103}
print(sorted(python_club | math_club))  # [101, 102, 103, 104]
print(sorted(python_club & math_club))  # [102]
print(sorted(python_club - math_club))  # [101, 104]
```
Difference is directional: math_club minus python_club contains 103, not 101 and 104.
### Practice
Of 40 students, 24 use Python, 18 use Java, and 9 use both. Find how many use at least one and how many use neither. Explain the role of 40.
### Solution
At least one: 24+18-9=33. Neither: 40-33=7. The class of 40 is the universal set; without its size the number using neither cannot be inferred.
### Check
For A={1,2} and B={x,y,z}, how many elements are in A cross B?
5
*6
2
Each of two first components can be paired with any of three second components.

## 3 | Relations and functions | 10 hours
Model a small system as dots and arrows. A relation states which arrows exist. A function additionally requires exactly one outgoing arrow from every permitted input. This picture helps separate properties that have similar names.
### Relations, matrices, and their properties
A binary relation on S is a subset of S cross S. Fix an ordering before drawing a binary matrix: row i, column j is 1 exactly when the corresponding pair belongs to the relation. A loop means a pair (x,x). Reflexivity requires loops at every element; symmetry requires a reverse arrow for every arrow; transitivity requires an x-to-z arrow whenever x-to-y and y-to-z both exist.

For S={1,2,3} and R={(1,1),(2,2),(3,3),(1,2),(2,3)}, the diagonal is full, so R is reflexive. Pair (2,1) is absent, so not symmetric. Pairs (1,2) and (2,3) exist without (1,3), so it is not transitive. One counterexample suffices to disprove a universal property.
### Types of relation
An equivalence relation is reflexive, symmetric, and transitive. "Has the same remainder modulo 2" groups integers into even and odd classes. Each value belongs to exactly one equivalence class. A partial order instead requires reflexivity, antisymmetry, and transitivity. Subset inclusion is a familiar example; {a} and {b} need not be comparable.

Antisymmetry means that if both xRy and yRx hold, then x=y. It does not mean "symmetry is false." Equality on a set is both symmetric and antisymmetric. Distinguish an empty relation from a universal relation by listing what pairs are actually present rather than relying on verbal intuition.
### Functions and their types
A function is total on its specified domain and single-valued. Different inputs may share an output (many-to-one) unless injectivity is required. An injective rule never merges two inputs. An onto or surjective rule reaches the full codomain. A bijection does both, allowing a genuine inverse on that codomain.

For a student-to-campus mapping, every student can belong to one campus even if many students share one campus. It is still a function. Whether it is onto depends on whether every campus in the declared codomain has at least one student. Thus a function's classification requires knowledge of its domain and codomain, not just its formula.
### Composition and order of application
For (g after f)(x), first apply f to the input and then apply g to that result. The output type of f must be acceptable to g. With f(x)=x+1 and g(x)=2x, g(f(3))=8 but f(g(3))=7. Swapping the order changes the calculation.

```flow
Composing two functions at input 3
Input | Start with 3.
f | Add 1 to get 4.
g | Double 4 to get 8.
```

Composition is associative when domains match: regrouping three consecutive operations does not reorder them. An inverse undoes a bijection. A many-to-one mapping such as discarding the minutes from a timestamp cannot generally recover the original input.
### Applying relations and functions in systems
Course prerequisites form a directed relation; they are not generally symmetric. Two users having the same role may form equivalence classes useful for reports, but an actual permission decision must still apply the service's policy. In a data-cleaning pipeline, parsing a date then extracting its month composes two functions with compatible types.

For the matrix practical, validate a square 0/1 matrix, keep its element order beside the table, and test each property separately. Reflexive: inspect all diagonal entries. Symmetric: compare m[i][j] with m[j][i]. Transitive: for every i,j,k, if both m[i][j] and m[j][k] are 1, require m[i][k]. Print an offending pair or triple so the result can be checked by hand.
### Example
For S={1,2,3}, the relation "same parity" has pairs (1,1),(1,3),(2,2),(3,1),(3,3). It is reflexive, symmetric, and transitive. With ordering 1,2,3 its matrix rows are 101, 010, 101. Its classes are {1,3} and {2}.
### Practice
Implement a test for transitivity on a square Boolean matrix. Test it on rows 110, 011, 001 and identify a counterexample if it fails.
### Solution
```python
def transitive(m):
    n = len(m)
    return all(not (m[i][j] and m[j][k]) or m[i][k]
               for i in range(n) for j in range(n) for k in range(n))
```
With one-based labels, 1 relates to 2 and 2 relates to 3, but 1 does not relate to 3. The relation is reflexive but not transitive.
### Check
Which matrix condition is necessary and sufficient for reflexivity on the represented set?
Every entry is zero.
*Every diagonal entry is one.
Every row contains exactly one one.
Each element must be related to itself, precisely the pairs represented on the main diagonal.

## 4 | Counting techniques | 10 hours
Counting can establish how many cases an algorithm must consider without enumerating every case. Specify the objects, restrictions, and meaning of a distinct outcome first.
### Sum, product, permutations, and combinations
Use addition when choosing between disjoint categories, multiplication for successive decisions, and inclusion-exclusion when categories overlap. Factorial n! counts arrangements of n distinct items, with 0!=1. Without replacement, nPr=n!/(n-r)! counts ordered selections; nCr=nPr/r! ignores the order within each selected group.

With replacement, r independent positions with n choices each have n^r possibilities instead. State whether repetition is permitted: "three-digit code" and "three different digits" are different problems. Also distinguish a code with leading zero from a three-digit integer.
### Pigeonhole reasoning and algorithms
Placing more than k items in k boxes forces a repeated box. More generally some box has at least ceil(n/k) of n items. This is a guarantee, not the probability of a collision. Thirteen students must share at least one birth month, but the principle does not identify which two.

An exhaustive algorithm visiting each permutation of n distinct items must consider n! candidates. Counting reveals why exhaustive search ceases to be practical; it does not prove every algorithm for the problem needs that many steps.
### Example
```python
from math import factorial, perm, comb
print(factorial(4))  # 24 arrangements
print(perm(7, 2))    # 42 chair/deputy assignments
print(comb(7, 2))    # 21 unordered pairs
```
The second count is twice the third because each unordered pair has two distinct role assignments.
### Practice
Ten different lab tasks are assigned to three students. Prove that somebody receives at least four tasks. Does the argument require equal workloads?
### Solution
If each student received at most three, at most nine tasks could be assigned. The tenth forces a fourth for someone. This counts tasks, not effort: task lengths can differ.
### Check
How many ordered two-symbol codes can be formed from four symbols when repetition is allowed?
6
12
*16
Each position has four choices, independent of the previous symbol.

## 5 | Graphs, trees, and recursion | 10 hours
Graphs describe pairwise connections, while trees specialize them to connected acyclic structures. Use graph structure to decide which questions and algorithms are appropriate.
### Edges, walks, and connectivity
An undirected edge can be traversed both ways; a directed edge has a source and destination. In a weighted graph an edge carries a cost or other value. A walk can repeat vertices and edges; distinguish paths and circuits when specifying a problem. Connectivity means a route exists between vertices. In a directed graph, reachability from A to B need not imply reachability from B to A.

A tree with n vertices has n-1 edges and exactly one simple path between each pair. A rooted tree introduces parent-child relationships; leaves have no children. Directory hierarchies and expression structures can be represented as trees. A general graph can contain cycles, so graph traversal needs a visited set.
### Representing and exploring a network
An adjacency matrix answers "is there an edge?" directly but uses quadratic space. An adjacency list iterates only stored neighbours. A queue supports BFS layers, and a stack or recursion supports DFS branches. In a disconnected graph, start another traversal at an unvisited vertex to cover every component.

Recursive problems also use trees of calls: Fibonacci branches into two smaller calls, while Tower of Hanoi moves n-1 disks, moves the largest, then moves n-1 disks again. The latter has T(0)=0 and T(n)=2T(n-1)+1, so its move count is 2^n-1.
### Example
```python
edges = [(0, 1), (0, 2), (1, 3)]
adj = [[] for _ in range(4)]
matrix = [[0] * 4 for _ in range(4)]
for u, v in edges:
    adj[u].append(v); adj[v].append(u)
    matrix[u][v] = matrix[v][u] = 1
```
The two assignments per edge express undirected connectivity. Construct each matrix row independently; duplicating one mutable row creates unwanted shared updates.
### Practice
For the example, give BFS and recursive DFS order from 0 using ascending neighbours. Would adding edge 2-3 preserve the tree property?
### Solution
BFS: 0,1,2,3. DFS: 0,1,3,2. Adding 2-3 makes the cycle 0-1-3-2-0, so the connected graph would no longer be a tree.
### Check
How many edges are in a tree with eight vertices?
*7
8
16
A connected undirected tree always has one fewer edge than vertices.