# Copilot instructions for 8726cryptohawksweb

## 1) Repository snapshot
- Current repository contains only `README.md` at the root. There are no source directories, build scripts, test files, or config files under the initial commit state.
- No `.github` or existing agent instruction files were found before this update.

## 2) Goal for AI coding agents
- Prioritize establishing a real project structure (frontend/backend/etc.) before adding business logic.
- If asked to implement features, first add a `src/` folder and a minimal README section describing the app purpose.
- Confirm with maintainers what framework/language they intended (React, Next.js, Express, etc.), because this repo currently has no dependencies.

## 3) Local workflow (discoverable from current state)
- There is no plan files (`package.json`, `Makefile`, `Dockerfile`), so do not assume build commands.
- Use these safe checks before coding:
  - `ls` to detect framework (e.g., `src/`, `app/`)
  - `find . -maxdepth 2 -name "package.json"` or similar
  - if missing, scaffold with explicit next-step instructions for reviewer acceptance.

## 4) Project-specific patterns
- No existing code patterns to follow yet. Keep architecture simple and explicit so reviewers can easily validate:
  - include top-level `README` updates with component/service relationship
  - prefer small, decoupled modules in `src/`

## 5) Integration and proof points
- When adding external dependencies, include `package.json` and commit the lockfile.
- Document any external API keys or credentials as placeholders in `.env.example`.

## 6) Communication
- For unclear requirements, ask to confirm expected stack and the user story (UI vs API vs infra).
- When making assumptions, add a `TODO` comment referencing this instruction file and require explicit approval.

> Note: this instruction file is based on current minimal sources; update it when actual code appears (e.g., new frontend/backend skeleton).