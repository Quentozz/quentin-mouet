---
order: 10
title: My team workflow, from tickets to production
summary: "A simple workflow I set up or adopt in every team: tickets that only close once validated in production, short branches, atomic commits and a peer review. It aims for a readable history, always-deliverable code and shared knowledge."
kind: Working practice
category: [pro, perso]
period: 2017 — 2026
role: Full-stack developer, R&D engineer, product engineer
team: "Set up with a first team, then enriched over my assignments and adapted to each team's standards"
duration: "A constant practice, refined from one assignment to the next"
stack: [Git, GitHub, GitLab, Jira, CI/CD, Conventional Commits]
problem: "When several developers work on the same repositories without shared rules, commits turn into catch-alls, branches live too long, reviews are painful and unfinished code can block the others. The ticket no longer says where the work really stands."
decision: "A short, tooled workflow: precise ticket states, one branch per ticket, atomic commits kept as they are, a pull request reviewed by a peer, and rules enforced by tools rather than goodwill."
result: "A readable workflow that I apply in every team, with more or fewer rules depending on the organisation. Every change is small, reviewed, traceable to its ticket and easy to isolate when something goes wrong."
constraints:
  - "A workflow simple enough to be understood on reading and applied by the whole team, from juniors to seniors."
  - "The standards already in place in each company: I adapt to them and bring my practices instead of rewriting everything."
  - "The shared branch and production must always keep working."
decisions:
  - choice: "Tickets that only close once validated in production"
    detail: "A ticket is “in progress” as long as there is research, analysis or development, then “in review”, “in staging” and finally “resolved” once pushed to production, tested and validated there. If it is started then blocked (dependency, unexplained bug), it goes to “blocked” or “invalid” with the cause and where the research stands, so anyone can pick it up."
  - choice: "One short branch per ticket, from the shared branch"
    detail: "A shared development branch is the central point, for example for a staging version; the main branch stays production, and every release carries a version tag. My branch carries the ticket id (feat/PROJ-123-short-description) and I resync it often with a rebase. If a branch lasts too long, the ticket should be split."
  - choice: "Atomic commits, named with a standard"
    detail: "Each commit is functional, short and does one thing, so it is easy to review and understand. Its title says what it does, never a generic “fix” or “update”, with a type prefix (Conventional Commits: feat, fix, refactor, docs…) that also lets the changelog be generated. The ticket id appears in the PR title and in the commits, to find the context."
  - choice: "Keep the history: rebase, then merge without squash"
    detail: "I rebase the branch onto the target, then merge keeping every commit: the history stays a straight line that tells the story. Every commit passes the checks (lint, format, build), so a git bisect works and finds the faulty commit in a few steps. Once merged, the branch is deleted, online and locally."
    rejected: "Squash merge, which flattens the branch into one commit: the history is shorter, but git bisect becomes much less precise and the story is lost. I follow it when it is the team's rule, without preferring it."
  - choice: "A peer review, after a first pass by AI"
    detail: "PRs are small, described (context, how to test) and first reviewed by AI to catch obvious problems. A peer then signs off, because review is also how knowledge is shared, results are checked and approaches are challenged: several ways of doing things are possible, and discussing them helps everyone grow. Simple commits make that review fast."
  - choice: "Rules enforced by the tools, not just written down"
    detail: "The minimum: a mandatory CI (tests, lint, build, format), protected branches (no direct push, no force push), at least one approval, code owners per area and commit hooks. To adapt to each company, but this is what makes good practices real. When rolling back, the call depends on the situation: a revert if nothing was pushed since, otherwise restart from the last tag and replay the useful PRs."
related:
  - slug: cicd-refonte
    note: "The overhaul of a CI/CD pipeline, which automates the checks this workflow relies on."
  - slug: ia-workflow
    note: "How I fit AI into this workflow: first review, atomic commits and enforced rules."
retro: "This workflow is not dogma: I apply it with more or fewer rules depending on the organisation, and adapt to the standards already in place. Set up with a first team, it grew over my assignments, notably with the commit standard and protected-branch tooling. What I take from it: a clean history and small PRs save the whole team far more time than they cost their author."
shot: diagram of a ticket's path, from branch to production
diagram: git-workflow
---
