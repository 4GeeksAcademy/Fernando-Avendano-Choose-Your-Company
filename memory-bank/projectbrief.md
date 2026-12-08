# Project brief: Nexova Solutions

## Sources and scope

The company briefing ([BRIEFING.md](../BRIEFING.md)) and domain context
([CONTEXT.md](../CONTEXT.md)) are the authoritative repository sources for
this document. The context also refers to Nexova syllabus appendices that are
not present in this repository. Its entities and fields are a proposed data
model, not schemas specified by the briefing.

## Company and business model

Nexova Solutions is a B2B human resources consulting and talent acquisition
firm founded in 2011. It is headquartered in Valencia, Spain, with an expansion
office in Miami, Florida. It has approximately 120 employees and USD 8 million
in annual revenue. Its customers are primarily mid-sized technology, retail,
and financial services companies.

Its three independently contracted service lines are executive and
mid-management headhunting, outsourced customer support teams, and corporate
training in soft skills and leadership. A client may contract one or more
lines. Nexova helps clients find and develop talent and operate customer
support, while its expertise and candidate/client network underpin its
offerings.

## Business problem and objectives

Manual processes and disconnected systems limit Nexova's ability to scale:
consultants screen CVs manually, recruitment clients lack real-time status,
training enrollment is manual, support misses its service-level commitment,
and executives receive delayed reports. The company aims to reduce manual
effort, improve visibility and service quality, and scale its operations.

The briefing identifies needs across the company:

- **Recruitment:** explainable CV scoring and ranking, candidate search using
  retrieval-augmented generation (RAG), candidate status visibility, and
  assisted communications.
- **Support:** a knowledge base, semantic search, support dashboard, sentiment
  analysis, and a first-line chatbot targeting at least 40% of queries resolved
  without human intervention. Current average resolution is 48 hours against a
  24-hour committed SLA.
- **Training:** a searchable catalog, online enrollment, recommendations,
  learner progress tracking, and a training advisory chatbot.
- **Sales and marketing:** sales pipeline visibility, prospecting and follow-up
  automation, proposal assistance, an accessible redesigned website, and
  marketing conversion metrics.
- **Internal HR and leadership:** an HR portal and onboarding, HR metrics and
  policy assistance, plus unified executive KPIs, reporting, and alerts.
- **Technology:** centralized telemetry and logging, data pipelines, real-time
  monitoring, and an engineering documentation assistant.

These are business needs, not evidence that the features have been implemented
or selected for the current milestone.

## Users and stakeholders

Users include client companies and their teams, candidates, recruitment
consultants, support agents and supervisors, learners, sales and marketing
staff, Nexova employees and HR staff, and technology and executive teams.

Key stakeholders include CEO Laura Mendoza; recruitment lead Javier Almeida;
training lead Elena Vargas; support lead Roberto Diaz; marketing lead Carmen
Ruiz; HR lead Patricia Solis; and CTO Sergio Molina. The briefing's
organization overview names Megan Clarke as sales lead, while its department
section names Marcos Ibanez. The context uses Marcos but marks the discrepancy
for instructor confirmation; it remains unresolved.

## Core processes and terminology

- **Recruitment:** agree on a job brief, screen CVs, interview, present a
  shortlist, and place a candidate. A *job brief* defines the role;
  *screening* reviews CVs; a *shortlist* is the final candidate list presented
  to the client. A *placement* is a successful hire.
- **Outsourced support:** agents handle client customer incidents through
  phone, email, and chat; an *SLA* is the committed service level.
- **Training:** clients select programs, enroll participants, and track
  attendance or completion. Programs may be in-person, virtual, or hybrid.
- **Sales:** SDRs prospect for new clients; account managers manage existing
  accounts. Sales teams track deals and follow-up.
- **Internal HR and leadership:** HR manages employees, onboarding, leave, and
  reviews; managers prepare reports for executive decisions.

## Business rules and constraints

The following are documented in [CONTEXT.md](../CONTEXT.md):

- **Headhunting:** the fee is 22% of gross annual salary, billed 30% at kickoff,
  30% at final shortlist presentation, and 40% at hire. Discounts require
  approval from Marcos Ibanez, whose leadership role remains to be confirmed.
  The payment schedule is non-negotiable for new clients; clients with more
  than two years' relationship may request an alternative subject to Finance
  approval. A free replacement applies if the candidate leaves within six
  months for reasons attributable to the selection process. If no shortlisted
  candidate is acceptable and the client gives specific feedback, one
  additional search round is free.
- **Search timelines:** average shortlist times are eight weeks for executive,
  six for managerial, and five for technical specialist searches. These are
  averages, not contractual guarantees unless a contract says otherwise; there
  is no guaranteed timeline for very restrictive location requirements. For an
  executive search with no qualified candidate presented after four weeks,
  escalate to Javier Almeida and proactively notify the client with an action
  plan. Expected shortlist sizes are three for executive and technical
  specialist searches and three to four for managerial searches.
- **Outsourced support:** USD 1,800-2,400 per agent per month depending on
  specialization and language, minimum five agents and a six-month contract;
  early cancellation incurs one month of fees. Recruitment and turnover costs
  are included.
- **Training:** groups of up to 15 have starting prices of USD 3,500 for four
  weeks, USD 6,200 for eight weeks, and USD 8,900 for twelve weeks. Larger
  groups require a custom quote.
- **Conflicts:** Nexova does not run simultaneous searches for directly
  competing companies in the same process; past work with competitors is
  disclosed.
- **People and AI:** candidate and employee data are subject to GDPR and US
  regulations. Record candidate consent and minimize personal data in logs
  and model inputs. Candidate scores require criterion-level explanations and
  CV evidence; protected attributes must not be used as signals. Human approval
  is required before an agent rejects candidates, sends shortlists to clients,
  or applies discounts.

Spanish is the base language, with English recommended for Miami and US
clients. Amounts carry a currency and timestamps are stored in UTC; business
time zones are Europe/Madrid and America/New_York.
