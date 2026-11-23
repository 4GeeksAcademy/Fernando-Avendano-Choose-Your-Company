# Company Choice — Nexova Solutions

## Chosen company

**Nexova Solutions** — an HR consulting and talent acquisition firm headquartered in Valencia (Spain), with an expansion office in Miami.

## Why Nexova

I chose Nexova because it is the only one of the four companies where AI is not a supporting tool but the core of the business. Its main revenue stream (headhunting, billed at 22% of the role's annual salary) depends on an almost entirely manual process: each of its 40 recruitment consultants reads between 30 and 80 CVs per search and matches candidates to openings by intuition. Automating that screening with an explainable ranking and semantic search over the candidate database directly affects the company's ability to meet its 5-to-8-week shortlist timelines. I am also motivated by the cross-functional nature of the problem: recruitment, support, training, sales and internal HR each have different data, users and definitions of success, which forces me to design a coherent platform rather than isolated tools. Finally, I regularly work with clients in Spain, so the market and language context feel familiar and let me focus on the engineering.

## Departments I find most interesting

**Recruitment Operations (Javier Almeida).** This is the heart of the business and where most of the manual work piles up: CV screening, individual emails with no templates, and clients calling to ask about the status of their searches because there is no real-time visibility. Scoring, RAG, a candidate portal and a communication agent all live here, which covers practically the whole course syllabus in a single department.

**Outsourced Customer Support (Roberto Díaz).** The 30 agents resolve tickets in an average of 48 hours against a committed SLA of 24, with no knowledge base (just a shared Word document in Drive) and no visibility into the backlog. A RAG chatbot that resolves 40% of queries, combined with sentiment analysis to catch clients before they escalate, has a very clear, measurable goal.

**Executive Leadership (Laura Mendoza)**, as a secondary interest: each department head spends 4 to 8 hours preparing the weekly PDF report. The unified dashboard and the automated Monday report are the piece that ties everything else together.

## The AI challenge I most want to build

**AI-assisted recruitment pipeline:** automatic CV scoring and ranking with a per-criterion explanation, plus a RAG system over the candidate database that supports queries such as *"find profiles with B2B sales experience and C1-level English"*.

## My AI Agent Idea

### "Screening and Shortlist Agent"

**What it would do.** When a consultant opens a new search, the agent reads the job brief, scores and ranks all received CVs along with relevant profiles from the historical candidate database, and proposes a shortlist (3 or 4 candidates, depending on the search type) with a per-criterion justification. The consultant reviews, adjusts and approves. The agent never rejects or contacts candidates without human validation.

**What information it needs:**

- The job brief: role, mandatory and nice-to-have requirements, languages, location, and search type (executive, managerial or technical specialist).
- The CVs received for the search and the candidate database from the in-house ATS, indexed for semantic search.
- History from past searches: which profiles reached a shortlist, which were hired, and client feedback when a shortlist was rejected.
- Nexova's business rules: SLA timelines by search type and the escalation rule (if no qualified candidate has been presented 4 weeks into an executive search, the case is escalated to Javier Almeida and the client is notified).

**What it would produce or trigger:**

- A candidate ranking with a score broken down by criterion and the CV evidence behind it, so every score is explainable and auditable.
- A proposed shortlist ready for the consultant's review.
- Draft emails to candidates (next step, interview, rejection) based on templates.
- A search status update that would feed the future candidate and client portal.
- An automatic alert to Javier Almeida and a draft action plan for the client when a search approaches the escalation threshold.

**Limits I would build in.** Scoring would not use protected attributes (age, gender, nationality, photo, marital status) and would log why each candidate received their score, because a hiring decision must be explainable to both the client and the candidate.