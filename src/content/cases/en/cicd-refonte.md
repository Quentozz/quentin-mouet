---
order: 2
title: Reworking CI/CD for real continuous delivery
summary: "The deployment pipeline took about 20 minutes, far too long for continuous delivery. I documented the existing setup, then proposed and applied a new structure that cut the time from about 20 to about 10 minutes without changing anything for customers."
kind: Client work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, cross-cutting role
team: "Personal initiative during quiet periods, proposal reviewed and approved by the CTPO"
duration: A few hours spread over a week
stack: [CI/CD, GitHub Actions, Docker, pnpm]
problem: A single sequential workflow, around 20 minutes of CI/CD, too long to ship continuously. A codebase too permissive and not clean enough to welcome new junior developers and last over time.
decision: A pipeline restructured into parallel stages, with shared packages built only once.
result: CI/CD time halved in the first phase, with no visible change for customers.
constraints:
  - "No change on the customer side: deployment had to stay identical from their point of view."
  - A monorepo whose internal packages depend on each other and must be built in the right order.
decisions:
  - choice: Document before rewriting
    detail: I first studied everything the existing CI did and wrote it down. The proposal was then reworked, then reviewed and approved by the CTPO before the changes were applied.
  - choice: Isolate dependencies before touching the pipeline
    detail: "Packages were not shared: each build rebuilt them on its own. I isolated GraphQL, which was scattered across the monorepo, and reworked the architecture of the utilities and shared packages so each had clear dependencies. That is what made a clean CI/CD ordering possible."
  - choice: Rethink the pipeline instead of patching it
    detail: A single job did everything, step after step (Docker images, build of the customer-facing SaaS software, Outlook plugin, deployment). I split it into a preparation stage that builds the shared packages once and passes them on as artifacts, builds that run in parallel (Docker images, customer-facing SaaS software, Outlook plugin), then the deployment.
results:
  - { value: "÷2", label: "CI/CD time, from ~20 min to ~10 min on average" }
  - { value: "0", label: "visible change for customers" }
  - { value: "3", label: "parallel builds (Docker images, SaaS software, Outlook plugin)" }
retro: "I had proposed a second phase, not yet carried out at that point so we could move through gradual, measured improvements: hashing the different builds and comparing the differences before rebuilding and redeploying, so only what changed is redone. The first phase already halved the time."
related:
  - slug: monorepo-architecture
    note: "Upstream: the repackaging (utils, isolated dependencies) that made the ordering possible."
  - slug: graphql-migration
    note: "Isolating GraphQL in a dedicated package, another condition for an ordered pipeline."
shot: before / after pipeline diagram
diagram: pipeline
---
