---
order: 7
title: Making the GraphQL contract between front and back reliable
summary: "In a monorepo, GraphQL declarations had grown without a common framework, hand-written and duplicated across front-end and back-end. On my own initiative, I moved the whole GraphQL layer into a **shared package** whose types and hooks are generated from the schema, to make the exchanges more reliable and secure **without changing** how the existing system behaves."
kind: Professional work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, front + back
team: "Personal initiative within a team made up of a CTPO, a senior developer already on the project, a recently arrived mid-level developer and an external developer. Carried out on my own, approved by the CTPO."
duration: "About 10 h of background work during my quiet periods, spread over about two weeks"
stack: [React, TypeScript, GraphQL, Codegen, Monorepo]
problem: "Exchanges between the interface and the server were hand-written, copied in several places and sometimes inconsistent with one another. The whole had grown **without a common framework**."
decision: A shared GraphQL package, with types and hooks generated from the schema.
result: Types guaranteed end to end, queries that can be tested upfront thanks to the versioned schema, a **single source of truth** and a solid base for future work.
constraints:
  - "Work done during my quiet periods, without blocking the team's own tasks."
  - "Deliver without changing how the existing system behaves: an overhaul meant to improve and secure the exchanges, with **no visible regression**."
decisions:
  - choice: Isolate GraphQL in a shared package
    detail: Operations, the versioned schema and the Apollo client factory live in one package consumed by the monorepo's applications. The versioned schema also makes it possible to test queries upfront. Each step was **approved by the CTPO**, and the method documented for the team.
  - choice: Generate types and hooks from the schema
    detail: Automatic generation produces types and hooks consistent with the schema, reused as-is in the screens.
results:
  - { value: "276", label: "GraphQL operation files centralised in the package" }
  - { value: "~2,000", label: "lines of versioned schema, the source of truth for the generated types and hooks" }
  - { value: "3", label: "applications and libraries consuming the package" }
retro: "GraphQL was the existing stack and the priority was not to overhaul everything: I chose to give it a framework rather than replace it, to bring reliability **without a rewrite**."
related:
  - slug: monorepo-architecture
    note: "The upstream work: the package restructuring (utils, isolated dependencies) that the GraphQL isolation builds on."
  - slug: cicd-refonte
    note: "The logical next step: a healthier pipeline, made possible by packages with clear dependencies."
shot: GraphQL architecture before / after diagram
diagram: graphql-architecture
---
