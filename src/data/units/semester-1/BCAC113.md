## 1 | Fundamentals of computers | 6T + 4P
Follow a familiar task: type two marks into a computer, calculate their total, and save it. Each step introduces a different part of a computer system. You do not have to memorize a list of devices before understanding their jobs.
### Digital devices and computer systems
A digital device represents information using distinct states. A bit has two possible values, commonly written 0 and 1. Eight bits form a byte. A number, a letter, and part of an image may all be stored as bits; their interpretation depends on the format. Binary 1011 represents eleven when read as an unsigned integer because 8+0+2+1=11.

A computer system is more than its physical box: hardware carries out instructions, software supplies the instructions, data are the values being handled, and people decide the purpose. A calculator and a laptop both process data. A general-purpose laptop can perform many unrelated tasks by changing its program.
### History and evolution of computers
Early electronic computers used vacuum tubes as switching components. They occupied considerable space and produced heat. Transistors provided smaller, more dependable switches. Integrated circuits put many components on one chip, reducing distances and interconnections. A microprocessor placed the processor's main functions on a chip, supporting compact personal computers.

Think in terms of consequences, not just dates. Smaller components made higher densities and portable devices possible. Better storage and networking also changed what users could do: a modern laptop is useful not only because its CPU is fast, but because it can keep large files and exchange them with other systems.
### Desktops, laptops, tablets, and phones
A desktop commonly offers replaceable parts, larger cooling capacity, and a separate monitor. A laptop integrates keyboard, display, pointing device, and battery. Tablets favour a touch interface; smartphones add handheld form, cellular communication, cameras, and sensors. None of these categories defines a fixed processing speed.

Choose a device for a task. For carrying notes between classes, battery life and screen readability may dominate. For compiling large projects in a lab, sustained performance, keyboard ergonomics, memory, and upgradeability matter more. Compare the complete workload rather than picking the machine with the largest advertised clock speed.
### Input, processing, output, and storage
Begin with what enters and what leaves. A keyboard converts key presses into input events. A program interprets the digits and an operation. The CPU executes instructions using working values in memory. Output presents the result; saving creates a durable record. Output and storage are different: seeing 80 on the screen does not prove a file has been saved.

```flow
Following a marks calculation
Input | Type 42 and 38.
Process | Execute the addition.
Output | Display 80.
Save | Write the result to a file.
```

RAM participates during input, calculation, and display; it is not simply a stage after the calculation. The diagram follows the user's task rather than pretending every computer operation is a single straight hardware pipeline.
### CPU, RAM, and persistent storage
The CPU fetches an instruction, decodes its meaning, and executes it. Registers are small working locations inside the processor. RAM holds active program instructions and data; its contents normally disappear when power is removed. Persistent storage, such as an SSD or hard disk, retains saved bytes with the power off.

Opening a report copies its relevant data from storage into working memory. Editing changes the working state. Saving writes the changes back. More RAM can reduce the need to move active data to slower storage, but it does not automatically create more permanent file space. A larger SSD does not by itself make a calculation algorithm more efficient.
### Peripheral devices and their functions
A peripheral connects a computer to the outside world. A scanner inputs a physical page; a display and a printer produce output; a network adapter both receives and sends. A touchscreen combines a display with a touch sensor, so classification depends on which function is being discussed.

Trace a scanning task: the scanner captures a page, its driver makes it available to the OS, an application asks where to save it, and the file is written to storage. A scan containing a photograph of text is not automatically editable text. Optical character recognition is an additional software operation and its results need checking.
### System software and application software
System software provides the platform that other programs use. The operating system organizes files, allocates memory, schedules running programs, and mediates devices. A driver handles a particular hardware interface. Applications solve user tasks: a word processor edits a report, a browser displays a website, and a spreadsheet calculates results.

If printing fails from one application, test a simple document from another. A successful test suggests examining the first application's settings before replacing a printer. It does not prove that every part of the printing system is perfect; it narrows the question.
### Operating systems: Windows, macOS, and Linux
These systems offer different interfaces, supported programs, and administration tools, but all coordinate processes, files, devices, and users. A program is stored instructions; a process is a running instance with current memory and execution state. Several browser processes may belong to one visible browser application.

On a lab machine, open Task Manager, Activity Monitor, or the available Linux system monitor. Start an ordinary application and observe the change in memory and CPU use. Observe before acting: a large process is not necessarily malicious or broken, and terminating an unfamiliar system process can interrupt work. Changing wallpaper changes a preference, not the OS kernel.
### File management and storage devices
A file has a name and content; a directory groups entries. A path specifies its location. An extension often indicates a format, but renaming report.txt to report.pdf does not create a PDF. A copy is independent of the original file; a shortcut points to another location. A backup should survive the failure you are trying to protect against.

1. Create a BCA folder and subfolders called Drafts and Submitted.
2. Save a report in Drafts, close it, and reopen it to check that it was written successfully.
3. Export an actual PDF to Submitted. Open the PDF and inspect page order and Nepali characters.
4. Keep a versioned copy on a separate approved device or service. Two folders on one disk do not protect against that disk failing.
### Example
When a student totals marks in a spreadsheet, the keyboard supplies input, the CPU evaluates the formula, RAM holds the workbook, and the display shows the result. Saving writes a file to storage. Closing an unsaved workbook may discard changes even if the original file still exists.
### Practice
Create a BCA folder containing Notes, Data, and Results. Save a text file, copy it to Results, then rename the copy. Explain the difference between moving, copying, and backing up.
### Solution
A move changes location; a copy creates another file. Renaming the copy should not rename the original. Two copies on one disk do not protect against disk failure: a useful backup also has a separate location and a tested restore process.
### Check
Which statement distinguishes RAM from an SSD?
Both lose all data on shutdown.
*RAM is volatile working memory; the SSD retains saved files.
The SSD executes arithmetic instructions.
RAM serves active work while persistent storage keeps files across power cycles.

## 2 | Internet, email, and social media | 5T + 5P
Sending a report to a lecturer involves several separate tasks: connecting devices, locating a service, addressing the message, and giving the recipient the right access. A failure in one step does not mean the whole internet is down.
### How the internet works
The internet is a network of networks. Devices exchange packets using agreed protocols. IP addresses help identify destinations; routers forward packets toward other networks. DNS translates a readable host name into records such as an IP address. The web is a service using this network, not another name for every internet service.

When opening a university page, the browser may first resolve the name, establish a secure connection, request a resource using HTTP, and render the response. HTTPS protects the transfer and authenticates the named host through certificates. It does not certify the truth of an article or guarantee that a similarly spelled domain belongs to the university.
### Web browsers, search engines, and bookmarks
Firefox is an application that retrieves and displays web resources. A search engine is a service that indexes and ranks pages. The browser's address bar can do both jobs: entering a full URL visits that location, whereas entering a question normally sends a search query. A result near the top is not necessarily the official source.

To find a syllabus, search for its course code, inspect the publisher and date, then open the university's own page. Bookmark that verified page using the browser. A bookmark saves an address, not an offline copy; if the page moves or the device goes offline, the bookmark alone cannot supply the document.
### Creating and managing an email account
An address identifies a mailbox at a provider; the part after @ identifies its domain. Use the institution's account where required, a unique password, and a recovery method that you control. Enable supported multifactor authentication. A username visible on messages is not a safe secret.

Organize messages with folders or labels, search by sender and subject, and sign out on shared machines. Separate account deletion from removing an account in a mail application: the latter often removes only the local connection. Do not practise account setup with classmates' passwords or recovery codes.
### Email etiquette and attachments
To identifies the main recipients, Cc keeps others informed, and Bcc hides those recipients' addresses from one another. Give the message a meaningful subject such as "BCAC113 Unit 2 report for review." State why you are writing, what action is requested, and when it is needed. Use a courteous closing and identify the sender.

Before sending, check the exact recipient, file version, and whether the attachment actually opens. A reply-all is useful only if everyone needs the response. Sending a password-protected document and its password in the same public thread does not solve an access-control problem.
### Social media platforms and audiences
A social platform combines user accounts, content, interactions, and a distribution mechanism such as a feed or group. A course group can share reminders and discuss readings; a public post reaches a different audience. An algorithmically ranked feed reflects ranking choices and engagement, not a neutral list of facts.

Before posting a class photo, obtain permission, inspect the background for private records, and check group membership and resharing settings. Even a restricted post can be copied. Distinguish a personal opinion from an official exam announcement; point classmates to the issuing office for schedules.
### Collaboration with shared documents and meetings
Google Workspace and Microsoft 365 let multiple people work on a shared file. One current document with version history avoids several attachments all named final. Use comments for feedback, suggestions or tracked changes for proposed edits, and named responsibilities for decisions. A video meeting can resolve questions but is not a lasting record of the agreed tasks.

For a three-person report, share an editable draft with authors, a comment-only link with the reviewer, and no access for unrelated accounts. In a meeting, share the relevant window rather than a desktop containing private messages. End by recording the agreed revision and owner in the document.
### Netiquette and responsible behaviour
Netiquette is the set of habits that make online participation respectful and useful. Quote only the relevant part of a message, explain disagreement using reasons, and allow time for a response. Text lacks vocal tone, so sarcasm and unexplained capitals can be misread.

Compare "You don't understand this" with "I get 75 rather than 80 because the missing mark was excluded. Can we check the denominator?" The second version identifies the work to inspect rather than attacking a person. Give credit to sources and ask consent before redistributing a private discussion.
### Cloud storage, sharing, and synchronization
Cloud storage keeps files on provider-managed infrastructure accessed through an account. Synchronization maintains corresponding versions across devices. Deleting a synchronized file can propagate the deletion, so synchronization and independent backup are not identical. Version history and retention periods depend on the service.

1. Upload a test file containing no confidential information.
2. Grant one intended reviewer viewer or commenter access. Do not default to a public editable link.
3. Test access with the intended account: being able to open your own link proves little about another user's permissions.
4. After review, remove temporary access and keep the approved final version in a clearly labelled location.
### Example
A group is reviewing a report. Grant members editor access, the supervisor commenter access, and everyone else no access. Send one link rather than multiple conflicting attachments. Before a meeting, verify that the supervisor's account can open it without making the document public.
### Practice
Draft an email asking for feedback on a lab report. Name the subject, access role, and deadline. What should change if the report contains identifiable student records?
### Solution
Subject: Feedback requested on Unit 2 report by Friday. Give the intended reviewer commenter access. Remove unnecessary personal information and restrict the link to that account. Avoid a public link or a group email containing an unredacted attachment.
### Check
Which role normally lets a reviewer suggest feedback without directly rewriting the document?
Owner
Editor
*Commenter
A commenter can add feedback while the author retains control over the main text.

## 3 | Office applications and data presentation | 2T + 8P
Office applications produce different kinds of results. A word processor is suited to a structured report, a spreadsheet to repeated calculations, a database to related records, and a presentation to explaining a point to an audience.
### Choosing and setting up an office package
An office suite supplies several applications with shared tools for opening, saving, formatting, and printing. Microsoft Office and LibreOffice offer desktop applications; Google Workspace emphasizes browser-based collaboration. Availability, offline behaviour, file-format support, and institutional licences differ. Use supported installers or approved accounts rather than unverified installers.

Before a class project, agree on the editable file format and the final delivery format. Keep an editable report in DOCX or ODT and export a PDF when page appearance must remain fixed. Test interchange: a font or complex layout can change when opened in another suite.

For a slide presentation, start with the audience's question and one main message per slide. A transition moves between slides; an animation changes an object within a slide. Use them to explain sequence rather than to decorate every sentence. Explain a chart aloud and provide a readable text alternative.
### A word processor: build a report that remains editable
Character formatting changes selected text; paragraph formatting changes alignment, spacing, indents, and related layout. A style is a named collection of formatting rules. Apply Heading 1 to each main section rather than manually enlarging each heading. Later changing that style updates all matching headings and supports navigation and an automatic contents list.

Headers and footers repeat material at page edges, including page numbers. A page break starts another page; a section break can additionally change headers, numbering, or orientation in part of a document. Do not press Enter repeatedly to push content down: later edits will shift the layout.

1. Write a report with a title, method, findings, and conclusion. Apply styles to the headings.
2. Insert page numbering in the footer. Place a wide chart in a separate landscape section if needed.
3. Ask a reviewer to suggest an edit and comment on a factual question. Accept or reject the edit deliberately.
4. Save the editable original, inspect the final document for private comments, and export the approved PDF.
### A spreadsheet: enter, calculate, chart, and check
A workbook contains worksheets; a cell is identified by a column letter and row number. Keep one observation per row and one variable per column. Store marks as numbers, not strings such as "15 marks." Put units in headers. A formula begins with an equals sign and refers to values rather than repeatedly typing totals by hand.

```table
A small marks worksheet
A: Student | B: Score | C: Maximum | D: Percentage formula
Asha | 12 | 20 | =B2/C2
Bina | 15 | 20 | =B3/C3
Kiran | 18 | 20 | =B4/C4
```

Format column D as a percentage: 0.60 displays as 60%. `=SUM(B2:B4)` gives 45 and `=AVERAGE(B2:B4)` gives 15. Copying a relative reference shifts its row or column; when every denominator is in F1, use `=B2/$F$1` to keep it fixed. Check that no denominator is zero. A blank mark can mean unassessed and must not silently become a zero score.

Choose a bar chart to compare the three students; use a line chart for an ordered time series. Label the measure and its unit. If you sort, sort whole records together, not just the score column. Changing one score should update both the formula result and any chart linked to those cells.
### Example
If B2:B4 contain 12, 15, and 18, SUM returns 45 and AVERAGE returns 15. Put 20 in E1; enter `=B2/$E$1` in C2 and format as a percentage. Copy down to obtain 60%, 75%, and 90% without shifting the denominator.
### Practice
Prepare a short report with two heading levels and a chart of the three marks. Change the maximum to 25. Predict the percentages and explain why typing 60 into a percentage-formatted cell is not equivalent to 0.60.
### Solution
The linked formulas become 48%, 60%, and 72%. A percentage format displays a stored fraction multiplied by 100; an underlying numeric value of 60 displays as 6000%. Check the stored value rather than relying only on appearance.
### Check
Which reference stays fixed when copied both down and across?
B2
*$B$2
$B2
Dollar signs before both the column and row anchor both coordinates.

## 4 | Multimedia and interaction | 4T + 8P
Multimedia combines text, still images, audio, video, and interaction. A good presentation uses each medium for a distinct explanatory job.
### Capture, edit, and export
Raster images store pixels and lose detail when greatly enlarged; vector shapes scale cleanly for diagrams. Cropping changes framing; resizing changes dimensions. Record clear speech in a quiet space and avoid clipping. Trim silence and balance levels before adding music. Keep the original recording and edit a copy.

A storyboard maps a question, sequence of scenes, and closing idea before editing. A video timeline aligns narration with images; frame rate measures frames per second while resolution measures image dimensions. Export settings trade quality against file size. Obtain permission for images, voices, or music used in public work.
### Interaction and accessibility
Slide links can let viewers choose a topic or return to an overview. Provide meaningful link text and a predictable way back. Captions represent speech and important sounds at the correct time; a transcript offers a readable alternative. Alt text conveys the purpose of an image rather than merely saying "photo." A decorative image need not repeat surrounding information.

Use adequate contrast and avoid conveying meaning through colour alone. Test a presentation with audio muted and a diagram without colour. If the central message disappears, provide a second representation.
### Example
To explain RAM versus storage, show an open workbook and a saved file. Narrate the distinction, caption the narration, and label both images. For a chart, alt text such as "attendance rose from 24 to 30 over three weeks" is more informative than "bar graph."
### Practice
Plan a 30-second campus library guide with three scenes. Identify one accessible alternative and one consent check for each medium you use.
### Solution
Scene 1 names the library, scene 2 demonstrates catalogue search, and scene 3 shows borrowing. Caption the spoken steps, describe the essential screen controls in text, and avoid showing a real borrower's record. Confirm permission for recognizable people and credited music.
### Check
What should alternative text for a meaningful diagram primarily convey?
Its file size
*The meaning it contributes in context
Only its colours
Readers need the information the diagram communicates, not a list of incidental visual features.

## 5 | Artificial intelligence tools | 5T + 5P
An AI system uses a model to produce predictions, classifications, or generated content. A fluent answer is not evidence that the model has verified the facts.
### Models, assistants, and prompts
Spam filtering classifies messages; a recommendation system ranks items; a language model generates sequences of text. A chatbot wraps a model in a conversational interface. Different tasks need different evaluation criteria: a classifier can be checked against labelled examples, while a summary needs comparison with the source.

A useful prompt states the task, supplies relevant context, sets constraints, and describes the desired output. Ask for uncertainty when evidence is missing. Compare outputs by accuracy and relevance, not length. Models can invent citations, so open the cited source and verify that it supports the claim.
### Writing, creativity, and responsible use
For writing assistance, retain your original argument and review each revision. For research, use suggestions as starting points, not authoritative references. Image and music generators can accelerate drafts but may reproduce stereotypes or misleading details. Inspect outputs, label generated work where appropriate, respect course rules, and check reuse rights.

Training data can underrepresent a language or community. To examine bias, compare otherwise equivalent prompts that differ only in an irrelevant personal characteristic. One differing output is a reason to investigate, not a complete statistical conclusion. Never submit confidential student records to an unapproved service.
### Example
Ask for a 100-word summary of a provided article, using only facts in that article. Mark each generated sentence as supported, unsupported, or contradicted. A beautifully written sentence with an invented enrolment figure must be removed or corrected.
### Practice
Compare "Explain databases" with a prompt specifying first-semester students, one library example, and a 120-word limit. Decide how to judge the answers before reading them.
### Solution
Score factual correctness, suitability for beginners, fidelity to the example, and compliance with the limit. The second prompt narrows the task but does not guarantee correctness. Check claims independently and record a revision you made yourself.
### Check
An AI-generated citation looks plausible. What is the appropriate next step?
Trust it because it has a date.
Remove the author and reuse the claim.
*Locate the source and check the claim against it.
Plausible formatting does not establish that the publication exists or supports the statement.

## 6 | Cybersecurity and digital citizenship | 8T + 4P
Information security protects confidentiality, integrity, and availability. Safe digital behaviour combines technical safeguards with careful decisions about people, consent, and information.
### Recognize risks without interacting with them
Malware is software intended to cause harm; a virus is one class that propagates by infecting other files. Phishing uses deception to obtain sensitive information or induce an unsafe action. Warning signs include unexpected urgency, unusual sender domains, and requests for credentials. Inspect a supplied screenshot rather than opening a suspicious attachment or visiting its link.

Keep software updated, download from trusted publishers, review permissions, and maintain recoverable backups. A padlock means the connection is encrypted, not that the recipient is honest. Use a password manager to generate unique passwords and enable multifactor authentication. Never enter a real password in a public strength tester.
### Protect people and respond to incidents
Review who can see posts, tag an account, or view location information. Screenshots and resharing can outlast deletion. A digital footprint includes both your own posts and content others publish about you. Responsible citizenship includes attribution, consent, non-harassment, and respect for applicable law and institutional policy.

If an account may be compromised, contact the genuine service through a known channel. From a trusted device, change the affected password, review active sessions, and report the incident. Preserve relevant messages for support without circulating private information. A scan result is evidence to interpret, not a guarantee that a system is clean.
### Example
A message claims your university email will close today unless you sign in using a new link. Do not use the link. Open the known university portal independently, confirm with IT support, and report the message. If credentials were already submitted, inform support promptly and revoke affected sessions.
### Practice
Make a checklist for safely sharing a class photo and reviewing a suspicious email. Use fictional accounts and sample messages for the exercise.
### Solution
For the photo: obtain consent, check the background for personal details, choose an appropriate audience, and avoid unnecessary location data. For the email: verify sender and context, do not open attachments, and report through the approved channel.
### Check
Which measure best limits the effect of a password leaked by another service?
*Using a unique password for each service
Using the same password with different usernames
Sharing the password with a class representative
Unique passwords prevent one service's exposed credential from automatically granting access elsewhere.