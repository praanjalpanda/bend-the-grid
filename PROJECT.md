# Bend the grid: the whole project

What it is, how far it has come, and where it could go. Written for someone joining now. Up to date with commit `5e3fc9a`, 25 December 2026.

- **Live site:** https://praanjalpanda.github.io/bend-the-grid/ (anyone can open it)
- **Code:** the GitHub repo `praanjalpanda/bend-the-grid` (anyone can read it, but you need an invite to push)

## The idea

Every graphing app keeps the grid still and lets you change the equation. This one lets you bend the grid as well.

Then every graph has a choice:

- **Keep equation:** the formula stays, and the shape bends with the grid.
- **Keep shape:** the shape stays, and the app rewrites its formula for the new grid.

That one choice is the heart of the project. Everything else is built around it.

## Try this first (5 minutes)

1. Open the site. There's already a circle on it.
2. In the **Grid** panel on the right, pick **Polar**. Watch the circle change.
3. Press **Keep shape** under the equation, then pick another grid. Now the circle stays and the formula changes.
4. Press **Play** next to **How far to bend it**. The grid bends from flat and back.
5. Open **Examples** and try *Invisibility cloak*, *Carried by a whirlpool* and *Falling into a black hole*.
6. Switch to **3D**, pick **Boyer–Lindquist**, and press **Spin**.
7. Press **Ctrl + K** and type anything, like *wind*, *map* or *sky*.

## What it has now

| Part | How much |
|---|---|
| Ready-made grids | 145 in 2D, 52 in 3D |
| Tools | 51: symmetry, flowing grids, bending light, fitting shapes, a sky ball, axes and more |
| Meanings of an address | 19: a spot, a line, a triangle, a quantum state, a bell curve, a robot arm and more |
| Examples | 47 in 2D, 10 in 3D |
| Things to type, listed in Help | 810 |
| Theorems you can look up | 105 |
| Test parts | 30, all passing |

It also has:

- a normal graphing calculator: algebra, calculus, statistics, tables, matrices, geometry
- sliders for every property of the grid, plus your own rule for a grid
- colours for everything, light and dark themes, and a phone layout
- saving as a link, picture, SVG, or STL for 3D printing
- buttons in Spanish, French, German and Hindi

It runs fully in the browser. There's no server, no account and no tracking, and hosting costs nothing.

## How it got here

All of this is from the project's 35 commits, 24 and 25 December 2026.

1. **The core.** Bend a grid, and keep either the equation or the shape. Every grid's centre was moved to (0, 0).
2. **The layout.** Equations on the left, grid on the right, menus on top. The one big page was split into separate HTML, CSS and JS files.
3. **A real calculator.** Named grids, drawing tools, groups, knots, theorems, exports and practice questions. A dead page caused by ad blockers was fixed.
4. **More control.** Colour picker, twist and waves, functions in pieces, joined grids, a spreadsheet, locks, and colouring the grid by what it does.
5. **Points, tools and meanings.** Points that make a grid, most of the tools, addresses that stand for other things, and one search box.
6. **Space, sky and machines.** Black holes, triangles, perspective, robot arms, crystals, molecules, cameras, map references and the sky. Typing a space inside brackets used to break commands, and that is fixed too.
7. **Other fields.** Grids and commands from sound, weather, orbits, crystals, brains, genomes and more, music and light, and national map grids. Phones got one menu, a panel you can drag and bigger buttons.
8. **Points and axes in depth.** Points can turn, stretch, ripple, make holes and work in 3D. Axes can use any scale, skip parts, run along any path and count by any rule.
9. **Latest.** Equations with several changing things (PDEs) solved as formulas, worked steps for many more questions, and no more long freeze on undo and loading. The licence changed from MIT to AGPL 3 or later.

## Where it could go

### Known gaps

These are missing today, and could be built without a server:

- more kinds of partial differential equations: discs, boxes, ends that move with time
- worked steps for looked-up things, like planets and chemistry

These need a server or money, so they're out for now: accounts, shared editing, understanding any sentence, and solving from a photo.

Nobody has tested it on Safari, Firefox or a real phone yet. That's an easy and useful job for a new person.

### Ideas that suit a video editor

These are suggestions. Nothing here is decided.

- **Save as video.** The app can animate, but it can't export a video or GIF. You have to screen record it. This looks like the biggest win: a clean clip of a grid bending, ready to post.
- **A timeline.** Set the grid at one moment and another grid later, and let the app move between them. Sliders and the 3D camera could follow the same timeline.
- **Better motion.** Changing grids takes 0.8 seconds, and **Play** takes 5 seconds there and back. Both are fixed. Speed, easing and holds could be choices.
- **Clean view for recording.** Hide all buttons, pick 16:9, 9:16 or 1:1, and maybe have a see-through background to layer over footage.
- **A first impression.** A short trailer or a moving intro on the page. People need to *see* a grid bend before they get it.
- **Short clips.** One idea per clip. The cloak, the whirlpool, the black hole, and one circle on ten different grids would all work.

### Suggested order

1. Someone new uses it for an hour and writes down what is confusing, ugly or boring.
2. Test Safari, Firefox and real phones.
3. Build clean view and video export.
4. Make three short clips with it and see what people react to.
5. Then choose between the timeline and the known gaps.

The app already has a huge amount in it. So the next step is probably making it easier to understand and show off, more than adding maths.

### Questions to settle together

- Who is it mostly for: students, teachers, maths fans, or people who make videos?
- What should someone see in their first 10 seconds on the site?
- Which features are too much, and could be tucked away?

## Working on it

There's nothing to install or build. Download the folder and open `index.html`.

| Where | What |
|---|---|
| `index.html` | the layout, and the list of scripts in order |
| `css/style.css` | the look |
| `js/maths/` | the maths, with no page code |
| `js/page/` | the page: panels, drawing, tools, saving |
| `test.mjs` | the tests |
| `README.md` | the full guide |
| `LICENSE` | AGPL 3 or later |
| `grid-properties.md`, `missing-features.md` | what is in, and what isn't |

For motion and looks, start with `css/style.css` and these files in `js/page/`: `events.js` (the grid animation and **Play**), `draw-2d.js`, `draw-3d.js` and `state.js` (the examples).

**Rules of the project**

- Keep HTML, CSS and JS in separate files.
- Every grid's centre is at (0, 0).
- Words in the app are short and everyday.
- The code is under AGPL 3 or later. Anyone may use and change it, but shared versions must share their code the same way.
- Test before pushing: `node test.mjs`

**Two people, one repo**

- Work on your own branch, then join it into `main` when it's tested.
- The website shows the `gh-pages` branch. Whatever goes there is live about a minute later. The repo is public too, so don't push anything secret, on any branch.
- Pull before you start, so you don't work on an old copy.

**Traps that have already caused bugs**

- All scripts share one space, so a name can't be used twice across files. The tests catch this.
- A `//` comment in the middle of a long line switches off the rest of that line.
- Don't name a file anything like *ads* or *tracker*. Ad blockers will stop it loading.
