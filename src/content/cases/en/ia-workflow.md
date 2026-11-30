---
order: 2
title: "Working with AI without losing control"
summary: "How I use Claude Code daily, from mockup to debrief, with **safeguards** that keep me **in control** of the code I ship. A method that evolves with what I observe."
kind: Working practice
category: [pro, perso]
period: "Ongoing"
role: Product engineer, daily Claude Code user
team: Solo, with AI assistance
duration: Ongoing
stack: [Claude Code, Claude Design, CLAUDE.md, graphify, Git]
problem: "Used without guardrails, AI quickly produces code you no longer master: poorly integrated, barely verified, hard to review."
decision: "A fixed cycle (mockup, reviewed plan, phases, tests, debrief), written and enforced rules, tools that save tokens and the AI kept away from git."
result: "AI speeds up execution while **I keep the decisions**, the review and the git history. Each project builds up knowledge: the AI records its errors so it finds its way better in the next session."
constraintsLabel: What I absolutely avoid
constraints:
  - "Coding from a vague idea."
  - "Having everything generated in one go."
  - "Only testing at the end."
  - "Starting a project without a dedicated CLAUDE.md."
  - "Trusting the AI on a subject I don't master: I check across several sessions, questioning its answers, and I also do my own research, without AI."
  - "Letting the AI push code."
  - "Leaving it room for interpretation: I frame what I ask precisely (security, existing code, alternatives)."
  - "Sending it secrets, personal data or confidential client code."
decisions:
  - choice: "Start from a mockup or a POC"
    detail: "I describe the project and the graphic idea with Claude Design to get a mockup, or a POC if I first want to test feasibility."
  - choice: "Plan, review, then implement in phases"
    detail: "In plan mode, I review and correct the plan. I then implement phase by phase, with atomic commits (see my team workflow) for a readable history."
  - choice: "Test at every phase, then take stock"
    detail: "The relevant tests run at every phase. At the end, I verify everything that was added and ask the AI what remains and whether everything follows the plans and documentation."
  - choice: "Review with fresh eyes"
    detail: "Before each commit, a review pass with separate instructions in a **fresh context**: the AI is less critical of its own work in the same conversation."
  - choice: "Frame the AI with CLAUDE.md files that learn"
    detail: "A global CLAUDE.md sets my rules (formatting, lint, git), and each project has its own. The AI notes the errors it runs into there to improve from one session to the next."
  - choice: "Enforce the rules, not just write them"
    detail: "A written rule relies on the AI obeying it. Critical rules, such as never pushing code, are enforced by **a permission and a hook**."
  - choice: "Set what never goes to the AI"
    detail: "Secrets, personal data and confidential client code are not sent to it; I work with **fictitious data** and access to sensitive files is blocked."
  - choice: "Use tooling, and orchestrate several agents"
    detail: "rtk reduces the tokens (the billed and limited units of text) consumed by commands; skills are reusable instructions that vary by project; graphify maps a large project to improve search. When necessary, one agent orchestrates sub-agents."
related:
  - slug: team-workflow
    note: "The team workflow these practices fit into: atomic commits, peer review, tool-enforced rules."
retro: "This practice is not set in stone: it evolves daily, with what I observe."
shot: diagram of the working cycle with AI — from mockup to debrief
diagram: ia-workflow
---
