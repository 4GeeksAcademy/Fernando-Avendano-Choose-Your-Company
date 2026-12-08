# Project progress

## Verified work and current state

At the memory-bank stage, the repository contains:

- A selected company and a documented project direction in
  [company-choice.md](../company-choice.md), plus a detailed Nexova
  [briefing](../BRIEFING.md) and [domain context](../CONTEXT.md).
- A monorepo folder structure with English and Spanish guides, and a configured
  [dev container](../.devcontainer/devcontainer.json).
- A private shared TypeScript package with generic example types, and an
  example pandas cleaning script and metrics reference under
  [skills/data-analysis/](../skills/data-analysis/).
- Agent and skill scaffolding: the agent template and test guide exist, but
  [agent.py](../agents/_template/agent.py) is empty; the
  [skill template](../skills/_template/SKILL.md) is also empty.
- This memory bank: [projectbrief.md](./projectbrief.md),
  [techContext.md](./techContext.md), and this progress record.
- Root [agent guidance](../AGENTS.md) defines contributor responsibilities,
  context loading, delivery workflow, and Nexova-specific safeguards.
- Scoped coding-agent rules in `.agents/rules/` cover Nexova data protection
  and AI, and monorepo structure.
- The [Nexova privacy-review skill](../.agents/skills/nexova-privacy-review/SKILL.md)
  defines its objective, inputs, review procedure, output format, and
  acceptance criteria. Agent-runtime discovery remains unverified.

These facts verify documentation and scaffolding work, not completion of any
application or course milestone. The repository does not establish a completed
implementation milestone.

## Gaps

- No implemented public website, internal backoffice, backend API, database,
  company agent, MCP server, data pipeline, workflow, or deployment stack was
  found. `uis/website` and `uis/backoffice` are described but do not exist.
- There is no root workspace or Python project manifest and no root compose
  file. The root `.gitignore` is empty.
- Agent tests and skills are templates/examples rather than configured
  evaluations or runnable company capabilities. The shared package manifest
  points to a root `index.ts`, while the existing type file is under `types/`.
- The root README still describes `CONTEXT.md` as a placeholder, although it
  already contains Nexova-specific context. It also describes a compose file
  that has not been created.
- The exact acceptance criteria and scope beyond this memory-bank stage are
  not documented in the inspected repository.

## Decisions awaiting confirmation

1. **Sales leadership:** the briefing names Megan Clarke in its organization
   overview and Marcos Ibanez in its sales department section. The context uses
   Marcos and requests instructor confirmation.
2. **Backend organization:** the root README recommends a centralized FastAPI
   app; the services README describes one subfolder per service. Reconcile
   these instructions before selecting a concrete layout.
3. **Next milestone scope:** choose the first deliverable and its acceptance
   criteria. [company-choice.md](../company-choice.md) proposes an explainable
   screening and shortlist agent, but does not establish that it is the next
   approved implementation.
4. **Technology and data:** confirm the frontend, persistence, AI, integration,
   deployment, and evaluation choices when needed. The context's entities and
   fields are proposals; its cited syllabus appendices are not in the repo.

## Recommended next steps

1. Confirm scope and acceptance criteria with the project stakeholders, and
   resolve or explicitly retain the documented open decisions.
2. When implementing a selected slice, review its directory README and use the
   existing `uis/`, `services/`, `agents/`, and data areas as appropriate;
   create `uis/website` or `uis/backoffice` only when needed.
3. Define privacy, consent, explainability, protected-attribute, and human
   approval controls before handling candidate data or automating decisions.
4. Add component documentation and focused tests/evaluations for the selected
   behavior. Update this memory bank as verified implementation and decisions
   change, without presenting proposals as completed work.
