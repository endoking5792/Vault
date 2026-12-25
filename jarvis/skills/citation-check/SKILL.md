---
name: citation-check
description: Checks whether a manuscript's references exist and support the sentences that cite them, using PubMed. Use for citation audit, reference check, verify citations, or before journal submission. Reports only and never edits the manuscript.
argument-hint: "[path to manuscript]"
---

# Citation check

Audit the citations in: $ARGUMENTS

Never edit the manuscript. For a .docx, extract the text to a temporary file first and keep citation markers intact.

## Steps

1. **Pair up.** List every citing sentence with its reference number. Report references never cited, numbers with no reference, and numbering out of order.
2. **Does it exist?** Look up each reference with the PubMed connector if it is available. Otherwise use NCBI E-utilities (`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/`), one request at a time. Compare first author, year, journal, volume, pages and DOI.
3. **Does it support the claim?** Compare the sentence with the abstract, or the full text when it is open access. Check direction of effect, population, study type and every number.
4. **Is it retracted or corrected?** Check the PubMed record.

## Verdicts

| Verdict | Use when |
|---|---|
| SUPPORTED | The text you read states the claim. Quote no more than 14 words as evidence. |
| PARTLY | The claim is broader, stronger or about a different population. |
| NOT SUPPORTED | The source says something else. |
| WRONG DETAILS | The paper exists but the reference is inaccurate. |
| NOT FOUND | No match. This is not proof of fabrication: books, older papers and non-indexed journals are often missing. |
| UNVERIFIED | Only the title or abstract was available and it does not settle the claim. |

Never mark SUPPORTED from a title, from memory, or because the claim is generally true. Always record whether you read an abstract or the full text.

## Output

Save `inbox/reports/citation-check/YYYY-MM-DD-<manuscript>.md` in the Jarvis vault, or beside the manuscript if there is no vault:

1. Counts for each verdict, worst first.
2. A table: number, citing sentence, verdict, evidence, what was read, PMID.
3. Suggested fixes. Suggest a replacement reference only after reading its abstract, and give its PMID.
4. What could not be checked.
