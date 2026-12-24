# Pounce O’Clock 🐈🧀

**by Beura Labs**

It is 2:00 AM. The rats are after the cheese. Someone is awake.

A mobile slingshot arcade game: drag back, let go, and pounce.

## What’s inside

- 10 rooms, each with its own look and rules
- 18 run perks and 10 power orbs
- A branching story with plot twists, bosses and 3 endings
- The Cat Den: 12 permanent upgrades and 4 hats
- A cinematic intro, drawn entirely with code on a canvas

## How to play

1. Drag anywhere and release to pounce.
2. Catch the rats before they run off with the cheese.
3. When the meter is full, tap **ROAR**.
4. After each night, pick a perk and a door.

## Run it

Open `index.html` in a browser. No build step is needed. The fonts load from Google Fonts.

## Files

| File | What it holds |
| --- | --- |
| `js/core.js` | Base gameplay |
| `js/powers.js` | Power orbs, twists and controls |
| `js/rooms.js` | Perks, rooms and live events |
| `js/home.js` | Home screen |
| `js/worlds.js` | Room art, rat types and effects |
| `js/story.js` | Story, bosses and upgrades |
| `js/intro.js` | Lettering, intro and the game loop |

The scripts build on each other, so keep their order in `index.html`.
