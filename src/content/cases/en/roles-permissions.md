---
order: 3
title: From 4 fixed roles to customisable roles
summary: "The software moved from 4 roles with fixed rights to roles created on the fly by each customer. A month after joining, in a small team, I had flagged the risks in the specs before starting: the work took several iterations, and the model was brought down to about sixty clearer permissions."
kind: Client work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, front + back
team: "1 external developer (author of the specs), 1 senior developer already on the project but on long-term leave during the work, and 2 newcomers including me, there for a month"
duration: "One week planned for the full overhaul, then several rounds of fixes"
stack: [Node.js, GraphQL, Access control, Migrations]
problem: "Four roles with fixed rights for end users (administration stayed reserved to our own team), to be replaced by roles created on the fly. The specs, written before I arrived by the external developer, planned 70 to 80 permissions: a full CRUD (read, write, update, delete) for each business theme."
decision: "Deliver the requested model, then simplify it: group an object's rights into a single management right, set aside those that did not fit the product and define default profiles."
result: "The planned schedule was not met: customers asked for several adjustments and side effects had to be fixed. The model was brought down to about sixty permissions, clearer and still improvable. The episode confirmed the value of validating the scope before committing."
constraints:
  - Existing customers whose current rights had to keep working.
  - Every rule to check on both the back-end and the front-end.
  - Many possible compatibility breaks between the new way of declaring rights and what already existed.
  - "A takeover context: a team that had been there for a month, a short history and a senior developer on long-term leave."
decisions:
  - choice: Roles created on the fly instead of 4 fixed roles
    detail: "Each customer creates their roles and enables the features they want. Rights are carried by the user's role and checked before every action: by an authorisation middleware on the API side (GraphQL requests and REST routes), then again in the interface to adapt what is displayed."
  - choice: Flag the risks before starting
    detail: "Before the work began, I raised my reservations: specs we had not written, a short history, planned absences in the team and a scope of more than seventy permissions. I proposed moving forward progressively: first create roles with far fewer permissions, group a CRUD's rights into a single “manage” right, then create and prove predefined roles, which the specs did not provide for. With no CTPO at the time, the decision was made at a higher level and the full scope was kept."
  - choice: Coming back to about sixty permissions
    detail: "The overly ambitious changes were undone to reduce complexity. An object's rights (create, edit, delete, export) were merged into a single management right, about fifteen rights planned by the specs but unrelated to the product were not retained, and default profiles were redefined to bridge the gap with what already existed."
results:
  - { value: "4 → 70-80", label: "from fixed roles to the permissions planned by the specs" }
  - { value: "~60", label: "permissions kept after simplification, still improvable" }
retro: "I had just arrived, the specs had been written before I joined and the estimated time did not seem realistic to me. I raised my reservations before starting and proposed a progressive approach. The decision was made at another level, at a time when the team was small: the schedule slipped, customers asked for adjustments and side effects appeared, which had to be fixed then simplified. I take away three reflexes: validate specs and risks before committing, put the risks in writing so they weigh in the decision, and deliver in stages rather than in one block."
shot: before / after role model diagram
diagram: roles-model
---
