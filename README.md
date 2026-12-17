# cospi Official Skill Store

**English** | [简体中文](./README.zh-CN.md)

The official marketplace index for `cospi skill` (issue#59): the root [skills.json](./skills.json) is the index; each skill lives in one `skills/<name>/` subdirectory (**instruction files only — `SKILL.md` and friends, no scripts**: a skill is written to disk and used by the Agent per its instructions, never executed).

## Usage

```bash
cospi skill market                       # browse the catalog
cospi skill inspect weekly-report        # full SKILL.md + file list (pre-install review)
cospi skill install weekly-report        # whole-dir hash check, then skills/ + skills.lock.json
cospi skill update weekly-report         # overwrite only when newer; user-edited = conflict, refused
cospi skill remove weekly-report         # removes only lock-registered, unedited files
cospi skill source add corp https://…/skills.json   # self-hosted market (multi-source)
cospi create demo --template personal --skills weekly-report   # install at creation time
```

Custom pull surface: `COSPI_SKILLS_URL=<skills.json URL>` (local static server / mirror).

## Skill Catalog

| Skill | Version | Description |
| --- | --- | --- |
| `adr-writing` | 1.0.0 | ADR template: context/options/decision/impact/rollback, logged to cospi wiki |
| `bug-repro` | 1.0.0 | Minimal bug reproduction: shortest repro steps / failing assertion / regression test suggestion |
| `code-review` | 1.0.0 | Code review checklist |
| `daily-brief` | 1.0.0 | Morning brief & evening wrap-up: todos + recent tickets + archive digest, zero fabrication |
| `dep-upgrade` | 1.0.0 | Dependency upgrade: risk assessment / change list / test strategy / staged plan |
| `doc-writing` | 1.0.0 | Doc writing: one conclusion per screen, runnable examples |
| `fn-authoring` | 1.0.0 | Distill verified scripts into functions/: minimal allowHosts, timeout/artifact budget, secret red lines, deploy/invoke verification |
| `incident-triage` | 1.0.0 | Incident triage: cospi show timeline/ledger → --triage ticket → root cause/impact/stopgap/permanent fix |
| `magpie-mcp` | 1.0.0 | Guide for wiring MCP through magpie |
| `meeting-notes` | 1.0.0 | Meeting notes: decisions / action items / risks |
| `pr-description` | 1.0.0 | Generate PR/MR description from diff + acceptance: summary / verification / risk / rollback |
| `project-retro` | 1.0.0 | Project retrospective: timeline → root cause → improvements |
| `reading-digest` | 1.0.0 | Long-form digest: key points into note/wiki-ready summary cards |
| `release-checklist` | 1.0.0 | Pre-release checklist: type/tests/secret scan/dependency audit/stage-builtin --check/changelog/rollback |
| `spec-interview` | 1.0.0 | Structured questioning to converge vague requirements into a DESIGN spec: context/plan/acceptance/non-goals |
| `sql-review` | 1.0.0 | SQL migration review: safety / index hits / locking / rollback / idempotency |
| `weekly-report` | 1.0.0 | Compile the week's tickets and ledger into a weekly report |

> Source of truth is [skills.json](./skills.json); keep this table in sync when adding or updating a skill ([submission flow](./CONTRIBUTING.md#5-提交流程), step 5).

## Index Contract

`skills.json`: `skills[]` entries `{ name, version, description, path, sha256, category, author?, tags?, repo?, ref? }`.

- `sha256` = **deterministic whole-directory hash** (sort by relative path, hash `relPath + \0 + fileBytes + \0` in sequence); mismatch = install refused;
- `category` = **required**, one of the closed vocabulary `channels/automation/devtools/knowledge/runners/productivity` (issue#97); out-of-vocabulary or missing = install refused; the vocabulary's single source of truth is `packages/core/src/categories.ts` in the [cospi repo](https://github.com/cospi-agent/cospi) (`CATEGORY_IDS`), with `categories.json` here as its mirror — `tools/validate.mjs` reconciles them, drift = fail; changing the vocabulary is a metadata change that goes through the validation gates;
- `path` points into this repo (`skills/<name>`); `repo`/`ref` optional (default: inferred from the index URL's GitHub repo);
- four hard security gates (sensitive files / plaintext secrets / path traversal / atomic write), same standards as the cospi template surface — **never contains plaintext credentials**.

## Validation

```bash
node tools/validate.mjs   # index ↔ directory hash & security surface & category gate (zero deps, CI required)
```

To add a skill, open a PR: `SKILL.md` holds instructions and self-check lists only, front matter with `name`/`description`/`category` (`category` must match the `skills.json` entry and be in the closed vocabulary); regenerate the `sha256` in `skills.json` and keep `validate.mjs` green before merge.

## Contributing

**See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full guide** (in Chinese): skill directory layout, `SKILL.md` writing requirements (use case / inputs / steps / output format), security red lines (no `.env*`/private keys/`*.secret`, no inline secrets, no path traversal, no symlinks, no real intranet addresses; credentials only via `env:VAR`), copy-paste commands for the index and whole-directory sha256, the submission flow, and review criteria.

- New skill: open a [New Skill proposal](./.github/ISSUE_TEMPLATE/new-skill.yml) issue first to align scope, or send a PR directly if small and clear;
- Content errors / install problems: use the [Bug report](./.github/ISSUE_TEMPLATE/bug-report.yml) template;
- PRs follow the [PR template](./.github/PULL_REQUEST_TEMPLATE.md) checklist; review starts once CI is green.

### Skill submission example

Take `daily-note`, run these four steps from the repo root:

**① Create `skills/daily-note/SKILL.md`** (three front matter fields + the four body elements):

```markdown
---
name: daily-note
category: productivity
description: Compile scattered notes into a structured daily report (facts only, zero fabrication)
---

# Daily report

**Use case**: when the day's tickets/notes changed and need one report page; not for one-off Q&A.
**Inputs**: today's `cospi ls` ticket list, `cospi usage` ledger, manually supplied facts (mark gaps as "TBD").

1. Run `cospi ls` for ticket states, `cospi usage` for the day's usage;
2. Group as "done / in progress / plan for tomorrow"; write only what happened, never invent numbers;
3. Mark missing data explicitly as "TBD".
```

**② Compute the whole-directory sha256**: run the generator command from [CONTRIBUTING.md § Index & hash](./CONTRIBUTING.md#4-索引与哈希) with the directory argument set to `skills/daily-note`; put the output into the `skills.json` entry's `sha256`.

**③ Register in `skills.json`**: `{ name, version, description, path, sha256, category, author, tags }`.

**④ Validate and submit**:

```bash
node tools/validate.mjs   # must be all green
```

Sync the skill catalog table above, then open a PR with the [PR template](./.github/PULL_REQUEST_TEMPLATE.md) (full worked example in [CONTRIBUTING.md appendix](./CONTRIBUTING.md#附新建-skill-完整示例)).
