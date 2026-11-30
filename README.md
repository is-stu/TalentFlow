# TalentFlow

Recruiting platform: ingests candidates and job openings through webhooks, processes them asynchronously, and offers an AI assistant to match them.

## Structure

| Path | What it is |
| --- | --- |
| `apps/api` | NestJS API (HTTP and webhooks) |
| `apps/worker` | Queue consumer (phase 1; rewritten in Go in phase 7) |
| `packages/shared` | Shared types and contracts |
| `packages/tsconfig` | Base TypeScript config |
| `docs/design` | Design docs, one per phase |

## Getting started

```bash
pnpm install
cp .env.example .env
pnpm infra:up      # Postgres, Redis, Floci (local AWS emulator)
pnpm build
pnpm dev:api       # http://localhost:3000/health
pnpm test
```
