---
order: 9
title: A framework-free front end built on web standards
summary: "On a SaaS platform with no front-end framework, the choice was to master everything: very few dependencies, native browser standards and a carefully crafted design system. Pairing with a fellow front-end developer, I built Web Components, real-time updates over SSE and modern date handling, then removed jQuery over the course of the job."
kind: Client work · SaaS platform
category: [pro]
period: Sept 2021 — Aug 2024
role: R&D Engineer, front-end
team: "A back-end technical lead, another back-end developer, a UI/UX designer and two front-end developers, me included, working in pair with my senior colleague"
duration: "Throughout the job, continuously"
stack: [JavaScript (ES modules), Web Components, Shadow DOM, SSE, Temporal, SCSS]
problem: "A demanding SaaS platform (video meetings, analyses, reports) that had to stay reliable over time. Relying on many open-source libraries carries real risks: very large projects have been caught out by packages that were modified or withdrawn. The interface had to be rich and consistent on every browser and system, without that dependency."
decision: "Keep 100% mastery of the code: rely on the browser's native standards rather than a framework, with a carefully crafted atomic design system."
result: "A rich, consistent interface built on stable standards, with very few dependencies and pages validated by the W3C validator."
constraints:
  - A platform in production, receiving new features in parallel.
  - An identical interface on every browser and system, down to details like the scrollbar.
  - A two-person front-end team, so code had to be easy to share and review.
decisions:
  - choice: Master the code end to end
    detail: "The choice was already in place when I arrived, and I made it mine: very few dependencies, embedded in the repository at a fixed version, so as never to suffer from a modified or withdrawn library. Lighter, safer code that the team fully understands."
  - choice: "Native components: Web Components and Shadow DOM"
    detail: "Where a framework offers React- or Vue-style components, we used the browser's custom elements, with the Shadow DOM to isolate their styles: about twenty components (charts, audio, fields) built on two shared base classes. I notably built the credit-consumption widget, the company selector and a scrollbar that looks identical across browsers and systems, a trickier topic than it seems."
  - choice: Native form fields
    detail: "Input fields are custom elements associated with forms, the native equivalent of a framework's controlled fields: they validate and submit like any standard field."
  - choice: Real time and dates with recent standards
    detail: "Notifications arrive through Server-Sent Events, with per-channel subscriptions, rather than through a synchronisation library. Dates go through the Temporal API, via a polyfill, instead of a date library."
  - choice: Removing jQuery gradually
    detail: "Rather than a massive rewrite, jQuery was replaced step by step with native JavaScript (ES modules, Promises…) whenever a page evolved, until it was removed entirely."
  - choice: Validate the standards, not just display them
    detail: "Every page is validated without errors by the W3C validator, to make sure the HTML is compliant, with ESLint and stylelint for JavaScript and CSS quality."
  - choice: Staying the course rather than migrating to a framework
    detail: "A framework was considered, but late: once the standards were in place, it no longer brought anything decisive."
    rejected: "Rewriting the interface in a framework (React, Vue or Angular): long, and not worth it while new features kept being added in parallel."
results:
  - { value: "20", label: "reusable custom components (Web Components)" }
  - { value: "0", label: "front-end framework, and no more jQuery by the end of the job" }
  - { value: "100%", label: "of pages validated without errors by the W3C validator" }
retro: "This sober choice held up well: the interface stayed consistent as it evolved, without depending on framework trends. Working in pair with a senior colleague also raised the quality of the design system. I take away that mastering web standards makes a team independent and makes the code easier to take over."
related:
  - slug: backoffice-credits
    note: "The billing back-office was built on this design system, with its components and style."
shot: diagram of framework equivalents and the native standards used
diagram: web-standards
---
