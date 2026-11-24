---
order: 6
title: "Working with AI without losing control"
summary: "How I use Claude Code daily, from mockup to final debrief, with safeguards that keep me in control of the code I ship. A method that evolves with what I observe."
kind: Working practice
category: [pro, perso]
period: "Ongoing"
role: Product engineer, daily Claude Code user
team: Solo (work and personal projects)
duration: Ongoing
stack: [Claude Code, Claude Design, CLAUDE.md, graphify, Git]
problem: "Used without a framework, AI quickly produces code you no longer master: poorly integrated with existing code, barely verified, hard to review."
decision: A fixed cycle of mockup, reviewed plan, phased implementation, tests and debrief, with written rules, tools that save tokens and the AI kept away from git.
result: "A workflow where AI speeds up execution while I keep the decisions, the review and the git history. Each project builds up knowledge: the AI records the errors it meets so it finds its way better in the next session."
constraintsLabel: What I absolutely avoid
constraints:
  - Coding from a vague idea.
  - Having everything generated in one go.
  - Only testing at the end.
  - Starting a project without a dedicated CLAUDE.md.
  - "Trusting the AI on a subject I don't master. For a technical challenge, I check several times, in different sessions, by questioning its answers and asking it to go deeper to put them to the test. For something I don't know, I also do my own research, without AI, to verify it is true."
  - Letting the AI push code (no push by the AI).
  - "Leaving it room for interpretation: I frame what I ask as tightly as possible, with a precise brief that takes security, integration with existing code and alternatives into account."
  - "Sending it secrets, personal data or confidential client code."
decisions:
  - choice: Start from a mockup or a POC
    detail: I describe the project and the graphic idea in detail with Claude Design, to get a mockup, or a POC if I first want to test feasibility before deeper development.
  - choice: Plan, review, then implement in phases
    detail: In plan mode, I describe the project in detail, review the proposed plan and change it if needed. I then implement phase by phase, checking each step and making atomic commits (functional, non-blocking, short) for a readable history and PRs that are easy to review.
  - choice: Test at every phase, then take stock
    detail: The relevant tests run at every phase. At the end, I run a verification phase over everything that was added, then ask the AI for feedback on what was done, what remains and whether everything follows the project's plans and documentation.
  - choice: Review with fresh eyes
    detail: Before each commit, I run a review pass with separate instructions, in a fresh context. The AI is less critical when it reviews its own work in the same conversation.
  - choice: Frame the AI with CLAUDE.md files that learn
    detail: A global CLAUDE.md sets my rules (formatting, lint, git) and each project has its own with the knowledge specific to it. I also have the AI note the errors it runs into in the project, so it improves from one session to the next.
  - choice: Enforce the rules, not just write them
    detail: A rule written in a CLAUDE.md relies on the AI obeying it. For critical rules, such as never pushing code, I have them enforced by a permission and a hook in the global configuration.
  - choice: Set what never goes to the AI
    detail: Secrets, personal data and confidential client code are not sent to it. I work with fictitious data when something needs illustrating, and access to sensitive files is blocked by the configuration.
  - choice: Use tooling, and orchestrate several agents
    detail: I use rtk to reduce the tokens consumed by commands, skills depending on the project, and graphify to map a large project and improve search. When it is relevant and necessary, I launch sub-agents, keeping one agent that orchestrates the others.
retro: |-
  This practice is not exhaustive and not set in stone: it evolves daily, with what I observe.

  I always give the AI a clear brief that takes security, integration with existing code, possible improvements and alternatives into account.
shot: diagram of the working cycle with AI — from mockup to debrief
diagram: ia-workflow
---
