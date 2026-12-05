## 1 | Data types, algorithm design, and Big O | 3T + 3P
You have a class list and need the largest mark. You can already explain a method: remember the best mark seen, compare the next one, and keep going. This unit turns that simple idea into a data model, an algorithm, and a reasoned estimate of how much work it takes.
### Data types and abstract data types
A data type tells you what values are allowed and which operations make sense. An integer can be added; a text string can be searched for a substring. A student's numeric-looking ID may be better stored as text because adding two identifiers is meaningless and leading zeros can matter. Representation should serve meaning, not just what can be typed.

An **abstract data type (ADT)** describes behaviour without prescribing internal storage. A stack promises push, pop, and a last-in-first-out order. Push A, push B, then pop: the required result is B. An array and linked nodes can both meet that promise. “Pop returns the newest remaining item” is the contract; “the top is at array index n-1” is one implementation.

Include exceptional cases in the contract. What should pop do on an empty stack? Return a special result or raise an error, but choose and document an unambiguous response. Returning zero as an error is unsafe if zero is a valid stack item.
### Linear, nonlinear, static, and dynamic structures
A linear structure arranges elements in one sequence; examples include arrays, lists, stacks, and queues. A tree captures parent-child hierarchy; a graph allows more general relationships. A course prerequisite graph answers a different question from a queue of students waiting for help. A tree may be traversed as a sequence without becoming a linear structure.

Static versus dynamic concerns allocation and size behaviour. A fixed-capacity array of 30 integers still allows its stored values to change. A linked list can grow by allocating additional nodes. A dynamic array such as a typical Python list stores a resizable sequence of references and occasionally grows its underlying buffer. Do not assume “dynamic” means every operation has constant cost.

```table
Choose a structure by the operation you need
Task | Suitable starting point | Reason
Read the item at a known position | Array | Its address can be calculated directly.
Serve the oldest waiting request | Queue | Removal follows arrival order.
Undo the most recent edit | Stack | The latest action must be reversed first.
Follow prerequisites between courses | Directed graph | A course can have several predecessors.
```
### Greedy, divide-and-conquer, backtracking, and randomized strategies
**Greedy** takes an attractive local choice without revisiting it. This needs proof for the particular problem. To make value 6 with coins 1,3,4, choosing the largest affordable coin gives 4+1+1, but 3+3 uses fewer coins. A rule that seems sensible can fail.

**Divide and conquer** breaks an instance into smaller subproblems, solves them, and combines the answers. Merge sort divides [4,1,3,2] into [4,1] and [3,2], sorts them to [1,4] and [2,3], then merges by repeatedly taking the smaller current head. The combine step is real work, not an automatic consequence of splitting.

**Backtracking** grows a candidate solution and undoes a choice when it violates constraints. In a timetable, choose a room for the next class; if it conflicts with an existing booking, abandon that branch and try a different room. This can avoid impossible complete schedules but may still examine many branches.

**Randomized** methods use a random choice within the algorithm, for example selecting a pivot in quicksort. A random pivot can reduce systematic bad splits in expectation. It does not promise that every run is fast. Distinguish random input data, an algorithm's random choices, and the expected cost under a stated model.
### Counting operations before learning Big O
First define n: here it is the number of marks. For [62,80,71,90], initialize best=62. Compare 80 and update best; compare 71 and keep 80; compare 90 and update. Four items needed three comparisons. For n nonempty items this exact scan makes n-1 comparisons, regardless of which value is largest.

```table
How work changes as a class grows
Number of students | Scan comparisons (n-1) | Compare every unordered pair
4 | 3 | 6
8 | 7 | 28
16 | 15 | 120
```

Now introduce the notation. O(g(n)) says the work is eventually bounded above by a constant times g(n); it is not a promise of precisely g(n) seconds. Omega gives a corresponding lower bound and Theta a matching growth order. For the scan, Theta(n) is tight: doubling the input roughly doubles the work. It is technically also O(n^2), but that loose bound hides useful information.

Sequential phases add their costs; a loop over every pair grows quadratically; repeatedly halving a sorted search range gives logarithmic growth. Do not multiply counts merely because loops are nested: inspect their bounds. The loop summing 1 through n uses n additions and constant auxiliary scalar space. The formula n*(n+1)/2 uses a fixed number of arithmetic operations under a fixed-width cost model. For extremely large integers, bit-operation costs and overflow assumptions matter.
### Example
Finding the maximum of n nonempty values needs n-1 comparisons in a simple scan: maintain the invariant that best is the maximum of the processed prefix. Summing 1 to n by a loop needs n additions. The formula n(n+1)/2 uses constant many arithmetic operations in a fixed-width model, though arbitrarily large integers have nonconstant bit costs.
### Practice
Write a maximum routine that handles all-negative inputs and explicitly rejects an empty list. State its auxiliary space.
### Solution
```python
def maximum(values):
    if not values: raise ValueError("Empty list has no maximum")
    best = values[0]
    for i in range(1, len(values)):
        if values[i] > best: best = values[i]
    return best
```
There are n-1 comparisons, Theta(n) time and O(1) additional scalar storage. Avoid slicing the list if claiming constant auxiliary space.
### Check
Which statement describes an ADT rather than an implementation?
Nodes store a next pointer.
*Pop returns the most recently pushed remaining item.
The buffer has 64 allocated slots.
LIFO behaviour is the abstract contract; links and capacity are representation choices.

## 2 | Arrays, dynamic allocation, and recursion | 3T + 3P
Use a small array to understand indexed storage, then distinguish two kinds of memory use: a dynamically allocated block for data and a call stack holding unfinished recursive computations.
### Arrays, valid indices, and one-pass summaries
An array of equal-width elements occupies a sequence of slots. With base byte address B, element size w, and zero-based index i, its address is B+i*w. If B=1000 and w=4, the fourth element is index 3 at address 1012. For n elements the final index is n-1, not n. Out-of-bounds access is an error, even when a low-level program appears to run.

For a nonempty list, initialize minimum and maximum from the first item, not zero. Then visit each remaining item, updating both extrema and the total. Use count to compute a mean after checking it is positive. On [-4,-2,-9], max is -2, min is -9, sum is -15, and mean is -5. Initializing maximum to zero falsely reports a value never observed.

```python
def summarize(values):
    if not values:
        raise ValueError("At least one observation is required")
    low = high = values[0]
    total = values[0]
    for i in range(1, len(values)):
        x = values[i]
        low, high = min(low, x), max(high, x)
        total += x
    return low, high, total, total / len(values)
```

The loop is linear time and uses a fixed number of extra variables. An array offers quick indexing, but inserting at the beginning may require shifting later elements to preserve order.
### Dynamic memory allocation and ownership
Sometimes the size is known only when a program runs. In C, allocate enough storage for n elements, check allocation success, use only valid positions, and release the block when its owner is finished. A pointer stores an address, not the entire array. Copying the pointer creates another reference to the same memory, not a second independent array.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int count;
    if (scanf("%d", &count) != 1 || count < 1 || count > 10000) return 1;
    double *marks = calloc((size_t)count, sizeof *marks);
    if (marks == NULL) return 1;
    for (int i = 0; i < count; ++i) {
        if (scanf("%lf", &marks[i]) != 1) { free(marks); return 1; }
    }
    for (int i = 0; i < count; ++i) printf("%.2f\n", marks[i]);
    free(marks);
    return 0;
}
```

This bounded classroom exercise reads count followed by that many numbers. `sizeof *marks` uses the pointed-to element type. Read failure still releases the block. After free, no alias may use that storage or free it again. Python manages list storage for you, but aliasing remains: changing a list through one name is visible through another name referring to it.
### Recursion: factorial, GCD, Fibonacci, and Tower of Hanoi
A recursive call creates a new call frame with arguments and a return point. Specify a base case, reduce the problem toward it, and explain what each caller does with the returned value. An equation that calls itself without a terminating path is not a working algorithm.

**Factorial:** for integers n>=0, 0!=1 and n!=n*(n-1)!. For n=3 the calls descend 3,2,1,0, then results return 1,1,2,6. The repeated inputs are not stored in one shared variable; each pending multiplication belongs to its own frame.

**GCD:** Euclid uses gcd(a,b)=gcd(b,a mod b) for nonnegative a and positive b. Since the remainder is smaller than b, the arguments progress toward b=0, when the answer is a. For (48,18): (18,12), (12,6), (6,0), answer 6. A division-by-zero remainder calculation must not occur after the base case.

**Fibonacci:** F(0)=0, F(1)=1, and F(n)=F(n-1)+F(n-2). A call for F(4) expands into F(3) and F(2), and the F(3) branch recomputes F(2). Memoization saves each result; a loop can keep only the previous two values. The mathematical recurrence does not require wasteful repeated calls.

**Tower of Hanoi:** to move n disks, move n-1 from source to spare, move the largest to target, then move n-1 from spare to target. The n=0 call does nothing. For two disks on A with target C, the moves are A to B, A to C, B to C. With three disks there are 7 moves. T(n)=2T(n-1)+1 yields 2^n-1: small recursion depth does not mean few total moves.

```python
def factorial(n):
    if n < 0: raise ValueError("Use a nonnegative integer")
    return 1 if n == 0 else n * factorial(n-1)

def fibonacci(n):
    if n < 0: raise ValueError("Use a nonnegative integer")
    if n < 2: return n
    return fibonacci(n-1) + fibonacci(n-2)
```

Use small integer inputs for tracing these functions. The worked example below supplies GCD and Hanoi programs. Compare their base cases, the number of recursive calls per invocation, and the difference between the deepest stack and the total number of operations.
### Example
```python
def gcd(a, b):
    a, b = abs(a), abs(b)
    if b == 0: return a
    return gcd(b, a % b)

def hanoi(n, source, spare, target):
    if n < 0: raise ValueError("Negative disk count")
    if n == 0: return
    yield from hanoi(n-1, source, target, spare)
    yield source, target
    yield from hanoi(n-1, spare, source, target)
```
gcd(48,18) visits (18,12),(12,6),(6,0) and returns 6. A three-disk Hanoi call yields seven moves, never placing a larger disk on a smaller one.
### Practice
For [-4,-2,-9], compute minimum, maximum, sum, and mean. Compare recursion depths for factorial(4) with base case zero and a three-disk Hanoi solver with base case zero.
### Solution
Minimum -9, maximum -2, sum -15, mean -5. Factorial calls 4,3,2,1,0, giving five active frames at deepest descent. Hanoi descends 3,2,1,0, four frames, despite making seven moves. Recursion depth and total work are different quantities.
### Check
Which property is essential for termination of a recursive algorithm?
It must always use two calls.
It must avoid all parameters.
*Each recursive path must reach a base case.
A base case that is never reached does not prevent infinite recursion.

## 3 | Singly, doubly, and circular linked lists | 4T + 4P
An array finds the next item by its position in a block. A linked list finds the next item by following a stored link. Draw each node as a box with a value and an arrow before attempting an insertion or deletion.
### Singly linked lists: traverse, find, insert, and delete
Each node stores a value and a next link. Head refers to the first node; the last next is null. An empty list has no first node. To traverse, start current=head, visit its value, then move to current.next until null. To search, compare on each visit and stop at the first match or the end. Do not move head itself merely to inspect the list.

```flow
Reading a singly linked list from its head
Head | Refers to node A.
A | Its next link refers to C.
C | Its next link is null.
End | Stop traversal here.
```

To insert B after known node A, first set B.next=A.next, preserving the reference to C. Then set A.next=B. The resulting list is A->B->C. If A.next is overwritten first and then copied into B.next, B could point to itself and the rest of the list could be lost.

To delete the first matching node, keep its predecessor and redirect predecessor.next to the removed node's successor. A match at head requires updating head; a removed tail requires updating a stored tail reference. A sentinel, used in the worked code below, makes the most common head special case follow the same link update. If managing memory in C, unlink and release the removed node exactly once.
### Doubly linked lists: maintain both directions
A doubly linked node has prev and next. Head.prev and tail.next are null in a non-circular list. Forward traversal follows next from head; reverse traversal follows prev from tail. Search is still linear without another index: a backward link does not reveal where an arbitrary value is located.

Insert X between known neighbours P and Q. Set X.prev=P and X.next=Q, then P.next=X and Q.prev=X. At the front there is no P, so update head; at the back there is no Q, so update tail. Delete known X by reconnecting its neighbours in both directions. Forgetting Q.prev may leave forward traversal looking fine while reverse traversal visits a removed node.

Check after each change that for every adjacent pair P,Q, P.next is Q and Q.prev is P. Test an empty list, inserting the first node, removing the only node, removing head, removing tail, and a missing search key. A good lab report records expected forward and backward sequences, not only “program executed.”
### Circular linked lists: termination without null
In a singly circular list, a nonempty tail.next points to head. Following next forever will not reach null. Handle the empty case first; otherwise visit the starting node once, advance, and stop when the pointer returns to that same node. Compare node identity rather than stored value: different nodes can contain the same value.

With a stored tail, head is tail.next. To append X to a nonempty list, set X.next=tail.next, tail.next=X, then tail=X. To insert the first node, point X.next to X and set tail=X. To remove head from a longer list, set tail.next to the old head's successor. Removing the only node leaves tail null. Removing a matched tail requires finding its predecessor in a singly linked representation.

```python
def circular_values(head):
    if head is None:
        return []
    values, current = [], head
    while True:
        values.append(current.value)
        current = current.next
        if current is head:
            return values
```

The routine assumes a valid circle returning to head. Test [A,B,A] with two different A nodes; stopping merely when a value equals A would terminate too early.
### Array lists versus linked lists: count the whole operation
For a dynamic array, a known index is directly accessible. In a linked list, reaching index i usually needs i link traversals. Arrays keep elements or references in a compact sequence and often use caches effectively; nodes add link and allocation overhead. A dynamic array may reserve spare capacity and occasionally reallocate as it grows.

```table
Operation costs with the stated assumptions
Operation | Dynamic array | Singly linked list
Read index i | O(1) | O(i+1) from head
Find a value in unsorted data | O(n) | O(n)
Insert at head | O(n) shifts | O(1) links
Insert after known predecessor | May shift O(n) items | O(1) links
Append | Amortized O(1), occasional O(n) growth | O(1) with a maintained tail
```

“Linked-list deletion is constant time” needs a qualifier. Removing the successor of a known predecessor can take constant link changes; finding a target by value can cost linear time first. In a doubly linked list, removing a known node is local because its predecessor is already available. Choose based on the real workload: repeated index reads favour an array, while frequent local insertions with known positions can favour links.
### Example
```python
class Node:
    def __init__(self, value, next_node=None):
        self.value, self.next = value, next_node

def remove_first(head, value):
    sentinel = Node(None, head)
    prev = sentinel
    while prev.next is not None:
        if prev.next.value == value:
            prev.next = prev.next.next
            break
        prev = prev.next
    return sentinel.next
```
A temporary sentinel makes head removal follow the same link update as middle removal. The routine removes only the first match and preserves the original list if no match exists.
### Practice
Starting with A->C, insert B after A, remove A, then remove C. Describe the head and tail at each stage. How would a doubly linked representation differ?
### Solution
After insertion the list is A->B->C, head A and tail C. Removing A leaves head B, tail C. Removing C leaves B as both head and tail with B.next null. In a doubly linked list also clear the new head's prev and update both directions when reconnecting neighbours.
### Check
Why is deletion by value not generally O(1) in a singly linked list?
*Finding the matching node and its predecessor can take O(n).
Every deletion must copy all node values.
Links cannot be modified.
The final link change can be constant-time while the search dominates total cost.

## 4 | Stacks, queues, and expression processing | 6T + 6P
Stacks restrict removal to the newest remaining item; queues normally remove the oldest. The access rule, not the implementation language, defines each abstraction.
### Implement the basic operations
Array stacks maintain a top index or use append/pop at the end of a dynamic array. Linked stacks push and pop at head. Test for underflow before popping an empty stack and overflow before inserting into a fixed-capacity buffer. For a linked queue, add at tail and remove at head; after the last removal clear both references.

A circular array queue advances indices modulo capacity, reusing vacated slots. Track count or reserve one empty slot to distinguish full from empty when front equals rear. A deque permits insertion and removal at both ends. A priority queue removes the highest-priority item according to its ordering, not necessarily the earliest arrival. A heap is one efficient implementation.
### Infix to postfix and evaluation
In infix notation operators sit between operands, so parentheses, precedence, and associativity matter. To convert, output operands immediately, hold operators on a stack, and pop operators that should execute first. A closing parenthesis pops until the matching opening one. For left-associative operators, equal precedence is popped too; right-associative operators need different handling.

Evaluate postfix left to right: push operands; for a binary operator pop the right operand first, then the left, compute left op right, and push the result. A valid expression ends with one value. Tokenize multi-digit values separately; treating every character as an operand would misread 12.
### Example
Infix (8-2)*3 becomes `8 2 - 3 *`. Stack states after tokens are [8], [8,2], [6], [6,3], [18]. If the pop order is reversed at subtraction the result becomes -18, even though the stack sizes still look correct.
### Practice
Trace a capacity-three circular queue initially empty. Enqueue A,B,C, dequeue twice, then enqueue D,E. Give logical order and explain why an array implementation with count can distinguish full from empty.
### Solution
After removing A and B, C remains. Wrapped insertions produce logical order C,D,E. With next-insertion rear and front both at physical index 2, count=3 distinguishes full from the empty case count=0. The physical array order alone is not the queue order.
### Check
What is the postfix form of A+B*C under ordinary precedence?
A B + C *
*A B C * +
+ A * B C
Multiplication must finish before addition, so B C * appears before the final plus.

## 5 | Trees, graphs, and their algorithms | 8T + 8P
Trees express hierarchy; graphs express general connectivity. Always state insertion conventions, neighbour order, weight assumptions, and any tie-breaking rule when tracing an algorithm.
### Binary trees, BSTs, and AVL balancing
Preorder visits root-left-right, inorder left-root-right, and postorder left-right-root. A binary tree need not be sorted. For a BST with distinct keys, left-subtree keys are smaller and right-subtree keys larger, making inorder sorted. A bare sequence does not uniquely specify an arbitrary binary tree. Under BST insertion of 55,31,63,22,34,53,70, preorder is 55,31,22,34,53,63,70; inorder is 22,31,34,53,55,63,70; postorder is 22,53,34,31,70,63,55.

An AVL tree maintains subtree-height differences at most one. An outside-heavy insertion needs a single rotation; an inside-heavy one needs a double rotation. Rotations preserve the inorder sequence. For 34,22,39,12,23,51,7 no node exceeds the allowed difference: no rotation is needed. Inorder is 7,12,22,23,34,39,51. Do not invent rotations merely because an exercise mentions them.
### Heaps and Huffman coding
A binary heap is a complete tree satisfying a parent-child priority rule. At zero-based index i, children are 2i+1 and 2i+2. A max heap does not sort siblings. Inserting 13,21,14,31,44 with upward repair yields [44,31,14,13,21]. Heap construction bottom-up is O(n); repeated individual insertion has an O(n log n) upper bound.

Huffman repeatedly merges the two least frequent trees, then labels left/right edges 0/1 to get prefix-free codes. With A:5,B:9,C:12,D:13, merge 5+9=14, 12+13=25, and 14+25=39. One valid assignment is A=00, B=01, C=10, D=11. Swapping branch labels changes codes but not their lengths or weighted cost.
### Graph traversal and optimization
BFS uses a queue, DFS a stack or recursion. For A-B,A-C,B-D,B-E,C-F with alphabetical undirected neighbours, BFS from A is A,B,C,D,E,F and recursive DFS is A,B,D,E,C,F. Mark visited nodes to prevent cycles. Directed edges are one-way; an undirected adjacency list records both directions.

Kruskal sorts edges by weight and adds an edge only if it connects different components. Union-find maintains components. Dijkstra grows shortest-path distances by repeatedly settling the smallest tentative distance and relaxing outgoing edges; it requires nonnegative edge weights. Topological sorting gives a prerequisite-respecting order only for a directed acyclic graph. Repeatedly remove a zero-indegree vertex; leftover vertices indicate a cycle.
### Example
Use undirected edges AB=4, AC=2, BC=1, BD=5, CD=8. Kruskal accepts BC(1), AC(2), skips AB(4) because it closes a cycle, then accepts BD(5). The spanning tree costs 8. Dijkstra from A gives C=2, improves B from 4 to 3 via C, then D=8 via B. The shortest path is A-C-B-D. Minimum spanning trees and shortest paths optimize different objectives despite equal numbers in this instance.
### Practice
Insert 41,24,61,13,29,48,68 into a BST and give all three traversals. For a directed graph on A,B,C,D,E with arcs A->C, B->C, C->D, C->E, provide a topological order and say whether it is unique.
### Solution
41 is root, with 24 and 61 as children. Their children are (13,29) and (48,68). Preorder: 41,24,13,29,61,48,68. Inorder: 13,24,29,41,48,61,68. Postorder: 13,29,24,48,68,61,41. A,B,C,D,E is a valid topological order; B,A,C,E,D is another. Turning each arc into an undirected edge removes prerequisite direction, so topological ordering no longer represents that graph.
### Check
Which condition is required by the standard Dijkstra algorithm?
The graph must be a binary tree.
*Edge weights must be nonnegative.
All edge weights must be distinct.
With a negative edge, an already settled distance may later improve, invalidating Dijkstra's correctness argument.

## 6 | Searching, sorting, and hashing | 8T + 8P
A search strategy depends on ordering, expected update frequency, and allowable storage. Compare assumptions and operation counts rather than declaring one method universally fastest.
### Sequential search, binary search, and hashing
Sequential search checks items in turn and works without sorting. Binary search halves a sorted random-access interval; maintain an invariant that any surviving target lies between the bounds. For [5,9,12,18,21,27,33], sequential search for 21 checks 5,9,12,18,21. Binary search using floor midpoints checks 18,27,21. These are five and three element probes respectively; counting primitive comparisons can use a different convention.

A hash function maps keys into buckets. Division uses key mod m. Truncation selects specified digits, folding combines groups of digits, and mid-square extracts specified central digits from the squared key. Define digit widths and tie conventions explicitly. Collisions are expected; chaining stores multiple keys per bucket, while open addressing probes other slots. At high load, probing grows costly. Expected O(1) lookup assumes an appropriate hash distribution and load, not a guaranteed worst case.
### Elementary sorting traces
Bubble sort exchanges adjacent out-of-order items. On [29,10,14,37,13], its first full left-to-right pass gives [10,14,29,13,37]; later passes give [10,14,13,29,37] then [10,13,14,29,37]. Selection sort chooses the minimum of the remaining suffix: [10,29,14,37,13], then [10,13,14,37,29], finally [10,13,14,29,37]. Insertion sort expands a sorted prefix; inserting 13 into [10,14,29,37] shifts three values right.

All three have O(n^2) worst-case time. Insertion sort adapts well to nearly sorted data. Standard selection sort is not stable; ordinary insertion sort is stable when equal keys are not moved past one another. Bubble sort with an early-exit flag can finish in O(n) on sorted input.
### Divide-and-conquer and heap sorting
Merge sort splits, recursively sorts, and merges sorted runs. It takes O(n log n) time and typically O(n) auxiliary array space; choose the left item on ties to preserve stability. Quicksort partitions around a pivot; balanced partitions give O(n log n), but repeated extreme pivots can produce O(n^2). Random pivots help expected behaviour, not the absolute worst case. Heapsort builds a max heap and repeatedly moves its root to the shrinking sorted suffix, giving O(n log n) worst-case time and O(1) auxiliary array storage with iterative heap repair.
### Example
For keys 23,45,12,67,34 and table size 10, division addresses are 3,5,2,7,4. Taking the tens digit for truncation gives 2,4,1,6,3. Summing the two digits modulo 10 for folding gives 5,9,3,3,7. For mid-square, pad the square to four digits and take its third digit from the left: 0529,2025,0144,4489,1156 give 2,2,4,8,5. Different stated extraction conventions can yield different correct mid-square tables.

For 12,22,32,42 with h(k)=k mod 10, all start at index 2. Linear probing places them at 2,3,4,5 in insertion order. To find 42, follow the same probe sequence; jumping directly to its final slot assumes information the lookup does not have.
### Practice
Sort [38,27,43,3,9,82,10] with merge, quick, and heap sort. Show an intermediate state of each and identify which assumptions binary search would need afterward.
### Solution
One merge split yields sorted runs [27,38,43] and [3,9,10,82]; merging produces [3,9,10,27,38,43,82]. With pivot 38, a three-way quick partition has smaller [27,3,9,10], equal [38], larger [43,82]; recursively sorted partitions give the same final order. An initial bottom-up max heap is [82,27,43,3,9,38,10]. Swap the root with the last value and sift down to obtain [43,27,38,3,9,10 | 82]; repeat on the prefix. Binary search then needs the same comparison order used to sort, and efficient index access for its usual logarithmic time bound.
### Check
Why can binary search give an incorrect answer on an unsorted list?
It cannot compare integers.
*Discarding half the range relies on the ordering invariant.
It always checks every item twice.
Without sorted order, a midpoint comparison does not rule out either half of the list.