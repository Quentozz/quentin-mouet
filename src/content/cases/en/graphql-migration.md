---
order: 1
title: Migrating an API to GraphQL without stopping delivery
summary: "[Two-sentence summary: context, stakes, outcome.]"
kind: Client work · Alf
period: 2024 — 2026
role: Software engineer, front + back
team: "[to fill in]"
duration: "[to fill in]"
stack: [React, TypeScript, GraphQL, Monorepo]
problem: A legacy codebase hard to evolve, with untyped data calls on the front-end.
decision: Incremental migration with typed hooks and a shared GraphQL package.
result: "[to fill in: a number or an observed effect]"
constraints:
  - No freeze on product delivery.
  - Front-end and back-end had to evolve together.
  - "[to fill in]"
decisions:
  - choice: Incremental migration, screen by screen
    detail: Each migrated screen ships independently.
    rejected: Full rewrite, too risky for the delivery pace.
  - choice: Typed hooks generated from the schema
    detail: End-to-end typing, from schema to component.
    rejected: Hand-written types, a source of drift.
  - choice: Shared GraphQL package in the monorepo
    detail: A single place for queries and types.
    rejected: "[to fill in]"
results:
  - { value: "[ ? ]", label: "metric 1 — to fill in" }
  - { value: "[ ? ]", label: "metric 2 — to fill in" }
  - { value: "[ ? ]", label: "metric 3 — to fill in" }
retro: "[What I would do differently. An honest lesson beats a perfect success story.]"
shot: before / after diagram — [to provide]
---
