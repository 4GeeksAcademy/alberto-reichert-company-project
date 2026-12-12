---
name: "security-always"
description: "Never hardcode secrets, credentials, API keys, tokens, or connection strings. Use environment variables exclusively."
applicationType: "always"
globs: []
alwaysExecute: true
---

# security-always

## Objective

Prevent secrets from being committed to the repository.

## Rules

1. **Never write secrets in source files.** No hardcoded API keys, database passwords, tokens, or connection strings.
2. **Use environment variables only.** All secrets must be referenced via `os.environ` (Python) or `process.env` (Node.js) or the equivalent.
3. **Check `.gitignore` before committing.** Confirm that `.env*`, `*.secret.*`, and credential-like filenames are listed.
4. **Review diffs before commit.** If a diff contains anything that looks like a credential, stop and fix it.
5. **Use a `.env.example` file.** If the project needs environment variables, commit a template without real values.

## Non-compliance

If this rule is violated, stop the commit and notify the developer immediately. Do not proceed until the secret is removed and rotated.