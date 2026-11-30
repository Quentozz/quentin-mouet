---
order: 0
title: Making billing self-service with a credits back-office
summary: "The executive assistant tracked credit usage in a spreadsheet and asked support for an export every month. I defined the need with her, then built a back-office on the application's design system: **from the second month**, she handled billing on her own."
hook: "A spreadsheet, a monthly export, support on call: replaced by a single tool."
kind: Professional work · internal tool
category: [pro]
period: Sept 2021 — Aug 2024
role: R&D Engineer, interface
team: "Personal initiative, approved by my manager and the CEO. Designed with the executive assistant, the server side being handled by the back-end technical lead"
duration: "Under a month for the interface, in my spare time"
stack: [JavaScript, Jinja, SCSS, Design system, Access control]
problem: "The executive assistant tracked credit usage (video-meeting analyses, more than 50 customer companies) in a **hand-maintained spreadsheet**. Every month she asked support for an export; one-off requests had no process, and without support she was stuck."
decision: "A dedicated back-office, reserved for internal administration and built on the application's design system."
result: "From the second month, the executive assistant handled billing **fully on her own**, with no spreadsheet and no request to support."
constraints:
  - "A tool that touches billing: access reserved for internal administration."
  - Work done in my spare time, without delaying the team's priorities.
  - A server side owned by the back-end technical lead, in line with each person's responsibilities.
decisions:
  - choice: Start from the user's real need
    detail: "Before drawing anything, I defined the **specifications with the assistant** to understand what she truly needed to become independent: no more spreadsheet to keep up to date, no more monthly export, no more direct database access."
  - choice: A secure tool reserved for administration
    detail: "Viewing and management go through an interface protected by an **internal administration role**, so nobody has to connect to the database. The back-office covers customer companies, their plans (period, credit price, initial credits), invoiced purchases and subscriptions."
  - choice: The same design system as the application
    detail: "After the application's graphic overhaul, I built the interface with its components and style, for an immediate grasp and consistency with the rest of the product."
  - choice: Deliver fast, then close the loop with user feedback
    detail: "In the first month, the assistant tested the tool and gave feedback in a review. It only concerned the server side, handled for the following month; on the interface side, nothing had to change. In the second month, everything was correct."
results:
  - { value: "< 1 month", label: "to deliver the interface, in spare time" }
  - { value: "Month 2", label: "billing handled in full autonomy" }
  - { value: "0", label: "monthly exports to request from support" }
retro: "The tool met the need from the first version of the interface, with **no adjustment**. Above all it removed recurring requests, since each check used to involve several colleagues. This case confirms the value of **starting from a field observation**."
related:
  - slug: front-standards-web
    note: "The design system, its Web Components and the choice to rely on web standards, which this back-office is built on."
shot: before / after diagram of credit tracking and billing
diagram: billing-backoffice
---
