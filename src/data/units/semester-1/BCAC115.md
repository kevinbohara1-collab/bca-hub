## 1 | Computer hardware and safe handling | 6T + 4P
A repair begins with a symptom, not a replacement part. Learn what each component supplies to the system, then choose a safe observation that separates two possible explanations.
### Computer types and hardware roles
A desktop usually has replaceable expansion cards and a separate monitor. A laptop integrates display, keyboard, battery, and tightly matched cooling. Phones integrate many functions in a system-on-chip, and servers prioritize sustained operation and serviceability. Hardware is the physical equipment; firmware is software stored for low-level device control.

Record the exact model and revision before selecting parts. Two computers with the same marketing name may use different boards or displays. A service manual for a similar-looking model is not a reliable compatibility guarantee.
### Reading a motherboard layout
Identify the CPU socket, memory slots, storage connectors, expansion slots, power connectors, fan headers, and front-panel connections on the board diagram. These are different links in a system, not sockets to try at random. A small front-panel connector can control the case power switch without carrying the main load.

Trace a storage read: the storage device connects through a controller and system interconnect to memory; the CPU issues or coordinates the request. Compare a photographed board with its labelled manual while disconnected. Do not infer a connector's function only from colour.
### CPU types, compatibility, and installation
A processor must match more than its socket. Check the board's supported CPU list, firmware requirements, memory support, and the cooler's capacity. Mobile processors may be soldered rather than replaceable. A faster processor with incompatible power or firmware requirements is not an upgrade for that board.

In a supervised assembly, disconnect power, follow the socket's orientation markings and manufacturer procedure, and never force the processor. Install the approved cooling assembly before powering on. Verification is a correctly reported CPU model, stable startup, and safe temperature, not merely spinning fans.
### RAM types and a controlled fault test
RAM holds working data temporarily. DDR generations use different keying and electrical characteristics. Capacity, module type, board support, and slot population order all matter. Dual-channel operation uses an appropriate arrangement of supported modules; any two slots are not automatically the right pair.

For missing memory, first compare installed capacity with firmware and OS reports. With power disconnected, follow the manual for testing one known-good supported module. Change only one variable per test. A fault following one module across known-good slots suggests a different issue from several modules failing in one slot. A memory-test failure indicates instability but does not by itself prove which component is defective.
### Storage: HDD, SSD, SATA, and NVMe
An HDD stores data on moving magnetic platters. A flash SSD has no moving read heads and generally has lower random access delay. SATA and PCIe describe interfaces; NVMe describes a storage protocol usually used over PCIe. M.2 is a physical format, so two M.2 drives can require different interface support.

For a missing drive, ask whether firmware detects it before diagnosing the file system. A detected device with no visible volume differs from an undetected device. Do not initialize or format a drive containing important data just because the OS offers that option. Preserve data before intrusive tests.
### Power supply and voltage observations
A power supply converts incoming electrical power into regulated outputs required by the components. Conventional desktop specifications identify rails such as 12 V, 5 V, and 3.3 V. Rated wattage is capacity, not the constant amount the PC consumes. Connector type and available current matter as much as the headline total.

Use the lab's approved low-voltage training board and instructor-specified meter setup to compare expected and measured values. Record units, polarity, and load condition. A single unloaded reading cannot prove stability under load. Never open a PSU, measure mains as a beginner exercise, or substitute a current measurement for a voltage measurement.
### Cooling and thermal management
Heat must travel from the chip through a thermal interface to a heatsink and then into moving air. Dust, blocked vents, a disconnected fan, or poor cooler mounting interrupts this path. A processor may reduce its clock frequency to control temperature; the symptom may be slow performance rather than an immediate shutdown.

Record temperatures at idle and during a short known-safe workload using a supported monitoring tool. Compare against the manufacturer's limits for that exact model, not a universal temperature threshold. Stop on unsafe conditions. A faster fan alone cannot compensate for a heatsink that is not properly attached.
### Safety and electrostatic discharge precautions
Electrostatic discharge can damage electronics without a visible spark. Follow the lab's ESD procedure, approved grounding arrangements, and vendor instructions. Handle boards by their edges, keep loose screws away from the board, and disconnect the appropriate power sources before parts are changed. Laptops can retain an internal battery connection after unplugging the adapter.

1. Identify the equipment and obtain permission to work on it.
2. Protect important data and note existing settings or symptoms.
3. Prepare a clear work area and the correct service instructions.
4. After one approved change, inspect, reassemble, and verify the original task. Escalate work involving mains, damaged batteries, or equipment outside the lab's training scope.
### Example
A PC sees only half its expected RAM. Confirm the firmware-reported amount, board limits, supported slot arrangement, and module compatibility. Under supervision, test one known-good module and slot at a time. Changing both module and slot simultaneously makes a successful result hard to interpret.
### Practice
Prepare a diagnostic record for a machine that restarts under load. Separate observations, hypotheses, and checks.
### Solution
Observation: it restarts after five minutes of a repeatable workload. Hypotheses include temperature, power, or software failure. Record logs and temperatures, inspect airflow with power disconnected, and compare one safe change at a time. Do not declare a failed CPU from the symptom alone.
### Check
What does M.2 primarily describe?
A guarantee that every drive uses NVMe
*A physical form factor and connector family
An operating system
An M.2 device can use different interfaces; the device and motherboard specifications must be checked together.

## 2 | Microprocessors, firmware, and POST | 6T + 4P
Before the operating system starts, the processor and firmware must initialize enough hardware to run the next stage. Knowing the last successful stage often rules out several tempting but unlikely diagnoses.
### What a microprocessor does
A microprocessor repeatedly obtains an encoded instruction, interprets it, and performs the specified action. Some instructions calculate, others move values, compare, branch, or request I/O. The processor does not inherently know whether a value is a mark or a price; the program and data representation supply that meaning.

For a marks total, one instruction may load a value into a register, another may add the second value, and another may store the result. An arithmetic unit alone is not a complete processor: control logic and paths for operands and results are also needed.
### Instruction sets and registers
An instruction set architecture is the contract between machine code and processor: supported operations, registers, data formats, and addressing behaviour. Registers are small CPU storage locations used immediately by instructions. A program counter identifies an instruction location; general registers hold operands, addresses, and intermediate results.

If R1 holds 6 and R2 holds 4, an add instruction can write 10 to R3. The values in R1 and R2 change only if the instruction definition says so. Software compiled for one instruction set does not automatically run as native machine code on another; it may need recompilation or emulation.
### Clock speed and observed performance
A gigahertz is one billion cycles per second, not one billion completed application tasks. Execution time can be modelled as instruction count times average cycles per instruction divided by clock rate. Memory stalls and branch behaviour affect average CPI. Compare processors on the same workload and state the assumptions.

For one billion instructions, 3 GHz at 2 CPI takes 2/3 second. At 2 GHz and 1 CPI, the same instruction count takes 1/2 second. The lower-clocked system wins under these assumptions. A real comparison must also consider that different binaries may execute different instruction counts.
### Microprocessor versus microcontroller
A general-purpose microprocessor is commonly part of a larger system with substantial external memory and I/O. A microcontroller commonly integrates a CPU, memory, timers, and peripheral interfaces on one chip for a dedicated task. The distinction concerns integration and intended use, not a rule that one can calculate and the other cannot.

A temperature controller might sample a sensor, compare a reading with a threshold, and operate a fan repeatedly. A microcontroller can do this with low power and predictable timing. A laptop running browsers and development tools needs a different memory, storage, and software environment.
### Chipsets, buses, and bottlenecks
A system interconnect carries data, address information, and control signals among components. Modern processors integrate functions that older boards placed in separate chipset components. Use the block diagram for the actual platform rather than assuming all boards follow one historical layout.

Bandwidth is the amount transferred per unit time; latency is the delay until a result arrives. A wide, fast link may transfer a large file rapidly but still have an initial delay. If an application waits on a slow storage device, increasing CPU clock rate alone may make little difference to wall-clock time.
### BIOS and UEFI configuration
Firmware runs before the OS. It initializes devices, records settings, locates a boot target, and transfers control to boot software. UEFI supplies a more modern firmware environment than traditional BIOS. Relevant settings include boot order, enabled devices, memory settings, and time. Record the original state before changing anything.

An official firmware update must match the exact model and revision and have a justified purpose. Use the vendor's supported method, stable power, and recovery guidance in a supervised lab. Updating the wrong board, GPU, or SSD firmware can make the device unusable. An update is not a universal first response to a slow computer.
### POST, diagnostic LEDs, and beep codes
Power-on self-test is part of startup initialization. Beeps, diagnostic LEDs, or a supported POST card can indicate where initialization stopped. Their interpretation is vendor-specific; "three beeps" alone is not a diagnosis. Record long/short patterns, repeating sequences, relevant indicators, and the board model.

```flow
Separating startup stages
Power | Are expected power indicators present?
Initialize | Does firmware complete POST?
Discover | Are memory and storage detected?
Boot | Can the selected system load?
```

If a firmware setup screen appears, some processor, video, and memory functions already worked. Focus on the next failing stage rather than replacing every component upstream.
### Troubleshooting a suspected CPU or motherboard fault
Distinguish no power, power with no display, POST failure, and OS failure. A disconnected monitor or wrong display input can resemble a severe board failure. Check simple external causes and documented diagnostic indicators before escalating. Record whether the machine previously worked and what changed.

For a system that starts fans but reports a memory initialization fault, test supported memory and slot arrangement using the approved procedure. Do not infer a bad CPU just because there is no operating-system screen. Use a known-good compatible part only when it tests a clear hypothesis. Document a reproducible outcome and get authorization before returning a costly replacement diagnosis.
### Example
The display shows the firmware menu and lists the SSD, but reports no bootable system. CPU and memory initialization progressed far enough to show the menu. Check boot order, installation mode, and boot-file health before proposing a motherboard replacement.
### Practice
Compare CPU A at 3 GHz and 2 cycles per instruction with CPU B at 2 GHz and 1 cycle per instruction for the same billion-instruction workload.
### Solution
A takes 2 billion cycles / 3 billion cycles per second, about 0.67 s. B takes 1 billion / 2 billion = 0.50 s. Under these assumptions B finishes sooner despite its lower clock frequency.
### Check
Which source should determine the meaning of a motherboard's beep pattern?
A universal rule for all computers
The operating-system wallpaper
*The manual for that board and firmware
POST indicators vary by manufacturer and firmware implementation.

## 3 | PC assembly and preventive maintenance | 2T + 8P
Assembly is a controlled process: choose components for a workload, check compatibility before purchase, assemble safely, and prove that the finished machine performs the user's original tasks.
### Plan the build around requirements
Write what the computer must actually do. A BCA programming lab may need an IDE, browser, local database, and occasional virtual machine. Estimate memory for simultaneous applications, space for project files and VM images, and display requirements. A gaming-oriented graphics card is not automatically the best use of a lab budget.

Separate essential needs, useful improvements, and optional features. Include the case, power supply, cooling, peripherals, software licences when needed, and backup storage. An apparently cheap processor that forces an expensive board and memory replacement may not yield the lowest system cost.
### Check component compatibility before assembly
Use a checklist linking each component to its dependency. CPU to socket, firmware support list, and cooler; RAM to supported type and capacity; board to case form factor; storage to supported interface; GPU to slot, clearance, and power; PSU to capacity and connectors. A connector that looks similar is not permission to use an incompatible cable.

For a proposed M.2 SSD, check device length, keying, transport protocol, and board manual. Some ports share resources: installing one device may disable another connector. Record these restrictions while planning instead of discovering them only after a missing-drive symptom.
### Case layout and cable management
Correct standoffs support the motherboard and keep its underside away from the case. An extra standoff in the wrong place can create an electrical fault. Plan cooler and drive placement before tightening parts. Follow the manual's installation sequence and do not use force to resolve a mismatch.

Route cables away from blades, hot surfaces, and pinching points. Leave enough slack for service without blocking airflow. The goal is not merely a tidy appearance: secure connections and unobstructed cooling support reliability. Inspect the enclosure for loose fasteners before closing it.
### Install an OS and the correct drivers
Protect existing data first. Confirm the intended target disk, installation media, licence requirements, and boot mode. Formatting the wrong disk is a data-loss event, not a reversible preference. In a classroom, a virtual machine permits repeated installation practice without repartitioning the host's only disk.

After OS installation, check detected devices and install supported drivers from the OS or hardware vendor. A driver provides the OS interface to a device; firmware runs on the device or platform. Automated driver suggestions must still match the exact hardware and OS version. Keep a record and a supported rollback path.
### Configure and verify peripherals
Connection is only the first step. Select the correct display input and resolution, check keyboard layout, choose audio input and output separately, configure the network according to lab policy, and select the intended printer queue. Test accessibility preferences with the actual user.

For a printer, a successful internal test page checks part of the printer itself. Printing from the student's report application also checks the computer's queue, driver, connection, and page settings. Verify the end-to-end task rather than relying only on a "device connected" message.
### Benchmarking versus stress testing
A benchmark measures performance on a defined workload under recorded conditions. A stress test sustains demand to reveal instability or inadequate cooling. Record test version, power settings, temperature conditions, duration, and background applications. Comparisons made under different conditions may be misleading.

On a lab workstation, time a known Java build or dataset operation before and after one change. Repeat to account for normal variation. Keep within safe temperature and power limits. A single high score does not prove stability, and pushing unsafe hardware beyond its rated limits is not an acceptance requirement.
### Preventive maintenance
Maintenance reduces predictable failure and recovery costs. Keep airflow clear using safe service procedures, monitor free storage space, maintain supported updates, and check that backups can actually be restored. Record symptoms over time: a repeated warning is more informative with dates and environmental context.

Use an inventory that links machine ID, parts, firmware/driver versions, and last service date. Do not treat blanket replacement of healthy parts as preventive maintenance. Schedule disruptive updates outside class hours and verify core lab tasks afterward.
### Diagnose the assembled system systematically
Start with the expected result, reproduce the observed failure, then test one explanation at a time. After a change, retest the original task and check that other functions still work. "It boots now" is not enough if the complaint was crashing during a ten-minute compilation.

1. A newly built PC boots but the SSD is absent in the installer. Record the SSD and board model.
2. Check detection in firmware. If absent there, investigate interface support and connection with power safely removed.
3. If present there, examine the installer, supported storage mode, and required driver before blaming the drive.
4. Document the cause, authorized correction, and a successful repeat test. Preserve any data already on the device.
### Example
After a rebuild, a machine boots but quickly throttles. Compare idle and moderate-load temperatures, check the cooler and fan connection with power removed, and retest under identical conditions. A better benchmark after correcting cooling is stronger evidence than an unexplained score from a different test.
### Practice
Write an acceptance checklist for a BCA lab workstation that must compile Java, use a browser, and print reports.
### Solution
Verify firmware hardware inventory, boot and updates, memory and storage checks, compilation of a known program, a test print, network access, audio/display function, and a restore test. Record expected versus observed results and hand over recovery instructions.
### Check
Why verify the installation target before installing an OS?
*The installation may overwrite existing data.
It changes the processor socket.
It disables all future backups.
Partitioning and formatting can destroy data on the selected disk.

## 4 | Mobile device hardware and repair | 6T + 6P
A phone combines a system-on-chip, storage, display and touch layers, radios, charging circuits, sensors, and a battery. Separate the failing function from the part you suspect.
### Isolate display, charging, and network symptoms
A visible image with unresponsive touch suggests a different path from a dark screen on a phone that still rings. A charging fault may involve a cable, adapter, connector, battery, temperature limit, or power-management circuit. Compare known-good compatible accessories before opening the device. Avoid diagnosing a battery from its displayed percentage alone.

No mobile signal can result from coverage, account state, settings, SIM, antenna, or radio hardware. Compare conditions and check whether calls, mobile data, Wi-Fi, and Bluetooth fail independently. Use built-in diagnostics where available and record exact OS and model versions.
### Recovery and handling
Obtain the owner's permission and back up data before a reset, screen replacement, or official firmware recovery. Use model-specific procedures; a restore may erase data and cannot guarantee recovery from a hardware fault. Do not bypass device locks. Android and iOS recovery steps and part-pairing requirements differ.

Swollen, punctured, hot, or damaged lithium batteries are a safety issue: stop using or charging the device and refer it to a qualified service facility. Do not bend, puncture, or heat a battery. Calibration concerns the charge estimate, not restoration of lost chemical capacity; repeated deep discharge is not a general repair.
### Example
A phone rings and vibrates after a fall, but its display stays black. This evidence suggests that at least some processing and power functions remain active. An authorized technician inspects the display path and connectors using the service procedure instead of immediately erasing the device.
### Practice
Create a repair intake sheet for intermittent charging. What evidence would justify escalating beyond an accessory replacement?
### Solution
Record device model, visible damage, recent changes, accessory specifications, battery condition, backup status, and user consent. If known-good accessories fail under the same conditions, escalate connector or internal diagnosis. Any battery damage requires safe professional handling rather than further charging trials.
### Check
What is the appropriate first action for a visibly swollen phone battery?
Fully discharge it by running a game.
*Stop use and charging and seek qualified service.
Press the cover flat.
Swelling indicates a potentially unsafe battery; further electrical or mechanical stress is inappropriate.

## 5 | Operating-system troubleshooting | 6T + 4P
Locate where startup stops: firmware initialization, boot selection, bootloader, kernel, driver loading, sign-in, or application startup. The last successful stage narrows the problem.
### Reproduce and gather evidence
Record the exact error, time, recent changes, and whether it affects one user or all users. Windows Event Viewer and Linux system journals can correlate errors with startup stages. A warning near a crash is not automatically its cause. A boot loop after a driver update may be a driver conflict rather than damaged storage.

Safe mode loads a reduced set of drivers and services. If it works, compare the normal configuration and roll back a supported suspect change. Use documented system-file checks or recovery tools before risky manual configuration edits. Back up first; indiscriminate registry cleaning is not a diagnosis.
### Recover without losing the evidence
For suspected malware, follow institutional incident procedures, isolate the affected device where appropriate, and use trusted protection tools. Do not test live malware for a class exercise. Restore from a verified clean backup when necessary. Distinguish personal-file backup, a system restore point, and a full disk image.

Reinstallation can restore a known OS baseline but may erase applications and files. A clone copies a disk state, including problems; it is not proof that the source was clean. Verify source and destination and test restoration independently.
### Example
A display driver update is followed by a repeatable blue screen. Note the stop details and timing, preserve data, boot into the supported recovery environment, and revert that driver. If normal startup returns, document the correlation and test before closing the case.
### Practice
A student has a disk image but has never restored it. Design a non-destructive test and state what a successful test establishes.
### Solution
Restore the image to a spare disk or compatible isolated VM, not over the only working copy. Check startup and open representative files. Success establishes that this image can be used in the tested environment; it does not prove newer files were backed up.
### Check
Why might cloning an infected disk fail to solve an infection?
Clones never include an operating system.
A clone always changes file formats.
*The clone can preserve the same unwanted software.
A block-level copy reproduces state, not an independently verified clean installation.

## 6 | Diagnostic tools and service documentation | 6T + 6P
Choose a tool to test a specific hypothesis. Good repair work records what was measured, how it was measured, and whether the original symptom disappeared.
### Match the tool to the fault
A multimeter measures electrical quantities; a POST card reports supported startup-stage codes. Use only supervised, designated low-voltage test points, correct measurement settings, and approved instruments. Never open the PSU. HWMonitor reports available sensors; MemTest86 exercises memory patterns; storage health tools read drive-reported indicators. A passing short test reduces suspicion but does not eliminate every intermittent fault.

For a failing drive, stop unnecessary writes and protect the original. Recovery output should go to another device. For printers, separate queue, connection, driver, paper path, and consumable problems; a built-in test page helps isolate host-side causes. Laptop diagnosis also considers adapters, batteries, hinges, thermal paths, and model-specific connectors.
### Remote help and escalation
Remote desktop tools require explicit informed permission, a verified technician, and a bounded session. Let the user see what is happening, avoid requesting passwords, and end access after support. Component-level soldering and board repair require appropriate training and equipment; escalate rather than improvising on valuable or unsafe hardware.

A service ticket records symptoms, environment, user impact, tests, measurements, changes, resolution, and follow-up. Keep private data out of screenshots. Record unsuccessful tests too: they prevent the next technician from repeating work.
### Example
A printer's own test page is sharp, but one laptop cannot print. The engine and consumables worked in that test. Check that laptop's selected printer, pending queue, connection, and driver. This is more efficient than replacing the toner before inspecting the print path.
### Practice
Draft the closing paragraph for a ticket in which the wrong default printer was selected. Include a verification and a prevention step.
### Solution
"The application was sending jobs to an unavailable device. Set the intended lab printer as default with the user's approval. Printed a one-page test from the original application and confirmed receipt. Labelled the queue clearly and showed the user how to confirm it before printing."
### Check
Where should recovered files from a failing drive be written?
*To a separate healthy destination
Back over the same potentially recoverable sectors
Only into the recycle bin
Writing to the source may overwrite data that recovery tools could otherwise retrieve.