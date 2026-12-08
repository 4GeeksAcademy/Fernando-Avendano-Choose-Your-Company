# Monorepo structure

## Scope

Apply this rule when creating, modifying, moving, or reorganizing repository
files, especially application, service, agent, or skill files.

## Requirements

- Preserve the existing responsibilities:
  - `uis/website`: public corporate website.
  - `uis/backoffice`: internal backoffice.
  - `services/`: backend APIs and services.
  - `agents/`: product agents.
  - `skills/`: product skills.
  - `.agents/rules/`: coding-agent rules.
  - `.agents/skills/`: coding-agent skills.
- Do not confuse product agents and skills with coding-agent configuration, or
  create parallel frontend, backend, or service directories.
- Before creating files in an existing application or service directory, read
  its README and relevant parent-directory instructions. If the target
  application directory does not exist, inspect the parent README and create
  it only when implementation genuinely requires it.
- Prefer existing conventions and implementations over new structures or
  dependencies. Do not assume a proposed architecture, data model, schema, or
  technology is already implemented.
- Preserve unresolved architecture questions. Do not independently resolve
  the centralized FastAPI versus service-per-folder ambiguity.
- Request developer guidance before structural changes that affect multiple
  components or conflict with existing architecture.
