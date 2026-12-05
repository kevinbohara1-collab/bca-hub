## 1 | Computer systems and digital logic | 10 hours
To understand a computer, follow one instruction: where it is stored, how the processor identifies the requested operation, and where its result goes. Then examine the logic circuits that make the instruction possible.
### CPU, memory, I/O, and the stored-program concept
Main memory holds encoded data and instructions. The CPU fetches an instruction using an address, decodes its operation, reads its operands, and executes it. Registers hold a small amount of immediately needed state. I/O interfaces connect the system to devices such as a keyboard or display. A bus or other interconnect carries transfers between these components.

To print Hello, the program contains instructions requesting output and separately stored character data. The bytes for the letter H are not automatically an instruction to display it. Their role follows from where and how the executing program refers to them. This distinction explains how one memory technology can store many kinds of content.
### Levels of abstraction and virtual machines
One task can be described as a high-level statement, bytecode operations, native machine instructions, register transfers, or switching gates. Each level hides details below it while preserving a useful contract. A student can understand addition before knowing every transistor implementing the adder.

A language virtual machine, such as a JVM, provides an execution model for bytecode. A system virtual machine presents a virtual computer able to run a guest OS. They share the idea of abstraction but are not identical objects. A simulator may model instruction behaviour without modelling the time taken by every cache or pipeline stage.
### Von Neumann, Harvard, and performance measures
In a classic Von Neumann organization, instructions and data share storage/access paths. A Harvard organization separates instruction and data storage or paths. Modern designs can combine features: separate instruction/data caches and a common main memory. A shared path can create contention, but the architecture name alone does not predict every program's speed.

Latency is time for a task; throughput is tasks completed per unit time. CPU time can be expressed as instruction count*CPI/clock frequency. Two processors with the same GHz may execute a workload in different times because instruction count, memory waits, or CPI differ. State whether a measurement includes disk and network waiting.
### Evolution and the x86 and ARM families
Integration moved from individual components toward microprocessors, multicore chips, and systems-on-chip. More integration reduced physical distances and allowed more functions on one package. Performance growth also came from caches, pipelining, and parallel execution, not only faster clocks.

x86 and ARM identify instruction-set families with many processor implementations. Both occur in powerful and low-power designs. Software compiled for a particular ISA requires a compatible processor or a translation layer. Compare specific systems using energy, cost, measured workload performance, and software support rather than claiming one family is universally faster.
### Gates, Boolean expressions, and a truth-table test
AND outputs 1 when both inputs are 1. OR outputs 1 if either is 1. NOT inverts one input; NAND inverts an AND result. In Logisim, build a lamp control with two switches A and B and an AND gate. Test all four input states rather than only the intended on state.

```table
Expected output of a two-switch circuit
A | B | AND | OR | NAND
0 | 0 | 0 | 0 | 1
0 | 1 | 0 | 1 | 1
1 | 0 | 0 | 1 | 1
1 | 1 | 1 | 1 | 0
```

An enable line E can gate the whole output: E AND (A OR B). Parentheses matter: (E AND A) OR B would permit B to enable the lamp when E is off. A truth table can prove the circuits differ by showing one counterexample.
### Combinational versus sequential circuits
In a combinational circuit, settled output depends only on current inputs. An adder receiving the same bit patterns and carry-in produces the same sum, regardless of its last calculation. A sequential circuit also depends on stored state. A register can retain last cycle's sum even after the adder's inputs change.

Try a two-step experiment in a simulator: calculate 3+2 and store 5 in a register, then change the inputs to 1+1 without enabling a register write. The adder output becomes 2; the register output stays 5. This explains why computing a value on a wire and committing a value to CPU state are separate operations.
### Example
In Logisim, connect two switches to an AND gate and its output to a lamp. For inputs 00,01,10,11, observe 0,0,0,1. Replace AND with NAND to obtain 1,1,1,0. This truth-table test checks every possible input for this two-input circuit.
### Practice
Sketch memory, CPU, and display for a program printing Hello. Is the displayed text itself an instruction? Explain why the machine can store both code and text as bits.
### Solution
Instructions tell the processor to obtain the string's address and request output. The string bytes are data interpreted by that operation. The same physical representation can serve different purposes because the instruction stream and access context determine interpretation.
### Check
Which component requires state, rather than only current inputs?
A two-input OR gate
*A register retaining a previous value
A combinational half adder
Remembering an earlier value requires storage, a defining feature of sequential logic.

## 2 | Data representation and computer arithmetic | 8 hours
Bit patterns acquire meaning through agreed representations. Before interpreting a result, ask how many bits are available, whether the value is signed, where the point is placed, and whether the bits represent a number or text.
### Converting binary, octal, decimal, and hexadecimal
In base b each position contributes digit times a power of b. For binary 11001, add 1*16+1*8+0*4+0*2+1=25. To convert decimal 25 back, repeatedly divide by 2 and read remainders from last to first. Hexadecimal digits A through F mean 10 through 15, not letters being added as text.

Binary groups make conversion easier. Pad 11001 on the left to 0001 1001 for hex 19. Group it as 011 001 for octal 31. These are different writings of the same value. Always label the base: the text "19" alone is ambiguous between decimal nineteen and hex twenty-five.
### Fixed-point and floating-point representation
Fixed point assigns a permanent scale. If a stored integer counts hundredths, 125 represents 1.25. Addition needs a common scale; multiplication requires rescaling the result. Fixing the scale gives predictable steps but a limited range for a fixed word length.

Floating point uses sign, exponent, and significand so the point can effectively move. For normal IEEE 754 binary32, write 25 as 1.1001 times 2^4. Sign=0, biased exponent=4+127=131=10000011, and the fraction begins 1001 followed by zeros. The leading 1 is implicit for normal values. This is not how zeros, subnormal values, infinities, and NaNs are encoded. A finite fraction field rounds many real values.
### Two's complement addition and subtraction
For n-bit two's complement, the most significant position has weight -2^(n-1); the other positions retain positive weights. Eight-bit 11111011 therefore represents -5. To form -5, begin with 00000101, invert all bits, then add one. Subtraction A-B can use the same adder as A+(-B).

1. Encode 5 as 0101 and 3 as 0011 in four bits.
2. Negate 3: invert to 1100, add one to get 1101.
3. Add 0101+1101=1 0010. Keep four bits: the result is 2.
4. By contrast 3+5=1000 exceeds the signed range [-8,7]. This is signed overflow even though the unsigned sum 8 is valid. Carry out and signed overflow are not the same test.
### Multiplication, division, and Booth's algorithm
For unsigned shift-and-add multiplication, each 1 in the multiplier selects a shifted copy of the multiplicand. To calculate 5*3, binary 3 is 11: add 5 shifted zero places and 5 shifted one place, giving 5+10=15. Use enough result bits. Binary long division repeatedly shifts the partial remainder, compares it with the divisor, and decides the next quotient bit by whether subtraction is possible.

Booth's method handles signed two's-complement multiplication. In the usual register convention, inspect the pair (current multiplier least-significant bit, previous bit), initially with previous bit 0. For 01 add the multiplicand to the accumulator; for 10 subtract it; for 00 or 11 leave it. Arithmetic-right-shift the combined accumulator, multiplier, and previous bit, retaining the sign. Repeat for the operand width. State your pair order: reversing the convention without changing the rules reverses operations.
### Error detection and correction: parity and Hamming codes
Even parity adds a bit so the total number of ones is even. Data 1011 contains three ones, so append 1 for even parity. Flipping one bit makes the total odd and is detected. Flipping two can keep even parity; ordinary parity cannot generally locate or correct a changed bit.

For Hamming(7,4), reserve positions 1,2,4 for parity and place data in 3,5,6,7. Each parity check covers positions whose binary index has its corresponding bit set. Under the single-bit-error assumption, failed checks 1 and 4 give syndrome 5: inspect bit 5. Correcting multiple errors using this assumption is unsafe; an extra overall parity bit enables a single-error-correcting, double-error-detecting scheme.
### ASCII, Unicode, and string storage
ASCII assigns seven-bit numbers to a limited character repertoire. Capital A is decimal 65, hex 41. Unicode assigns code points to a far larger repertoire, including Devanagari. UTF-8 is one method of encoding those code points into bytes; the terms Unicode and UTF-8 are not synonyms.

In Python, compare `len("A")` and `len("A".encode("utf-8"))`: both are 1. For the string "क", the first is 1 code point while the UTF-8 byte length is 3. A visible syllable may contain a consonant plus vowel signs or other combining characters. Size a file or network message in bytes, and do not assume a cursor position always corresponds to one byte.
### Example
In a four-bit adder, 0011+0101=1000. As unsigned arithmetic this means 3+5=8. As signed four-bit two's complement, 8 is outside [-8,7]; interpreting 1000 as -8 demonstrates overflow, not a valid signed sum. An assembly simulator using wider registers can store this sum without signed overflow.
### Practice
Represent -5 in eight-bit two's complement and add 7. Compare unsigned carry with the signed interpretation.
### Solution
5 is 00000101; invert and add one to get 11111011. Add 00000111 to obtain 1 00000010. Drop the extra carry and the signed result is 2. Opposite-sign addition cannot overflow the signed range in this case.
### Check
Which statement distinguishes Unicode from UTF-8?
They are competing processor instruction sets.
*Unicode defines code points; UTF-8 encodes them as bytes.
UTF-8 always uses one byte per visible character.
An abstract code point is not the same thing as its physical encoding.

## 3 | Instruction sets and assembly programming | 8 hours
An assembly instruction names an operation on a small amount of state. Read each instruction by identifying its operands, the location it changes, and the instruction that will run next.
### Instruction formats, types, and encoding
Machine instructions contain bit fields: an opcode selects an operation, and other fields identify registers, immediate values, or address components. Assembly mnemonics make these fields easier to read. The exact fields and widths depend on the ISA. A simulator's pseudo-instruction can expand into more than one actual machine instruction.

Classify a short program by purpose: a load obtains data, arithmetic transforms it, a store writes memory, a comparison/branch chooses the next location, and a call transfers control to a reusable routine. Two instructions that print the same result need not have identical encodings or cost.
### Immediate, direct, indirect, indexed, and register addressing
An immediate operand contains a constant; register addressing uses a value in a named register. A direct address identifies a memory location. Indirect addressing obtains the address through another stored value, often a register. Base-plus-offset or indexed addressing combines a base with a displacement to locate a field or array element.

Suppose a word array starts at byte address 1000 and each item is four bytes. Index 3 is stored at 1000+3*4=1012. Do not add 3 bytes merely because the index is 3. In MIPS, an instruction such as `lw $t0, 12($s0)` reads a word at the byte address in s0 plus 12; it does not add 12 to the loaded word's value.
### RISC and CISC trade-offs
RISC traditions emphasize relatively simple operations, explicit loads/stores, and regular instruction formats. CISC traditions include richer instruction forms and addressing modes. These are design tendencies, not a rule that every instruction on one family takes one cycle or that one design always uses less electricity.

Imagine incrementing a value in memory. One ISA may express a memory update in one complex instruction; another may use load, add, store. Counting only source-level instructions overlooks implementation, memory latency, and possible internal micro-operations. Compare bytes fetched, executed work, clocking, and actual workload timing.
### Stack, subroutines, and parameter passing
The stack holds nested call state in last-in-first-out order. A stack pointer identifies its current boundary. Calling a routine must preserve an address to return to; arguments and results may use registers, the stack, or both. A calling convention tells callers and callees which registers they must preserve.

In the MIPS teaching convention used here, a0 and a1 can carry two arguments and v0 a result. `jal` records a return address in ra. A routine that calls another routine may need to save its own return address first. A local variable in a stack frame is not the same as a permanently allocated global variable.
### Writing and tracing a small assembly program
Use one simulator and one instruction convention for the entire exercise; emu8086 and MARS do not use interchangeable instruction names or registers. In MARS, load immediate operands 5 and 7 into t0 and t1, add them into t2, and inspect t2. The expected value is decimal 12, hex 0000000C.

```text
li   $t0, 5
li   $t1, 7
addu $t2, $t0, $t1
```

Step one instruction at a time. Record which source registers are read and which destination changes. Addu performs word addition without a signed-overflow exception; for these small values the mathematical sum is representable. Register inspection is a sufficient first test before adding simulator-specific output services.
### Procedure linkage, loops, and program control
A loop needs initialization, a test, a body, an update, and an exit. Summing 1 through 10 requires including 10 exactly once. Start counter=1, sum=0; add counter, increment it, then branch back while it is not 11. The expected sum is 55. Count loop iterations separately from instruction count: each iteration executes several instructions.

For a largest-of-five routine, initialize best from the first element, not from zero; otherwise an all-negative list fails. Advance an address by the element width and check exactly four remaining elements. A reusable add routine reads its two agreed argument registers, writes their sum to the return register, and returns via ra. If your simulator enables branch-delay slots, account for the instruction after a branch or return; a deliberate nop keeps the introductory trace clear.
### Example
```text
# MIPS/MARS: sum 1 through 10, leaving 55 in $t1
li $t0, 1
li $t1, 0
li $t2, 11
loop:
  addu $t1, $t1, $t0
  addiu $t0, $t0, 1
  bne $t0, $t2, loop
  nop
```
The counter is incremented before the test, so the sentinel is 11. Step the first two iterations and check that the sums are 1 and 3.
### Practice
Design a MIPS leaf subroutine adding arguments in $a0 and $a1. Then describe finding a maximum of five signed numbers without incorrectly assuming that the maximum is positive.
### Solution
Use `addu $v0, $a0, $a1`, then `jr $ra` and a `nop` delay slot when relevant. Assume the mathematical sum fits the required width. For a nonempty array initialize the maximum from element zero, compare the remaining four, and update only on a larger value. Starting from zero would fail for an all-negative list.
### Check
In base-plus-offset addressing, what is normally added to a base register?
*An offset measured in the architecture's address units
The instruction's assembly line number
Always the array's element count
The effective address combines a stored base address with an encoded displacement.

## 4 | Register transfer and CPU organization | 10 hours
Register transfer language describes the small state changes needed to carry out a machine instruction. It is a description of hardware behaviour, not the source program running on the CPU.
### Datapath and microoperations
`R3 <- R1 + R2` describes reading two register values, selecting addition in the ALU, routing the result, and enabling a write to R3 at the appropriate clock edge. The datapath includes register files, multiplexers, buses, the ALU, and routes between them. The control path selects which movement occurs.

Arithmetic microoperations add, subtract, and increment; logic microoperations operate on bits; shifts move bit positions. A logical right shift inserts zero, while an arithmetic right shift preserves the sign bit in two's complement. An accumulator organization uses one prominent result register, whereas a general-register organization can select among several operands and destinations.
### Fetch, decode, execute
In a simplified CPU, fetch places the program counter address on the memory path, reads an instruction, and stores it in the instruction register. Update the PC according to instruction length. Decode identifies operands and control signals. Execute computes an arithmetic result, a branch target, or an address, and a later step may access memory or write back a register. A real implementation can overlap these conceptual stages.
### Example
A four-bit ALU receives A=0011 and B=0101. In ADD mode it returns 1000 (unsigned 8). In AND mode it returns 0001. The wires supplying operands can remain identical; the operation selector changes the chosen result. Writing it into a register is a separate control decision.
### Practice
Trace R1=6 and R2=3 through `R3 <- R1 AND R2`, followed on the next clock by `R1 <- R3 + 1`. What changes if the register write-enable is not asserted in the first step?
### Solution
0110 AND 0011=0010, so R3 becomes 2. The next step writes 3 to R1. Without write-enable, the ALU may still show 2 but R3 retains its previous value; the next instruction would use that old value.
### Check
Which part chooses whether a register accepts an ALU result?
The screen resolution
The source file extension
*A control signal such as register write-enable
Computing a result on a wire does not itself commit a new register state.

## 5 | Control units, pipelining, and interrupts | 10 hours
Control logic turns an instruction into timed signals. Performance depends not just on the number of stages but on dependencies, branches, memory delays, and the work in each stage.
### Hardwired and microprogrammed control
A hardwired controller derives signals from state, opcode, and status through fixed logic. A microprogrammed controller reads microinstructions from control memory; a sequencer chooses the next microaddress. Microinstructions specify operations such as selecting an ALU function or enabling a register. This internal control memory is distinct from an application's instruction memory.

For an ADD in a teaching datapath: fetch, decode and read operands, select addition, then enable destination write. Verify one instruction with a timing diagram before extending a control circuit. A functional assembly simulator may show instruction steps without being a cycle-accurate timing model.
### Parallelism, hazards, and exceptions
Pipelining overlaps stages of different instructions, improving steady-state throughput. A data hazard arises when an operand is not ready; forwarding or stalling may be needed. A branch introduces control uncertainty, and shared hardware can cause structural conflicts. Real Intel Core and ARM-family designs vary; an ISA name alone does not specify pipeline depth.

An interrupt typically signals an asynchronous device event; an exception is tied to an executing instruction. The processor saves enough execution context, transfers control to a handler, and follows the architecture's rules for resuming or terminating the operation.
### Example
For four independent instructions and five equal one-cycle stages, ideal pipelining takes 5+4-1=8 cycles, compared with 20 stage cycles without overlap. The first instruction still needs five stages. A dependency that forces two stall cycles increases the total to ten.
### Practice
Sketch a five-stage timing chart for three independent instructions. Identify a read-after-write hazard if the second instruction reads the first instruction's destination.
### Solution
Instruction 1 occupies cycles 1-5, instruction 2 cycles 2-6, and instruction 3 cycles 3-7 in the ideal chart. If instruction 2 needs a value before it is available, the implementation must forward the result at the right time or stall. The exact stall count depends on stage timing and forwarding paths.
### Check
What does an ideal pipeline primarily improve for a long stream of independent instructions?
*Throughput after the pipeline fills
The number of operands per instruction
The size of every register
Different instructions occupy different stages simultaneously, allowing more completions per unit time.

## 6 | Memory organization and hierarchy | 10 hours
The hierarchy trades capacity, speed, persistence, and cost. Locality makes a small fast memory useful even when the program's entire dataset is much larger.
### Cache, RAM, and storage
Registers are closest to execution. Caches keep recently used blocks near the CPU, RAM stores active programs and data, and SSDs or disks provide persistent storage. Temporal locality reuses the same data; spatial locality accesses nearby addresses. Main-memory banks can be interleaved to overlap access. ROM commonly stores persistent firmware; DDR refers to a family of DRAM technologies.

With miss penalty defined as extra time beyond a hit, average access time = hit time + miss rate * miss penalty. Hit rate and miss rate sum to one. RAID can combine drives for performance or fault tolerance depending on level, but it is not a replacement for independent backups.
### Virtual memory and performance limits
Paging divides virtual memory into fixed-size pages mapped to physical frames. A page table holds translations, while a TLB caches recent translations. A TLB miss is not necessarily a page fault: the page may already be resident. Segmentation instead describes variable-sized logical regions. Both address translation and protection are important.

Amdahl's law limits overall speedup: if fraction p of original execution time improves by factor s, speedup=1/[(1-p)+p/s]. A very fast cache cannot accelerate time spent entirely outside the improved portion.
### Example
A 32-bit byte address and 4 KiB pages mean 4096=2^12 bytes per page. The low 12 bits form an offset and the upper 20 the virtual page number. Address 0x12345ABC has page number 0x12345 and offset 0xABC. Translation changes the frame number, not this offset.
### Practice
A cache hit costs 2 ns, its miss rate is 0.05, and extra miss penalty is 60 ns. Find average access time. If half a program's original time is sped up fourfold, find total speedup.
### Solution
Average access time is 2+0.05*60=5 ns. Amdahl speedup is 1/(0.5+0.5/4)=1.6. The other half of the workload remains unchanged, so a fourfold improvement to one part is not a fourfold program speedup.
### Check
A TLB lookup misses. What is necessarily true?
The page is on disk.
*The requested translation was not found in that TLB lookup.
The address is invalid.
Translation may still succeed from a resident page table without fetching the page from secondary storage.

## 7 | I/O organization, buses, and parallel systems | 8 hours
Input/output connects devices with different rates and protocols to the processor and memory. Good designs avoid using CPU time to wait unnecessarily.
### Polling, interrupts, and DMA
Programmed I/O can repeatedly poll a status register and transfer each item with CPU instructions. Interrupt-driven I/O lets a device request attention when ready, but handler entry and exit have overhead. Direct Memory Access lets a controller transfer blocks between device and memory after setup. The CPU still configures the transfer and handles completion; DMA is not "no CPU involvement."

An I/O processor can manage more complex device operations. Buses carry address, data, and control information according to timing and arbitration rules. Arbitration decides who may use a shared path. Conventional PCI is a shared parallel bus; PCIe uses point-to-point serial links and lanes. A system-on-chip integrates several controllers on the same package or die.
### Parallel work and bottlenecks
Multiple processors or cores can execute different tasks concurrently. Hardware multithreading lets a core maintain multiple execution contexts; it does not duplicate all execution resources. Shared memory bandwidth, synchronization, a serial game loop, thermal limits, and graphics work can constrain progress. Partitioning work has coordination costs.
### Example
A quad-core phone game still lags. Suppose graphics preparation depends on one long serial update while audio and input tasks finish quickly. Other cores can be idle while the frame waits. Measure frame times and CPU/GPU activity before concluding that a higher core count is the solution.
### Practice
Choose between polling and DMA for a one-time small status read and a large disk block transfer. Explain the trade-off rather than treating one method as always best.
### Solution
A simple status read can be cheaper than setting up a DMA operation. For a large block, DMA amortizes setup and avoids CPU work per byte. Interrupt completion allows the processor to work elsewhere, but transfer contention and setup overhead still count.
### Check
Why does adding cores sometimes provide little speedup?
*The limiting part may be serial or waiting on a shared resource.
Every program automatically uses exactly one core.
Memory access always takes zero time.
Parallel resources help only the portions of work that can use them effectively.