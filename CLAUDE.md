# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

There is no application code, package manifest, or build, lint or test tooling. The tracked project content is `README.md` and two GitHub Actions workflows in `.github/workflows/`. The main branch is `master`.

`README.md` presents this as the Packt code repository for *Agentic Coding with Claude Code, First Edition* by Eden Marco. It is mostly HTML and describes the book. It mentions a Next.js project (HookHub) used in the book's examples, but that project is not in this repository.

## GitHub Actions

Both workflows run `anthropics/claude-code-action@v1`, authenticate with the `CLAUDE_CODE_OAUTH_TOKEN` repository secret, and use a shallow checkout (`fetch-depth: 1`).

- `claude.yml` is the on-demand assistant. It runs when `@claude` appears in an issue comment, a PR review comment, a submitted PR review, or the title or body of an issue that is opened or assigned. It has no `prompt` input, so the triggering mention supplies the instructions. `actions: read` lets it read CI results.
- `claude-code-review.yml` is the automatic review. It runs when a PR is opened, updated, reopened or marked ready for review. It loads the `code-review` plugin from the `anthropics/claude-code` marketplace and runs it with `--comment`. `claude_args` allows the inline PR comment tool.

The `GITHUB_TOKEN` permissions declared in both workflows are read-only for contents, pull requests and issues. Both also grant `id-token: write`.
