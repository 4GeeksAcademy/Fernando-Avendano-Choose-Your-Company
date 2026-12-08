# Nexova data protection and AI

## Scope

Apply this rule to tasks involving candidate, employee, or other personal data;
recruitment, candidate evaluation, or employee workflows; AI/ML
recommendations, ranking, or decision support involving people; or personal
information in logs, prompts, model inputs, analytics, or external
integrations.

## Requirements

- Follow [CONTEXT.md](../../CONTEXT.md), including GDPR and applicable US
  privacy requirements. Record and respect candidate consent where required by
  documented business processes.
- Process only personal information necessary for the task. Do not expose
  unnecessary personal information in logs, prompts, model inputs, analytics,
  or external integrations.
- Never use protected attributes as recruitment scoring signals. Make each
  recruitment score explainable at the criterion level and support it with
  relevant CV evidence.
- Require human approval before an agent rejects a candidate, sends a shortlist
  to a client, or applies a discount. Do not implement autonomous actions that
  bypass these approvals.
- Flag privacy, fairness, consent, and security concerns rather than silently
  making assumptions.
- Do not claim legal compliance certification. Identify potential issues and
  request appropriate human or legal review when necessary.
- If a task conflicts with [CONTEXT.md](../../CONTEXT.md) or requires a new
  business policy, stop and request developer guidance.
