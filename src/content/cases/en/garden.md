---
order: 4
title: "Jardin: stop killing your plants"
hook: "One photo, and the app knows when to water, even on a hot balcony."
summary: "A mobile watering-reminder app born from a personal problem: I don't always know how to care for my plants. It recognises the species from a photo, then adjusts reminders to the room, the season and the weather."
kind: Personal project · test version
category: [perso]
period: "May – Oct 2026"
role: Product thinking, design and end-to-end development
team: Solo, with AI as the development team
duration: "~30 h of development, over 19 days"
stack: [Flutter, Dart, Riverpod, Supabase, PostgreSQL, Deno / TypeScript, Firebase Cloud Messaging, Open-Meteo, PlantNet, Codemagic, GitHub Actions]
problemLabel: need
problem: Every species has its own water needs, and they shift with the season, the room and the weather. I forget, or I don't know the variety (succulents, cuttings). A fixed-date reminder ends up drowning the plant or leaving it dry.
decision: Never ask the user for something they don't already know. A photo identifies the plant, a default watering frequency applies, then dates are recalculated every night from where the plant lives and the weather.
result: "A test version on iPhone (TestFlight): photo identification, gardens and rooms, weather-based reminders, push notifications. A small circle of family members tests the app while it waits to be published."
constraints:
  - A project built in my spare time, also to go deeper on Flutter and Supabase.
  - Plants whose variety and growing conditions are often unknown.
  - Different needs for indoor and outdoor plants.
  - Free or quota-limited identification and weather services, to be used carefully.
decisions:
  - choice: Design from mockups, screen by screen
    detail: Every screen is designed and validated in Claude Design before any code, with a specification and test scenarios attached. Development then moves in batches, with AI, which I review and validate.
  - choice: Start from the photo, not from typing
    detail: Users don't have to guess their plant's species. They take a photo and the app suggests matches. They pick the right one, or correct it if none fits. Once recognised, the plant gets a default watering frequency, also editable. A first free service answers, a second takes over when confidence is too low, and users' confirmations then refine the suggestions.
    rejected: Typing in the species and frequency myself, which assumes I already know my plant.
  - choice: Reminders that follow the context
    detail: Every night, the server recalculates the next watering date from the season, rain, heat and evaporation, at the plant's exact location. On a heatwave day, the balcony reminder moves forward and the app explains why. Indoor plants only react to extreme heat.
    rejected: One fixed frequency for every plant.
  - choice: Organise plants the way we live with them
    detail: Several gardens, each split into indoor or outdoor rooms, with a perspective view of the room showing each plant's water reserve. The layout of the home becomes the layout of the app.
  - choice: A smooth app without network, and API keys kept safe
    detail: "Data lives on the phone first and syncs afterwards, so the app stays usable at the bottom of the garden or on a balcony with poor signal. Identification and weather are only called from the server, never from the app: API keys are not embedded in the application (where they could be extracted) and the free quotas are managed in one place."
    rejected: Calling the services directly from the app, with embedded keys.
results:
  - { value: "~17", label: "screens, from sign-up to watering history" }
  - { value: "205", label: "automated tests (app and server)" }
  - { value: "~30 h", label: "of real development over 5 months" }
retro: |-
  The project moved in waves: a first version in May, a design overhaul over the summer, then a big sprint in late August to set up gardens, rooms and weather reminders.

  Next: send reminders at the best time of day, open a web version, publish on the stores, and possibly open-source the code once the test version has been properly proven.
images:
  - src: ../../../assets/cases/garden/reel-accueil.webp
    alt: "Jardin app home screen (French interface): plants to water today and a weather banner that adjusts the reminders"
  - src: ../../../assets/cases/garden/reel-piece.webp
    alt: "Isometric view of a room with its plants and their water reserve, followed by the list of plants"
  - src: ../../../assets/cases/garden/reel-plante.webp
    alt: "Plant detail: next watering, a \"Water now\" button, species, frequency and light needs"
shot: "app screenshots — home, room view and plant detail (demo data)"
---
