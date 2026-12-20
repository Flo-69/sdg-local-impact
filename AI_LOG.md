# AI_LOG.md

I used Claude (Anthropic) mainly to research hospital data online and to help debug specific errors in my code. I built the core site structure and features myself.

## 5 most important prompts and what I did with each

1. Asked what the assignment requires so I could double-check my own checklist.
2. Asked Claude to look up online hospital records, and I saved the URL of every record in sources.md.
3. Asked for help finding more records (I needed 20). Searching one hospital at a time only gave 9, so I asked for a multi-record source. Claude pointed out a 2014 thesis with a table of 29 hospitals, which I reviewed before updating data.json.
4. Pasted specific bug reports and error messages from script.js (such as edge cases in filtering, sorting, or rendering) and tested the suggested fixes before keeping them.
5. Asked Claude to quiz me on how search, filter, sort, and the reduce summary interact so I could prepare for the viva.

## One place the AI was wrong or unhelpful, and how I found out

Bed counts disagreed between sources (for example, Bir Hospital 458 vs. 535, and TUTH 700 vs. 793 vs. 850). I caught the mismatch while cross-checking results myself, chose the newest or most official figure, and documented the conflict in sources.md. Early suggestions also left me with only 6 records (short of the required 15), and the thesis table used codes instead of hospital names, so I could not rely on it for named entries.


I wrote the main site  myself and rewrote the sort/filter/validation logic in my own style after debugging it. Describe what you changed here (for example, simplifying the comparator, handling missing bed counts explicitly, or tightening input validation) and note any error messages AI helped you track down.
