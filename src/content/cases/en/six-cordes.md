---
order: 14
title: "SIX/CORDES: validating a game's atmosphere before building it"
hook: "An idle game of guitar legends: a POC to validate feasibility and rendering first."
summary: "A **proof of concept** for an idle game set in the world of rock and metal guitar. Two screens, the stage and the boss duel, reproduce a Claude Design mockup to check that the rendering is faithful and smooth on mobile. Project on hold. Provisional name."
kind: Exploration · POC, on hold
category: [perso]
period: "September 2026"
role: Concept, design and POC development
team: Solo, with AI assistance for development
duration: "~4 h of prototyping, in one evening"
stack: [React Native, Expo, TypeScript, Skia, Reanimated, Claude Design]
problem: "An idle game lives on its atmosphere. Before building the economy, items and progression, I needed to know whether the universe I imagined, a rock full of character, could be rendered faithfully and **smoothly on a phone**."
decision: Reduce the project to the essentials that need validating. Two representative screens, reproduced from the mockup, with vector animations and two interchangeable themes, rather than a full game.
result: "Both screens run on an Android Studio emulator: a passive tick, a combo on every tap on the six strings, an animated boss duel and two themes that swap live. **The rendering is validated**, and the project is waiting for an art direction."
constraints:
  - Stay faithful to the mockup, down to colours, typefaces and animations.
  - "No dedicated illustrations for now: characters and backdrops are drawn in code."
  - Characters inspired by guitar legends, without resembling real musicians.
  - A deliberately reduced scope of two screens out of five.
decisions:
  - choice: A POC to validate the mood, not the mechanics
    detail: The brief asked for a first technology test to confirm or rule out the visuals and their feasibility. So I isolated two screens that **concentrate the risk**, the game loop and the fight, and left the rest aside. The game economy is therefore not developed at this stage, since on this kind of project feasibility and rendering come first.
  - choice: The mockup as the single reference
    detail: Colours, animations and loop formulas are taken directly from the Claude Design mockup. A theme only changes surfaces, accents and typographic treatment, never the grid or the rarity colours.
  - choice: Smooth vector animations
    detail: "Halo, floating numbers, a character beating time: everything is drawn and animated as vectors, with no image, and runs without loading the interface. The rendering stays sharp and light."
  - choice: Inspired legends, not portraits
    detail: Bosses are archetypes (a tapping virtuoso, a psychedelic guitarist) with made-up names. They evoke a style without reproducing a real person or instrument.
    rejected: Using the names of real guitarists, as the brief originally cited them. Those names cannot be used for rights reasons, hence characters inspired by these legends without resembling them. Those names cannot be used for rights reasons, hence characters inspired by these legends without resembling them.
  - choice: A deliberate pause
    detail: The POC answered its technical question. What comes next depends on an art direction and dedicated illustrations, which I'd rather find before investing more in the game.
results:
  - { value: "2", label: "playable screens out of 5 planned" }
  - { value: "2", label: "themes that swap live" }
retro: |-
  The POC **did its job**: the technical stack holds the mockup's rendering, with smooth animations. A game built around guitar legends depends above all on its illustrations, hence the pause while waiting for an art direction.

  When it resumes: saving, offline progression, equipment and rarities, a real fight.
images:
  - src: ../../../assets/cases/six-cordes/duel-cave-a-riffs.webp
    alt: "Duel screen, Cave à Riffs theme: boss, audience gauges, riff to follow"
  - src: ../../../assets/cases/six-cordes/duel-feu-liquide.webp
    alt: "Duel screen, Feu Liquide theme: the same screen with a different visual identity"
  - src: ../../../assets/cases/six-cordes/scene-cave-a-riffs.webp
    alt: "Scene screen, Cave à Riffs theme: notes per second, combo and strings to strum"
shot: the Claude Design mockup and the POC on Android — stage and duel, Cave à Riffs and Feu Liquide themes
---
