# AI_LOG.md

I used Claude (Anthropic) to build the first version of this site and to find hospital data online.

## 5 most important prompts and what I did with each
1. Asked what the assignment requires. I used the summary as my checklist.
2. Asked Claude to build the whole site. I got index.html, style.css, script.js and data.json. I read the code and tested it.
3. Told Claude my teacher allowed online data. It searched for hospital records and I kept the URL of every record in sources.md.
4. Asked for more records (I needed 15). Searching hospital by hospital only gave 9, so I asked to use one source with many records. Claude found a 2014 thesis with a table of 29 hospitals and I switched the site to that data.
5. Asked Claude to explain how search, filter, sort and the reduce summary work together. I used it to prepare for the viva.

## One place the AI was wrong or unhelpful, and how I found out
Bed counts disagreed between sources (for example Bir Hospital 458 vs 535, TUTH 700 vs 793 vs 850). I noticed this when comparing search results, so I picked the newest or official source and wrote the conflict in sources.md. The first version also had only 6 records, below the required 15, and the thesis table uses codes instead of hospital names, so I could not name the hospitals.

## One feature I wrote or rewrote myself
WRITE THIS YOURSELF: pick one feature (for example the sort function or the form validation), rewrite it in your own way, and describe what you changed.
