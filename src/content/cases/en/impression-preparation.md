---
order: 4
title: Automating the printing of warehouse order-picking documents
summary: "While helping set up the warehouse picking system, I saw pickers losing time printing every document by hand on the right printer. I suggested automating that step and built, in my free time, a discreet tool that prints everything, in order, as soon as a cart is started."
hook: "One click on the cart, and every document comes out on the right printer."
kind: Professional work · warehouse tool
category: [pro]
period: Jul 2017 — Nov 2020
role: Full-stack developer, then project lead
team: "Solo, alongside the picking system set up with the external developer"
duration: "About a week of development in my free time"
stack: [Electron, Node.js, MySQL, PDFtoPrinter, Windows]
problem: "In the warehouse of one of the company's e-commerce brands, **several hundred orders a day** were picked in carts of 6. Pickers printed each document themselves, choosing the right printer each time (thermal for labels, paper for slips and invoices): a repeated gesture, slow and error-prone."
decision: "A small resident program, installed on every workstation, that watches a table of pending documents, downloads the PDFs and sends them to the right printer according to rules per document type."
result: "Printing no longer takes **any action**: the picker starts the scenario, collects the documents in order and sets up the boxes. A **significant time saving** and very positive feedback from the pickers. The tool was still in place and working when I left."
constraints:
  - "Several printers per workstation (thermal for labels, paper for the rest), with a different target printer depending on the document type."
  - "A tool that runs continuously in the background, usable by pickers with no technical background."
  - "A workstation that can lose its connection: the tool has to retry on its own and report repeated errors."
  - "PDFs produced by another system, to be fetched by address."
  - "A production rollout, workstation by workstation, without disturbing the pickers: I installed it when nobody was working."
decisions:
  - choice: Starting from the pickers' repeated gesture
    detail: "While seeing the printing problems during the picking rollout, I suggested automating that step instead of leaving it to the pickers. The PrestaShop scenario takes the next 6 orders of the cart and generates all the associated documents (delivery slips, shipping labels, invoices…): the tool prints them with no intervention."
  - choice: A discreet Electron app rather than a script run by hand
    detail: "No visible window: a notification-area icon, a “Relaunch the program” menu and alert balloons. Everything is packaged as a Windows executable, ready to install on each workstation."
  - choice: A reliable document queue with visible errors
    detail: "A list of pending documents, checked at an adjustable interval. Each document is marked “downloaded” once fetched; a lock prevents any document from **printing twice**. Every step is logged: on failure, the tool retries on the next cycle, and after three consecutive errors an alert asks to contact an administrator."
  - choice: Editable printing rules
    detail: "The file name determines the target printer. Rules can be changed without reinstalling the tool."
  - choice: Anticipating Windows print queue blockages
    detail: "With several hundred prints a day, I anticipated possible Windows print queue blockages: a purge script (stop the print service, delete stuck jobs, restart it) runs periodically on every workstation. I refined it through testing and the pickers' feedback."
results:
  - { value: "All", label: "picking workstations equipped, tool still in service when I left" }
  - { value: "0", label: "human printing errors after the rollout" }
retro: "A simple tool, installed by me on every picking workstation, that made daily work smoother and the chain more reliable. With more time, I would have explored an event trigger instead of regular polling, automated tests and fully externalised configuration (database access included) to ease deployments."
shot: diagram of the printing flow, from the PrestaShop scenario to each workstation's printers
diagram: printing-flow
---
