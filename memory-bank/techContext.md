# Technical context

## Sources and status

This document summarizes the existing repository as inspected for the
memory-bank stage. [README.md](../README.md), the directory READMEs,
[CONTEXT.md](../CONTEXT.md), and
[devcontainer.json](../.devcontainer/devcontainer.json) are the principal
sources. Planned technologies and company legacy systems are not evidence of
implemented project components.

## Existing repository and development environment

The repository is a documentation-led monorepo scaffold. It has a runnable
static public website scaffold, but no implemented company backend, database,
pipeline, MCP server, or deployment stack.
There is no root workspace package manifest, Python project manifest, or
compose file.

- The dev container configures Ubuntu 24.04, Python 3.12, Node.js 22, Docker
  outside Docker, and GitHub CLI. Its setup conditionally installs dependencies
  with pnpm or uv if the corresponding root manifest exists; ports 3000, 8000,
  and 5678 are forwarded. These are development settings, not proof of running
  services.
- [packages/shared/package.json](../packages/shared/package.json) defines the
  private `@repo/shared-types` package. Its
  [types/index.ts](../packages/shared/types/index.ts) contains generic example
  types; the manifest points to `index.ts` at the package root, which is not
  present. There is no root workspace runner.
- The data-analysis skill includes an example Python pandas cleaning script
  and a metrics reference. It is a snippet, not a configured company pipeline.
- [uis/website](../uis/website/README.md) has a static landing page and a
  candidate form with local validation, using Tailwind CSS and a Python local
  server. The server defaults to loopback; `HOST=0.0.0.0` supports Codespaces
  port forwarding. Consent and full validation are blocked until an approved
  privacy policy exists; no applications or consent are submitted or stored.
- Nexova's **legacy business systems**, described in the briefing and context,
  are HubSpot, legacy Zendesk, an in-house ATS, Google Workspace, and
  spreadsheets. No repository integration with these systems is established.

## Directory responsibilities

| Location | Intended responsibility |
| --- | --- |
| [uis/](../uis/) | User interfaces; `website/` is the public site and `backoffice/` is the future internal application. |
| [services/](../services/) | Backend APIs, workers, and other company service logic. |
| [data/raw/](../data/raw/) | Unmodified source data, with origin and privacy documented. |
| [data/pipelines/](../data/pipelines/) | Ingestion, ETL/ELT, and transformations. |
| [data/process/](../data/process/) | Processed or intermediate data and pipeline artifacts. |
| [data/eval/](../data/eval/) | Evaluation datasets, metrics, and results. |
| [agents/](../agents/) | Company agents; `_template/` provides a starting structure and `tools/` is for reusable agent tools. |
| [skills/](../skills/) | Reusable agent instructions, resources, and scripts. |
| [mcps/](../mcps/) | MCP servers exposing tools and resources. |
| [workflows/](../workflows/) | Automations and cross-system orchestration. |
| [packages/](../packages/) | Versionable reusable code and shared libraries. |
| [shared/](../shared/) | Unbundled shared schemas, templates, and assets. |
| [docs/](../docs/) | Cross-cutting architecture, decisions, and conventions. |
| [infra/](../infra/) | Infrastructure and deployment configuration. |
| [scripts/](../scripts/) | Small reproducible development and maintenance scripts. |
| [internal/](../internal/) | Structured internal developer tools with their own dependencies and tests. |

Product code belongs in the existing monorepo: the public website under
`uis/website`, the internal application under `uis/backoffice`, and backend
APIs under `services/`. Create those application directories only when their
implementation is required and the relevant README instructions have been
reviewed; do not introduce a parallel application layout.

## Established conventions and constraints

- Keep each new app, service, agent, or pipeline in an appropriate subfolder
  with documentation. Read the relevant directory README before implementing.
- [CONTEXT.md](../CONTEXT.md) is the stated domain source of truth. It proposes
  English `snake_case` entity and field names, Spanish base user-facing text,
  optional English, explicit currency, UTC timestamps, and Madrid/New York
  business time zones. Its domain entities are a proposed model, not an
  implemented schema.
- Document agent goals, tools, memory sources, and tests; document workflows'
  triggers, inputs/outputs, credentials, steps, and error handling. Evaluation
  data should avoid sensitive information, using synthetic or anonymized data
  when needed.
- The root [`.gitignore`](../.gitignore) is empty. Do not rely on it to protect
  credentials, datasets, or generated files from being tracked.

## Privacy and safety requirements

Candidate CVs and employee records are personal data subject to GDPR and US
regulations. Minimize PII in logs and model inputs and record candidate consent.
Recruitment scores must include criterion-level explanations and supporting CV
evidence; protected attributes must not be scoring signals. Agents must not
reject candidates, send client shortlists, or apply discounts without human
approval. These requirements come from
[CONTEXT.md](../CONTEXT.md); implementation details remain to be designed.

## Proposals and unresolved architecture decisions

- The root README recommends a single centralized FastAPI company backend,
  organized by domain, with separate workers only when needed. The
  [services README](../services/README.md) instead describes a subfolder per
  specific service. How to reconcile these directions is **not confirmed**;
  FastAPI is a documented recommendation, not an installed API.
- The root README recommends a root `docker-compose.yml` for local
  orchestration, but it does not exist. Deployment infrastructure, database,
  AI provider, and integration choices are not established by implemented
  components.
- The proposed data model and future agents, pipelines, RAG systems, and
  workflows in the company documents are requirements or ideas, not existing
  implementations. Select architecture and integration details when the
  relevant milestone scope is confirmed.
