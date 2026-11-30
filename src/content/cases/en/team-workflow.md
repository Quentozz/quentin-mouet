---
order: 10
title: My team workflow, from tickets to production
summary: "A simple workflow I set up or adopt in every team: tickets closed only once validated in production, short branches, **atomic commits**, **peer review**. The goal: a readable history, always-deliverable code, shared knowledge."
kind: Working practice
category: [pro, perso]
period: 2017–2026
role: Full-stack developer, R&D engineer, product engineer
team: "Introduced with my first team, then enriched over my assignments and adapted to each team's standards"
duration: "A constant practice, refined from one assignment to the next"
stack: [Git, GitHub, GitLab, Jira, CI/CD, Conventional Commits]
problem: "Without shared rules, commits turn into catch-alls, branches drag on, reviews are painful and unfinished code can block the others. The ticket no longer says where the work stands."
decision: "Precise ticket states, one branch per ticket, atomic commits kept as they are, a PR reviewed by a peer, and rules enforced by tools rather than goodwill."
result: "A readable workflow that I apply in every team, with more or fewer rules depending on the organisation. Every change is small, reviewed, **traceable to its ticket** and easy to isolate when something goes wrong."
constraints:
  - "Simple enough to be understood on reading, from juniors to seniors."
  - "The standards already in place in each company: I adapt to them and bring my practices."
  - "The shared branch and production always keep working."
decisions:
  - choice: "Tickets that only close once validated in production"
    detail: "A ticket is “in progress” during research, analysis and development, then “in review”, “in acceptance testing”, and “resolved” once tested and validated in production. If it is blocked, it goes to “blocked” or “invalid” with the cause and where the research stands, so anyone can pick it up."
  - choice: "One short branch per ticket, from the shared branch"
    detail: "A shared development branch is the central point; the main branch stays production, and every release carries a tag. My branch carries the ticket id (feat/PROJ-123-description) and I resync it with a rebase. A branch that lasts too long is a sign the ticket should be split."
  - choice: "Atomic commits, named to a standard"
    detail: "Each commit is functional, non-blocking and short, and does one thing. Its title says what it does, never a generic “fix”, with a Conventional Commits prefix (feat, fix, refactor…) that also lets the changelog be generated. The ticket id appears in the PR and the commits."
  - choice: "Keep the history: rebase, then merge without squash"
    detail: "I rebase, then merge keeping every commit: the history stays **a straight line** that tells the story. Every commit passes the checks, so a git bisect quickly finds the faulty commit. Once merged, the branch is deleted."
    rejected: "Squash merge: a shorter history, but a less precise git bisect and the story is lost. I follow it when it is the team's rule."
  - choice: "A peer review, after a first pass by AI"
    detail: "PRs are small, described (context, how to test) and first reviewed by AI to catch the obvious. A peer then signs off: review is also how **knowledge is shared** and approaches are challenged. Simple commits make it fast."
  - choice: "Rules enforced by the tools, not just written down"
    detail: "The minimum: a **mandatory CI** (tests, lint, build, format), protected branches with no direct push or force push, at least one approval, code owners per area, commit hooks. To adapt to each company."
related:
  - slug: cicd-refonte
    note: "The overhaul of a CI/CD pipeline, which automates the checks this workflow relies on."
  - slug: ia-workflow
    note: "How I fit AI into this workflow: first review, atomic commits and enforced rules."
retro: "This workflow is not dogma: I apply it with more or fewer rules depending on the organisation. Introduced with my first team, it grew over my assignments. A **clean history** and **small PRs** save the whole team far more time than they cost their author."
shot: diagram of a ticket's path, from branch to production
diagram: git-workflow
---
