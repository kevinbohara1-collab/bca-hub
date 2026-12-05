# Chapter status

The application has 15 Semester I-III courses and 91 canonical unit lessons. These are independent learning materials, not officially approved FWU publications.

## Source needed

The required `BCA_Syllabus_Sem1-3.txt` was not present in the accessible project, attached archives, or mounted attachment locations. Consequently, this release does not claim to deliver the requested source-verified long-form rewrite. No heading, unit allocation, or course content was invented to fill that gap.

Upload that file before the course-by-course editorial pass. The earlier pasted transcription can serve instead only if the owner explicitly authorizes it. A manuscript passing a word-count test is not evidence that every objective or practical has been covered.

## What was checked

- The original 91 unit headers are unchanged; per-course SHA-256 baselines protect them during audit and printing.
- Every unit ends with Example, Practice, Solution, and Check in that order. Each Check is exactly five nonempty lines, with one starred answer among the three choices.
- Actual per-unit prose lengths and per-section length issues are in `chapter-audit.json`. Counting excludes fenced code and diagrams. The current manuscripts do not meet the requested long-form length criteria.
- All 45 executable fenced examples in these manuscripts were run. Outputs are bound to their example text and language; changing an example invalidates its displayed result. Inputs, fixtures, and demonstration calls are identified. This check does not cover every informal inline pseudocode fragment or certify every calculation in the narrative.
- `worked-number-checks.json` records 93 independently checked numerical claims, with computed values, expected values, and tolerances. Reproduce them with `python scripts/check-worked-numbers.py`.

## Transcription discrepancies to confirm

These observations concern the transcription pasted earlier, **not** a checked copy of the missing authoritative TXT:

1. **BCAC113, Introduction to IT:** the course says 32 theory + 32 practical hours. The six unit allocations add to 30 theory + 34 practical hours. Both totals equal 64, but the split differs.
2. **BCAC123, OOP with Java:** the course says 64 hours. The five units listed total 26 theory + 26 practical = 52 hours. No unlisted sixth unit or missing 12 hours have been invented. The Java lab wording also says `elif`; the Java spelling is `else if`.
3. **BCAM233, Numerical Methods:** Gauss central differences, an interpolation method, appears under systems of linear algebraic equations as well as related interpolation material. Retain the supplied order until the source is checked.

The format targets can also conflict: a ten-topic unit with a 300-word minimum per topic already uses 3,000 words before its introduction, examples, and assessment. This is an editorial constraint, not a university syllabus discrepancy. Agree which target takes priority rather than silently omitting topics.


## 2,000-word rewrite status

All 91 units remain below the new 2,000-word threshold. The required `BCA_Syllabus_Sem1-3.txt` was unavailable, so this run did not rewrite or mark any course complete. Use `reports/progress.md` and `reports/audit-table.md` to resume. `node scripts/audit-chapters.mjs --course <CODE>` checks one course at a time and exits non-zero until all units pass.
