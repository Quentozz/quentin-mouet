---
order: 3
title: Reworking CI/CD for real continuous delivery
summary: "The deployment pipeline took about 20 minutes, far too long for continuous delivery. I documented the existing setup, then proposed and applied a new structure that **halves that time** without changing anything for customers."
kind: Professional work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, cross-cutting role
team: "Personal initiative within a team made up of a CTPO, a senior developer already on the project, a recently arrived mid-level developer and an external developer. Carried out on my own, approved by the CTPO."
duration: A few hours during my quiet periods, spread over a week
stack: [CI/CD, GitHub Actions, Docker, pnpm]
problem: A single sequential workflow, around **20 minutes** of CI/CD, too long to ship continuously.
decision: A pipeline restructured into parallel stages, with shared packages built only once.
result: CI/CD time **halved** in the first phase, with no visible change for customers.
constraints:
  - "No change on the customer side: deployment had to stay identical from their point of view."
  - A monorepo whose internal packages depend on each other and must be built in the right order.
decisions:
  - choice: Document before rewriting
    detail: I first studied everything the existing CI did and wrote it down. The reworked proposal was then reviewed and approved by the CTPO before being applied.
  - choice: Isolate dependencies before touching the pipeline
    detail: "Packages were not shared: each build rebuilt them on its own. So I put the dependencies between packages back in order, which made a clean CI/CD ordering possible (see the two linked cases: the monorepo architecture and the GraphQL isolation)."
  - choice: Rethink the pipeline instead of patching it
    detail: A single job did everything, step after step. I split it into a preparation stage that builds the shared packages once and passes them on as artifacts, builds that **run in parallel** (Docker images, customer-facing SaaS software, Outlook plugin), then the deployment.
results:
  - { value: "÷2", label: "CI/CD time, from ~20 min to ~10 min on average" }
retro: "I also proposed a second phase, not yet carried out at that point, to keep moving through gradual, measured improvements: computing a **fingerprint of each build** and comparing the differences before rebuilding and redeploying, so only what changed is redone. The first phase already halved the time."
related:
  - slug: monorepo-architecture
    note: "Upstream: the repackaging (utils, isolated dependencies) that made the ordering possible."
  - slug: graphql-migration
    note: "Isolating GraphQL in a dedicated package, another condition for an ordered pipeline."
shot: before / after pipeline diagram
diagram: pipeline
---
