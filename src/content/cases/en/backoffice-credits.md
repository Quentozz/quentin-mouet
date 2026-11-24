---
order: 8
title: Making billing self-service with a credits back-office
summary: "A simple observation: the executive assistant had no visibility on credit consumption and checked everything in a spreadsheet, at the cost of monthly requests to support. On my own initiative, I defined the need with them and built, on the application's design system, a back-office that gave them full autonomy by the second month."
kind: Client work · internal tool
category: [pro]
period: Sept 2021 — Aug 2024
role: R&D Engineer, interface
team: "Personal initiative, approved by my manager and the CEO. Designed with the executive assistant, the server side being handled by the back-end technical lead"
duration: "Under a month for the interface, over a few weeks of spare time"
stack: [JavaScript, Jinja, SCSS, Design system, Access control]
problem: "Credits pay for the analyses of the software's video meetings. The executive assistant tracked them in a hand-maintained spreadsheet, without seeing real consumption. To check that the credits sold were accurate, they asked support for an export every month, and support queried the database directly. One-off requests (cancelling a recording, adding credits) had no defined process, and when support was away they were stuck or had to ask the development team."
decision: "A dedicated back-office, reserved for internal administration, defined with the assistant from their real needs and built on the application's design system."
result: "From the second month, the executive assistant handled billing fully on their own, with no spreadsheet and no request to support."
constraints:
  - "A tool that touches billing: access reserved for internal administration."
  - Work done in my spare time, without delaying the team's priorities.
  - A server side owned by the back-end technical lead, in line with each person's responsibilities.
decisions:
  - choice: Start from the user's real need
    detail: "Before drawing anything, I defined the specifications with the assistant to understand what they truly needed to become independent: no more spreadsheet to keep up to date, no more monthly export, no more direct database access."
  - choice: A secure tool reserved for administration
    detail: "Viewing and management go through an interface protected by an internal administration role, so nobody has to connect to the database. The back-office covers customer companies, their plans (period, credit price, initial credits), invoiced purchases and subscriptions."
  - choice: The same design system as the application
    detail: "After the application's graphic overhaul, I built the interface with its components and style, for an immediate grasp and consistency with the rest of the product."
  - choice: Close the loop with user feedback
    detail: "In the first month, the assistant tested the tool and gave feedback in a review. It only concerned the server side, handled for the following month; on the interface side, nothing had to change. In the second month, everything was correct."
results:
  - { value: "< 1 month", label: "to deliver the interface, in spare time" }
  - { value: "Month 2", label: "billing handled in full autonomy" }
  - { value: "+50", label: "customer companies on the platform" }
  - { value: "~100", label: "daily active users on the platform" }
retro: "Everything worked well: the tool met the need from the first version of the interface, with no adjustment to make. Above all it removed recurring requests, since each check used to involve several colleagues. I take away the value of starting from a field observation, defining the need with the person concerned, then delivering fast and collecting feedback after a month of use."
related:
  - slug: front-standards-web
    note: "The design system, its Web Components and the choice to rely on web standards, which this back-office is built on."
shot: before / after diagram of credit tracking and billing
diagram: billing-backoffice
---
