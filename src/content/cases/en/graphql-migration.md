---
order: 1
title: Making a monorepo's GraphQL front/back contract reliable
summary: "In a monorepo, GraphQL declarations were hand-written and duplicated across front-end and back-end, with no consistency. Nobody was looking after it: on my own initiative, I moved the whole GraphQL layer into a shared package whose types and hooks are generated from the schema."
kind: Client work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, front + back
team: "1 CTPO, 1 senior developer already on the project, 1 recently arrived mid-level developer, 1 external developer, and me in a cross-cutting role. Approved by the CTPO"
duration: "About 10 h of background work, spread over about two weeks"
stack: [React, TypeScript, GraphQL, Codegen, Monorepo]
problem: "Hand-written GraphQL declarations duplicated across several files, model fields that were never populated, and API routes relying on inconsistent schemas. It had grown over successive developers' passes: nobody mastered it as a whole or looked after it."
decision: A shared GraphQL package, with types and hooks generated from the schema.
result: Fewer typing bugs, data returned to the client better controlled and better secured, and a framed base for future work.
constraints:
  - "Part of the back-end, built with another technology by an external developer, returned loosely typed information through GraphQL: the new setup had to coexist with that legacy."
  - "Work done during my quiet periods, without blocking the team's own tasks."
  - "An inherited GraphQL stack to keep: replacing everything was not the priority."
decisions:
  - choice: Isolate GraphQL in a shared package
    detail: Operations, the versioned schema and the Apollo client factory live in one package consumed by the monorepo's applications. The versioned schema also makes it possible to test queries upfront.
  - choice: Generate types and hooks from the schema
    detail: Automatic generation produces end-to-end typed types and hooks, reused as-is in the screens.
  - choice: Get it approved, documented and explained
    detail: "Each step was approved by the CTPO. I then documented the new way of working and walked the developers through it, so the framework would be adopted rather than endured."
results:
  - { value: "~10 h", label: "of analysis, setup, verification and optimisation" }
  - { value: "276", label: "GraphQL operation files centralised in the package" }
  - { value: "~2,000", label: "lines of versioned schema driving the generation" }
  - { value: "3", label: "applications and libraries consuming the package" }
retro: "I might not have chosen GraphQL: it was not necessarily the best fit for this project and its history. But it was the existing stack and replacing everything was not the priority, so I framed what was there instead of replacing it."
related:
  - slug: monorepo-architecture
    note: "The upstream work: the package restructuring (utils, isolated dependencies) that the GraphQL isolation builds on."
  - slug: cicd-refonte
    note: "The logical next step: a healthier pipeline, made possible by packages with clear dependencies."
shot: GraphQL architecture before / after diagram
diagram: graphql-architecture
---
