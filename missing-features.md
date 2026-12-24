# What Desmos, GeoGebra and Wolfram Alpha have that Bend the grid still doesn't

Updated 24 December 2026, after the big round of additions.

- **From:** D = Desmos, G = GeoGebra, W = Wolfram Alpha.
- **Size:** S = small, M = medium, L = large.

## Done

- All 10 of the "build first" list.
- All 6 wrong answers. Only `5e3` is still read as 5 × e × 3 in an equation. In tables and settings it means 5000.
- Most of the small items in the other lists. **Help** in the app has every command, with a search box.
- Log axes, and 46 more ready-made grids, 22 flat and 24 in 3D: the named coordinate systems from Maple, Wolfram, MathWorld and Wikipedia.
- Two extras: draw a shape and get its equation, and Game of Life on the grid.

## Still missing, and it could run on GitHub

| Feature | From | Size |
| --- | --- | --- |
| Map projections, coordinates for the hyperbolic plane, and Jacobi elliptic grids | G W | M |
| Different scale on x and y | D G | M |
| Number line for one letter: `x^2>5` | W | M |
| Layers, and bringing a curve to the front | G | S |
| Input box on the graph, tick boxes that show and hide | G | S |
| Change a whole table column with one action | D | M |
| Replay of how a drawing was built | G | M |
| `7 choose 3` and `17 mod 5` in a normal line (`ncr(7,3)` and `mod(17,5)` work) | W | S |
| Guess the exact form of any decimal | W | M |
| All solutions at once: π/6 + 2πn | W | M |
| Get rid of a letter from several equations, resultant | G W | M |
| Worked steps for more kinds of question | W | L |
| Fourier transform, Laurent series, fractional derivatives | W | L |
| Region of a double integral, shaded | W | M |
| More kinds of differential equation solved as a formula | G W | L |
| Lists built from two letters at once | D | S |
| Venn diagrams, logic circuits | W | M |
| Your own best-fit formula against plain lists | D | M |
| Shaded areas for every distribution | G | M |
| Compass, shear, stretch, parts of a conic (focus, axes) | G | S |
| Shortest path, best round trip | G | M |
| Checks: are these parallel, equal, on one circle? | G | M |
| Nets of solids, tilings | G W | L |
| 3D: colour by height or formula, endless cones, export for 3D printing | D G | M |
| Jordan form | G | M |
| Poles and residues, harmonic conjugates, quaternions | W | L |
| Picture as SVG | D | M |
| Spreadsheet with cells like `A1` | G | L |
| Moving points from the keyboard, with spoken values, and Braille (moving the view works) | D G | L |
| Other languages, exam mode, practice questions, a notebook page | D G W | L |

## Can't, or not worth it

| Feature | From | Why |
| --- | --- | --- |
| Weather, money rates, people, places, chemistry data | W | Needs huge live data and a paid service. Your page has no server. |
| Understanding any sentence, and word problems | W | Needs an AI service, which costs money per question |
| Photo of a problem | W | Same |
| Accounts, classes, shared editing | D G | Needs a server, and then you hold students' data |
| Finite groups, knots, lattices, theorem look-up | W | Very few people would use them |

## How the first list was made

- **GeoGebra:** its full official command list (502 names), its tool list and its function list were read directly.
- **Wolfram Alpha:** 20 of its 21 official maths topic pages were read directly. Pages one level deeper, and topics outside maths, were not.
- **Desmos:** its help site refuses automated reading. This part comes from search summaries of its help pages and its public developer documentation, so **a few Desmos features may be missing here**.
- **Your app:** about 300 inputs were typed into its maths code for the first list. This update was checked by running the features, with some of the remaining items typed in again to make sure they are still missing.
- A command may be refused because it goes by another name in your app. The ones I noticed were removed, but not every name was tried.

### Sources

- Desmos: [What's New](https://help.desmos.com/hc/en-us/articles/4405017454477--What-s-New-at-Desmos-Studio), [Supported Functions](https://help.desmos.com/hc/en-us/articles/212235786-Supported-Functions), [3D guide](https://help.desmos.com/hc/en-us/articles/25042283517069-Desmos-3D-User-Guide), [Geometry guide](https://help.desmos.com/hc/en-us/articles/25041924352909-Desmos-Geometry-Tool-User-Guide), [Actions](https://help.desmos.com/hc/en-us/articles/4407725009165-Actions), [Labels](https://help.desmos.com/hc/en-us/articles/4405487300877-Labels), [Statistics](https://help.desmos.com/hc/en-us/articles/4405633253389-Statistics), [Regressions](https://help.desmos.com/hc/en-us/articles/4406972958733-Regressions), [Log axes](https://help.desmos.com/hc/en-us/articles/15276544054413-Set-an-Axis-to-a-Logarithmic-Scale), [Notebook](https://help.desmos.com/hc/en-us/articles/45626286213517-Desmos-Notebook-User-Guide), [developer docs](https://www.desmos.com/api/v1.11/docs/index.html)
- GeoGebra: [All commands](https://geogebra.github.io/docs/manual/en/commands/All_Commands/), [Tools](https://geogebra.github.io/docs/manual/en/ToolsEN/), [Functions](https://geogebra.github.io/docs/manual/en/Predefined_Functions_and_Operators/), [Views](https://geogebra.github.io/docs/manual/en/Views/), [Changelog](https://geogebra.github.io/docs/reference/en/Changelog_6_0)
- Wolfram Alpha: [Maths examples](https://www.wolframalpha.com/examples/mathematics), [Step-by-step](https://www.wolframalpha.com/examples/pro-features/step-by-step-solutions), [Pro](https://www.wolframalpha.com/pro/)
