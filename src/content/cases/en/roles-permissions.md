---
order: 9
title: From 4 fixed roles to customisable roles
summary: "The software moved from 4 roles with fixed rights to roles created by each customer, to suit their needs. The model planned at the outset, with 70 to 80 permissions, was brought down to **about sixty clearer permissions**, with default profiles to get started."
kind: Professional work · web platform
category: [pro]
period: Oct 2024 — Apr 2026
role: Senior Product Engineer, front + back
team: "A small team, including two newcomers (me among them) who had been there for a month. Specs written before I arrived"
duration: "More than a week, over several iterations"
stack: [Node.js, GraphQL, Access control, Migrations]
problem: "The software offered only **four roles with fixed rights**; customers wanted to define their own. The specs, written before I arrived, planned **70 to 80 permissions**: a full set of rights (create, read, update, delete) for each business theme."
decision: "Deliver the requested model, then simplify it: group an object's rights into a single management right, set aside those that did not fit the product and define default profiles."
result: "Each customer now builds their own roles from **about sixty clearer permissions**, with default profiles covering what existed before. The model is still improvable."
constraints:
  - Existing customers whose current rights had to keep working.
  - Every rule to check on both the back-end and the front-end.
  - Many possible **compatibility breaks** between the new way of declaring rights and what already existed.
  - "A handover situation: a small team that had been there for a month, and a limited history."
decisions:
  - choice: Roles created on the fly instead of 4 fixed roles
    detail: "Each customer creates their roles and enables the features they want. Rights are carried by the user's role and checked before every action: by an authorisation middleware on the API side (GraphQL requests and REST routes), then again in the interface to adapt what is displayed."
  - choice: Flag the risks before starting
    detail: "Before the work began, I raised my reservations: specs we had not written, a limited history, a small team and a scope of more than seventy permissions. I proposed **moving forward progressively**: first create roles with far fewer permissions, group a CRUD's rights into a single “manage” right, then create and prove predefined roles, which the specs did not provide for."
  - choice: Bringing it back to about sixty permissions
    detail: "The overly ambitious changes were undone to reduce complexity. An object's rights (create, edit, delete, export) were merged into **a single management right**, about fifteen rights planned by the specs but unrelated to the product were not retained, and default profiles were redefined to bridge the gap with what already existed. The roles of active users were migrated to new roles created on the new model."
results:
  - { value: "~60", label: "permissions after simplification (70 to 80 planned in the specs), still improvable" }
retro: "The schedule slipped: one week was planned for the full overhaul, then customers asked for adjustments and side effects had to be fixed before the model was simplified. Three reflexes kept: validate specs and risks before committing, put them in **figures and in writing** so they weigh in the decision, and **deliver in stages** rather than in one block."
shot: before / after role model diagram
diagram: roles-model
---
