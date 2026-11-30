---
order: 12
title: "Runeterra Lore Codex: the League of Legends universe, on one map"
hook: "A huge universe, scattered stories: everything brought together on a map and a graph of links."
summary: "A free fan app to explore League of Legends lore: an **interactive map** of Runeterra, region and champion pages, a **relationship graph** between characters and a timeline, in French and English. Provisional name."
kind: Exploration · prototype, fan project
category: [perso]
period: "April – May 2026"
role: Product thinking, design and end-to-end development
team: Solo, with AI assistance for development
duration: "~8 h of development, over 6 days"
stack: [Flutter, Dart, Riverpod, go_router, graphview, Claude Design]
problem: League of Legends lore is huge, but scattered across websites, wikis and isolated stories. It is hard to get an overview of the regions and the links between characters, especially on a phone.
decision: "Bring the essentials together through three complementary entry points: geography (a map and its regions), characters (filterable pages) and their relationships (a graph that explains each link), all usable offline."
result: "A **functional prototype**: 172 champions, 13 regions, 43 typed relations and a 14-event timeline, in French and English, with a suite of 67 tests."
constraints:
  - "Content owned by Riot Games: a free fan app, with a visible **non-affiliation notice**, and no redistribution of Riot assets outside the app."
  - No intended resemblance to an official app, including in the choice of name, still provisional.
  - A single codebase for Android, iOS and the web.
  - Two languages to keep in sync.
  - A relationship graph that stays smooth on mobile.
decisions:
  - choice: A cautious approach to Riot's intellectual property
    detail: "The app is free, the non-affiliation notice is displayed, champion illustrations are served by Riot's **official CDN rather than copied**, and the proprietary official typeface is replaced by a royalty-free one. The final name will avoid suggesting an official product."
  - choice: Three entry points into the same universe
    detail: By place, with a map of Runeterra and region pages; by character, with a list filterable by region, role or type; by links, with a graph where each relation (allies, rivals, family, mentor…) is typed and explained. A reader can enter through whatever intrigues them.
  - choice: A graph that stays readable and smooth
    detail: Characters are placed automatically according to their links, the computation runs after the screen is displayed so it doesn't block it, and a miniature version accompanies each profile.
  - choice: Embed everything to work anywhere
    detail: Texts, per language, are embedded in the app. No server to maintain, no key, **offline operation**, and a single codebase for mobile and browser.
    rejected: A dedicated server and API, heavier than this project needs.
  - choice: A visual overhaul rooted in the universe
    detail: "Once the prototype worked, I evolved the visual identity with Claude Design: among the directions proposed, I picked the \"arcane grimoire\", gold on deep night, with a typeface closer to the universe's own and a theme more rooted in Runeterra."
results:
  - { value: "172", label: "documented champions" }
  - { value: "13", label: "regions of Runeterra" }
  - { value: "43", label: "typed relations between characters" }
  - { value: "2", label: "languages, French and English" }
  - { value: "67", label: "automated tests" }
retro: |-
  The prototype is functional and polished: exploring a universe through the map, the pages and a graph of links, on mobile as on the web.

  It is currently on hold: the universe is complex and very large, progress would take a lot of time and it is not a current priority. I will pick it up when I have more time, starting by checking the rights to the map and the emblems before any publication.
imagesLayout: desktop
images:
  - src: ../../../assets/cases/lol-lore/accueil-en.webp
    alt: "App home: entry points to the map, regions, champions, relationships and timeline"
  - src: ../../../assets/cases/lol-lore/carte-en.webp
    alt: "Interactive map of Runeterra with its regions"
  - src: ../../../assets/cases/lol-lore/relations-en.webp
    alt: "Relationship graph filtered on the Zaun region: Jinx at the centre, linked to Ekko, Warwick and Vi (“complicated” links) and to Caitlyn (“enemies”). Links are coloured by type, with the legend at the top."
  - src: ../../../assets/cases/lol-lore/relations-jinx-en.webp
    alt: "Jinx's champion page: the Relationships section shows a mini-graph centred on her, linked to Warwick, Ekko, Vi and Caitlyn, with the link-type legend."
shot: app screens — map of Runeterra, champion page and relationship graph
---
