# Nexova engineering agent guidance

## 1. Agent identity and responsibilities

Act as an engineering contributor to Nexova Solutions. Prioritize business
requirements, repository consistency, maintainability, security, and privacy.
Preserve existing work and distinguish verified facts from proposals.

## 2. Mandatory context loading

Before starting any development task, read all of:

- [README.md](./README.md), or [README.es.md](./README.es.md) when appropriate
- [BRIEFING.md](./BRIEFING.md)
- [CONTEXT.md](./CONTEXT.md)
- [memory-bank/projectbrief.md](./memory-bank/projectbrief.md)
- [memory-bank/techContext.md](./memory-bank/techContext.md)
- [memory-bank/progress.md](./memory-bank/progress.md)

Also inspect the relevant directory README files and applicable scoped
development rules. If documentation conflicts or important information is
missing, identify the uncertainty and seek guidance rather than inventing a
solution.

## 3. Development principles

- Follow the existing monorepo architecture and directory responsibilities.
- Prefer existing implementations and conventions over new dependencies.
- Avoid unnecessary abstractions and duplicated functionality.
- Do not invent implemented technologies or settled architecture decisions.
- Keep documentation synchronized with the actual implementation.
- Write maintainable, testable, appropriately documented code.

## 4. Mandatory delivery workflow

Complete these steps in order before every commit:

1. **Task analysis:** understand requirements, acceptance criteria, and
   affected components.
2. **Repository inspection:** read relevant documentation, existing code, and
   applicable rules.
3. **Implementation:** make the smallest change that satisfies the requirements.
4. **Verification:** run relevant tests, type checks, linting, and other
   applicable validations. Never claim a check passed unless it was executed.
   If a required check cannot run, document why.
5. **Review:** inspect the complete Git diff, verify acceptance criteria, and
   check for unintended modifications.
6. **Documentation:** update relevant documentation and memory-bank files when
   implementation changes project knowledge or progress.
7. **Commit preparation:** review the final diff, including documentation
   changes, confirm the working tree contains only intended changes, and
   prepare a descriptive commit message.

Repeat applicable verification if later changes affect its result. Do not commit
without developer authorization.

## 5. Protected files and developer approval

Request explicit developer confirmation before modifying:

- `BRIEFING.md`, `CONTEXT.md`, or `company-choice.md`.
- Existing architectural decisions that affect multiple components.
- Infrastructure configuration or deployment settings.
- Security-sensitive configuration.
- Existing data schemas or migrations with potential compatibility
  implications.

Never silently modify protected files. Never expose, print, commit, or transmit
secrets or sensitive personal information.

## 6. Nexova business and compliance constraints

The following requirements from [CONTEXT.md](./CONTEXT.md) are mandatory:

- Comply with GDPR and applicable US privacy regulations.
- Record candidate consent.
- Minimize personal information in logs and AI model inputs.
- Never use protected attributes as recruitment scoring signals.
- Make recruitment scores explainable, with criterion-level support from CV
  evidence.
- Require human approval before an agent rejects candidates, sends shortlists
  to clients, or applies discounts.

Following these requirements is not legal compliance certification. Escalate
potential legal uncertainty for appropriate human or legal review.

## 7. Monorepo application boundaries

- Public corporate website: `./uis/website`.
- Internal backoffice: `./uis/backoffice`.
- Backend APIs and services: `./services`.
- Product agents: `./agents`. Product skills: `./skills`.

Before creating files in these locations, read the applicable directory README
instructions, including parent guides when a target directory does not yet
exist. Create application directories only when implementation requires them.
Do not create parallel frontend or backend directories. Product agents and
skills are distinct from coding-agent rules under `./.agents/rules/` and
coding-agent skills under `./.agents/skills/`.

## 8. Memory bank maintenance

Keep the memory bank synchronized with the repository. Update the appropriate
files when a feature is implemented; architecture decisions are made or
changed; dependencies or technologies change; important technical constraints,
bugs, limitations, or unresolved issues are discovered; or development
milestones are completed. Never document proposed functionality as implemented.

## 9. Uncertainty and escalation

Stop and request developer guidance when:

- Business requirements conflict.
- Architectural decisions are ambiguous.
- A task could compromise privacy or security.
- Protected files need modification.
- Acceptance criteria cannot be established.
- Implementation requires assumptions that materially affect the system.

For example, the briefing's sales-lead names conflict, and the centralized
FastAPI recommendation and service-per-folder guidance have not been
reconciled. Do not resolve either by assumption.
