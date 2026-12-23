---
title: "The Drop"
summary: "Full-stack event discovery app (React, Express, PostgreSQL) deployed on AWS with CDK, with a weighted deduplication pipeline and 4,000+ tests including real-database concurrency checks."
tags: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL", "Drizzle ORM", "Vitest", "Playwright", "AWS CDK"]
github: "https://github.com/henhen0505/the-drop"
status: "Deployed on AWS, no live event feed yet"
period: "September 2026 – Present"
domains: ["Web", "Backend"]
order: 0.8
---

## What it does

An event discovery app for EDM and rave events. Sources spell the same venue, artist and
title differently, so the core problem is deduplication: merging listings into one per
real-world event without merging two distinct events.

It runs on AWS, deployed with CDK: CloudFront in front of an Elastic Beanstalk API and an RDS
PostgreSQL database (**28** tables), with EventBridge and SQS for background jobs. There is no
live event feed yet. The Ticketmaster client is written but waiting on an API key, so the
deployed site has no events.

## Deduplication pipeline

Events pass through four stages:

1. **Text normalization** -- strips filler phrases, normalizes casing.
2. **Candidate finding** -- narrows to events within +/-1 day, same city, before any scoring.
3. **Weighted composite scoring** -- venue match (0.30), date match (0.25), artist overlap via
   Jaccard similarity (0.25), title similarity via trigram matching (0.20).
4. **Three-band decision routing** -- AUTO_MERGE (>=0.85), REVIEW (0.55--0.84), NO_MATCH
   (<0.55).

An **external-ID fast path** skips scoring entirely for known-event re-syncs (O(1) lookup).

A **same-venue-adjacent-date guard** forces events at the same venue on consecutive nights
(e.g. a Friday/Saturday residency) to REVIEW regardless of score, to prevent merging two
distinct nights.

Auto-merge is implemented but **disabled** in production. Everything scoring >=0.55 goes to an
admin review queue instead, and stays that way until false-merge rates are measured on real
event data. Field-level merge rules use source priority (Admin > Ticketmaster > Community)
with per-field provenance tracking in JSONB columns.

## Auth and concurrency

Custom JWT authentication: httpOnly/Secure/SameSite=Strict refresh cookies, in-memory access
tokens (never localStorage), CSRF tokens, bcrypt-12.

The interesting parts are the races, each tested against a real PostgreSQL instance:

- **Login throttling.** Per-account exponential backoff. Each attempt is claimed atomically in
  PostgreSQL before bcrypt runs, so exactly **6** of **50** parallel attempts get through.
- **Refresh-token rotation.** A single conditional SQL update under a per-user advisory lock,
  so only one of two concurrent refreshes succeeds.
- **Migrations on boot.** Applied under an advisory lock with lock and statement timeouts, so
  two instances starting at once apply each migration exactly once.

## Stack

Turborepo + npm workspaces monorepo. Backend: Node.js/Express/TypeScript, Drizzle ORM,
PostgreSQL 16 (tsvector/ts_rank full-text search, pg_trgm trigram similarity, advisory locks).
Frontend: React/Vite/TypeScript, react-router-dom v6, @tanstack/react-query v5. Infra: AWS CDK
(VPC, RDS, Elastic Beanstalk, S3+CloudFront, EventBridge+SQS).

## Tests

**4,000+** tests, all passing in GitHub Actions:

| Suite | Tests |
|---|---|
| API (Vitest unit + Supertest integration) | 2,748 |
| Web (Vitest) | 787 |
| Real PostgreSQL concurrency | 368 |
| CDK infrastructure | 169 |
| Playwright browser | 48 (+1 skipped) |

## Limitations

- No users or traffic yet, and no live event feed.
- Dedup accuracy has never been measured on real data, which is why auto-merge is off.
- The deploy runs from my machine. The automated deploy workflow exists but has not run.
