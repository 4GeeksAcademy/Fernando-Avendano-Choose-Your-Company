---
name: nexova-privacy-review
description: Review Nexova features for privacy, recruitment fairness, consent, explainability, data minimization, and human-approval risks.
---

# Nexova privacy review

## Objective

Review a proposed Nexova feature or implementation for potential privacy,
data-protection, recruitment-fairness, consent, explainability,
data-minimization, and human-approval issues. Use this skill when a change
processes personal data or affects the relevant people-related workflows.

This skill supplements, and does not replace, the mandatory instructions
in AGENTS.md and applicable rules under .agents/rules/.

## Inputs

Gather:

- The feature or change description and its affected workflows.
- Relevant requirements from [CONTEXT.md](../../../CONTEXT.md).
- Relevant source files or the proposed implementation.
- Data types involved, including personal data and where it flows.
- AI models, external integrations, and automated decisions, when applicable.

Read [AGENTS.md](../../../AGENTS.md) and the applicable
[data protection rule](../../rules/nexova-data-protection-and-ai.md) and
[monorepo rule](../../rules/monorepo-structure.md). If information is missing,
identify it, mark affected checks as unverified, and request clarification
when necessary; do not invent facts or policies.

## Review procedure

Apply only requirements relevant to the feature; identify non-applicable
checks in the report.

1. Understand the feature, intended behavior, and affected workflows.
2. Identify personal data and sensitive processing, including where data is
   collected, stored, used, and transferred.
3. Review candidate consent where applicable and whether processing is limited
   to necessary data.
4. Review personal information in logs, prompts, model inputs, analytics, and
   external transfers for unnecessary exposure.
5. Check whether recruitment scoring uses protected attributes as signals.
6. Check recruitment score explainability at the criterion level and support
   from relevant CV evidence.
7. Verify explicit human approval before an agent rejects a candidate, sends a
   shortlist to a client, or applies a discount. Notification or logging alone
   is not approval; check that autonomous paths cannot bypass approval.
8. Identify security, privacy, fairness, consent, and unresolved business-policy
   concerns. Stop and request developer guidance if the task conflicts with
   `CONTEXT.md` or requires a new business policy; seek appropriate human or
   legal review for legal uncertainty.
9. Produce findings supported by concrete evidence, distinguishing verified
   findings from unverified concerns. Avoid exposing secrets or sensitive
   personal information in the report.

## Output

Provide a structured report with:

- **Overall assessment**, including scope and any limits to the review.
- **Findings grouped by severity:** Critical, High, Medium, and Low. For each
  finding, include affected files or components, the relevant requirement,
  supporting evidence or a clear unverified-concern label, and actionable
  recommended remediation. Explicitly state when no findings are identified.
- **Missing information and unresolved questions.**
- **Checks not performed and why**, including non-applicable requirements.

Do not claim legal compliance certification or that an implementation is fully
secure. Do not modify application code as part of this review.

### Severity definitions

- **Critical:** A confirmed issue that enables serious unauthorized
  processing, exposure, discriminatory decisions, or bypass of mandatory
  human approval.
- **High:** A significant privacy, fairness, or security weakness that
  could materially affect individuals or business operations.
- **Medium:** A relevant control weakness or incomplete safeguard with
  limited or conditional impact.
- **Low:** A minor documentation, traceability, or improvement opportunity
  that does not represent an immediate significant risk.

Do not assign severity based solely on speculation. Mark uncertain
issues as unverified concerns and explain the evidence limitation.

## Acceptance criteria

- Every applicable Nexova requirement is checked, and non-applicable
  requirements are identified.
- Every finding references concrete evidence or is explicitly marked as an
  unverified concern, with severity and actionable remediation.
- Missing information and checks not performed are reported rather than
  guessed.
- Notification or logging is never treated as a substitute for human approval.
- The report does not claim legal certification or complete security.
- The skill does not modify application code during the review.
