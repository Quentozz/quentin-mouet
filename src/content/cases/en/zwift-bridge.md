---
order: 13
title: "ZwiftBridge: making my bike controls work with MyWhoosh"
hook: "My hardware didn't work with my app: I built the bridge myself."
summary: "A Windows app that links **Zwift Click v2** controls to a smart trainer for virtual gear shifting, as a **free alternative** to paid solutions. Open source once finished. Provisional name."
kind: Exploration · prototype
category: [perso]
period: "April 2026"
role: Scoping, design and development
team: Solo, with AI assistance for development
duration: "~4 h, from scoping to the first build"
stack: [Flutter, Dart, Windows, Bluetooth Low Energy, FTMS, Riverpod, TCP]
problem: "On my bike, with the smart trainer, I have Zwift Click v2 controls and a Zwift Cog cassette. MyWhoosh, the app I use, **doesn't recognise them**. The solutions that exist are paid."
decision: Rather than buy, build a free bridge. The app connects to the controls and the smart trainer over Bluetooth itself, and handles the virtual gears, relying on protocols documented by the community.
result: "A Windows prototype: reading the buttons, driving the smart trainer and a 24-gear engine build, and the MyWhoosh link is being validated."
constraints:
  - "Proprietary protocols (Zwift, MyWhoosh): I only rely on what the community has documented, with **sources credited**, and I bypass no protection."
  - Specific hardware to make work together (controls, cassette, smart trainer).
  - The PC, the smart trainer and MyWhoosh must be on the same network.
  - A free project, which will be open source (MIT licence) once finished.
decisions:
  - choice: Scope with AI before coding
    detail: A statement of intent, in-depth research on existing solutions, a five-phase plan, then the code. The prototype was born in a single session because **scoping came before writing**.
  - choice: Build rather than buy
    detail: Paid solutions exist. I preferred to understand the problem and offer a free version, which will be open, useful to other cyclists with the same hardware.
  - choice: Build on the community's work, and say so
    detail: The protocols for the controls and virtual shifting were reverse-engineered and documented by open projects (OpenBikeControl, zwiftplay, qdomyos-zwift). I studied this work and implemented the protocol myself, **citing my sources** in the repository.
  - choice: Make the app the conductor
    detail: It connects to the controls and the smart trainer over Bluetooth, keeps the virtual gear (1 to 24) in memory and adjusts the smart trainer's resistance, and stays open to a network link with MyWhoosh. Three links, a single point of control.
results:
  - { value: "24", label: "virtual gears" }
  - { value: "3", label: "links: controls, smart trainer, MyWhoosh (the 3rd being validated)" }
retro: |-
  The prototype sets the frame: the app can read the controls, drive the smart trainer and handle the gears. The project is currently on hold and will resume soon.

  Still to do: validating the MyWhoosh link, full tests with the hardware, tuning so the gears can also be felt on flat ground, then an installer. The code will be open-sourced once finished and properly tested.
shot: diagram — Zwift Click controls, ZwiftBridge, smart trainer and MyWhoosh
diagram: zwift-bridge
---
