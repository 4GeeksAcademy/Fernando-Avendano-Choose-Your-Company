# CONTEXT — Nexova Solutions

> Single source of truth for the domain in this monorepo. Every app, service, agent and prompt must use these names, rules and constraints.
> Sources: `BRIEFING.md` and the Nexova appendices (`service-lines`, `pricing-model`, `hiring-process-sla`, `objection-handling`) from the 4Geeks syllabus.
> Entity and field names are a **proposed data model** derived from the briefing (the briefing does not define schemas); they will be refined in each milestone.

---

## 1. Company overview

| Field | Value |
|---|---|
| Name | Nexova Solutions |
| Industry | HR consulting and talent acquisition (B2B) |
| Founded | 2011 |
| Offices | Valencia, Spain (HQ) · Miami, Florida (expansion) |
| Employees | 120 |
| Revenue | ~USD 8M/year |
| Clients | Mid-sized companies in tech, retail and financial services |
| CEO | Laura Mendoza |
| Working languages | Spanish (base) and English |

**Core problem:** the company operates at scale with manual processes and disconnected tools; leadership data arrives a week late.

---

## 2. Service lines

Each line is contracted independently; a client can hire one, two or all three.

| ID | Service line | Description | Key data |
|---|---|---|---|
| `headhunting` | Executive and mid-management headhunting | Direct search, competency assessment, reference checks | Shortlist delivered in 5–8 weeks depending on type |
| `support_outsourcing` | Customer support outsourcing | Nexova agents working under the client's brand, with quality supervision and monthly SLA reporting | Minimum team: 5 agents |
| `training` | Corporate training | Soft skills and leadership; in-person, virtual or hybrid; assessment, live sessions and certificate | 4-, 8- or 12-week programs |

---

## 3. Business rules

### 3.1 Pricing

**Headhunting**
- Fee: **22%** of the role's gross annual salary.
- Billed in three milestones: **30%** at search kickoff · **30%** at final shortlist presentation · **40%** at hire.
- Guarantee: free replacement if the candidate leaves within **6 months** for reasons attributable to the selection process.
- Discounts on the 22%: only with approval from **Marcos Ibáñez** (Sales).
- The 30/30/40 schedule is non-negotiable for new clients; only clients with a **> 2-year** relationship may request an alternative schedule, subject to Finance approval.
- If no shortlisted candidate is acceptable and the client provides specific feedback, there is **one additional search round at no cost**.

**Support outsourcing**
- **USD 1,800–2,400** per agent per month, depending on specialization and language.
- **6-month** minimum contract; early cancellation carries a penalty of **1 month** of fees.
- Agent recruitment and turnover costs are included in the fee.

**Training** (groups of up to 15 people)
- 4 weeks: from **USD 3,500** · 8 weeks: from **USD 6,200** · 12 weeks: from **USD 8,900**.
- More than 15 people: custom quote (no published rate).

### 3.2 Recruitment process SLA

| `search_type` | Profile | Average time to shortlist | Shortlist size |
|---|---|---|---|
| `executive` | C-level, VP | 8 weeks | 3 |
| `managerial` | Director, manager | 6 weeks | 3–4 |
| `technical_specialist` | Technical specialist | 5 weeks | 3 |

- These are **averages, not contractual guarantees**, unless the contract states otherwise.
- **Escalation rule:** if, **4 weeks** into an `executive` search, no qualified candidate has been presented, the consultant escalates to **Javier Almeida** and proactively notifies the client with an action plan.
- No guaranteed timeline for searches with very restrictive location requirements.

### 3.3 Outsourced support SLA
- Committed resolution SLA: **24 h**. Current average: **48 h**.
- First-line chatbot goal: resolve **≥ 40%** of queries without human intervention.

### 3.4 Conflicts of interest
- Nexova does not run simultaneous searches for two directly competing companies in the same process.
- Past work with competitors is disclosed transparently, never hidden.

---

## 4. Departments, owners and current KPIs

| Department | Owner | Team | Current state (baseline) |
|---|---|---|---|
| Recruitment Operations | Javier Almeida | 40 consultants | 30–80 CVs read manually per search; no real-time status; matching by intuition |
| Corporate Training | Elena Vargas | 12 | Quarterly PDF catalog; enrollment via Google Form; attendance in Excel |
| Customer Support (outsourced) | Roberto Díaz | 30 agents | 48 h average resolution vs 24 h SLA; knowledge in a shared Word doc |
| Sales and Business Development | Marcos Ibáñez* | 18 (6 AMs + 12 SDRs) | Only 40% update HubSpot; manual LinkedIn prospecting |
| Marketing and Communications | Carmen Ruiz | Small | Slow, non-accessible 2019 website; no conversion tracking |
| Human Resources (internal) | Patricia Solís | 4 | Leave and queries by email; reviews in Google Forms; no KPIs |
| Technology and Infrastructure | Sergio Molina (CTO) | 6 | No telemetry or logging; manual deployments |
| Executive Leadership | Laura Mendoza (CEO) | — | 4–8 h per manager to prepare the weekly PDF report |

\* **Inconsistency in the briefing:** the organization section names **Megan Clarke** as Sales lead, while the departments section and the objection-handling appendix name **Marcos Ibáñez**. This repo uses **Marcos Ibáñez**; to be confirmed with the instructor.

---

## 5. Current stack (legacy systems)

| System | Use | Notes |
|---|---|---|
| In-house ATS | Candidate tracking | Built in the early 2010s; main source of candidate data |
| HubSpot | Sales CRM | Inconsistent usage |
| Zendesk (legacy) | Support helpdesk | |
| Google Workspace | Email, Drive, Forms, Sheets | Connective tissue between everything |
| Spreadsheets | Enrollments, attendance, HR | Acting as management systems |

There is no telemetry, centralized logging or shared data layer.

---

## 6. Proposed domain model

Convention: entity and field names in **English `snake_case`**; user-facing text in Spanish (English optional).

### Recruitment
- **`client`**: `id`, `name`, `industry` (`tech` | `retail` | `financial_services`), `country`, `relationship_start_date`, `services[]`
- **`job_opening`** (search): `id`, `client_id`, `title`, `search_type` (`executive` | `managerial` | `technical_specialist`), `annual_salary_gross`, `currency`, `location`, `required_skills[]`, `nice_to_have_skills[]`, `languages[]` (e.g. `{ "lang": "en", "level": "C1" }`), `assigned_consultant_id`, `status`, `opened_at`, `shortlist_due_at`, `escalated_at`
- **`candidate`**: `id`, `full_name`, `email`, `phone`, `location`, `current_title`, `years_experience`, `skills[]`, `languages[]`, `cv_file_url`, `cv_text`, `consent_given_at`, `created_at`
- **`application`** (candidate in a search): `id`, `job_opening_id`, `candidate_id`, `stage`, `ai_score`, `score_breakdown` (criterion → score + evidence), `consultant_decision`, `updated_at`
- **`shortlist`**: `id`, `job_opening_id`, `candidate_ids[]`, `presented_at`, `client_feedback`, `accepted` (bool)
- **`placement`**: `id`, `application_id`, `start_date`, `fee_amount`, `guarantee_until` (= `start_date` + 6 months)

`application.stage` values: `received` → `screened` → `interview` → `shortlisted` → `offer` → `hired` | `rejected` | `withdrawn`

### Outsourced support
- **`ticket`**: `id`, `client_id`, `channel` (`phone` | `email` | `chat`), `subject`, `body`, `status`, `priority`, `sentiment` (`positive` | `neutral` | `negative`), `assigned_agent_id`, `resolved_by` (`human` | `bot`), `created_at`, `resolved_at`, `sla_breached` (bool)
- **`kb_article`**: `id`, `client_id`, `title`, `content`, `tags[]`, `updated_at`

### Training
- **`training_program`**: `id`, `title`, `topic`, `duration_weeks` (4 | 8 | 12), `modality` (`in_person` | `virtual` | `hybrid`), `base_price_usd`, `max_group_size` (15)
- **`enrollment`**: `id`, `program_id`, `client_id`, `participant_email`, `progress_pct`, `completed_at`, `certificate_url`

### Sales
- **`deal`**: `id`, `client_id`, `service_line`, `stage`, `owner_id`, `value_usd`, `last_activity_at`, `next_step`

### People (internal)
- **`employee`**: `id`, `full_name`, `department`, `office` (`valencia` | `miami`), `start_date`, `manager_id`
- **`leave_request`**: `id`, `employee_id`, `type`, `start_date`, `end_date`, `status`

---

## 7. Cross-cutting constraints

- **Personal data:** CVs, candidates and employees are personal data subject to **GDPR** (Spain/EU) and US regulations. Minimize data in logs, do not send unnecessary PII to models, and record candidate consent.
- **Explainable AI in recruitment:** every candidate score must include a per-criterion breakdown and CV evidence. Using protected attributes (age, gender, nationality, photo, marital status, etc.) as a signal is forbidden.
- **Human in the loop:** no agent rejects candidates, sends shortlists to clients or applies discounts without human approval.
- **Two countries, two currencies:** amounts carry a `currency` field (USD / EUR); published rates are in USD.
- **Multilingual:** Spanish as the base language; English recommended for the Miami office and US clients.
- **Time zones:** Europe/Madrid and America/New_York. Store timestamps in UTC.

---

## 8. Glossary

| Term | Meaning |
|---|---|
| Shortlist (*terna*) | Final list of 3–4 candidates presented to the client |
| Job brief | Initial role definition agreed with the client |
| Screening (*cribado*) | Reviewing and filtering CVs |
| SDR | Sales Development Representative (prospecting) |
| AM | Account Manager (existing accounts) |
| SLA | Committed service level |
| Replacement guarantee | Free new search if the hire leaves within 6 months |