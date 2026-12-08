# NDS Agent Skills

Installable skills that teach AI coding assistants how to build compliant Nigerian Design System (NDS) interfaces.

## Available Skills

- **`nds-builder`** (`skills/nds-builder/`): Build Nigerian MDA websites using `@nigerian-design-system/react` or HTML, backed by all 38 official `@nigerian-design-system/component-spec` schemas.

## Installation

### Claude Code
Copy or symlink `skills/nds-builder` into your global or project skills directory:

```bash
mkdir -p ~/.claude/skills
ln -s "$(pwd)/skills/nds-builder" ~/.claude/skills/nds-builder
```

### Antigravity
Copy or symlink into `~/.gemini/config/skills/`:

```bash
mkdir -p ~/.gemini/config/skills
ln -s "$(pwd)/skills/nds-builder" ~/.gemini/config/skills/nds-builder
```

### Cursor / Codex
Reference `skills/nds-builder/SKILL.md` in your project `AGENTS.md` or `.cursor/rules/` so your agent reads it before creating or editing UI components.

## Regenerating Component References

When `@nigerian-design-system/component-spec` is updated:

```bash
pnpm skills:build
```
