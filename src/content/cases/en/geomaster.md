---
order: 5
title: "GeoMaster: learning geography by playing"
hook: "7 game modes, 250 countries, 5 languages: an atlas you can play."
summary: "A geography game app with challenges, badges and a worldwide leaderboard, backed by an **atlas of 250 countries** and territories. The games give a reason to come back, the atlas gives something to learn."
kind: Personal project · test version
category: [perso]
period: "April – Oct 2026"
role: Product thinking, design and end-to-end development
team: Solo, with AI assistance for development
duration: "~65 h spread over 25 days between April and October"
stack: [Flutter, Dart, Riverpod, Firebase, Natural Earth / GeoJSON, Python, Codemagic, Claude Design]
problem: A geography quiz gets repetitive fast if it stops at flags and capitals, and a country page quickly turns into a wall of text. The challenge is to **vary the ways of playing** and make learning enjoyable.
decision: Two products in one. Short, varied, configurable games that give a reason to return every day, and a rich, visual atlas, fed by the same data, to learn beyond the game.
result: "A test version on iPhone (TestFlight) and Android: **7 game modes**, a worldwide leaderboard, 39 badges and an atlas of 250 countries and territories in 5 languages. A small circle of family and curious people test and try it out, with good feedback. It stays in testing: monetisation (ads, an ad-free purchase) will go through a future professional status, an upcoming step before publication."
constraints:
  - A project built in my spare time, out of curiosity for the subject.
  - Reliable, openly licensed and up-to-date country data.
  - An app playable without an account and without a network.
  - Five languages from the start.
  - "Light monetisation (Google ads, an \"ad-free\" purchase) that doesn't degrade the atlas, also to discover a field I had never worked in."
decisions:
  - choice: Vary the games rather than polish a single one
    detail: "Flags, capitals, country silhouettes, sorting by area or population, countries to place on the map, a capital to place to the kilometre, plus a mixed mode. Each can be played as relaxed training or in Rush, with three lives, ten seconds per question and a streak multiplier."
  - choice: Give a reason to come back
    detail: A daily challenge with a streak, a weekly event identical for all players **without a dedicated server**, 39 badges, titles and a worldwide leaderboard. Players can start right away, anonymously, and create an account later.
  - choice: An atlas to learn from
    detail: "A page per country with the essentials (capital, currency, languages, population, economy…) and trivia, fed by the same data as the games."
  - choice: A custom-drawn world map
    detail: "Borders are drawn from open geographic data and simplified together, so two neighbours share **exactly the same line**, with no gap or overlap. The difficulty: a large country and a micro-territory don't need anywhere near the same level of precision, so they had to be modelled with care for both to stay readable. The map loads at two levels of detail, light at first, precise on demand."
    rejected: A full mapping library, heavier and adding nothing to the game.
  - choice: A design made for play
    detail: "A complete overhaul, \"Pop\": bold colours, solid shadows and rounded typography, designed in Claude Design before being implemented screen by screen. The identity is more playful and more readable."
results:
  - { value: "7", label: "game modes, in training or Rush" }
  - { value: "250", label: "countries and territories in the atlas" }
  - { value: "5", label: "languages" }
  - { value: "542", label: "automated tests" }
retro: |-
  The project took shape in two stages: a first version in late April, then a complete overhaul from late August (new design, challenges, badges, accounts, leaderboard).

  To see it through: publish on the stores once monetisation is ready and the professional status is in place, secure purchases and scores on the server side, and produce real store screenshots.
images:
  - src: ../../../assets/cases/geomaster/accueil-en.webp
    alt: "GeoMaster home: daily challenge, weekly event and game modes"
  - src: ../../../assets/cases/geomaster/quiz-drapeaux-en.webp
    alt: "Flags quiz question: which country is this?"
  - src: ../../../assets/cases/geomaster/atlas-fiche-en.webp
    alt: "Atlas country page: map, capital, population, area, neighbouring countries"
shot: before / after — from the original interface to the "Pop" design
---
