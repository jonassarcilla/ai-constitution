# GitHub Copilot adapter

Copy into `.github/copilot-instructions.md` (or merge with existing host instructions).

Path-specific HOW uses Copilot `applyTo` files (Cursor-glob analogue), sourced from [`applies-when.mdc`](../core/00-global/applies-when.mdc):

```bash
cp docs/defaults/copilot/copilot-instructions.md .github/copilot-instructions.md
mkdir -p .github/instructions
cp docs/defaults/copilot/instructions/*.md .github/instructions/
```
