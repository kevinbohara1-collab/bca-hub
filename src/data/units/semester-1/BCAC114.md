## 1 | Python basics and environment setup | 5T + 5P
A program is a sequence of instructions that transforms inputs into results. For your first Python session, concentrate on three questions: which interpreter is running, what value a name refers to, and what the program actually prints.
### Programming and Python
An algorithm is a method; a program expresses that method in a language a computer can execute. To calculate a percentage, the method is "divide earned marks by possible marks, then multiply by 100." In Python the expression is `earned / possible * 100`. The expression still needs appropriate values, and possible must not be zero.

Python 3 is used for scripting, data analysis, application development, and teaching. Its interpreter manages many low-level details, but it cannot decide whether a student's marks are meaningful. Correct syntax is necessary, not sufficient: `earned * possible` runs successfully while answering the wrong question.
### Installing Python and selecting an IDE
Install a supported Python 3 distribution for your platform. In a terminal, check `python --version`; on systems using python3, use `python3 --version`. VS Code is an editor, not the interpreter itself. Open the project folder, install the Python extension if needed, and select the installed Python interpreter. In Jupyter, the selected kernel determines which Python executes a cell.

If an import works in a terminal but not in the editor, compare the interpreter paths with `import sys; print(sys.executable)`. Reinstalling the same library repeatedly will not help if you are installing into a different environment.
### Writing and running a script
Create hello.py as a text file. Put `print("Hello, BCA")` in it, save, and run `python hello.py` from the folder containing the file. The shell starts the interpreter, the interpreter reads the file, and the printed line appears in that terminal. Do not include a REPL prompt such as `>>>` in the saved script.

Change BCA to your course name, save, and run again. If the old message remains, check whether the file was saved and whether the terminal is running a different copy with the same name. An error message's filename and line number are useful evidence, not merely text to dismiss.
### Syntax and indentation
Python groups a suite of statements by indentation. An if, for, while, or function header ends in a colon; the following indented lines belong to its block. Use four spaces consistently. Moving a line to the left can change when it runs even when there is no syntax error.

```python
marks = 62
if marks >= 50:
    print("Practice target reached")
print("Check finished")
```

At 62 both lines print. At 40 only the unindented line prints. Here 50 is an exercise target, not a claim about an official FWU pass mark.
### Variables, data types, and conversions
Assignment binds a name to a value. In `score = 18`, score refers to an integer; it is not permanently restricted to integers. Integers represent whole numbers, floats approximate real values, strings are text, and Booleans are True or False. `type(value)` lets you inspect the type when debugging.

Compare `3 + 4` with `"3" + "4"`: the results are 7 and "34". Python does not silently choose a numeric meaning for quoted text. `int("12")` succeeds, but `int("12.5")` raises ValueError; `float("12.5")` is appropriate for a decimal input. Converting a float to int truncates toward zero rather than rounding to the nearest integer.
### Input, output, and formatted messages
`input()` returns a string even when the user types digits. Use a prompt that explains the expected unit or range. Strip unnecessary surrounding whitespace in text and convert only values you intend to calculate with. IDs such as "0017" are often better kept as strings so their leading zeros survive.

```python
name = input("Your name: ").strip()
score = float(input("Score out of 20: "))
print(f"{name}: {score / 20:.1%}")
```

With Asha and 15, the output is Asha: 75.0%. The formatting instruction affects display, not the stored score. In a real form also reject values outside 0 to 20 and handle invalid text.
### Comments and readable style
A comment begins with a hash sign outside a string and continues to the end of the line. Use it to explain an assumption: `# Scores are out of 20 in this exercise` is more useful than `# Add one` next to `n += 1`. Good names such as total_marks and student_count reveal intent without needing an explanation on every line.

Keep calculation separate from presentation. First calculate percentage, then format it. This makes it possible to test the number without parsing the message. A docstring is a string describing a module, class, or function; it is not a substitute for commenting every assignment.
### REPL and virtual environments
The REPL reads an expression, evaluates it, prints the result, and repeats. Use it for small experiments such as `10 // 3` and `10 % 3`. Its names persist during the session. A fresh script run starts a new process, so a variable defined only in yesterday's REPL does not exist in the file.

`python -m venv .venv` makes an isolated environment for a project. Select its interpreter in VS Code, then run `python -m pip --version` in that environment to check where packages will go. A notebook has similar hidden state: restart the kernel and run cells in order before submitting a lab so another reader can reproduce it.
### Example
```python
name = input("Student name: ").strip()
credits = int(input("Number of courses: ")) * 3
print(f"{name} has {credits} credits.")
```
For Asha and 5, the result is 15 credits. Without conversion, multiplying the string "5" by 3 would produce "555", not fifteen.
### Practice
Read a rectangle's width and height, allow decimals, and display its area to two decimal places. Explain what happens for a nonnumeric input.
### Solution
```python
width = float(input("Width: "))
height = float(input("Height: "))
print(f"Area: {width * height:.2f}")
```
For 2.5 and 4 this prints 10.00. Nonnumeric input raises ValueError; validation belongs before accepting the result.
### Check
What is the type returned by input() when a user enters 42?
int
*str
float
The characters are read as text until the program explicitly converts them.

## 2 | Control flow and looping | 5T + 5P
A calculation answers "what value?" Control flow answers "which instructions happen next?" Trace a small example on paper by writing each variable's value before and after a decision.
### Sequence, selection, and repetition
In sequence, statements run one after another. Selection chooses among alternatives; repetition returns to a block. Reading a mark, checking its range, then repeating for every student combines all three. Draw arrows between operations before translating them into code.

```flow
Processing one practice mark
Read | Receive the value.
Test | Is it between 0 and 100?
Choose | Record it or request a correction.
Repeat | Move to the next record.
```
### Boolean logic and comparison operators
`==` tests equality; `=` assigns. Other comparisons include `!=`, `<`, `<=`, `>`, and `>=`. For inclusive boundaries, `0 <= mark <= 100` accepts 0 and 100. Using `0 < mark < 100` loses those legitimate endpoints. Check boundary inputs, not only a typical mark like 65.

`and` requires both conditions, `or` at least one, and `not` reverses a truth value. Python short-circuits: `count > 0 and total / count >= 60` skips the division when count is zero. Parentheses make an intended combination clear. Apply De Morgan's law when negating a compound condition rather than simply negating each comparison and leaving the connector unchanged.
### if, elif, and else
An if chain evaluates conditions from top to bottom and runs at most one matching branch. Separate if statements may run several blocks. Ordering matters: testing `score >= 50` before `score >= 80` in the same chain makes the latter unreachable for a score of 90.

For a practice app, check invalid marks first. Then test the highest target, then the lower target, and use else for remaining valid values. Make a test table containing -1, 0, 49, 50, 79, 80, and 101. Tracing these reveals gaps and overlaps that the indentation alone will not detect.
### while loops
A while loop tests before its body; zero iterations are possible. Identify the initial state, the condition, and the change that will eventually make it false. To count down from three, initialize n to 3, print while n>0, and subtract one inside the loop. Forgetting the update makes the loop repeat indefinitely.

A sentinel ends input without contributing a value. If -1 means "finish," test for it before adding the input to a total. Do not choose a sentinel that is also a legitimate measurement. For text input, a word such as done can be checked before numeric conversion.
### for loops and range
A for loop asks an iterable for successive values. `for mark in [65,72,80]` gives each actual mark, not its index. `range(1,4)` supplies 1,2,3: its stop value is excluded. Use `enumerate(marks, start=1)` when both display position and mark are needed.

For an accumulator, initialize once before the loop. Starting total at zero, after each addition to [65,72,80] it becomes 65,137,217. Initializing total inside would discard earlier work. A for loop over an empty list leaves the initial total unchanged, so averaging still needs a nonzero count.
### break, continue, and pass
`break` ends the nearest loop immediately. Use it when a search has found the first required record. `continue` skips the rest of the current iteration but keeps the loop alive. Use it to skip an explicitly missing record. `pass` does nothing; the following statements still execute normally.

For values [2,-1,3], a continue on negative values lets you total 2+3. A break at -1 leaves total 2. A pass at -1 followed by unrestricted addition gives 2-1+3. The three words are not interchangeable ways to ignore a line.
### Nested loops and manual tracing
For each outer-loop value, the inner loop starts again. Two rows and three columns produce six ordered pairs. Write (1,1),(1,2),(1,3) before moving to row 2. A break inside the inner loop ends that row's traversal, not the entire outer loop.

```python
for row in range(1, 3):
    for column in range(1, 4):
        print(f"Desk {row}.{column}")
```

If the inner length depends on the row number, do not automatically multiply two fixed counts. An inner loop of lengths 1,2,3 executes 1+2+3=6 times, not 3*3.
### Example
```python
marks = [60, -1, 80]
total = count = 0
for mark in marks:
    if mark < 0:
        continue
    total += mark
    count += 1
if count:
    print(total / count)
```
Here -1 is an explicitly agreed missing-value marker. The sum is 140, count is 2, and the mean is 70. An empty or entirely missing list causes no division.
### Practice
Use nested loops to print every pair of row and column positions in a two-row, three-column lab. How many iterations occur? What would break inside the inner loop do?
### Solution
```python
for row in range(1, 3):
    for col in range(1, 4):
        print(row, col)
```
There are 2*3=6 pairs. A break after the print would end only that row's inner loop, producing (1,1) and (2,1).
### Check
What happens when continue is reached?
The function returns.
All nested loops end.
*The rest of the current iteration is skipped.
Control moves to the next iteration of the innermost active loop.

## 3 | Functions and modular programming | 6T + 6P
Functions let you test one idea at a time. Begin with a contract: what goes in, which inputs are valid, and what result should come back? A clear contract is more important than a long list of parameters.
### Defining and calling functions
`def` defines a function and binds its name. The body runs when the function is called, not merely when its definition is read. Put a definition above the first top-level statement that calls it. A small function should perform one identifiable job, such as converting a mark to a percentage.

`def double(n): return 2*n` can be called as `double(6)`, yielding 12. Writing `double` without parentheses refers to the function itself. This distinction later allows passing a function to sorted as its key.
### Parameters, arguments, and return values
A parameter is a name in the definition; an argument is the value supplied in a call. With `percentage(18,20)`, score receives 18 and maximum receives 20. A return statement ends the current call and gives a result to its caller. A print statement only displays something.

If a function prints 90 but has no executed return, `result = function()` binds result to None. This matters when the caller intends to average results later. Validate that the maximum is positive before dividing. A programmer can then test `percentage(18,20) == 90` without inspecting printed text.
### Scope and lifetime
A name assigned in a function normally belongs to that function call. A local variable called total does not automatically change another total defined outside. Different calls have separate local bindings. Read code by tracking which binding an expression uses, not just which spelling appears.

Local names and the objects they refer to have different lifetimes. A function can construct a list and return it; the caller can keep using the list after the function's local name disappears. Passing a list lets the callee mutate that same object. To avoid surprising callers, document mutation or return a new result.
### Default and keyword arguments
Defaults describe a sensible case when an argument is omitted. In `def greet(name, prefix="Hello")`, greet("Asha") uses Hello; greet("Asha", prefix="Welcome") overrides it. Keywords make named choices explicit and prevent swapping two similar numeric arguments by mistake.

Defaults are evaluated once when a function is defined. A default empty list can therefore collect data across calls. Use `items=None`, then create a new list inside when items is None. This is about object reuse, not a failure to clear local variables.
### Recursion and the call stack
Recursion solves a problem using smaller versions of itself. Define a base case with an immediate answer, a reduction toward that case, and a rule combining results. Factorial for a nonnegative integer uses 0!=1 and n!=n*(n-1)!. Reject negative inputs because subtracting one would move away from zero.

Trace factorial(3): the calls descend 3,2,1,0. The base returns 1; the pending multiplications return 1,2,6. Each call waits for the smaller result on the call stack. A loop is often a better choice for very deep repetition because Python limits recursion depth.
### Lambda expressions
A lambda is an unnamed function formed from one expression. `lambda row: row[1]` returns the second element of a row. In `sorted([("Asha",80),("Bina",70)], key=lambda row: row[1])`, sorted compares marks, not the default first element of each tuple. The result starts with Bina.

A lambda is not inherently faster or more powerful than def. Use it for a short, obvious transformation; name a regular function when validation or multiple steps are needed. The key receives one row at a time and returns a comparison value, not a comparison between two rows.
### Variable-length arguments: *args and **kwargs
`*args` collects extra positional arguments into a tuple. `**kwargs` collects additional keyword arguments into a dictionary. The names args and kwargs are conventions; the stars supply the behaviour. Use them only when the number or names of arguments really vary.

```python
def describe(*subjects, **details):
    return {"subjects": list(subjects), "details": details}

print(describe("IT", "Python", semester=1))
```

The positional values become ("IT","Python") and the keyword becomes {"semester":1}. At a call site, `f(*numbers)` instead unpacks a sequence into separate arguments. Collecting in a definition and unpacking in a call are opposite directions.
### Organizing functions into modules
Put reusable definitions in study_math.py and the user interaction in main.py. With both in the same project folder, `from study_math import percentage` makes that definition available to main.py. Avoid file names such as math.py if they would hide a standard-library module of the same name.

1. Define percentage in study_math.py without asking for input at import time.
2. Test it on 18/20, 0/20, and a zero maximum. Decide which case should raise an error.
3. Import it into main.py, read the user's numbers, and display the returned result.
4. Put demonstrations under `if __name__ == "__main__":` when they should run only on direct execution, not on import.
### Example
```python
def mean(*marks, digits=1):
    if not marks:
        raise ValueError("At least one mark is required")
    return round(sum(marks) / len(marks), digits)

print(mean(60, 70, 85, digits=2))  # 71.67
```
The marks form a tuple and digits is keyword-only. Put the definition in study_math.py and use `from study_math import mean` in a separate script.
### Practice
Write a factorial function for nonnegative integers, and trace factorial(3). Explain why returning the recursive result matters.
### Solution
```python
def factorial(n):
    if not isinstance(n, int) or n < 0:
        raise ValueError("Expected a nonnegative integer")
    if n == 0:
        return 1
    return n * factorial(n - 1)
```
Calls descend 3,2,1,0. Results return as 1,1,2,6. Omitting return in the last line discards the multiplication result.
### Check
What does a function with no executed return statement yield?
*None
Its last printed string
Always zero
Python returns None implicitly; printing does not establish a return value.

## 4 | Python data structures | 5T + 5P
Choose a container according to its meaning: a sequence, a fixed grouping, a collection of unique members, or a mapping from keys to values.
### Lists, tuples, sets, and dictionaries
Lists preserve order, allow duplicates, and support indexing and mutation. append adds one item, extend adds items from an iterable, and sort mutates the list in place. A tuple's element references cannot be reassigned; a tuple can still contain a mutable object. Sets remove duplicate hashable values and support union, intersection, and difference. Do not rely on a set's iteration order for a report.

A dictionary maps unique hashable keys to values. Assigning an existing key replaces its value. `records[key]` raises KeyError if a key is absent; `records.get(key)` returns None by default. Distinguish a missing record from a genuine zero mark.
### Comprehensions and nested records
A list comprehension transforms and optionally filters a sequence. A dictionary comprehension constructs key-value pairs. For nested structures, identify each level: `records[101]["marks"][0]` selects a student, that student's list, then its first mark. Two names can refer to the same list; assignment alone does not create an independent copy.
### Example
```python
records = {101: {"name": "Asha", "marks": [70, 80]},
           102: {"name": "Kiran", "marks": [62, 68]}}
means = {sid: sum(r["marks"]) / len(r["marks"])
         for sid, r in records.items() if r["marks"]}
print(means)  # {101: 75.0, 102: 65.0}
```
The condition excludes an empty mark list instead of treating missing data as zero.
### Practice
Given enrolments [101,102,101,103], count unique students, then create a sorted list of them. Why not sort the set directly with a list's sort method?
### Solution
`unique = set([101,102,101,103])` has length 3. `sorted(unique)` returns [101,102,103]. A set has no positional ordering or list.sort method; sorted constructs a new ordered list from the iterable.
### Check
What does assigning a new value to an existing dictionary key do?
Adds a duplicate key
*Replaces the old value
Sorts all records
Each dictionary key identifies a single current value.

## 5 | Exception handling and file operations | 5T + 5P
External input can be malformed, a file can be missing, or an operation can lack permission. Good error handling distinguishes these cases and preserves useful information.
### Handle the failure you expect
A syntax error prevents parsing; an exception occurs while executing valid syntax. Surround a small risky operation with try, catch a specific exception with except, and use finally for cleanup that should run regardless of success. An else clause can hold work that should only run after a successful try. Do not swallow every exception and continue with unreliable data.

Raise ValueError for an invalid value or define a domain-specific exception by subclassing Exception. Explain which input failed without displaying sensitive records. A missing file is different from an unreadable file; handle FileNotFoundError separately when that distinction matters.
### Text, CSV, and JSON
Use `with open(..., encoding="utf-8")` to close a file when the block ends. Mode r reads, w truncates then writes, and a appends. CSV describes rows and columns; quoted fields can contain commas, so use the csv module rather than splitting raw lines. JSON encodes nested objects, arrays, strings, numbers, Booleans, and null. Reading a field does not automatically validate its range.
### Example
```python
import csv
with open("marks.csv", encoding="utf-8", newline="") as f:
    for row in csv.DictReader(f):
        try:
            mark = int(row["mark"])
            if not 0 <= mark <= 100:
                raise ValueError("Outside the mark range")
        except ValueError:
            print("Review the mark for", row["name"])
        else:
            print(row["name"], mark)
```
This expects a CSV header name,mark. An invalid numeric field is flagged rather than silently replaced by zero.
### Practice
Save a small dictionary as JSON, reopen it, and retrieve its semester. Explain what happens if the file is invalid JSON.
### Solution
```python
import json
with open("student.json", "w", encoding="utf-8") as f:
    json.dump({"name": "Asha", "semester": 1}, f)
with open("student.json", encoding="utf-8") as f:
    student = json.load(f)
print(student["semester"])
```
The output is 1. Malformed input raises json.JSONDecodeError. Protect an existing important file before opening the same path in write mode.
### Check
Why use a CSV parser rather than splitting each line at commas?
CSV files can contain only numbers.
A parser always corrects inaccurate data.
*Quoted fields may contain commas.
The parser understands the file's quoting and delimiter rules; it does not validate the meaning of each value.

## 6 | NumPy, Pandas, and Matplotlib | 6T + 6P
Numerical arrays, labelled tables, and plots answer different parts of a data-analysis question. Begin with a clear observational unit and a documented cleaning policy.
### Arrays and DataFrames
A NumPy array has a shape and a data type. Elementwise multiplication differs from matrix multiplication with `@`. Reshaping preserves the number of elements: six values can become 2 by 3, not 2 by 4. `a[:, 0]` selects the first column. Broadcasting applies compatible shapes across dimensions, but an unexpected shape can yield the wrong calculation without an error.

A Pandas Series is one labelled column; a DataFrame is a labelled table. Inspect headers, types, duplicates, and missing values after loading a CSV. Convert numeric columns explicitly. Do not discard a row just because a value is unusual: check whether it is a valid observation, entry error, or genuinely absent measurement.
### Grouping and meaningful plots
Grouping splits the observations by a key, aggregates within groups, and combines results. A group mean based on two observations is less informative without its count. Plot category comparisons as bars, ordered trends as lines, and paired numeric measurements as scatter plots. Include units, the sample size, and a descriptive title; correlation in a plot is not causation.
### Example
```python
import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"group": ["A", "A", "B"], "mark": [60, 80, 75]})
summary = df.groupby("group")["mark"].agg(["mean", "count"])
print(summary)
summary["mean"].plot.bar(ylabel="Mean mark", title="Practice results")
plt.tight_layout()
plt.show()
```
Group A has mean 70 from two records, while B has mean 75 from one. This is a description of these records, not proof that B is the stronger group.
### Practice
Create a 2 by 3 array from 1 through 6. Extract its second column and compute its mean. Then explain the difference between averaging group means and averaging all records above.
### Solution
```python
import numpy as np
a = np.arange(1, 7).reshape(2, 3)
print(a[:, 1])         # [2 5]
print(a[:, 1].mean())  # 3.5
```
The unweighted mean of group means is 72.5, but the overall record mean is 215/3, about 71.67. Weight group means by their counts to recover the overall mean.
### Check
Which plot is most appropriate for paired height and study-desk-height measurements?
*Scatter plot
Pie chart of both columns combined
Alphabetical line plot
Each point represents one paired numeric observation and can reveal the relationship's shape.