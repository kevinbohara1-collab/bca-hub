## 1 | Java foundations and program control | 5T + 5P
Write and run one small Java program before studying classes in depth. Follow a value from keyboard input through a typed variable, a decision, and a printed result.
### Java's history, features, and uses
Java originated at Sun Microsystems in the 1990s. A compiler translates Java source into bytecode; a Java Virtual Machine executes that bytecode on a supported platform. Portability comes from the runtime contract, not from assuming every computer has the same machine instructions. A program using a platform-specific library may still have platform requirements.

Java statically checks types, supports object-oriented design, and manages much memory through garbage collection. It is used in server software, development tools, and established Android applications. Garbage collection reclaims unreachable objects but does not automatically close every file or connection at the right time.
### JDK, IDE, compilation, and execution
The Java Development Kit includes javac and a runtime. An IDE or VS Code provides editing and tools but needs a suitable JDK. Check `java -version` and `javac -version`. Put a public class Main in Main.java. A conventional entry point is `public static void main(String[] args)`.

```flow
From source file to running application
Main.java | Write and save source text.
javac | Check and compile the program.
Main.class | Store JVM bytecode.
java Main | Start execution in a JVM.
```

Run `javac Main.java` and then `java Main` from its directory in a simple no-package project. A compiler error happens before this run; an invalid input can cause an exception during the run. Identify which stage failed before changing the program.
### Variables, types, and operators
Declare the kind of value a variable can hold: int for whole numbers, double for floating-point, boolean for true/false, char for a UTF-16 code unit. String is a reference type. Assignment and comparison differ: `x = 3` sets a value, `x == 3` tests it. Use `.equals()` to compare String content rather than relying on reference identity.

Arithmetic respects operand types: `7 / 2` gives 3, while `7 / 2.0` gives 3.5. Relational operators produce booleans. Logical && and || short-circuit; bitwise &, |, ^, and shifts operate on integer bits. For example, `6 & 3` combines 0110 and 0011 to give 0010, or 2. Parenthesize mixed expressions so their grouping is clear.
### Conditions, switch, and loops
Java spells a second conditional branch `else if`, not elif. Use braces to group its actions. A switch is useful for named alternatives such as a menu choice. In a traditional colon-style switch, break prevents falling through to the next case; modern arrow cases have different fall-through behaviour.

Use for for counting or traversing an array, while for repetition that may execute zero times, and do-while when the body must run at least once. For `for (int i=1; i<=3; i++)`, write down test, print, update for i=1,2,3 and the failing test at 4. A nested loop starts its inner traversal anew for every outer item.
### Scanner and System.out
Scanner can read tokens such as nextInt() or full lines with nextLine(). A common surprise: nextInt reads the number but can leave the line separator, so a following nextLine immediately returns the rest of that line. Reading a whole line and parsing it explicitly is often easier for a beginner to trace.

`String name = in.nextLine();` reads a complete name. `int courses = Integer.parseInt(in.nextLine().trim());` converts the next line to an integer. Then `System.out.printf("%s: %d credits%n", name, 3*courses);` formats text and a number. Parsing invalid text can throw NumberFormatException; there is a difference between accepting an integer and checking that its value is nonnegative.
### Example
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Number of courses: ");
        int n = Integer.parseInt(in.nextLine());
        if (n >= 0) System.out.println("Credits: " + (3 * n));
        else System.out.println("Enter a nonnegative count.");
    }
}
```
For input 5, multiplication occurs before string concatenation and prints Credits: 15. Nonnumeric input needs separate exception handling.
### Practice
Compare `double a = 7 / 2;` and `double b = 7 / 2.0;`. Then write a for loop printing the integers 1 through 3.
### Solution
The first expression performs integer division before assignment, giving 3.0. The second promotes the operation to floating point, giving 3.5. `for (int i=1; i<=3; i++) System.out.println(i);` prints three lines.
### Check
Which loop guarantees one execution of its body before checking the condition?
while
*do-while
for with a false initial test
The do-while condition is evaluated after the body.

## 2 | Classes, objects, and encapsulation | 5T + 5P
Think of a class as a description of valid objects and the actions they support. Two Student objects follow the same description without being the same individual.
### The six core OOP ideas
A **class** defines fields and methods; an **object** is one actual instance. **Encapsulation** controls access to its internal state. **Abstraction** exposes the operations a caller needs without requiring knowledge of every storage detail. **Inheritance** specializes an existing type, and **polymorphism** allows a common call to have type-appropriate behaviour.

For a library system, Loan may keep a private return date and expose renew(). The caller requests a renewal without manipulating dates directly. A special reference-book loan could reject renewal under the common contract if the contract explicitly allows that result. Sharing code is not a sufficient reason for a subtype that breaks callers' expectations.
### Define a class and create distinct objects
A field belongs to each instance unless declared static. A method can read or update that object's fields. `Student a = new Student("Asha");` creates an object, invokes a constructor, and stores a reference in a. `Student b = a;` copies that reference and does not create another Student.

Draw a box for each object and an arrow for each variable. After b=a, two arrows reach one box. After `b = new Student("Kiran");`, b points to a second box and a still points to the first. This diagram predicts mutations more reliably than treating each variable as a full independent object.
### Constructors: no-argument and parameterized
A constructor has the class name and no return type. It should establish a valid starting state. A parameterized constructor accepts required information, such as a course title. A no-argument constructor takes none and must still choose meaningful valid defaults.

Java supplies a default no-argument constructor only when the class declares no constructor at all. If you declare Student(String name), new Student() will not compile unless you add a no-argument constructor. An explicitly written no-argument constructor is not the compiler-generated default constructor. Use constructor chaining to avoid duplicating validation.
### Access modifiers and visibility
`private` limits direct member access to the declaring class's permitted context. Package-private, written with no access modifier, allows access within the package. `protected` includes package access and certain access from subclasses outside that package; it is not simply "public for every subclass reference." `public` exposes the member wherever the enclosing type is accessible.

Start with the least access that satisfies the design. A lab can put a test class in the same package to examine package-private behaviour, then change a member to private and observe the compile-time error. Do not make every field public just to remove that error; provide the operation the client legitimately needs.
### Private fields, getters, setters, and invariants
An invariant is a rule that should remain true for a valid object. A Score might require 0<=value<=100. A private value prevents unrelated code from freely writing -5. A setter checks the proposed value first; a getter can return the current value without granting write access. Some values, such as an immutable identifier, should have no setter at all.

Validation belongs on every path that can establish state, including a constructor. If the constructor writes the private field directly without the same check, the setter alone does not protect the invariant. For a mutable collection, exposing the internal list from a getter can bypass checks too; choose an appropriate copy or read-only view.
### The current object: this and this(...)
Within an instance method, `this` refers to the receiving object. In `this.name = name`, the left side identifies its field and the right side the parameter. Without this qualification, `name = name` may simply reassign the parameter and leave the field unchanged. A static method has no implicit current object.

```java
class Member {
    private final String name;
    Member() { this("Guest"); }
    Member(String name) {
        if (name == null || name.isBlank())
            throw new IllegalArgumentException("Name required");
        this.name = name;
    }
    public String getName() { return this.name; }
}
```

This Java 11+ class uses this(...) to delegate construction and this.name to select a field. They have different jobs despite sharing the keyword.
### Example
```java
class Score {
    private int value;
    Score() { this(0); }
    Score(int value) { setValue(value); }
    int getValue() { return value; }
    void setValue(int value) {
        if (value < 0 || value > 100)
            throw new IllegalArgumentException("Expected 0 to 100");
        this.value = value;
    }
}
```
Both construction paths validate the same invariant. Making the field directly writable would let another class skip the check.
### Practice
Within the same package, create `Score a = new Score(50); Score b = a; b.setValue(70);`. Predict a.getValue(). How would you make a separate object instead?
### Solution
Both references point to the same object, so a.getValue() returns 70. `Score b = new Score(a.getValue());` constructs a second object with the same initial integer value. Changes to one no longer change the other.
### Check
If a class declares only a parameterized constructor, what happens to an implicit no-argument constructor?
It is always inherited.
It is automatically added as public.
*It is not automatically generated.
Declare a no-argument constructor explicitly if that creation path is required.

## 3 | Inheritance and polymorphism | 6T + 6P
Suppose a notice board can display examination, event, and scholarship notices. A shared type lets the board display any notice while each specialized notice supplies its own label.
### Extending a class with extends
`class ExamNotice extends Notice` states that an ExamNotice is a kind of Notice. It may add fields and methods and specialize inherited behaviour. This should describe a meaningful substitution: code accepting a Notice should remain correct when given an ExamNotice. A NoticeBoard contains notices; it is not itself a Notice, so composition is a better design there.

A subclass object includes superclass state even when private fields are not directly accessible from subclass source. Reuse public or protected operations supplied by the superclass instead of duplicating a private field with the same name, which would create two separate fields.
### Single, multilevel, and hierarchical inheritance
Single inheritance means one direct superclass: ExamNotice extends Notice. Multilevel inheritance has a chain: FinalExamNotice extends ExamNotice extends Notice. Hierarchical inheritance branches: ExamNotice and EventNotice both extend Notice. These describe the shape of the type relationships, not the number of objects created.

Java classes cannot extend two direct superclasses. A class can implement multiple interfaces for different capabilities. Sketch a tree with the general type above the specialized types. A reference of the general type may point to a subtype, but it does not expose methods absent from the declared type's interface.
### super and constructor chaining
`super(...)` selects a superclass constructor to initialize inherited state. If the superclass requires a title and has no accessible no-argument constructor, the subclass must pass the title explicitly. Constructors are not inherited like ordinary methods. In a conventional constructor, place the superclass initialization before logic that depends on inherited state.

`super.label()` selects the superclass implementation of an inherited method so an override can extend rather than replace its behaviour. Calling `label()` without super inside an override generally calls the overriding method again, potentially causing unbounded recursion.
### Overloading versus overriding
Overloading gives one name to distinct methods with different parameter lists, such as print(int) and print(String). The compiler chooses an applicable signature from the compile-time types. A return-type change alone does not distinguish overloads.

Overriding supplies a compatible implementation of an inherited instance method. Use @Override: if you accidentally write label(int n) instead of label(), the compiler can tell that you did not override the intended operation. An override must not reduce the permitted access of the original method. Static methods are hidden rather than dynamically overridden.
### Compile-time selection and runtime dispatch
Consider `Notice n = new ExamNotice();`. The compiler checks that Notice declares label(). At runtime the receiver is an ExamNotice, so that override runs. Reassigning n to an EventNotice changes the result without changing the call `n.label()`.

1. Identify the variable's declared type to decide which calls are legal.
2. Resolve any overload using argument types available at compilation.
3. For the selected overridable instance method, inspect the actual object to find its implementation.
4. Do not use an object's runtime type to predict a different overloaded signature. Overload selection and override dispatch are separate decisions.
### Abstract classes and methods
An abstract class can hold fields, constructors, and implemented methods while leaving selected operations abstract. It cannot be instantiated directly. A concrete subclass must implement the inherited abstract methods that remain unimplemented. An abstract class need not contain an abstract method if preventing direct instantiation is part of its design.

For the notice board, a shared title and a concrete display routine can live in Notice. The abstract label() leaves only the category-specific part to subclasses. Creating an array of Notice references is legal; constructing a plain abstract Notice is not. This organization reduces repeated code without forcing all notices to show the same label.
### Example
```java
abstract class Notice { abstract String label(); }
class ExamNotice extends Notice {
    @Override String label() { return "Exam"; }
}
class EventNotice extends Notice {
    @Override String label() { return "Event"; }
}
class Demo {
    public static void main(String[] args) {
        Notice n = new ExamNotice();
        System.out.println(n.label()); // Exam
    }
}
```
The variable is declared Notice but the actual ExamNotice supplies label(). The caller needs no type-specific branch.
### Practice
Add a ScholarshipNotice subtype. Explain whether calling label() through a Notice variable requires a new overloaded method in Demo.
### Solution
`class ScholarshipNotice extends Notice { @Override String label() { return "Scholarship"; } }` supplies the abstract operation. No overload is needed: the same call dispatches to the new override on a ScholarshipNotice object.
### Check
Which decision normally depends on the actual object's type at runtime?
*Selecting an overridden instance method
Selecting an overload solely by return type
Choosing a variable's declared type
Runtime dispatch chooses the overriding implementation after the method signature has been resolved.

## 4 | Interfaces and abstract classes | 5T + 5P
An interface expresses a capability independently of a particular implementation. An abstract class is useful when related classes also need shared state or a common construction process.
### Contracts and partial implementations
A class implements an interface and may implement several interfaces. Interface abstract methods are public; an implementing method cannot reduce their visibility. Use an interface as a variable or parameter type when the caller only needs the promised behaviour.

An abstract class can have constructors, instance fields, concrete methods, and abstract methods. A class extends only one superclass. Prefer an interface for independent capabilities such as Printable; choose an abstract superclass when common state and lifecycle rules are genuine parts of the model.
### Default and static interface methods
A default method supplies reusable instance behaviour that an implementation may override. A static interface method belongs to the interface and is called using the interface name. It is not dynamically dispatched. If unrelated interfaces supply conflicting defaults for the same signature, the implementing class must resolve the conflict explicitly.
### Example
```java
interface Printable {
    String text();
    default void print() { System.out.println(text()); }
    static boolean valid(String s) { return s != null && !s.isBlank(); }
}
class Report implements Printable {
    public String text() { return "Lab report"; }
}
```
On Java 11 or newer, `Printable.valid("Lab report")` checks the text. `new Report().print()` uses the default method, which calls the object's own text() implementation.
### Practice
A printed timetable and an emailed timetable share content but use different delivery mechanisms. Design a small interface that lets a caller use either delivery method.
### Solution
Define `interface Delivery { void send(String message); }`. PrintDelivery and EmailDelivery implement send differently. A timetable service accepts a Delivery rather than hard-coding both implementations. Supply dependencies such as a mail client to the implementation, not to every caller.
### Check
How should a static method named valid on interface Printable be called?
With super.valid() in every class
*With Printable.valid(...)
Only by constructing Printable
Static interface methods are called through the interface name and require no interface instance.

## 5 | Exceptions, files, and streams | 5T + 5P
Reliable programs distinguish errors in input from normal results. A file read may fail even when the program compiled correctly and the path worked yesterday.
### Checked and unchecked exceptions
Checked exceptions such as IOException must be handled or declared. RuntimeException subclasses such as IllegalArgumentException are unchecked. Use try for work that can fail, catch for a specific recovery, and finally for cleanup. Catch more specific exceptions before broader ones. Do not report success after quietly ignoring a failed write.

A custom checked exception can extend Exception and pass an explanatory message to super. Choose an exception when a method cannot meet its contract, rather than returning a plausible but incorrect zero. Try-with-resources closes AutoCloseable resources even when processing fails.
### Byte and character streams
InputStream and OutputStream handle raw bytes, suitable for images and PDFs. Reader and Writer interpret characters using an encoding. Decoding a binary image as text can corrupt it. Specify UTF-8 explicitly for interoperable text, and buffer repeated small operations. Opening a file for replacement may truncate its old contents.
### Example
```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
class ReadNote {
    public static void main(String[] args) {
        try (var r = Files.newBufferedReader(Path.of("notes.txt"),
                                              StandardCharsets.UTF_8)) {
            String line;
            while ((line = r.readLine()) != null) System.out.println(line);
        } catch (IOException e) {
            System.err.println("Could not read notes: " + e.getMessage());
        }
    }
}
```
This Java 11+ program reads until the end-of-file null, not until an empty line. The reader closes automatically.
### Practice
Design validation for an enrolment count that must be positive. Distinguish a bad method argument from a missing course file.
### Solution
Reject a nonpositive count with IllegalArgumentException before updating state. A missing file is an I/O failure requiring a separate recovery, such as asking for a new path. Returning an empty course list in both cases would hide the difference between no courses and failed loading.
### Check
Which API category is suitable for copying an image without interpreting its bytes as text?
Character readers only
String tokenizers
*Byte streams
Binary copying must preserve the original bytes rather than decoding and re-encoding characters.