---
order: 7
title: Automating the printing of warehouse order-picking documents
summary: "While helping set up the warehouse picking system, I saw pickers losing time printing every document by hand on the right printer. I suggested automating that step and built, in my free time, a discreet tool that prints everything, in order, as soon as a cart is started."
kind: Professional work · warehouse tool
category: [pro]
period: Jul 2017 — Nov 2020
role: Full-stack developer, then project lead
team: "Solo, alongside the picking system set up with the external developer"
duration: "About a week of development in my free time"
stack: [Electron, Node.js, MySQL, PDFtoPrinter, Windows]
problem: "In the warehouse of one of the company's e-commerce brands, several hundred orders shipped every day (at least two pickers at all times, three during rushes). Each of them printed every document by hand from the interface, picking the right printer each time: thermal for shipping labels, paper for delivery slips and invoices. A gesture repeated on every order, slow and error-prone."
decision: "A small resident program, installed on every workstation, that watches a table of pending documents, downloads the PDFs and sends them to the right printer according to rules per document type."
result: "Printing no longer takes any action: the picker starts the scenario, collects the documents in order and sets up the boxes. A significant time saving, no more human printing errors, and very positive feedback from the pickers. The tool was still in place and working when I left."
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
  - choice: A queue in the database, checked at an adjustable interval
    detail: "Each document carries a “downloaded” flag. The tool picks up unprocessed rows, downloads the PDF, sets the flag to 1 and prints. A lock prevents two cycles from running at once, which avoids duplicates."
  - choice: Printing rules in a configuration file
    detail: "The file name, tested with a regular expression, decides the target printer. Rules can be changed without rebuilding, and the workstation's printer list is written to the configuration at startup."
  - choice: Error handling that users can see
    detail: "Every step is logged. On failure, the tool retries on the next cycle; after three consecutive errors, an alert asks to contact an administrator."
  - choice: Preventing Windows print queue blockages
    detail: "With several hundred prints a day, the Windows print queue could jam and stop printing. I added a purge script (stop the print service, delete stuck jobs, restart it), run periodically on every workstation, and tuned it through testing and the pickers' calls when something went wrong."
results:
  - { value: "Several hundred", label: "orders a day in the warehouse" }
  - { value: "6", label: "orders per cart, their documents printed in one go" }
  - { value: "0", label: "human printing errors after the rollout" }
retro: "A simple tool, installed by me on every picking workstation, that made daily work smoother and the chain more reliable. Directions I would have explored with more time: an event trigger instead of regular polling, automated tests, and fully externalised configuration (database access included) to ease deployments."
shot: diagram of the printing flow, from the PrestaShop scenario to each workstation's printers
diagram: printing-flow
---
