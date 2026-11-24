---
order: 0
title: Putting a monorepo's architecture back in order
summary: "A monorepo built up over successive developers' passes, with no documentation and no overall logic. Nobody was looking after it: on my own initiative, I proposed a philosophy of reusable layers, pooled what was declared several times, and laid the groundwork for the GraphQL and CI/CD work that followed."
kind: Client work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, cross-cutting role
team: "1 CTPO, 1 senior developer already on the project, 1 recently arrived mid-level developer, 1 external developer, and me in a cross-cutting role. Approved by the CTPO"
duration: "Gradually, over successive iterations in my spare time"
stack: [Monorepo, TypeScript, Atomic design, i18n, Architecture]
problem: "The project had already evolved a lot before I arrived: a component library in TypeScript, another in JavaScript, a library of views, one of data models, and an application that still carried its own components. The same building blocks (translations, constants, hooks, utility functions) were copied from one package to another and had drifted apart. Nothing was documented and nobody mastered the whole: each developer had left their own mark."
decision: "An organisation in nestable layers (atomic components, functional components, then application-specific features), a shared base for everything that was duplicated, and a documented method so the team could take over."
result: "A readable base, with a single source per topic and a structure the team can extend. It made the GraphQL migration possible, then a healthier and faster CI/CD."
constraints:
  - A product in production, to evolve with no visible change for customers.
  - Work done during my quiet periods, in iterations, without blocking the team's own tasks.
  - A team that had to be able to take over the new organisation without depending on me.
decisions:
  - choice: Map before moving
    detail: "I first listed what existed in several places across the packages and where the copies had drifted. For example, the function that picks the value to display for a language existed in two versions with different behaviour, on the API side and on the interface side."
  - choice: Reusable, nestable layers
    detail: "I proposed a component library organised by atomic design: atomic components that serve more functional components, which are themselves used in features holding the application's specific logic. One clear rule: no network call in the graphic library, so it stays reusable and decoupled from the business."
  - choice: Show by example, then let the team take over
    detail: "I did not put everything in place myself. I laid the start of the stack, with atomic components and functional components built on them, as first concrete examples to follow. With the documentation and my explanations, each developer could then take a part."
    rejected: Putting everything in place myself, rather than letting the team make the structure their own.
  - choice: A shared base as the single source
    detail: "Constants, utility functions, hooks, translations and types were pooled in a shared package used by six packages of the monorepo. A value is now fixed in only one place, and every package has clear dependencies, which later made it possible to isolate GraphQL, then order the CI/CD."
  - choice: Get it approved, documented and explained
    detail: "Each step was approved by the CTPO. I documented the new organisation and how to use it, and walked the developers through it so habits change for good."
results:
  - { value: "6", label: "packages consuming the shared base" }
  - { value: "1", label: "single source for shared constants, hooks, functions, translations and types" }
  - { value: "3", label: "linked workstreams: architecture, GraphQL, CI/CD" }
retro: "While tracing the duplicates, I found the cause of a bug the PM could not explain. Users regularly reported pieces of the interface in a language other than their own, with no way to reproduce it. Some components carried their own language instance. By redefining translation as a single shared instance, there were no longer two instances living independently: I fixed the problem myself along the way.\n\nThis was the least visible of the three pieces of work, but it is the one that made the other two possible: you cannot isolate GraphQL or order a pipeline when each package carries its own copies. I take away the value of starting with structure before optimising, and of handing over a way of working rather than doing everything yourself."
related:
  - slug: graphql-migration
    note: "Once dependencies were isolated, the GraphQL layer, declared all over the place, could be grouped in its own package."
  - slug: cicd-refonte
    note: "Packages with clear dependencies made it possible to order, then parallelise, the CI/CD."
shot: layered organisation before / after diagram
diagram: monorepo-layers
---
