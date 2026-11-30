---
order: 1
title: Putting a monorepo's architecture back in order
summary: "A monorepo shaped by successive developers, with no documentation and no overall logic. On my own initiative, I proposed an organisation in reusable layers, pooled what was declared several times, and laid the groundwork for the GraphQL and CI/CD work that followed."
hook: "Users sometimes saw the interface in the wrong language, and nobody knew why. By putting the code back in order, I found the cause."
kind: Professional work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, cross-cutting role
team: "Personal initiative within a team made up of a CTPO, a senior developer already on the project, a recently arrived mid-level developer and an external developer. Carried out on my own, approved by the CTPO."
duration: "Gradually, over successive iterations during my quiet periods"
stack: [Monorepo, TypeScript, Atomic design, i18n, Architecture]
problem: "Several libraries had grown in parallel before I arrived. The same building blocks (translations, constants, utilities) were **copied** from one package to another and had drifted apart. Nothing was documented."
decision: "An organisation in nestable layers (atomic components, functional components, then application-specific features), a shared base for everything that was duplicated, and a documented method so the team could take over."
result: "A readable base, with **a single source** per topic and a structure the team can extend. It made the GraphQL migration possible, then a healthier and faster CI/CD."
constraints:
  - A product in production, to evolve with no visible change for customers.
  - Work done during my quiet periods, in iterations, without blocking the team's own tasks.
  - A team that had to be able to take over the new organisation without depending on me.
decisions:
  - choice: Map before moving
    detail: "I first listed what existed in several places across the packages and where the copies had drifted. For example, the function that picks the value to display for a language existed in **two versions with different behaviour**, on the API side and on the interface side."
  - choice: Reusable, nestable layers
    detail: "I proposed a component library organised by atomic design: atomic components that serve more functional components, which are themselves used in features holding the application's specific logic. One clear rule: **no network call** in the UI library, so it stays reusable and independent of business logic."
  - choice: "Hand over: examples, documentation, approval"
    detail: "I did not put everything in place myself. I laid the start of the stack, with atomic components and functional components built on them, as first concrete examples to follow. I documented the new organisation and how to use it, and walked the developers through it so habits change for good, with each step approved by the CTPO."
  - choice: A shared base as the single source
    detail: "Constants, utility functions, hooks, translations and types were pooled in a shared package used by six packages of the monorepo. A value is now fixed in **only one place**, and every package has clear dependencies, which later made it possible to isolate GraphQL, then order the CI/CD."
results:
  - { value: "6", label: "packages consuming the shared base" }
  - { value: "1", label: "bug fixed: the interface sometimes appeared in the wrong language because some components carried their own language instance; a shared instance solved it" }
retro: "This was the least visible of the three pieces of work, but it is the one that made the other two possible: you cannot isolate GraphQL or order a pipeline when each package carries its own copies. What it taught me: **start with structure** before optimising, and hand over a way of working rather than doing everything yourself."
related:
  - slug: graphql-migration
    note: "Once dependencies were isolated, the GraphQL layer, declared all over the place, could be grouped in its own package."
  - slug: cicd-refonte
    note: "Packages with clear dependencies made it possible to order, then parallelise, the CI/CD."
shot: layered organisation before / after diagram
diagram: monorepo-layers
---
