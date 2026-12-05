## 1 | Introduction to database systems | 8 hours
A library needs to remember which copy of a book a student borrowed and when it is due. Start with those facts and their relationships. A database is not simply a large spreadsheet, and buying a DBMS does not automatically produce a good data model.
### Data, information, and databases
Data are recorded values, such as 101, 204, and a date. They become useful information when their meanings are known: student 101 borrowed book copy 204 on that date. A database is an organized collection of related data maintained for a purpose. Metadata describe the structure and meaning of that data: a column's name, type, allowed range, or relationship to another table.

Begin a design by identifying questions the system must answer. “Which copies are overdue?” requires an identifiable copy, a due date, and information about return. Storing a course title and a borrower's name alone cannot answer it reliably. Different people may have the same name, and several physical copies can share a title.
### Database management systems and their responsibilities
A DBMS is the software managing databases. It stores definitions, interprets queries, applies constraints, manages concurrent operations, checks permissions, and provides recovery support. SQLite, PostgreSQL, and other products implement different subsets and operational models. The actual university records are the database; the software controlling them is the DBMS.

Consider two staff members assigning the final seat in a class. Separate local files can disagree without either user noticing. A DBMS supplies transactions and constraints that a correctly designed application can use to preserve the seat limit. It cannot infer an unstated business rule: the designer must specify the rule and choose a safe update pattern.
### Database system architecture
In a common application architecture, the user interface collects a request, application logic validates it, and a database service executes an authorized operation. A small local application can instead use an embedded DBMS without a separate network database server. A deployment tier and a logical data view are different concepts.

The three-schema description separates external views (what a particular user needs), a conceptual schema (the overall logical design), and internal storage (files, pages, indexes). A lecturer might see class enrolments through a view without seeing private contact details. The same logical student row can be stored on disk using many different physical layouts.

```flow
One class-list request through a three-tier application
Browser | The lecturer selects an offering.
Application | Check permission and request its enrolments.
DBMS | Match the records using tables and indexes.
Response | Return only the fields needed by the lecturer.
```
### Relational, ER, object-based, and semi-structured models
An ER model describes types of things, their attributes, and relationships before committing to tables. A relational model uses relations of tuples over named attributes. For a university, Student and Offering can be entity types at design time and separate tables at implementation time. ER diagrams and relational tables are complementary, not competing descriptions of every task.

Object-based approaches emphasize object identity, structured values, and, in some systems, associated behaviour. Semi-structured data such as JSON can represent records with optional or nested fields. Flexible structure does not remove the need for meaning or validation. If one JSON document uses mark=0.75 and another uses mark=75, an application still needs an agreed unit before comparing them.
### Schemas, instances, and data independence
A schema is the declared structure: Student(student_id, name, semester) with a unique non-null ID and a semester constraint. An instance is the current set of stored records. Registering a new student changes the instance, not the schema. Adding a graduation_date column changes the schema even if all existing values in the new column are null.

Physical data independence allows an index or disk organization to change without requiring users to rewrite the class-list query. Logical data independence means compatible views can remain stable when the conceptual design changes. Splitting a table can be hidden behind a view, but deleting information that a view needs cannot be hidden without replacing that information. Independence is a design goal, not immunity to every change.
### Database languages: definitions and manipulation
DDL defines database objects: CREATE makes a table, ALTER changes its structure, and DROP removes it. DML includes adding, updating, and deleting records. SELECT retrieves data; some teaching conventions call it DQL. Focus on the effect: changing a table's definition is different from changing a value in one row.

For the university lab, write a small data dictionary: column, meaning, type, key, and whether a missing value is allowed. For an appointment case, separate Patient, Clinician, and Appointment and use fictional people. A scheduler needs a time and appropriate identifiers; that does not imply every scheduler should see every clinical detail. A useful model includes both what should be stored and what should be omitted.
### Example
A university needs Students, Courses, and Enrolments. The Students schema specifies a unique student_id and required name; the row (101, Asha) belongs to the current instance. Adding an index on student_id changes the physical access path without changing the columns required by a class-list query.
### Practice
Design a minimal appointment database for a teaching case using fictional patients. Separate stable patient information from individual appointments, and identify one privacy boundary.
### Solution
Patients(patient_id, display_name), Clinicians(clinician_id, name), and Appointments(appointment_id, patient_id, clinician_id, start_time) separate people from repeated events. A scheduling view can omit clinical notes. Store only necessary attributes and restrict access by legitimate role.
### Check
Which change best illustrates physical data independence?
*Adding an index without changing application queries
Replacing every student ID with a different meaning
Deleting a column required by a report
An index changes internal access, while the logical data and query contract stay intact.

## 2 | ER modelling and the relational model | 10 hours
An ER diagram records rules about a real situation. A useful design is one you can test with examples: can two students share a name, can they take the same course twice, and how would the database distinguish the two attempts?
### Entity-relationship modelling
An entity is one distinguishable thing, such as a particular student. An entity type defines the kind of thing and the attributes relevant to the system. A relationship instance connects particular entities, such as student 101 enrolling in offering 12. A relationship type describes the general rule. Do not turn every noun in a paragraph into a separate table without asking what fact it represents.

For a class-list system, begin with statements: “A course can be offered in different terms. A student can enrol in many offerings.” These imply a need to distinguish Course from Offering and to record Enrolment. Validate these sentences with the domain owner before drawing symbols. Correct diagrams can look different under different business assumptions.
### ER diagram components, attributes, and cardinality
In common Chen notation, rectangles represent entity types, ovals attributes, and diamonds relationships; crow's-foot notation expresses similar ideas differently. Include a legend and use one notation consistently. A simple attribute is treated as one value; a composite attribute can be split meaningfully, such as an address into parts. A multivalued attribute, such as several contact numbers, often needs a separate relation during mapping.

Cardinality answers “how many?” Participation answers “must there be one?” A department can have zero or many students, while each student may be required to belong to exactly one department. A diagram showing only the maximum of many-to-one misses the difference between a required and an optional reference.
### Relationship types and identifying keys
One-to-one, one-to-many, and many-to-many describe maximum associations. In a one-to-many mapping, the foreign key usually belongs on the many side. A many-to-many relationship becomes an associative relation with references to both participants. Relationship attributes, such as a grade on an enrolment, belong to that association rather than to every student or every course alone.

A superkey uniquely identifies a row, possibly with unnecessary attributes. A candidate key is minimal: remove any component and uniqueness is no longer guaranteed by the rules. Choose one candidate as the primary key. Do not infer a permanent key from a coincidence such as all names in a sample being distinct. A weak entity can depend on its owner's key plus a partial identifier, such as a section number within one offering.
### Inheritance, specialization, and generalization
Generalization extracts common features from types into a supertype; specialization divides a general type into more particular ones. Person can store a shared identifier and name; Student stores programme-specific fields and Lecturer stores employment-specific fields. Use an “is a” test: a student is a person, but an enrolment is not a type of person.

State whether subtypes overlap and whether every supertype instance must belong to at least one subtype. A person could be both a staff member and a student if the rules allow it. A common relational mapping gives Student a primary key that also references Person. This avoids duplicating shared names while retaining subtype-specific data.
### Relations, attributes, tuples, and domains
A relation is a set of tuples described by a heading of named attributes. A tuple is one combination of attribute values; a domain is the permitted set of values for an attribute. Student(101,Asha,1) is one tuple when the schema says the fields are student_id, name, semester. Semester's domain might be integers 1-8, not simply every possible integer.

In formal relational theory tuple order carries no meaning and duplicate tuples do not occur. SQL query results can contain duplicates and have no guaranteed order without ORDER BY. Null in a SQL implementation means an absent or unknown value under its rules, not zero, an empty string, or the literal text “unknown.”
### Primary and foreign key constraints
A primary key enforces unique identity and is intended to be non-null. A foreign key requires a matching candidate/unique key in its referenced relation for a non-null reference. The same valid student_id can appear in many enrolment rows: foreign keys need not be unique. A foreign key can reference the same table, for example a department's parent department.

```table
Mapping a class-list model into relations
Relation | Identifier | References and meaning
Student | student_id | One student, not one attempt.
Offering | offering_id | One course in a particular term and section.
Enrolment | student_id, offering_id | Both identifiers reference their parent relations.
```

If students may repeat a course in a later term, student_id and course_id alone are not enough to identify all attempts. Use the offering distinction or another justified attempt identifier.
### Entity, referential, and domain integrity
Entity integrity requires a usable identifier for every row. Referential integrity prevents a non-null reference to a nonexistent parent. Domain integrity enforces permitted values and formats. These checks answer different questions. An enrolment can reference a real student while containing an impossible mark of 140; the foreign key alone will not enforce the mark range.

Test a design with deliberate fictional cases: duplicate student ID, unknown offering, missing required name, and mark outside 0-100. Decide which constraint should reject each. A nullable mark can accurately represent an ungraded enrolment. On parent deletion, choose the intended restriction or cascade explicitly; automatic deletion of all associated results may be inappropriate for academic records.
### Unary and binary relational algebra
Selection keeps rows meeting a predicate. Projection keeps chosen attributes and removes duplicate tuples in relational algebra. Rename changes attribute or relation names so an expression is unambiguous. These unary operations take one input relation. Binary operations combine two: union, intersection, and difference need compatible headings/domains; Cartesian product pairs rows; a join combines rows satisfying a condition.

1. From Student, select rows with semester=1. Other columns are still present.
2. Join these students with Enrolment on student_id. A student can now appear in several matched tuples.
3. Select the required offering_id and project student_id and name for the class list.
4. Check the result grain: a list of distinct students is not the same as a list of all their enrolments. A product without the matching condition makes many spurious pairs.
### Example
Given Student rows (1,Asha,1),(2,Kiran,2),(3,Maya,1), select semester=1, then project name. The resulting names are Asha and Maya. Joining the selected rows with Enrolment on student_id finds their offerings without relying on potentially duplicated names.
### Practice
A student may take one course in two different semesters. Why is (student_id, course_id) insufficient to identify attempts? Provide a better key and relationship.
### Solution
The same pair repeats across attempts. Model Offering(offering_id, course_id, term) and use (student_id, offering_id) for enrolments when each offering permits at most one enrolment per student. If repeated attempts within an offering are possible, model Attempt separately with its own identifying rule.
### Check
Which operation selects attributes rather than filtering records?
Selection
*Projection
Cartesian product
Projection returns specified columns; selection keeps rows meeting a predicate.

## 3 | Structured Query Language | 16 hours
SQL lets you describe the rows you need rather than instructing the database how to scan every record. Work in a new teaching database. Before each query, predict its output columns and what one output row represents.
### SELECT, filtering, and ordering
SELECT chooses output expressions; FROM chooses input tables; WHERE tests each row; ORDER BY arranges the survivors. An output column need not be a stored column: `mark / 100.0 AS fraction` computes a value with an explicit decimal divisor. Sorting does not change stored row identity.

```sql
-- Run after creating the marks table in the worked example below.
SELECT student_id, mark
FROM marks
WHERE course = 'IT' AND mark >= 70
ORDER BY mark DESC, student_id ASC;
```

The sample IT marks 80 and 70 appear in descending order. The additional ID sort gives a predictable tie-breaker when marks match. Use IS NULL to find ungraded rows; `mark = NULL` does not perform the intended test. DISTINCT removes duplicate output rows, not merely duplicate values in an arbitrary input column.
### DDL: CREATE, ALTER, and DROP
CREATE TABLE defines column names, types, keys, required values, and checks. A type alone may not express the allowed business range, so combine an integer column with an appropriate CHECK. Specify NOT NULL when absence is not allowed. A composite primary key identifies a tuple by multiple columns together, not by requiring each column to be unique separately.

In an isolated SQLite practice database you can try `CREATE TABLE draft_courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL);`, then `ALTER TABLE draft_courses ADD COLUMN semester INTEGER;`. Inspect the definition after each command. `DROP TABLE draft_courses;` removes that practice table and its rows, unlike DELETE which leaves the table structure. ALTER capabilities, type enforcement, and transactional DDL differ across database systems; consult the chosen DBMS instead of assuming universal syntax.
### DML: insert, update, delete, and retrieve
INSERT adds a row. Prefer a named column list so the intended mapping is explicit. UPDATE changes values in existing qualifying rows; DELETE removes qualifying rows. Without WHERE, an UPDATE or DELETE can affect every row. First run a SELECT with the planned condition and inspect both the count and identities. A correct operation on the wrong records is still an error.

For the sample marks, `UPDATE marks SET mark=74 WHERE student_id=1 AND course='IT';` targets one composite key. Filtering only student_id would also change the Math result for that student. In a practice transaction, `BEGIN;` a change, inspect it, then `ROLLBACK;` to discard it. Use a test database with known starting data and do not assume a rollback can undo a change already committed.
### Aggregate functions, GROUP BY, and HAVING
COUNT(*) counts rows, while COUNT(mark) excludes null marks. SUM totals non-null values, AVG uses non-null values as its denominator, and MIN/MAX give extrema. A missing mark differs from a mark of zero. With marks 70,80,NULL, COUNT(*) is 3, COUNT(mark) is 2, and AVG(mark) is 75.

GROUP BY divides rows into groups before computing group summaries. WHERE filters individual input rows; HAVING filters completed groups. To report courses with at least two graded records, group by course and use HAVING COUNT(mark)>=2. Do not put the same aggregate test into WHERE. Select grouped columns or meaningful aggregates instead of relying on a dialect-specific arbitrary ungrouped value.

```flow
Reasoning about a grouped query
FROM and JOIN | Form candidate records.
WHERE | Keep individual rows.
GROUP BY | Summarize each course.
HAVING | Keep qualifying course groups.
```
### Joins, subqueries, and set operations
An INNER JOIN returns matching combinations; a LEFT JOIN also retains unmatched left rows and fills the missing right attributes with null. If a student has three matching marks, a join correctly produces three rows. A filter on the right table in WHERE may discard the null-extended rows, changing the meaning of a left join.

```sql
-- A self-contained sample: the third student has no recorded mark.
WITH students(id, name) AS (VALUES (1,'Asha'),(2,'Kiran'),(3,'Maya')),
     results(id, mark) AS (VALUES (1,70),(2,80))
SELECT s.name, r.mark
FROM students AS s LEFT JOIN results AS r ON r.id = s.id
ORDER BY s.id;
```

The result keeps Maya with a null mark. A scalar subquery such as `(SELECT AVG(mark) FROM marks)` supplies one comparison value; EXISTS checks whether at least one matching row exists. UNION combines compatible result rows and eliminates duplicates; UNION ALL keeps them; INTERSECT finds shared rows and EXCEPT finds those in the first result but not the second. Neither UNION nor an absent ORDER BY guarantees presentation order. Contrast a join, which relates columns from matched rows, with a union, which stacks compatible results.
### Example
```sql
CREATE TABLE marks (
  student_id INTEGER NOT NULL,
  course TEXT NOT NULL,
  mark INTEGER CHECK (mark BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course)
);
INSERT INTO marks VALUES (1,'IT',70),(2,'IT',80),(1,'Math',60);
SELECT course, COUNT(mark) AS graded, AVG(mark) AS mean_mark
FROM marks
GROUP BY course
HAVING COUNT(mark) >= 2
ORDER BY mean_mark DESC;
```
In a fresh SQLite database, the result is IT, 2, 75.0. Math has only one graded record, so its group is removed. The composite key assumes one mark per course per student in this simplified example.
### Practice
Using the example data, retrieve records above the overall mean. Then update only student 1's IT mark to 74. Predict the new IT mean.
### Solution
```sql
SELECT student_id, course, mark FROM marks
WHERE mark > (SELECT AVG(mark) FROM marks);
UPDATE marks SET mark = 74 WHERE student_id = 1 AND course = 'IT';
SELECT AVG(mark) FROM marks WHERE course = 'IT';
```
Before the update the overall mean is 70, so only the mark 80 qualifies. After the update the IT mean is (74+80)/2=77. A WHERE clause on student_id alone would also change the Math mark.
### Check
Which clause filters departments by their computed average mark?
WHERE before grouping
ORDER BY only
*HAVING after grouping
HAVING applies to grouped results, whereas WHERE filters the source rows.

## 4 | Functional dependencies and normalization | 10 hours
Normalization uses dependencies to keep facts in the relations where they belong. Determine dependencies from domain rules, not from coincidences in one small dataset.
### Dependencies, closure, and candidate keys
X determines Y if any two allowed tuples agreeing on X must agree on Y. A dependency is trivial when Y is a subset of X. Armstrong's axioms are reflexivity, augmentation, and transitivity. Compute X's closure by repeatedly adding attributes implied by dependencies whose left sides are already present. If closure covers the relation, X is a superkey; test minimality before calling it a candidate key.
### Distinguish the normal forms
First normal form uses one value from the declared domain per field and avoids repeating groups. Second normal form requires every non-prime attribute to depend fully on each candidate key, not on a proper part of a composite one. For third normal form, every nontrivial dependency X->A must have X a superkey or A a prime attribute (part of some candidate key). This formal condition is more reliable than the slogan "no transitive dependencies."

BCNF requires every determinant of a nontrivial dependency to be a superkey, so it is stricter than 3NF. Decomposition should be lossless: joining the parts must recover exactly the valid original tuples. Dependency preservation means constraints can be checked without rejoining. A BCNF decomposition can lose dependency preservation; 3NF synthesis can preserve it.
### Example
R(student, course, student_name, instructor, office, mark) has key (student,course). Suppose student->student_name, course->instructor, instructor->office, and (student,course)->mark. Split Student(student,student_name), Course(course,instructor), Instructor(instructor,office), and Result(student,course,mark). Name and instructor facts no longer repeat per enrolment. This assumes one instructor per course in the model.
### Practice
For R(A,B,C) with AB->C and C->B, find the candidate keys. Is R in 3NF? In BCNF? Explain the trade-off of decomposing on C->B.
### Solution
AB closes to ABC. AC closes to ACB through C->B, and neither key can lose an attribute. Both AB and AC are candidate keys, making all attributes prime. C->B satisfies 3NF because B is prime, but C is not a superkey, so it violates BCNF. CB and AC form a lossless decomposition because C determines CB; checking AB->C now requires more than independent checks in the two relations.
### Check
What makes a superkey a candidate key?
It contains every column.
*No proper subset of it is a superkey.
It is selected as a foreign key.
Candidate keys are minimal under set inclusion; a relation can have several.

## 5 | Transactions, concurrency, security, and recovery | 10 hours
A transaction groups operations into one logical unit. A correct database must handle partial failure and overlapping users, not only isolated successful queries.
### Transaction states and ACID
A transaction becomes active, reaches a partially committed stage after its last operation, and commits when the required durability condition holds. On failure it may abort after rollback. Atomicity means all-or-nothing effects; consistency means correct transactions preserve declared rules; isolation concerns concurrent visibility; durability preserves committed effects across the failures the system promises to tolerate.

Two sessions reading the last seat and both writing a booking can cause an oversell. A transaction boundary alone at a weak isolation level may not prevent it. Use an appropriate constraint, conditional update, lock, or serializable transaction and check the actual outcome.
### Locks, deadlocks, and protection
Two-phase locking has a growing phase acquiring locks and a shrinking phase releasing locks without acquiring new ones. Strict 2PL holds exclusive locks until commit or abort, preventing dependent transactions from reading uncommitted writes. Blocking can form a wait cycle; consistent lock ordering reduces deadlock risk and detection plus victim rollback resolves a detected deadlock.

Authenticate users, authorize the least necessary actions, and audit sensitive changes. A university exam database should distinguish mark entry, approval, and read-only results. Access logging and anomaly monitoring support investigation without granting ordinary readers unrestricted access to confidential rows.
### Failure and recovery
Write-ahead logging persists relevant log records before the corresponding changed data pages and makes commit records durable before acknowledging durable commit. Recovery may redo committed work or undo incomplete work according to the system. Checkpoints limit recovery work. Shadow paging writes changed pages separately and atomically switches the root mapping. Media failure needs backups and available recovery logs; a checkpoint on the lost disk is not a backup.
### Example
A transfer debits account A then credits B. A crash between those writes must not leave only the debit. Atomic recovery removes incomplete effects. A concurrent account-total report also needs an appropriate isolated view, otherwise it may see debit and credit at different logical times.
### Practice
T1 holds a lock on account A and waits for B; T2 holds B and waits for A. Describe the wait graph, one prevention rule, and one recovery action. Explain why restarting both operations blindly is unsatisfactory.
### Solution
The graph contains T1->T2 and T2->T1, a cycle. Acquire account locks in a consistent ID order to prevent this cycle. A detector can abort one victim, release its locks, and retry safely. Retrying without tracking transaction outcome can duplicate a previously committed business operation, so use transaction IDs and verify status.
### Check
Which property prevents a half-completed transfer from being retained as the final result?
*Atomicity
Alphabetical ordering
Data compression
Atomicity treats the debit and credit as one indivisible logical transaction.

## 6 | Distributed databases, NoSQL, and big data | 10 hours
Distributed design decides where records live, how copies agree, and what a service promises when connections fail. More machines introduce coordination costs as well as capacity.
### Fragmentation, replication, and allocation
Horizontal fragmentation splits rows, for example by campus. Vertical fragmentation splits columns and retains keys needed to reconstruct a record. Allocation chooses sites for fragments. Replication stores copies at multiple sites to improve availability or read locality, but writes must reconcile those copies. Partitioning data is not the same as a network partition, which is a communication failure.

A campus query can be fast when its own records are local, while an all-campus report requires coordination. Plan how to reconstruct the global relation and avoid duplicate counting of replicated records.
### NoSQL and the CAP trade-off
Key-value stores support fast keyed lookup; document stores group flexible related fields; wide-column systems suit certain distributed access patterns; graph stores optimize relationship traversals. Choose according to access patterns, consistency needs, and operational cost. NoSQL does not mean "no schema" or "no transactions" in every product.

During a network partition, a replicated system cannot guarantee both linearizable consistency and availability for every request in the CAP sense. Rejecting or delaying requests can preserve a single-copy view; serving all reachable clients may return stale or conflicting data. This is not a blanket instruction to pick any two properties at all times.
### HDFS and MapReduce
HDFS splits large files into blocks stored on data nodes; metadata tracks namespace and block locations. Replication supports recovery from certain node failures. MapReduce maps input records to key-value pairs, shuffles values by key, and reduces each group. It suits large batch aggregation, not every low-latency single-record operation.
### Example
To count campus events, a mapper emits (campus,1) for each event, the shuffle groups pairs by campus, and reducers sum the counts. If duplicated records are replicas rather than distinct events, deduplicate using event IDs first. Distributed processing cannot correct a mistaken definition of the observation.
### Practice
Compare a replicated catalogue description and a last-seat reservation during a partition. Should both accept conflicting updates? Justify different service choices.
### Solution
A temporarily stale course description may be acceptable if labelled and reconciled. A reservation promising one final seat should avoid confirming two winners: require coordination, designate one authority, or temporarily decline a write. The correct trade-off follows the business invariant, not a preference for one database brand.
### Check
Which choice is horizontal fragmentation?
Separating names and contact columns
Keeping identical complete copies everywhere
*Storing each campus's rows in its own fragment
Horizontal fragmentation selects subsets of rows, while vertical fragmentation splits attributes.