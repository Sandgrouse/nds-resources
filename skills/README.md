# NDS Agent Skills

Installable skills that teach AI coding assistants how to build and audit compliant Nigerian Design System (NDS) interfaces.

## Available Skills

- **`nds-builder`** (`skills/nds-builder/`): Build Nigerian MDA websites using `@nigerian-design-system/react` or HTML, backed by all 38 official `@nigerian-design-system/component-spec` schemas.
- **`nds-auditor`** (`skills/nds-auditor/`): Audit live MDA URLs or legacy React/HTML codebases across 7 NDS compliance pillars, run `skills/nds-auditor/scripts/audit-nds.mjs`, and verify migrations with `@nigerian-design-system/a11y-tests`.

## Installation

### Claude Code
Copy or symlink the skill folders into your global or project skills directory:

```bash
mkdir -p ~/.claude/skills
ln -s "$(pwd)/skills/nds-builder" ~/.claude/skills/nds-builder
ln -s "$(pwd)/skills/nds-auditor" ~/.claude/skills/nds-auditor
```

### Antigravity
Copy or symlink into `~/.gemini/config/skills/`:

```bash
mkdir -p ~/.gemini/config/skills
ln -s "$(pwd)/skills/nds-builder" ~/.gemini/config/skills/nds-builder
ln -s "$(pwd)/skills/nds-auditor" ~/.gemini/config/skills/nds-auditor
```

### Cursor / Codex
Reference `skills/nds-builder/SKILL.md` and `skills/nds-auditor/SKILL.md` in your project `AGENTS.md` or `.cursor/rules/`, or load `llms.txt` / `llms-full.txt`.

## Regenerating Component References & `llms.txt`

When `@nigerian-design-system/component-spec` or `@nigerian-design-system/tokens` is updated:

```bash
pnpm skills:build
pnpm llms:build
```
