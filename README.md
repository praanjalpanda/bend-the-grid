# Bend the grid

A graphing calculator where **the grid itself bends**.

Ordinary graphing tools fix the grid and let you change the equation. Here you can bend the grid too, and for every equation you choose what stays the same:

- **Keep equation:** the formula stays, and its shape changes with the grid.
- **Keep shape:** the shape stays, and its formula is rewritten live for the new grid.
- **And also keep:** with a graph chosen, pick one more thing to give back after the bend, like its length, area, symmetry or its angle to the grid lines. The bent graph stays as a faint line. **Properties → A curve** compares Keep equation and Keep shape side by side. It works for lines, areas, polygons, and curves and surfaces in 3D.
- **The page and the ruler:** under **Properties** you can also choose the page (a tube, a doughnut, a Klein bottle) and what distance means on it, and read what each choice forces.
- **Time:** under **Properties** set how the bend plays: length, speed on the way, stops, repeats, ghosts, blur, or a strip of pictures.
- **3D space:** cut the box open, look from any side, wear red and cyan glasses, choose the light, and read what a 3D grid does at any address.

**Try it: https://praanjalpanda.github.io/bend-the-grid/**

Nothing to install, and no account needed. It also works [in a terminal](#on-the-command-line).

**Every command, tool and setting, with what each box does: [DOCUMENTATION.md](DOCUMENTATION.md)**

---

## Contents

- [The idea](#the-idea)
- [A first example](#a-first-example)
- [Retain: hold what you see](#retain-hold-what-you-see)
- [Bending the grid](#bending-the-grid)
- [Finding your way round](#finding-your-way-round)
- [Points with properties](#points-with-properties)
- [Tools](#tools)
- [What an address stands for](#what-an-address-stands-for)
- [Ready-made grids](#ready-made-grids)
- [One formula for many grids](#one-formula-for-many-grids)
- [What you can type](#what-you-can-type)
- [Draw it, get the equation](#draw-it-get-the-equation)
- [Drawing tools](#drawing-tools)
- [3D](#3d)
- [Answers that admit when there isn't one](#answers-that-admit-when-there-isnt-one)
- [Saving and sharing](#saving-and-sharing)
- [How it works](#how-it-works)
- [Running it yourself](#running-it-yourself)
- [On the command line](#on-the-command-line)
- [Known limits](#known-limits)
- [Libraries](#libraries)
- [Licence](#licence)

---

## The idea

A coordinate system is a way of giving every spot an address, `(x, y)`. On the usual grid, the lines are straight, evenly spaced and at right angles. None of that is required.

Polar, elliptic, bipolar and other "special" coordinate systems all come from changing how the grid lines behave. So instead of treating each one as a separate topic, this app lets you set the properties of the lines yourself:

| Property | What it does |
|---|---|
| **Direction** | Which way the axis points |
| **Curvature** | How tightly the axis bends. A bent line closes into a ring |
| **Meeting point** | Where all the lines of a family cross. At infinity, they are parallel |
| **Spacing** | Whether steps stay equal, or grow and shrink |

Each axis has its own settings. Polar coordinates, for example, are just this: bend the x-axis, and let the y-lines meet at the centre of the rings.

## A first example

1. Type `x^2+y^2=4`. On the plain grid it is a circle of radius 2.
2. In the **Grid** panel on the right, choose **Polar**. On a phone, tap **Grid** first.
3. With **Keep equation**, the formula is still `x² + y² = 4`, but it now draws a different curve, because `x` and `y` mean different things.
4. With **Keep shape**, the circle stays a circle, and the app shows its formula on this grid:

   ```
   y² = 4
   ```

On this polar grid, `x` is the angle and `y` is the distance from the centre, so the address `(x, y)` sits at:

```
X = y sin(x)
Y = y cos(x)
```

The angle starts from straight up and grows clockwise.

**The centre of every grid is at (0, 0).** What counts as the centre depends on the grid: the middle of the rings, the focus, the middle of a spiral, or the point where the lines meet. When a grid has two such points, (0, 0) is halfway between them. A grid from your own typed formulas is moved so that the address (0, 0) sits at (0, 0).

## Retain: hold what you see

When you switch between the two locks, the picture stays exactly where it is. That is what **Retain when I switch** does, and it is on from the start. Untick it, and switching goes back to the equation you typed instead.

- **Keep equation → Keep shape** holds the bent *shape*. Change to another grid to read that shape's equation there.
- **Keep shape → Keep equation** holds the rewritten *equation*. Change to another grid to see the shape it makes there.

**Example.** Type `y=1` and choose the **Polar** grid. It is a ring of radius 1. Switch to **Keep shape**, then go back to the **Plain** grid. The ring stays, and its ordinary equation appears:

```
x² + y² = 1
```

You can switch as many times as you like, on different grids, and the steps stack up. Untick **Retain** to go back to what you typed.

Retain works in 2D and 3D, for equations, shaded areas, curves, points and surfaces. It also works on rules you type yourself, unless the rule folds the grid over itself. Some held equations have no short formula. The graph is still right when that happens.

## Bending the grid

There are three ways to do it.

**Drag the grid.** With the **Move** tool selected, handles appear on the graph:

- the **square** on an axis bends it
- the **circle** at the end of an axis turns it
- the other circles, on some grids, move a pair of foci, meeting points or ring centres. The two always stay balanced around (0, 0)

**Use the sliders or type a number.** Every axis has its own section under **Axes** in the **Grid** panel. `∞` means straight, or parallel.

**Pick a ready-made grid**, then change it from there.

### Twist, waves and more

These settings work last, on the finished grid, around its centre. You can mix them with any grid above.

| Setting | What it does |
|---|---|
| Curvature of space | Draws the grid as if the paper were a ball (+) or a saddle (−) |
| Twist | Turns the grid more, the further out you go |
| Pinch or bulge | Pulls the middle in or pushes it out, like a lens |
| Cone | Cuts out part of the circle and joins the edges |
| Squeeze along the diagonal | Stretches one diagonal and shrinks the other, with areas unchanged |
| Horizon | Perspective, like a floor going away from you |
| Waves in the x or y lines | Makes the lines wavy, with a height and a length |
| Roughness | Shakes the lines a little |
| Break and fold | Slides one side of the grid along, or folds it over |
| Twist and taper up z | The same ideas going upward, in 3D |
| Special point | Gives one point an **index**: ½ is a focus, 1 a centre like polar, 1½ a cardioid's cusp, 2 circles that all touch, −1 crossed hyperbolas. Values in between work too |
| Turn inside out | Inversion. It keeps small shapes exact, in 2D and 3D |
| Horizon at the side, or up z | More vanishing points. Straight lines stay straight |
| Spin into a solid | Turns a flat grid into a 3D one. An elliptic tube becomes spheroidal, a bipolar one bispherical or toroidal |
| Gaps between foci | Confocal ellipsoids. One gap gives spheroids, two give the ellipsoidal grid |
| Winding | z-lines go round as they climb, like a helix or the field lines on a ring. It can grow with distance |

Each axis also has **step size**, **spread out from the middle**, **crowd lines towards the edges**, **how fast the bend changes** and along which kind of curve (steady, by a factor, or a log spiral). In 3D there is **torsion**, which turns a bent axis out of its plane.

### See what the grid does

Under the grid settings, in 2D:

- **Colour the grid by** cell size, angle, distortion, long or tall cells, bend, spreading, or which way the lines point. Move the pointer to read the number.
- **Show how small circles stretch** draws Tissot's ellipses.
- **Show where neighbouring lines meet** draws the focal curves: one dot for polar, a star shape for elliptic.
- **Mark special points** finds each point where the lines have no single direction, with its index.
- **Extra families of lines** adds diagonals, or up to 5 more directions.
- **Mark where each line bends most and least**, and **Show the evolute of each line**.
- More to colour by: the length of one step in x or y, how fast steps change, and what the grid would need to be made of to bend light. Also how lopsided the lines are (aberrancy), which conic they follow (affine curvature), and the two Laplace invariants. And how good the cells are, how much they taper, and how much straight paths turn or speed up (flexion and skewness).

In 3D, **Colour the grid by** paints three sheets that cut through the space: box size, angles, distortion, and the bend, spread and twist of each family. **Cut through at** moves the sheets, and takes a slider's name too.

**About this grid** lists the numbers near the middle of the view, and what is true everywhere: 90° lines, same shapes, same areas, straight lines, Chebyshev, harmonic, slip-lines, separable. It checks many points, so treat it as strong evidence, not a proof. In 3D it shows the bend, spread, twist and uneven spread of each family.

It also lists facts about whole lines, for every line of an axis: what kind of curve it is, whether it closes, how far it turns in all, its sharpest and flattest spots, its bending energy, and in 3D its twist and writhe. Each fact says if it is the same for all of that axis's lines, or how it changes from one to the next.

It also says which moves of the page leave the grid as it was, such as a quarter turn or turning inside out, and the cross ratio of four lines in a row.

**Keep this true** locks right angles, shapes, areas, straight lines, equal-sided cells, Chebyshev, harmonic, slip-lines, circular lines, cell corners on a circle, or heat and waves that split into x and y (separable). In 3D also flat sides on every box, and Egorov. It switches off every setting that would break the lock.

### Many grids in one

Under **Your rule**, each row gives one part of the picture its own grid: where `x` or `y` is below or above a number, within a distance of the centre, or where your own rule holds, such as `x>0 and y>0`. **+ Add another grid** adds a row, up to 40, and every change shows at once. Where two rows cover the same place, the higher one wins.

With **Keep shape**, the app writes the equation out for each part. The **{ }** button beside a rule writes your own rule in pieces.

Also in the **Grid** panel:

- **How far to bend it** slides from the plain grid (0%) to yours (100%). **Play** runs it as an animation.
- **Keep lines at 90°** is on by default. When one axis bends, the other axis's lines meet at the centre of the rings, so every address has exactly one place. Turn it off to keep those lines parallel.
- **Show the plain grid behind** draws the ordinary grid under yours.

## Finding your way round

Press **Find anything**, or `Ctrl` + `K`, and type a word such as *foci*, *wind* or *Berry phase*. It searches the grids, sliders, tools, settings, examples and commands, and takes you there.

The **Grid** panel on the right has eight parts:

| Part | What it is for |
| --- | --- |
| **Ready-made** | Named grids |
| **Axes** | Sliders for each axis and for the whole grid |
| **Points** | Drop points that make a grid round them. They can move, follow, pull, merge, vanish, leave a trail, change colour by a rule and carry facts. Press `N` on the picture for the next point, and `Shift` + arrows to move it |
| **Your rule** | Type your own grid, or join several |
| **Tools** | Everything in [Tools](#tools) |
| **Meaning** | Choose what an address stands for |
| **Show** | Colours, locks and overlays |
| **Properties** | Everything that is true of the grid, of each axis and of any point, and the grid’s formula. **Add a property** puts any other one there, with a box for each number. All of them are commands too |

**On a phone**, the graph is on top and the panel below. Drag the bar between them to resize, push it down to hide the panel, or tap the open tab to hide and show it. Two fingers zoom and move the graph. Examples, Help, saving and the look of the graph are behind the menu button.

## Points with properties

Most famous grids are only a few points on plain paper. Each point has a position and these properties:

| Property | What it does |
| --- | --- |
| **Index** | How many turns the lines make round it: ½ is a focus, 1 a centre, 2 circles that all touch, −1 a crossing |
| **Strength** | How close the lines are |
| **Swirl** | How much the lines spiral |
| **Pull** | Draws nearby lines in, or pushes them out |

Open the headings under a point for everything else it can have:

| Heading | What is in it |
| --- | --- |
| **How its effect spreads** | How it fades, a soft middle, its shape (round, square, diamond, star, stretched, turned), which way it looks, and how sharp its edge is |
| **What it does nearby** | A whole grid of its own inside its reach, turning, stretching, tilting, ripples, a mirror, a hole that lines go round, and extra lines that start there |
| **What it acts on** | One address or all of them, which point goes first, which one wins where two overlap, and pinning the address at the point |
| **How it moves** | Speed, spin, orbit, and pulling on the other points. Press **Play** |
| **Copies and strength** | Copies in a ring, a row or a mirror, and a formula for its strength that can use your sliders |
| **In space** (3D) | Height, stretching it into a line or a ring, and tipping its axis |

In 3D an index makes a line straight up, a tipped line, or a ring round the z-axis.

One point of index 1 makes the log-polar grid. Two points of index ½ make the elliptic grid, and two of index 1 the bipolar one. Four of index ½ give Jacobi’s elliptic functions, and three give the Weierstrass ℘. A grid can have up to 12 points, and you can drag them.

There are two ways to mix points. **Each keeps its exact index** uses address = C ∫ dz / ((z − a)^m (z − b)^n …). **They add up, like charges** gives each point a term of its own. A dashed line marks where the lines can’t match up all the way round.

## Tools

**Make a grid**

| Tool | What it does |
| --- | --- |
| Rules along an axis | Bend, twist, crossing angle and steps that follow a formula |
| Symmetry | Repeats graphs, axes or a point by turning, mirroring, sliding, resizing or turning inside out. Says if it closes up, and shades one tile |
| Elliptic functions | sn, cn, dn and ℘, with their periods, zeros and poles |
| Rings round a curve | Rings that keep the same distance from each other round any oval, egg or rounded shape, with straight lines across them |
| Fit a shape | A grid that follows the edge of any shape, with up to 3 round holes, or flows round its outside |
| Polygon from its angles | The Schwarz–Christoffel map |
| Crowd the lines | More lines where a weight is big |
| Wrap round a surface (3D) | A layer of space round a surface |
| Ball made of pieces (3D) | Spheres cut from an icosahedron, cube and more, and Goldberg balls |

**Move it, bend light**

| Tool | What it does |
| --- | --- |
| Let it flow | A wind carries the grid. **Keep equation** moves a graph along with it, **Keep shape** holds it still |
| Bend light | A cloak, concentrator, rotator, lens and more, with light rays and what each would have to be made of |

**Draw more on top**

| Tool | What it does |
| --- | --- |
| Lines that cross at an angle | A third family, even with a changing angle, and whether it fits the other two |
| Stress lines | Follows the two directions of a table of numbers, and marks where they get confused |
| Where the grid gives up | Shades spots with no address and marks extreme cells |
| Calculus on a mesh | Slope, swirl, spread, and splitting a flow into its three parts |
| Where the numbers sit | The Arakawa A to E and MAC layouts |
| Lines on a surface (3D) | Most and least bent lines, slices and their partners, normals |
| Sky on one ball (3D) | The equatorial, ecliptic, galactic, supergalactic and horizontal systems together, with one star read in all five |
| Two families of surfaces (3D) | Where they cut, and if a third can cross both at 90° |

**Space and forces**

| Tool | What it does |
| --- | --- |
| Carry an arrow round | How much curved space turns it |
| Hidden field and its gauge | What changes with the gauge, and what never does |
| Two energy levels | Berry curvature, Berry phase and Chern number |

Boxes that take a number also take the name of a slider.

## What an address stands for

An address is two numbers, and they don’t have to mean a spot. In **Meaning**, choose a line, a circle, a triangle, a quantum state, a circle in 4D (Hopf), a plane, a line inside a plane, a set of three axes, a plane in 4D, a bell curve, a doughnut shape (torus), a robot arm, a line between two rulers (parallel coordinates), a wobble (the s-plane), a twist in a protein, or a mix of three things. Your equations stay the same, only the reading changes: with lines, `y = 3cos(x)` is every line through (3, 0). With two bell curves, it draws the shortest way from one to the other and gives their Fisher distance.

## Ready-made grids

In the formulas below, `z = x + iy` is the address and `w = X + iY` is where it really is. They leave out the shift that moves each centre to (0, 0).

| Grid | What it does |
|---|---|
| Plain | The ordinary grid |
| Tilted | The y-axis leans over |
| Polar | Rings, and lines from their centre |
| Log-polar | Polar, with rings that grow by a constant factor: radius `e^y` |
| Elliptic | Ellipses and hyperbolas around two foci: `w = sin(kz)/k` |
| Parabolic | Two families of parabolas around one focus: `w = (p/4)z²` |
| Bipolar | Circles through two points: `w = tan(kz)/k` |
| Spiral | Both families spiral around a centre: `w = (e^(βz) − 1)/β` |
| Two free points | Lines run between two points you can drag |
| Both points as one | The same grid when the two points are joined |
| Fan | The y-lines meet at a point |
| Two meeting points | Each family meets at its own point |
| Both axes bent | Two sets of rings |
| Isometric, Hexagonal, Light cone | Straight lines at 120° or turned by 45° |
| Barycentric, Trilinear | Shares of a triangle’s corners, and distances to its sides |
| Perspective | A flat floor seen by a camera, up to its horizon |
| Moving observer | Space and time for someone passing at 0.6 of light speed |
| Penrose diagram | All of flat space and time in one diamond |
| Expanding universe | Galaxies keep their address while space grows |
| Schwarzschild, Eddington–Finkelstein, Kruskal–Szekeres, Gullstrand–Painlevé, Isotropic, Bondi, Penrose | One black hole, seven ways, on the same page so you can compare them. The horizon and singularity are marked, and light runs at 45° |
| Action and angle | A swing: where it is in its cycle, and how big the swing is |
| Robot arm | The two joint angles of an arm. The spot is its hand |
| Phase and amplitude, Engine cycle (P–V) | Something that beats by itself, and a gas by its temperature and entropy |
| Hall chart, Nichols chart, Damping (z-plane) | Control loops |
| Terrain-following (sigma), Hybrid, Pressure and Density levels | How weather and ocean models count height |
| Tokamak cross-section, Boozer angle, Hamada angle | Magnetic surfaces in a fusion machine |
| Kepler orbits, Earthquake rays, Pseudorapidity, Beam ellipse | Planets by the clock, waves through rock, and particle beams |
| Mel, Bark and ERB scales, Eye to brain | How people hear and see |
| Log odds, Normal scores, Log ratios, Bell curves (natural and averages) | Chances, mixes and bell curves |
| Astrolabe, Cassini–Soldner, Polyconic, Oblique Mercator | More maps |
| Log x, Log y, Log both | Log paper. A power such as `y=x^3` is a straight line on Log both |
| Smith chart | Resistance and reactance, for radio engineers |
| Two distances | The address is how far you are from two points |
| Two angles | The address is two angles, seen from two points |
| Tangent circles | Circles that all touch at the centre |
| Hyperbolic, Hyperbolas, Rindler | Three grids made of hyperbolas |
| Three, four, five and six foci | Ovals where the distances to all the points multiply to the same number |
| Elliptic sine, Elliptic cosine | Jacobi's functions as grids |
| Cassini ovals, Inverse Cassini, Inverse elliptic, Cardioid, Rose | Classic curves used as grid lines |
| Tonnetz, Circle of fifths, Vowel chart | Notes, keys and vowels. In 3D there is also the Pitch spiral |
| Strike and dip net, Slant range | What geologists draw rock layers on, and the ground as a radar sees it |
| Weather front, Flow round a post | Geostrophic coordinates, and the lines water flows along |
| Maxwell | The field at the edge of two charged plates |
| Logarithmic, Ln tan, Ln cosh | More grids from field theory |
| Maps of the Earth | 21 projections, with longitude and latitude as the address: Mercator, Mollweide, Hammer, Gall–Peters, globe, cones, the Werner heart and more |
| Poincaré disc, Klein disc, Half-plane, Hyperbolic axes | The hyperbolic plane, four ways |
| Stretched | A different scale on x and y |
| Complex rule | Your own rule for `w`, such as `w = 6z/(6+z)` |
| Your own rule | Your own formulas for X and Y |

In 3D there are also Boyer–Lindquist (a turning black hole, with its horizon and the skin where nothing can stand still), prolate and oblate spheroidal, bispherical, toroidal, parabolic, tangent-sphere, cardioidal, ellipsoidal, confocal paraboloidal, conical and 6-sphere grids, the Riemann sphere, horospheres, six kinds of cyclide grid (bi-cyclide, flat-ring, disc, cap, Dupin and the general confocal ones), and many of the flat ones pulled into tubes.

The formula for each is in [`js/maths/systems.js`](js/maths/systems.js) and [`js/maths/more-systems.js`](js/maths/more-systems.js), and shows under **Your rule** when you pick it. These grids keep the numbers the books give them, so on some of them the centre isn't (0, 0). Sizes are picked to fit the view.

## One formula for many grids

Several of these are the same formula with different numbers. With two complex numbers α and β:

```
w = (e^((α−β)z) − 1) / (α e^((α−β)z) − β)
```

The grid lines run between the points `1/α` and `1/β`.

| Choose | You get |
|---|---|
| α = β = 0 | the plain grid |
| β = 0 | log-polar and spiral grids |
| α = ik, β = −ik | the bipolar grid, `tan(kz)/k` |
| α = β = c | circles that all touch at one point |

When α = β the formula reads 0/0, so the app uses its limit directly:

```
w = z / (1 + cz)      and   w = z   when c = 0
```

As with every grid, the result is then moved so its centre is at (0, 0).

To see it happen, choose **Two free points** and drag one point onto the other.

## What you can type

The full list, with a search box and examples you can click, is in the app under **Help**. A selection:

### Graphs

| Type | For |
|---|---|
| `y=sin(x)` | a function |
| `x^2+y^2=4` | any equation in x and y |
| `y>x^2/2-2` | a shaded area |
| `(3sin(3t), 3sin(2t))` | a curve with t |
| `r=3cos(4θ)` | a polar curve |
| `y={x<0: -x, x^2}` | a curve in pieces |
| `y = x^2 if x < 0 else 2x` | the same, in words |
| `y={x in [0, 3): x^2, 1}` | pieces by interval |
| `y=sin(x)+[-3...3]` | several curves at once |
| `a=2` | a slider, which can also play by itself |
| `y'=x-y` | a slope field |
| `ode(x-y,(0,1))` | one solution curve |
| `vectorfield(-y, x)` | an arrow field |
| `heat(sin(x)cos(y))` | a heat map |
| `complexplot(z^2-1)`, `mandelbrot()`, `julia(-0.4+0.65i)` | colour plots of complex functions |
| `a_n=a_{n-1}+a_{n-2}` with `a_1=1`, `a_2=1` | a sequence, drawn as dots |
| `y=x^2 {x>1 or x<-1}` | a condition with `and` or `or` |

**Pieces.** The **Pieces** button opens a small form with one row for each piece: the formula, where it starts and where it ends. It tells you about gaps and overlaps. On the graph, a filled dot means the end belongs to that piece, and a hollow dot means it doesn't.

### What kind of point is this?

| Type | For |
|---|---|
| `gridpoint(1/2)` | a point of any index: arms, total angle and missing angle |
| `fromarms(5)` | which index gives a point 5 arms |
| `foldedpoint(3)` | folded points and mirror corners (orbifold) |
| `curvepoint(y^2 = x^3, (0,0))` | cusp, node, tacnode or lonely point, with δ and μ |
| `stillpoint(y, -x-0.3y, (0,0))` | saddle, node, spiral or centre, with its index and growth rates |
| `zpoint((e^z-1)/z^3, 0)` | zero, pole, wild point or branch point |
| `circlepower((5,0), (0,0), 3)` | power of a point |
| `visiblepoint(4, 6)` | can you see this crossing from the middle? |
| `pointheight(3/4, 5/6)` | height of a point with fractions |
| `homogeneous([2,4,2])` | address with a scale, and points at infinity |
| `ellipticorder(0, 1, [2,3])` | how many times until it comes back (torsion order) |
| `pointdepth((0,0), (4,0), (4,4), (0,4), (2,2))` | how deep a point sits in a crowd (Tukey depth) |
| `ownspace((0,0), (4,0), (4,3), (0,4), (2,1.5))` | its own area and neighbours (Voronoi cell) |
| `pointroughness(abs(x-1)^0.6, 1)` | how rough a graph is at one point (Hölder) |
| `pointdensity(y > abs(x), (0,0))` | how much of a tiny disc is inside |
| `meetagain(1/4)` | where shortest paths meet again (conjugate point) |
| `cutpoints([1,2],[2,3],[3,1],[3,4],[4,5])` | ends, forks and points that hold a network together |
| `sitesymmetry(p4m, 0, 0)` | which moves keep a spot of a pattern still, and its Wyckoff letter |
| `pointinset(y > x^2, (1,1))` | inside, edge, crowded or alone, and an end or a fork |
| `numberkind(1+sqrt(2), pi^2, 3/4)` | fraction, algebraic or transcendental, with the equation it solves |
| `tangentcount(x^2+y^2=z^2, (0,0,0))` | smooth or not, and how many directions touch it |
| `jet(sin(x), 1, 3)` | height, slope, bend and so on at one point |
| `localdimension(abs(x)^(-1/2), 0)` | how crowded an amount is at one point |
| `multifractal(0.3, 1/3)` | which multifractal class a point is in |
| `localholes(x*y=0, (0,0))` | local holes (homology) at a point |
| `separable((0,0), (3,4))` | hausdorff: discs that keep two points apart |
| `pointspace([1], [1,2], [1,3])` | a small space from its open sets: closed and generic points |
| `genericpoint(y^2 = x^3)` | the generic point of a curve |

### Algebra and calculus

| Type | For |
|---|---|
| `solve(x^2=x+2)` | solve an equation |
| `solve(x^2+y^2=25, y=x+1)` | solve several together |
| `solve(x^2<4)` | solve an inequality |
| `factor(x^2-9)`, `expand((x+1)^3)`, `simplify(...)`, `partfrac(...)` | rearrange |
| `derivative(x sin(x))`, `antiderivative(x sin(x))` | slopes and integrals |
| `int(x^2,x,0,3)`, `sum(1/n^2,n,1,∞)` | an integral with limits, an endless sum |
| `limit(sin(x)/x, x, 0)` | a limit |
| `dsolve(y'=y, y(0)=1)`, `dsolve(y''+y=0)` | a differential equation, solved as a formula |
| `dsolve(y'''-y=0)`, `dsolve(y=x y'+y'^2)`, `dsolve(y''-x y=0)` | any order up to 6, more kinds, and a power series when there is no formula |
| `odesystem([[1,2],[2,1]], [1,0])`, `centermanifold(...)`, `legendretransform(...)` | systems, slow and fast parts, a curve told by its slopes |
| `laplace(sin(t))`, `invlaplace(1/(s^2+1))` | Laplace transforms, both ways |
| `taylor(sin(x),0,5)`, `fourier(x, 5)` | a series |
| `domain(sqrt(x))`, `range(x^2)`, `asymptotes(1/x)`, `period(sin(3x))` | facts about a function |
| `maximize(x(4-x))`, `minimize(x^2+y^2, x+y=4)` | the biggest or smallest value, with or without a condition |
| `completesquare(x^2+4x+1)`, `polydiv(x^3-1, x-1)`, `discriminant(...)` | more algebra |
| `arclength(x^2, 0, 1)`, `volume(sqrt(x), 0, 4)`, `surfacearea(x, 0, 1)` | lengths, and curves spun into solids |
| `nextterms(1, 4, 9, 16)` | a guess at what comes next |
| `truthtable(p and q)` | a truth table |
| `allsolutions(sin(x)=1/2)` | every answer, with `+ 2πn` |
| `eliminate(x=t^2, y=t^3, t)`, `resultant(...)`, `groebner(...)` | get rid of a letter |
| `prove((a+b)^2 = a^2+2a b+b^2)` | whether two sides are always equal |
| `residue(...)`, `poles(...)`, `laurent(...)`, `fouriertransform(...)` | complex and Fourier analysis |
| `gradient(x^2 y)`, `divergence(x^2, x y)`, `curl(-y, x)` | vector calculus |

Most of these have a **Show steps** button, from factoring and partial fractions to differential equations. So do many of the questions about numbers and matrices.

### Numbers, data and chance

- **Statistics:** mean, median, spread, correlation, t-test, histograms, box plots
- **Tests and intervals:** z, t, paired t, chi-squared, ANOVA and share tests, confidence intervals, sample size
- **Charts:** pie, bar, line, step, stem-and-leaf, residual plots
- **Distributions:** normal, t, chi-squared, F, binomial, Poisson, lognormal, gamma, beta, Weibull, Cauchy, geometric and more, several with their reverse
- **Chances with a picture:** `chance(normal, 90, 120, 100, 15)` works out the chance between two values and shades it. It knows 18 distributions
- **Spreadsheet:** cells with formulas such as `=A1*2` and `=SUM(A1:A5)`, which can use your sliders. Equations can use the cells too: `y = A1 x + B2`, or `mean(A1:A5)`
- **Tables:** type or paste data, or open a CSV file, then fit a line, parabola, cubic, exponential, logarithm, power or wave
- **Lists:** `[1...10]`, `[n^2 for n=[1...5]]`, sorting, running totals, filters
- **Matrices:** `A B`, `A+B` and `A^2` typed normally, determinant, inverse, multiply, row reduce, eigenvalues, eigenvectors, characteristic polynomial, and `dot` and `cross` for points
- **Complex numbers:** `(1+2i)(3-i)`, `e^(i pi)`
- **Whole numbers:** prime factors, divisors, prime checks, and every digit of answers like `50!` and `2^100`
- **Money:** loan payments, savings, interest
- **Units:** `5 km to miles`, `5 ft 6 in to cm`, `100 f to c`, `100 km/h to mph`

### Groups, knots and patterns

| Type | For |
|---|---|
| `group(D4)`, `groupsoforder(12)` | facts about finite groups |
| `knot(trefoil)`, `knot(3, 4)` | a knot, with its Alexander and Jones polynomials |
| `lattice(E8)`, `hasse(60)` | lattices of both kinds |
| `tiling(4.8.8)`, `penrose(5)`, `wallpaper(p4g)`, `net(dodecahedron)` | tilings, wallpaper patterns and unfolded solids |
| `venn(a and not b)`, `circuit((a and b) or not c)` | pictures of logic |
| `theorem(pythagoras)` | look up one of 105 theorems |
| `balance(C3H8 + O2 = CO2 + H2O)`, `molarmass(C6H12O6)` | chemistry |

### Turning, crystals, robots and cameras

| Type | For |
|---|---|
| `eulerangles(pi/2, 0, pi/6, zyx)`, `axisangle([1,1,1], 2pi/3)`, `rotation([[0,-1,0],[1,0,0],[0,0,1]])` | turn Euler angles, an axis, a quaternion or a table into all the others. All 12 orders work |
| `inertia([[0,0,0],[4,0,0],[0,3,0]],[1,1,1])`, `principalaxes(...)` | balance point and principal axes |
| `denavit([[pi/6,0,3,0],[pi/3,0,2,0]])` | where a robot’s hand ends up, from its Denavit–Hartenberg rows |
| `worldtoscreen(...)`, `screentoworld(...)` | world to view, clip and screen (NDC), and back |
| `hyperspherical([1,1,1,1])`, `fromhyperspherical(...)` | one distance and the rest angles, in any dimension |
| `miller(2, 3, infinity)`, `dspacing([1,1,1],[4,4,4,90,90,90])`, `reciprocallattice(...)` | crystal planes and the reciprocal lattice |
| `fractional(...)`, `fromfractional(...)` | places inside a crystal’s cell |
| `bondangle(...)`, `dihedral(...)`, `zmatrix(...)`, `fromzmatrix(...)` | molecules as distances, angles and twists |
| `fock([2,0,1])`, `ladder(4)` | particles in places (Fock states) |
| `mds(...)`, `tsne(...)` | squeeze a table of distances, or long rows, into a flat picture |

### From the sciences

Everything here is in **Help**, ready to press.

| For | Type |
|---|---|
| Sound and signals | `spectrogram`, `scalogram`, `wigner`, `cepstrum`, `mel`, `bark`, `erbrate` |
| Control loops and motion | `nyquist`, `bode`, `polezero`, `phaseportrait` |
| Mixes, chances and tables | `clr`, `ilr`, `logit`, `probit`, `pca`, `copula`, `naturalparams`, `dualprices`, `spectrallayout` |
| Molecules, crystals and stress | `jacobicoords`, `delocalized`, `chainframes`, `ramachandran`, `kpoint`, `brillouinzone`, `foldk`, `scattering`, `mohr`, `screw` |
| Beams, light and quantum states | `pseudorapidity`, `rapidity`, `twiss`, `photon`, `ramanshift`, `blochmix`, `stateangles`, `cayleyklein` |
| Codes and curves | `hilbert`, `morton`, `hough`, `bspline`, `nurbs`, `meanvalue`, `ellipticadd`, `padic`, `jinvariant` |
| Curves up close | `curvenumbers`, `evolute`, `involute`, `parallelcurve`, `pedalcurve`, `ribaucour`, `cesaro`, `whewell`, `supportcurve`, `curvegenus` |
| Surfaces and families of lines | `surfacecurvature`, `umbilics`, `willmore`, `ruled`, `linking`, `linefamily`, `godbillonvey`, `tetracyclic`, `pentaspherical` |
| Weights, data and choices | `naturalneighbour`, `harmonicweights`, `isomap`, `umap`, `shapemodes`, `elasticdistance`, `niche`, `stateprices`, `utility` |
| Rocks, crystals, particles and sites | `taup`, `ballmodes`, `zoneaxis`, `grain`, `guidingcentre`, `polyspherical`, `boneaxes`, `sitegrid`, `panorama`, `edwards` |
| Music and speech | `tonnetz`, `pitch`, `vowel` |
| Rocks, radar and weather fronts | `strikedip`, `twoplanes`, `slantrange`, `geostrophic` |
| Light, spins, scanners and machines | `stokes`, `majorana`, `bethe`, `talbot`, `ppm`, `gradientdir`, `gantry`, `eeg`, `fick`, `helmholtz`, `workoffset`, `toolpoint` |
| Bodies and scans | `talairach`, `dicomspot`, `jointangles`, `chromosome`, `geotransform` |

### Lists from other fields

**Orbits, the Sun and the universe**

| Type | For |
|---|---|
| `orbitvariables(1, 0.1, 10, 20, 30, 40)` | an orbit in Delaunay, Poincaré and equinoctial numbers |
| `fromequinoctial(0.99, 0.0642788, 0.0766044, 0.0822128, 0.0299230, 101.1)` | and back to ordinary elements |
| `properelements(0.15, 40, 0.05, 10)` | an asteroid’s own (proper) eccentricity |
| `hillframe([7000,0,0], [0,7.5,0], [7001,2,0.5], [0,7.499,0])` | one spacecraft seen from another (Hill frame, LVLH) |
| `clohessy([0,-1,0], [0,0,0], 0.0011, 3000)` | drifting near a space station (Clohessy–Wiltshire) |
| `sundisk(2026-12-25)` | sunspots: Stonyhurst and Carrington longitude |
| `sunmagnetic(30, 10, 120, 80)` | a spot on the Sun by its magnetic poles |
| `magnetosphere(2026-12-25, 12, 5, 2, 1)` | places round the Earth’s magnet: GSE, GSM and SM |
| `earthecliptic(2026-12-25, 0.5, 0.8, 0.1)` | spacecraft places: HEE and GSE |
| `cosmology(1)` | redshift to distance and age (comoving, proper, light-travel) |
| `kustaanheimo([1,2,0,1])` | four numbers that tame crashing orbits (KS, Levi-Civita) |

**Wells, surveys and earthquakes**

| Type | For |
|---|---|
| `wellpath([[0,0,0],[500,0,0],[1000,30,45],[1500,30,45]])` | path of a bent well from depth, tilt and direction |
| `focalmechanism(0, 90, 0)` | an earthquake’s two planes, and squeeze and pull axes |
| `chainage((0,0), (100,0), (100,50), (80,5))` | how far along a road or tunnel, and how far off it |
| `fromchainage((0,0), (100,0), (100,50), 120, 5)` | and back |
| `traverse((0,0), [0,100], [90,50], [180,100], [270,50])` | A survey by directions and distances |
| `crosstrack(51.5, -0.1, 40.7, -74, 53, -30)` | how far off a flight path (along-track, cross-track) |
| `affinefit([[0,0],[1,0],[0,1]], [[10,20],[12,20],[10,23]], (2,2))` | fit one grid onto another: photo marks, voxels, seismic lines |
| `datumframe([0,0,0],[10,0,0],[0,10,0], [0,1,5],[10,1,5], [2,5,5], [4,6,3])` | 3-2-1 datum frame of a part |
| `photocoords([0,0,1000], [0,0,0], 0.15, [100,50,0])` | A spot on an air photo (collinearity) |
| `omegak(25, 0.01)` | frequency and wavenumber of a wave (ω–k) |
| `offsetangle(500, 1000, 2000)` | offset to angle and time in seismic gathers |
| `watercontent(-100, 0.045, 0.43, 0.145, 2.68)` | how much water soil holds (van Genuchten) |
| `wavemodes(100, 1500, 50)` | sound trapped in shallow water (normal modes) |

**Cells on the Earth and directions**

| Type | For |
|---|---|
| `geohash(57.64911, 10.40744, 11)` | geohash of a place |
| `fromgeohash(u4pruydqqvj)` | and back |
| `stwocell(49.703498679, 11.770681595, 30)` | google S2 cell of a place |
| `healpix(16, 45, 45)` | HEALPix pixel of a spot in the sky |
| `cubeface([1,0.3,-0.2])` | A direction as cube map, octahedral and round picture |
| `fisheye([1,0,1], 100)` | where five kinds of lens put a direction |
| `disparity(800, 0.1, 20)` | distance from two pictures (stereo) |
| `epipolar([[0,0,0],[0,0,-1],[0,1,0]], (120, 80))` | the line a spot must be on in the second picture |
| `lightfield((1,2), (3,5), 4, 10)` | A ray by where it crosses two planes |

**Robots, planes and pushes**

| Type | For |
|---|---|
| `exponentials([0,0,1,0,0,0,90], [0,0,1,0,-3,0,-90], [5,0,0])` | robot arm as a product of exponentials |
| `dualquaternion([0,0,1], 90, [1,2,3], [1,0,0])` | A turn and a shift as a dual quaternion |
| `rodrigues([0.1,0.2,0.3])` | rodrigues vector to a turn |
| `orientation(35, 45, 10)` | crystal orientation from Bunge angles |
| `wrench([0,0,10], [2,0,0], [0,5,0], [0,0,1])` | several pushes as one wrench |
| `stretches([[1.2, 0.5], [0, 0.9]])` | split a stretch from a turn (deformation gradient) |
| `cracktip(1, 0, 0.1, 30)` | forces next to the tip of a crack |
| `gridstretch([[4, 1], [1, 2]])` | the cells a mesh metric asks for |
| `elementspot((0,0), (4,0), (5,3), (0,2), 0.5, 0)` | a spot inside a four-cornered element |
| `fabric([10, 25, 80, 95, 100, 170])` | which way the grains touch |
| `chainshape((0,0), (1,0), (1.5,0.9), (2.4,1.3), (3.4,1.2))` | how long, wide and stiff a chain of beads is |
| `wormchain(100, 50)` | a springy chain: how far apart its ends are |
| `equivalence(1, 17.2, 17.2)` | too much fuel, or too little? |
| `scalardissipation(0.0002, 50)` | how fast a mixture evens out |
| `moistair(25, 60)` | water, dew point and heat in air |
| `platesneeded(2.5, 0.95, 0.05, 0.5, 2)` | steps of a distilling column (McCabe–Thiele) |
| `pourbaix(1.229, 4, 4, 7)` | voltage against pH |
| `corrosion(-0.44, 0.000001, 0.06, 0, 0.0001, 0.12)` | where a rusting metal settles (Evans) |
| `timeprism((0,0), (3,4), 10, 1)` | everywhere you could have been |
| `isovist((0,0), [[2,-1,2,1.5],[-3,2,0,3],[-2,-2,-1,-3]], 6)` | what you can see from one spot |
| `variogram([0,1,2,3,4,5], [1,1.4,2.1,2,2.9,3.5], 1)` | how alike things are, by distance |
| `lagdistance(3, 4, 30, 2)` | distance when one direction counts more |
| `spectralangle([0.2,0.5,0.7], [0.4,0.9,1.5])` | how different two colours are, whatever the light |
| `turnsround((0,0), (2,0), (0,2), (-2,0), (0,-2))` | how many times a loop goes round a spot |
| `foldcorner([60, 90, 120, 90], 60)` | does this paper corner fold flat? |
| `treedistance([3, 2], [1, 4], 1)` | how far apart two family trees are |
| `mergetree([3, 1, 4, 0, 2, 1.5, 5])` | dips that fill and join as water rises |
| `cusp(-3, 1)` | where a system rests, and when it jumps |
| `armfreedom(2, 1, 30, 60)` | how freely a robot arm can move |
| `motionfield((0.2,0.1), 4, [0,0,1], [0,0.1,0])` | how a spot moves when the camera does |
| `opticalflow([1,0,1,2], [0,1,1,1], [-0.5,0.2,-0.3,-0.8])` | how a patch of picture moves |
| `ambisonics(90, 0)` | a sound’s direction in four channels |
| `steering(8, 0.05, 30, 2000)` | point a row of microphones |
| `waveguide(0.02286, 0.01016, 1, 0, 10000000000)` | what passes through a pipe |
| `gaussbeam(0.001, 0.000000633, 5)` | how a laser beam widens |
| `slowness(3000, 0.2, 0.1, 45)` | waves in layered rock |
| `upward(100, 50)` | gravity ripples from higher up |
| `wavekind(1, 0, -4)` | is it like waves, heat or a stretched sheet? |
| `wavecarried(50, 340, 1.4)` | two numbers that ride along with sound |
| `birkhoff(1, 0, -0.0416667)` | does a bigger swing go faster? |
| `heisenberg((1,0,0), (0,1,0))` | moves whose order matters |
| `sidewaysdistance(0, 0, 1)` | the shortest way when only level moves are allowed |
| `conformalpoint((1,2), (4,6))` | points as five numbers |
| `gaussmap(x^2-y^2, 0.5, 0.5)` | which way a surface faces |
| `surfaceframe(x^2+y^2, cos(t), sin(t), 0)` | the axes that ride on a surface path |
| `offsetarea(12, 14, 2)` | grow a shape outwards |
| `addressparts(0x1F3A4, 64, 128)` | cut a memory address into parts |
| `dnaspan(5, 9)` | one stretch of DNA, counted each way |
| `stepmap(50, 10, 100, [1,2,4])` | turn a range into steps |
| `onewaydistance(0, 3, 1, 2)` | going back costs more |
| `clocktwice(2016-11-06 01:30, America/New_York)` | a time that happened twice, or never |
| `wrapto(200, 0, 180, 1)` | put a number back on the circle |
| `climb(25, 0, 10, 0, 5)` | go round, and climb each lap |
| `quasiticks(0.618034, 8)` | ticks picked by a hidden axis |
| `forkrule([1,1,-2], 1, 2)` | do the slopes at a fork add up? |
| `liefactor(18, 27.5, 0.6, 5.3)` | does a chart exaggerate? |
| `middlescale(15, 10, 25)` | the middle scale of a straight-line chart |
| `bestrange(3.2, 6.96, 1)` | round ends for an axis |
| `opticsign(1.544, 1.544, 1.553)` | is a crystal positive or negative? |
| `b=backlash(a, 0.5)` | a loose fit: moves only once the gap is taken up |
| `b=latch(a, 1, 3)` | turns on at 3, off again at 1 |
| `b=highest(a)` | the most a has ever been. lowest(a) too |
| `b=before(a)` | what a was before the last change |
| `b=lastway(a)` | 1 going up, −1 going down |
| `y=deadzone(x, 0.125, 0.925)` | a joystick’s dead zone |
| `envelope(y=t x-t^2, -4, 4)` | the edge a family of curves leans on |
| `beltrami(x+0.3x, y, 1, 1)` | how far a map squashes circles |
| `similaritycurvature((e^(0.2t)cos(t), e^(0.2t)sin(t)), 1)` | a bend that ignores size |
| `cornerexponent(270)` | how lines and flows behave at a corner |
| `husimi(1, 1, 0)` | a quantum spring, never below 0 |
| `detectorspot(1.2, -0.5, 3.1)` | a spot in a particle detector |
| `contourtree(e^(-(x-2)^2-y^2)+0.7e^(-(x+2)^2-y^2), -5, 5)` | every peak, dip and pass, and how they join |
| `schwarzian(e^(2x), 1)` | how far from a circle-keeping map |
| `puiseux(y^2 = x^3)` | how a curve leaves a sharp point |
| `commute((1, 0, 0), (0, 1, x), (0,0,0))` | does the order of two moves matter? |
| `motionrule((v^2+x^2 w^2)/2+1/x)` | equations of motion from the energy |
| `stresspath(300, 100, 1.2, 250)` | squeezed soil: does it hold? |
| `pseudotorsion([0,0,0],[2,3,1],[5,3,3],[6,6,5],[9,6,7])` | two twists of an RNA letter |
| `vivaldi([0,0,5], [30,40,10], 80)` | how long a message will take |
| `sky(equatorial to ecliptic, 80, 20, 1850)` | the sky by another year’s axes |
| `pdesolve(u_t = u_xx, u(0,t) = 0, u(1,t) = 0, u(x,0) = x(1-x))` | a rod that cools at both ends |
| `pdesolve(u_t = u_xx, u(x,0) = e^(-x^2))` | heat spreading out |
| `pdesolve(u_tt = 4u_xx, u(x,0) = e^(-x^2))` | a wave that splits in two |
| `pdesolve(u_tt = u_xx, u(0,t) = 0, u(pi,t) = 0, u(x,0) = sin(x)+sin(3x))` | a plucked string |
| `pdesolve(u_xx+u_yy = 0, u(x,0) = cos(2x))` | a stretched sheet (Laplace) |
| `pdesolve(u_t+x u_x = 0, u(x,0) = sin(x))` | something carried along by a flow |
| `pdesolve(u_t+u u_x = 0, u(x,0) = e^(-x^2))` | a wave that breaks |
| `pdesolve(u_t+6u u_x+u_xxx = 0)` | a wave that never changes shape |
| `pdesolve(u_t = u_xx+u_yy, u(x,y,0) = sin(x) sin(2y))` | heat on a sheet |
| `reebgraph((sqrt(x^2+z^2)-2)^2+y^2=0.5)` | slice a closed surface and count its holes |
| `criticalpoint(x^3-3x y^2, (0,0))` | Which kind of flat spot: ways down, flat ways, family (A, D, E and on) |
| `mapkind((x, y^3+x y), (0,0))` | Does a map fold there, or make a cusp? |
| `surfacepoint((x y, x, y^2), (0,0))` | Smooth, a pinch, or sheets crossing? |
| `pointlimits(abs(x), 0)` | Both sides, jump, corner, how smooth |
| `convergenceradius(1/(1+x^2), 0)` | How far a power series works |
| `pointradii(torus, 10, 6)` | Safe, convex and focal radius, shortest loop |
| `curvereach((2cos(t), sin(t)), 0, 2pi)` | How thick you can make a curve |
| `curvefacts(x^2/4+y^2=1)` | Everything about a curve: size, bends, loops, symmetry |
| `algebrafacts(x^4+y^4=1)` | What its equation says: degree, class, genus, flexes, asymptotes |
| `curvelocks(x^2+y^2=1, logpolar)` | Keep equation against Keep shape |
| `gridunits(x^2+y^2=1, tilted)` | Lengths, areas and angles in grid units |
| `keepcurve(y=x, polar, length, 0, 1)` | Bend a curve but keep one thing about it |
| `gridcrossings(x^2+y^2=1)` | A curve against the lines of the grid |
| `naturalequation((cos(t)+t sin(t), sin(t)-t cos(t)), 0.5, 4)` | A curve told by its own bend (Cesàro and Whewell) |
| `polarform(y=x^2)` | An equation in r and θ |
| `pedalequation((e^(0.2t)cos(t), e^(0.2t)sin(t)), 0, 6)` | Pedal equation: tangent distance against distance |
| `widthof(x^2/4+y^2=1)` | How wide it is, every way (support function) |
| `chaincode(x^2+y^2=4, 0.5)` | A curve as steps from dot to dot |
| `curvegap(x^2+y^2=1, x^2+y^2=1.21)` | How far apart two curves are (Hausdorff, Fréchet) |
| `curvemotion((2cos(t), sin(t)), 0, 2pi)` | Moving along a curve: speed, jerk, action, what is kept |
| `hodograph((2cos(t), sin(t)), 0, 2pi)` | The velocity arrow’s own curve (hodograph) |
| `functionfacts(2sin(3x+1))` | What a curve does as a function |
| `graphtotals(x^3-3x, -2, 2)` | Steepest slope, total up and down, average height |
| `ruleof(2sin(3x))` | The rule with slopes that a curve obeys |
| `curveflux(x^2+y^2=1, (x, y))` | How much of a field crosses a curve |
| `weightedlength(x^2+y^2=1, x^2+y^2)` | Length where some places count more |
| `curvewaves((2cos(t)+cos(3t), 2sin(t)-sin(3t)))` | A closed curve from wheels on wheels (Fourier) |
| `roadbank(x^2/400+y^2/100=1, 8)` | How far a road has to lean in its bends |
| `loopenergy(x^2/4+y^2=1)` | How tight a loop is: Möbius energy and ropelength |
| `humoments(x^2/4+y^2=1)` | Seven numbers of a shape (Hu) |
| `middleline(x^2/9+y^2=1)` | Middle line of a shape (skeleton) |
| `blurredbends(((3+cos(4t))cos(t), (3+cos(4t))sin(t)))` | Where a curve bends as it is blurred |
| `neighbourlayout(x^2/4+y^2=1, x^2/9+y^2=1)` | What each spot of a shape sees, or how alike two shapes are |
| `smoothingfate(((3+cos(4t))cos(t), (3+cos(4t))sin(t)))` | What a curve becomes as its bumps melt away |
| `crosscurves(x^2+y^2)` | Curves that cross a family at 90° |
| `isogonal(45, polar, (1,0), 3)` | A path at one angle to the grid lines |
| `fitgap([[0,0.1],[1,0.9],[2,2.2],[3,2.8]], x)` | How well a curve fits spots, with its band |
| `knotof((sin(t)+2sin(2t), cos(t)-2cos(2t), -sin(3t)))` | Which knot a path in space makes |
| `twopins(x^2/4+y^2/3=1, (-1, 0), (1, 0))` | A curve by its distances from two pins (bipolar equation) |
| `circlemirror((x^2+y^2)^2-2(x^2-y^2)+1=0.6561)` | Circles that mirror a curve into itself |
| `shapefingerprint(x^2/4+y^2=1)` | A fingerprint that every moved copy shares |
| `clearstrip(1150, 425)` | Clear strip a driver needs beside a bend |
| `morphfacts((x+y/2, y*sqrt(3)/2), 0.5)` | Half way from flat to bent, three ways |
| `labeltwist(x^2-c)` | Do the labels come back after a loop? |
| `easingfacts(3t^2-2t^3)` | How a run speeds up and slows down |
| `easingfacts(spring, 0.3)` | A run that springs past the end |
| `wagonwheel(8, 2.9, 24)` | Why wheels seem to turn backwards on film |
| `flickerfuse(100)` | When flicker looks steady |
| `intervalfit([1, 3], [2, 5], 4)` | How two spans of time sit (13 ways) |
| `eventorder(ab, bc, ad, de)` | Order without a clock (Lamport) |
| `timelogic([1,1,0,1], [0,0,1,0])` | Next, always, some day, until |
| `clockdrift(20, 0.5, 2, 30)` | A clock that runs a little wrong |
| `timescales(2026-12-26)` | Atomic, GPS and Unix time, and leap seconds |
| `timeunits(1000000)` | Seconds in other units |
| `movingview(0.6, 0, 0, 0, 1)` | Same time for you, not for someone moving |
| `pitchshift(440, 30)` | Ticks from something that moves (Doppler) |
| `lawfacts(-x-0.4v, 2)` | What a law of change does: rest, swing, chaos |
| `lawfacts(-x, 2, 0.3)` | A law shaken by chance |
| `delaylaw(1, 1.2)` | A law that knows things late |
| `predictlimit(0.9, 0.000001, 1)` | How long chaos can be foretold |
| `seriesfacts([3,5,8,6,4,6,9,7,5,7,10,8,6,8,11,9])` | Trend, season and memory of a list |
| `spiraltime([1,2,3,2,1,2,3,2,1,2,3,2], 4)` | Time wound into a spiral |
| `boxvolume([1,0,0], [1,2,0], [1,1,3])` | Cross product, triple product and hand |
| `turnorder(x 90, y 90)` | Turns in space: the order matters |
| `gimballock(30, 85, 10)` | When three turning angles lock |
| `gridinspace((x*y*cos(z), x*y*sin(z), (y^2-x^2)/2), (1, 1.5, 0.7), 0, 2, 0, 2, 0, 2pi)` | Everything that follows from a 3D grid |
| `spacebend(1, sin(x)^2, sin(x)^2 sin(y)^2, (1, 1, 1))` | How space bends under your own ruler |
| `modelspace(nil)` | The 8 kinds of space |
| `closedspace(dicosm)` | The 10 ways to close flat space |
| `spacegroup(225)` | The 230 patterns that fill space |
| `solidholes(x^2+y^2+z^2 < 4)` | Pieces, tunnels and hollows of a solid |
| `solidfacts(dodecahedron)` | A solid with flat faces |
| `regularsolids(4)` | Perfect solids in any dimension |
| `ballpacking(3)` | How well balls pack, and how many touch |
| `foamcell(kelvin)` | Cells with the least wall |
| `cellquality([[0,0,0],[1,0,0],[0,1,0],[0,0,1]])` | How good a 3D mesh cell is |
| `cutcurve(x^2+y^2+z^2=4, z=x/2)` | Where two surfaces cut each other |
| `flowinspace((-y, x, 1), (1, 0, 0))` | A flow in space: spin, corkscrew, still spots |
| `fourslice(tesseract, 0.3, 20, 50)` | A slice of a 4D shape |
| `fourshadow(tesseract, 20, 50)` | The shadow of a 4D shape |
| `orbitsin(3)` | Orbits in other dimensions |
| `pulsesin(3)` | Does a clap leave a tail? |
| `mirrortest(spin)` | What a mirror does to it |
| `pagefacts(torus)` | What a page is: handles, sides, edges, loops, and what they force |
| `pagefacts(sphere, 0, 0, [2,3,7])` | A page with cone points |
| `gluingword(abAB)` | Glue the sides of a shape and see what page it makes |
| `toruspage(4, 3, 1)` | A doughnut from a flat sheet, and its shape number τ |
| `conepage(270)` | A page with a wedge cut out |
| `pagecircle(1, 1)` | A circle on a ball or a saddle page |
| `screenfacts(1920, 1080, 15.6, 60)` | Your screen as a page |
| `thicksheet(0.1, 7)` | Folding real paper, which is thick |
| `fractalpage(8, 3)` | A page made of smaller copies of itself |
| `rulercheck(city)` | What a ruler makes of the page: its circle, its π, its areas |
| `rulersign(1, 0, -1)` | A ruler with a minus sign, as for space and time |
| `distancetable([[0,3,4],[3,0,5],[4,5,0]])` | Is this table of distances a proper ruler? |
| `newruler(d/(1+d))` | A new ruler from an old one |
| `measuringstep((t, sin(t)+sin(3t)/2+sin(9t)/4+sin(27t)/8+sin(81t)/16), 0, 6)` | A length that depends on the ruler (coastline effect) |
| `datadistance(edit, kitten, sitting)` | Distances for words and data |
| `datadistance(mahalanobis, [1,1], [0,0], [[0,0],[1,1],[2,1],[1,3]])` | Distance counted in usual spreads |
| `densitydistance([[0,0],[1,0.8],[2,1],[3,0.8],[4,0]], 1, 5, 3)` | The way that keeps to crowded places |
| `warpedruler(sin(r))` | A page from a rule for going round |
| `arrowcarry((0, 0.2x), (0.1, 0), (cos(t), sin(t)))` | Your own rule for carrying arrows: twist and drift |
| `roundabout(0, 0, 1)` | When you may not go straight up |
| `scaleeffect(2)` | What changes when every length is doubled |
| `wholecurve(y=x^2)` | A curve from end to end, both ends for ever |
| `surfacefacts(x^2+y^2+z^2=1)` | Everything about a surface: area, space inside, holes, bend |
| `keepspace(x^2+y^2+z^2=1, (x+y/2, y, 2z), volume)` | Bend a curve or surface in space but keep one thing |
| `sightdistance(x^2+y^2=90000, 6, 25)` | How far a driver sees round a bend |
| `slidetime((t-sin(t), cos(t)-1), 0, pi)` | Time to slide down a curve, from each start |
| `hangforce(y=2cosh(x/2), -3, 3, 5)` | The pull in a chain of that shape |
| `stiffnesslength((t, 0.4sin(3t)+0.3sin(5.3t)+0.2cos(8.1t)), 0, 60)` | How far a thread keeps its way (persistence length) |
| `projectivelength(y=x^4, 1, 2)` | A length that every camera angle agrees on |
| `colourblind(#ff5a9d, #ff9a3c, #33c2a8)` | Can everyone tell these colours apart? |
| `windingnumber((3cos(t)+cos(3t), 2sin(2t)), (2,0))` | How often a curve goes round a point |
| `normalcone((0,0),(4,0),(5,3),(1,4), 2)` | Every way that points straight out of a corner |
| `cornerkind([4,4,4])` | Shapes round a corner: point, flat or ripple |
| `indexbudget(torus, 1/4, 1/4)` | What the other special points must add up to |
| `defectpair(1/2, -1/2, 4, 0.1)` | How two special points pull, and when they meet |
| `wrapnumber((x, y, z), (0,0,0))` | Charge of a 3D spot (hedgehog, Weyl, Bloch) |
| `lightdefect(1+x, i(1-x)+y, (0,0))` | C, L and V points of light |
| `zerogap((y, x-1), (x, y-0.2), (0,0))` | Gap between the still spots of two fields |
| `oddspace(comb)` | Comb, earring and other odd spaces |
| `pointword(ultrafilter)` | Filter, locale, horizon, anyon and more, in words |
| `berkovich(5, 0, 1/25)` | Type I, II or III on the p-adic tree |
| `residuefield(x^3+x+1, 2)` | Points of a line over a small prime |
| `nodescores([1,2],[2,3],[3,1],[3,4],[4,5])` | Traffic, closeness, triangles, core of each dot |
| `edgecurvature([1,2],[2,3],[3,1],[3,4],[4,5])` | How a network bends (Forman, Ollivier) |
| `trianglecenter((0,0), (6,0), (1,4), 13)` | Triangle centres X(1) to X(21), partners |
| `radicalcenter((0,0),1, (4,0),2, (1,3),1)` | Same power for three circles |
| `instantcenter((0,0),(1,0), (0,2),(-1,0))` | What a moving piece turns round |
| `fitinfluence([1,2,3,4,10], [2,3,5,4,9])` | Which points swing a fit (leverage, Cook) |
| `lonelyscore((0,0),(1,0),(0,1),(1,1),(6,5), 2)` | Points that stand apart |
| `intrinsicdimension([[0,0,0],[1,1,0.1],[2,2,0],[3.1,3,0],[4,4.2,0.1],[5.3,5,0]])` | How many numbers the data really needs |
| `uncertaintyellipse([[4,1],[1,2]], (0,0), 0.95)` | Ellipse a guess falls in |
| `lidarpoint(82, 5, 812, -4, 17)` | Read one point of a laser scan |
| `fontcurve([[0,0,1],[0,4,0],[4,4,0],[4,0,1]])` | A letter outline, as fonts store it |
| `creasecurve([[0,0],[4,0],[4,3],[0,3]], [0,1,0.5,0])` | Smooth a shape, keep some corners sharp |
| `bevelcorners([[0,0],[4,0],[4,3],[0,3]], [0,1,0.5,1], 1)` | Cut the corners off |
| `skinpoint((2,0), [0.4,0.6], [[0,0,0,0,0],[1,0,90,0,0]])` | A point that follows several bones |
| `cyclepoint(z^2-1, 0)` | Period, multiplier, calm or chaotic |
| `landingrays(-1, (1-sqrt(5))/2)` | Outside rays that end at a point |
| `lyapunov(3.9x(1-x), 0.3)` | Chaos or not |
| `rotationnumber(x+0.3+0.1sin(2pi x), 0)` | How far round each step goes |
| `bifurcationtype(a x-x^3, 0, 0)` | Fold, pitchfork, transcritical or doubling |
| `lagrangepoints(0.0121505)` | Five places that keep up with two bodies |
| `hillsphere(149600000, 0.0167, 1, 332946)` | How far out a planet keeps a moon |
| `lightorder((0,0), (5,3))` | Could one event cause the other? |
| `joincheck(x, 2x, 0)` | Do two curves meet smoothly? Gap, corner, spacing, bend |
| `seamcheck((x, y), (2x, y), (0, 1))` | Do two grids match along a seam? |
| `errorgrowth(x^2-1, 1.001)` | How much a small slip grows (condition number) |
| `roundstep(1000, 0.00000001)` | The computer’s smallest step there, and jagged centres |
| `looptwist(x^2+y^2+z^2=4, (2,0,0), 0.5)` | Carry an arrow round a loop: how far does it turn? |
| `conecap(270, 0.5)` | Round off a cone’s tip |
| `delaypath(-w, 1, 1, 20)` | A path that depends on what it was a while ago |
| `tangentcone(y^2 = x^2+x^3, (0,0))` | What is left when you zoom in for ever |
| `blowup(y^2 = x^2+x^3, (0,0))` | Swap the point for a line of directions |
| `turningnumber((sin(t), sin(2t)))` | Full turns made along a curve |
| `invertpoint((1,0), (0,0), 2)` | Partner of a point through a circle |
| `curveroom((2cos(t), sin(t)), 0, 2pi, 0)` | How much room a curve has at one point |
| `solidangle([1,0,0], [0,1,0], [0,0,1])` | How much of the view a 3D corner fills |
| `farheight((3,1), (1,1))` | How far ahead, seen from infinitely far away |
| `copiesof(torus, 10, 6, (1,2))` | Every copy of a point on an unrolled page |
| `pointradii(x^2+y^2+z^2=4, (2,0,0))` | Safe radius on any surface you type |
| `endsup(y, x-x^3-0.3y, (1,1))` | Where a flow takes a point |
| `basins(z-(z^3-1)/(3z^2))` | Colour the page by where each spot ends up |
| `saddleroads(y, x-x^3)` | Where the roads from each pass lead |
| `flowlines(1, cos(t), (0,0), 6)` | Path line, streak line and streamline |
| `comesback(mod(x+sqrt(2), 1), 0.2, 0.01)` | Does it come back near its start? |
| `hopfpoint(a x-y-x(x^2+y^2), x+a y-y(x^2+y^2), (0,0), 0)` | Is a loop born there? (Hopf) |
| `facelist([1,2,3],[1,3,4],[1,4,2],[2,4,3])` | Is this mesh closed? Handles, rims, sides |
| `dualcell((0,0), (4,0), (1,3))` | Weights that link a mesh to its crossing mesh |
| `edgeflip((0,0), (4,0), (2,0.8), (2,-0.8))` | Swap this edge for the other diagonal? |
| `cutcell(x^2+y^2-4, (1.5,1.5), 1)` | How much of a cell is inside a shape |
| `regrid([1, 3, 2, 5], 6)` | Move averages to other cells, losing nothing |
| `multigrid(64)` | Why many grids beat one |
| `circlepacking([1,2,3],[1,3,4],[1,4,5],[1,5,6],[1,6,2])` | One touching circle for each corner |
| `inversivedistance((0,0), 1, (3,0), 1)` | One number for how two circles sit |
| `subdivide(cube, catmull, 2)` | Smooth a solid by cutting its faces (draws in 3D) |
| `tissuecell([[0,0],[2,0],[2.4,1.4],[1,2.4],[-0.4,1.4]], 3, 3.7)` | Shape number and energy of a living cell |
| `dividecell([[0,0],[4,0],[4,2],[0,2]])` | Split a cell across its long way |
| `neighbourswap((0,0), (0.4,0), 0.5)` | Two cells let go, two others touch (T1) |
| `morphogen(1, 0.04, 10, [6, 2])` | Where a fading signal crosses its marks |
| `drainage([[9,8,7,8],[8,6,5,7],[7,5,3,6],[6,4,1,5]], 1)` | Flow, stream order, height above the stream |
| `fluxmap(y^2/2-x^2/2+x^4/4, (0.5,0))` | O-points, X-points and the edge line |
| `magneticisland(2, 0.5, 30)` | Inside a magnetic island or not |
| `fluxtube(5, 0.01, 2.5, 3)` | How a bundle of field lines widens |
| `faultstress([[1,0,0],[0,2,0],[0,0,3]], 0, 60)` | Which way a fault wants to slip |
| `directororder([10, 20, 185, 200, 15])` | Do rods line up? Do arrows? |
| `foldtiling(8, 3)` | A pattern with 5 to 14-fold order that never repeats |
| `pinwheel(3)` | Triangles pointing every way |
| `rauzy(1500)` | A fractal that tiles the page |
| `cutproject((sqrt(5)-1)/2, 1, 0)` | A strip of square paper dropped onto a line |
| `modulatedchain(1, 0.618, 0.1, 0)` | A crystal with a wave through it |
| `crystalcell(fcc)` | Neighbours and packing of sc, bcc, fcc, hcp, diamond |
| `hexspot((2.3, 1.1), 1)` | Which hexagon or triangle a spot is in |
| `gaussfactor(7, 4)` | Split 7 + 4i into primes |
| `eisenfactor(5, 2)` | The same on a triangle grid |
| `cyclotomic(12)` | The new steps round a circle |
| `finitefield(2, 3)` | A number system with 8 numbers |
| `honeycomb(1, 1, -20)` | Ribs that make it fatter when pulled |
| `rotatingsquares(1, 30)` | Hinged squares |
| `bandgap(1, 2, 100)` | Pitches a chain won’t carry |
| `barcount(8, 13, 2)` | Enough bars to be stiff? |
| `graphwaves([1,2,1], [2,3,1], [2,4,1.5])` | Notes of a net of wires |
| `plaquettes([[0,0],[90,90]], [[0,0,0]])` | Field in each square from turns on its links |
| `causalset((0,0), (1,0.5), (1,-0.6), (2,0), (3,0.2))` | Events, and who can cause whom |
| `sprinkle(40)` | Random events in a diamond of space-time |
| `tetraedges([1,1,1,1,1,1])` | Angles and missing angle from edge lengths alone |
| `hingebend([70.5288,70.5288,70.5288,70.5288,70.5288], 1)` | Curvature round one hinge |
| `worldsheet((cos(s)cos(t), sin(s)cos(t)), 0, 2pi, 0, pi/2)` | Area a moving string sweeps out |
| `timeslab(340, 0.5, 0.001)` | Is this time step safe? |
| `indicatrix(sqrt(x^2+y^2)+0.4x)` | A ruler that depends on direction |
| `velocityset(D2Q9, 1, (0.1,0))` | Ways to go in a lattice Boltzmann flow |
| `shocktube([1,0,1], [0.125,0,0.1])` | Two gases and a vanishing wall |
| `jumpwave(2, 0)` | Does a step stay sharp or fan out? |
| `partscheck(sin(x), x^2, 0, 1, 10)` | Integration by parts, exact on dots |
| `transportplan([3,2], [1,4], [[1,4],[2,1]])` | Cheapest way to move piles into holes |
| `blurredplan([3,2], [1,4], [[1,4],[2,1]], 0.5)` | The same, blurred (Sinkhorn) |
| `transportmap(1, x, 0, 1)` | Move one pile along a line into another |
| `middlepile([[0,1,2],[4,8,9]], [1,1])` | The pile halfway between piles |
| `belltransport([0,0], [[1,0],[0,1]], [3,1], [[4,0],[0,1]])` | Turn one bell cloud into another |
| `slicedistance([[0,0],[1,0],[0,1]], [[3,0],[4,0],[3,1]])` | Compare clouds by their shadows |
| `growormove(1, 4, 1.2)` | Distance when stuff may move or grow |
| `codebook([1,2,2,3,10,11,12,30], 3)` | The best few numbers to stand for many |
| `powerdiagram([[0,0],[3,0],[1,3]], [0,2,0])` | Cells where some spots count more |
| `fairshare([[0,0],[3,0],[1,3],[3,3]], [1,1,2,1])` | Cells of exactly the size you ask for |
| `evencells(30, 40)` | Spots that spread out evenly |
| `bluenoise(0.6)` | Scattered dots, never crowded |
| `farthestpoints(25)` | Always the furthest spot next |
| `basisbumps([0,0,0,1,2,3,3,3], 2)` | The bumps a spline is made of |
| `knotinsert([0,0,0,1,2,2,2], [[0,0],[1,3],[3,3],[4,0]], 0.5)` | One more handle, same curve |
| `raisedegree([[0,0],[1,3],[4,0]])` | One power higher, same curve |
| `zoombumps(2, 3, 7)` | Fine detail in one stretch only |
| `brokenfit(sin(3x), 0, 2, 4, 1)` | Pieces that needn’t meet |
| `chebfit(e^x, 6)` | A curve as a few waves |
| `gridnodes(lobatto, 6)` | Best spots to look at a curve, with weights |
| `sparsegrid(4)` | Few dots, nearly as good as many |
| `polyweights([[0,0],[4,0],[5,3],[1,4]], (2,2), 1)` | Corner weights with a dial |
| `entropyweights([[0,0],[4,0],[5,3],[1,4]], (2,2))` | The most even corner weights |
| `chordweights([[0,0],[4,0],[5,3],[1,4]], (2,2))` | Corner weights from every chord |
| `scatterfit([[0,0,1],[2,0,3],[0,2,2],[2,2,6],[1,1,2]], 0.7, (1,0.5))` | Bells through scattered values |
| `movingfit([[0,1],[1,2],[2,1.5],[3,3],[4,4]], 1, 2.5)` | A smooth curve near scattered points |
| `particledensity([0, 0.5, 1, 1.5, 2.2, 3], 0.7, 1.2)` | A fluid as loose particles |
| `slopeweights([0, 0.7, 1.5, 3], 1, 1)` | Slope from values at any spots |
| `tensortrain([1,2,2,4,3,6,6,12], [2,2,2])` | A big block of numbers as a chain of small ones |
| `mirrorgrid(G2, affine)` | Pages cut up by mirrors (A2, B2, G2 … E8) |
| `hypertiling(7, 3)` | Seven-sided tiles, three at a corner |
| `hypertiling(3, inf)` | Triangles with corners endlessly far away |
| `mirrorhoneycomb(4, 3, 5)` | Space filled with solids, any name (3D) |
| `horogrid(0.5)` | Grid of horocycles, or even distances |
| `socolar(4)` | The one tile that never repeats |
| `timetriangles(8, 14)` | Random space and time from triangles |
| `cellcode((2,2,0))` | Name boxes, faces, edges and corners by number |
| `automaton(30, 40)` | Each row from the one above, by rule number |
| `automaton(214, 40, reversible)` | One that can run backwards |
| `cellrule(3.9 (a+2b+c)/4 (1-(a+2b+c)/4), 24, [0.2,0.5,0.2])` | Your own rule, with any numbers |
| `life(glider, 12)` | The game of life, with your own rule too |
| `blockautomaton([[0,0],[1,1],[2,1],[5,4]], 20, critters)` | Blocks of four that never lose anything |
| `netautomaton([[1,2],[2,3],[3,4],[4,5],[5,1],[1,3]], [1], [1], [1,2], 6)` | The same game on a network |
| `hyperautomaton(7, 3, [1], [], 4)` | And on a saddle-shaped tiling |
| `meshholes([1,2,3],[1,3,4],[1,4,2],[2,4,3])` | Loops, rooms and twists of a mesh |
| `persistence([[2,0],[1.7,1],[1,1.8],[0,2],[-1.1,1.7],[-1.8,1],[-2,0],[-1.7,-1.1],[-1,-1.7],[0,-2],[0.9,-1.8],[1.8,-0.9]])` | Which loops in some spots are real |
| `meshedit(collapse(1,2), [1,2,3],[1,3,4],[1,4,2],[2,4,3])` | Collapse, split, flip, fuse, spike, open |
| `curveflow([[3,0],[1,1],[0,3],[-1,1],[-3,0],[-1,-1],[0,-3],[1,-1]], shorten, 0.6)` | A shape that pulls itself smooth |
| `roundflow(3, 2)` | When a ball shrinks away, by each flow |
| `cutlocus((cos(u)(3+cos(v)), sin(u)(3+cos(v)), sin(v)), (0,0))` | Where straight stops being shortest (3D) |
| `sheets(y^3 - 3y - x)` | How answers swap when x walks round |
| `lamenet((u cos(v), u sin(v), w), (2,1,0))` | What kind of net a 3D grid is |
| `quadnet((0,0), (2,0), (2,1), (0,1))` | Circle, square or kite cell? |
| `cornercone((1,0,0.3), (0,1,0.3), (-1,0,0.3), (0,-1,0.3))` | Do four faces share a cone? |
| `kinkpair(1.5, -0.6, 0)` | Two twists mixed by algebra (Bäcklund) |
| `mirrorthrough(x^2+y^2=4, (1,0.5))` | Mirror a spot in a curve |
| `elementshapes(8, (0.5, 0))` | How much each spot of an element counts |
| `layershapes(5)` | Shapes that add up layer by layer |
| `cellintegral(x^2+y^2, (0,0), (3,0), (4,2), (0,2), 2)` | Add up over a cell from a few spots |
| `cageweights([[0,0],[4,0],[4,3],[0,3]], (1,1))` | Corner and edge weights (Green) |
| `gradesizes([1, 1, 0.1, 1, 1, 1], 1.5)` | No sudden jumps in cell size |
| `metriccells([[400,0],[0,25]], 3)` | How many cells a metric asks for |
| `gridbytes(200, 100, 16, 10)` | What a grid costs to store, and rounding |
| `evenball(1+4e^(-3(x^2+y^2)), 12)` | Even cells on a ball by weight (3D) |
| `slicetime([[-0.75, 0.5], [0.5, 1]])` | Lapse, shift and tilted light |
| `extremepoint(max(abs(x)-1,0)^2+y^2-1, (1,1))` | Is it a corner of the shape, and a sharp one? |
| `lookalikes([1,2], [2,3], [3,1], [3,4])` | Which points are alike when you may stretch |
| `toldapart([1], [1,2])` | Can regions tell these points apart? |
| `escapetime(z^2+1, 0, 2)` | Steps until a map throws it out |
| `smallball(2, 2, 0.5)` | Room in a small ball where space is curved |
| `purestate([[0.5,0.5],[0.5,0.5]])` | A state as a point: pure or mixed |
| `pointword(sober)` | More words: sober, free, trapped, caustic, Frenkel … |
| `fractionfit(pi)` | How fast fractions close in (irrationality exponent) |
| `digitcheck(pi, 1000)` | Are the digits even? Normal, random or neither |
| `tropicalpoint((12, 3/4), 2)` | How often 2 goes into each part |
| `gravityzone(149600000, 1, 332946, 384400)` | Whose pull rules here? Hill and influence |
| `lightcones((0,0), (1,5))` | What it can reach, and what can reach it |
| `blackhole(1, 1)` | Inside, trapped, and time left |
| `stresspoint([[80,30,0],[30,20,0],[0,0,0]])` | Pulls, shear and von Mises at a spot |
| `holestress(100, 1, (0,1))` | Stress near a round hole |
| `holeraise(3, 1)` | How much an oval hole raises it |
| `notchexponent(270)` | How stress grows at a notch or crack |
| `flowpoint(-y, x, (1,0), 1000)` | Spin, stretch and pressure of a flow |
| `gaspoint(298.15, 100000, 39.948)` | Energy and entropy of a gas, per volume |
| `standingwave(2, 340, 3)` | Nodes and antinodes of a string |
| `waterphase(273.16, 611.657)` | Ice, water or steam here? |
| `phaserule(1, 3)` | How many knobs are still free (Gibbs) |
| `scalinglaws(0.62999, 0.03631, 3)` | All critical powers from two |
| `vacuumvalue(-2, 1)` | How much order it settles at |
| `swapphase(1/3)` | Bosons, fermions and anyons |
| `sitedefect(Y, Zr)` | Name a defect and its charge (Kröger–Vink) |
| `defectenergy(2.4, 0, 0, 1000)` | How many defects at this heat |
| `sitefactor(0.9, 0.0063, 1.5)` | How full a site is, and its wobble |
| `bondsum(Ti, O, [1.9525,1.9525,1.9525,1.9525,1.9525,1.9525])` | Do the bonds add up to its charge? |
| `oxidation(KMnO4)` | Oxidation state of every atom |
| `hybridmix(109.47)` | sp, sp² or sp³ from an angle |
| `handcentre([0,0,1], [1,0,-0.3], [-0.5,-0.9,-0.3], [-0.5,0.9,-0.3])` | Left- or right-handed (R or S) |
| `densitypoint(e^(-(x-1)^2-y^2-z^2)+e^(-(x+1)^2-y^2-z^2), (0,0,0))` | Atom, bond, ring or cage |
| `wallprices(3x+2y, x+y<=4, x+3y<=6, x>=0, y>=0)` | Best spot, and what each limit costs you |
| `paretofront([[1,5],[2,4],[2,2],[4,3],[5,1],[3,1]])` | Which can’t be beaten on every goal |
| `gamebalance([[3,0],[5,1]], [[3,5],[0,1]])` | Where neither player gains by changing |
| `slopeaspect(4-x^2/4-y^2, (1,0.5))` | How steep, and which way water runs |
| `peaks(e^(-(x-2)^2-y^2)+0.7e^(-(x+2)^2-y^2))` | Prominence and isolation of every peak |
| `routemeasure([[0,0],[3,0],[3,4],[8,4]], [0,nan,14,24], 5)` | A spot by its distance along a route |
| `framegap(51.5, -0.13, 1)` | How far off is an old map’s frame? |
| `hotspots([[1,1,2,1],[1,8,9,2],[2,9,7,1],[1,1,2,1]])` | Hot and cold spots on a map |
| `cornerscore([[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,9,9,9,9],[0,0,9,9,9,9],[0,0,9,9,9,9],[0,0,9,9,9,9]])` | Corners and edges in a picture (Harris) |
| `blobsize(e^(-(x^2+y^2)/4.5), (0,0))` | How big is this blob? |
| `fingerprint(sin(2x)+cos(3y)+x y/4, (0.5,0.3), 0.4)` | 128 numbers that describe a spot |
| `foundagain([[0,0],[2,1],[5,5]], [[0.1,0],[2,1.2],[9,9],[4,0]], 0.3)` | Which spots turn up again? |
| `colourspot([255, 99, 71])` | A colour as a point, and which text to use |
| `colourgap([214, 39, 40], [44, 160, 44])` | Can everyone tell these colours apart? |
| `orderfacts([1,2],[1,3],[2,4],[3,4],[4,5])` | Levels, smallest, biggest, and what can’t be compared |
| `comparepoints((1,2), (2,1))` | Is one point below the other? |
| `hubness([[0,0],[1,0],[-1,0],[0,1],[0,-1],[5,5]], 2)` | Which points are everyone’s neighbour |
| `supportpoints([[0,0],[1,0],[0,1]], [[3,3],[4,3],[3,4]])` | The points that hold up a dividing line |
| `likelihoodat([4,5,5,6,7,5,4,6], 9)` | How well a bell curve explains one point |
| `layouttrust([[0,0,0],[1,0,0],[0,1,0],[5,5,5],[6,5,5]], [[0,0],[1,0],[0,1],[5,5],[6,5]], 2)` | Did a flat layout keep friends together? |
| `linkcolours([1,2],[2,3],[3,1],[3,4],[4,5],[5,1])` | Fewest colours so linked dots differ |
| `pagerank([1,2],[2,3],[3,1],[4,3])` | Where a random clicker ends up |
| `spotset([[0,0],[2,0],[2,2],[0,2],[1,1]])` | Three on a line, four on a circle, outline layers |
| `polarline(x^2/9+y^2/4=1, (4,3))` | The line that belongs to a point |
| `harmonicpartner((0,0), (4,0), (3,0))` | Partner across two points |
| `scalecentre((0,0), 1, (4,0), 2)` | Where one circle grows into another |
| `brocard((0,0), (6,0), (1,4))` | The two Brocard points |
| `contactorder(sin(x), x, 0)` | How closely two curves touch |
| `webfacts(x, y, x+y+x y/4, (1,1))` | Do three sets of lines fit together? |
| `webfacts(x, y, x/y, (1-y)/(1-x), x(1-y)/(y(1-x)))` | How linked five sets of lines are |
| `surfacenet((x, y, x^2-y^2), (0.3, 0.2))` | What kind of net this is on a surface |
| `rulerfacts(1, 0, x^2, (1, 0))` | What page a ruler belongs to, and how it can slide |
| `howbent(Polar)` | How bent a grid is, from 0 to 100, and why |
| `gridgap(Polar, Elliptic)` | How different two grids are |
| `gridwalk(Polar, (0,1), (pi/2,2))` | Distance between two addresses, from the grid’s own steps |
| `breakdistance((-1,0), (2,1), 1.5, 0, 0.5)` | Distance across a break, with some or all of the gap |
| `bestgrid(x^2)` | The grid on which a curve is a straight line. Press **Use this grid** to get it |
| `roughgrid(0.5)` | A grid whose lines are fractal |
| `randomgrid(0.3, 1, 2)` | Paper whose spots are shaken at random |
| `foldchance(Polar, 0.3, 1)` | How likely a shaken grid folds over itself |
| `indexdistance(1/2, (0,1), (1,2))` | Distance between two addresses round one point |
| `pointruler([[-1,0,1/2],[1,0,1/2]], (0,1))` | What each point does to the size of a step |
| `landmarks([(0,0),(4,0),(0,4),(4,4)], [(0,0),(5,1),(0,4),(5,6)], (2,2))` | Lay one map on another by its landmarks |
| `foldaddress(0.3, 1011.0110)` | An address of 0s and 1s on a fractal |
| `threebody([10,1,0.1], [(0,0),(4,0),(4.5,0)], [(0,-0.15),(0,1.5),(0,2.9)], 12)` | Where 2 to 5 bodies go when they pull on each other |
| `leafkinds(0.3sin(2pi y))` | Do lines on a doughnut close up? |
| `gridclass([[2,1],[1,1]])` | Can this grid be moved back to the plain one? |
| `crosspoints([[-2,0,1/4],[2,0,-1/4]], 4)` | Lines that cut a grid into patches |
| `hopfrings(8)` | Rings that are all linked, in 3D |
| `pagekind(torus)` | What the page’s shape forces on a grid |
| `moire(0.4, 8)` | Two grids on top of each other |
| `tilingfacts(4.8.8)` | Everything about a regular tiling |
| `tiling(3.3.4.3.4)` | Squares that lean both ways |
| `netfacts([1,2],[2,3],[3,4],[4,1],[1,5],[2,6],[3,7],[4,8],[5,6],[6,7],[7,8],[8,5])` | Loops, width, cuts and crossings of a network |
| `gridsteps(knight, 4)` | How far these moves get you |
| `percolate(0.6, 40)` | Does a random grid let you through? |
| `walkreturn(3)` | Will a lost walker come back? |
| `barframe(10, 10)` | How floppy a frame of bars is |
| `fractaldimension([1/3, 1/3, 1/3, 1/3])` | Size of a shape made of copies of itself |
| `pagecolumns(1200, 12, 24, 48)` | Columns for a page layout |
| `mapscore(winkel)` | What a flat map gets wrong, in five numbers |
| `cellsperlevel(H3, 8)` | Cells on the whole Earth, level by level |
| `meshquality([[0,0],[4,0],[4,2],[0,2],[2,1]], [1,2,5], [2,3,5], [3,4,5], [4,1,5])` | Is this mesh any good? |
| `gridwaves(8)` | Waves drift on a grid: five layouts |
| `timestep(0.1, 340, 2)` | Longest safe time step |
| `slopeorder([-1,0,1], 1)` | Weights for a slope, and how exact it is |
| `sweptcells((x(1+t), y(1+t/2)), (0, 0), 0.5)` | Does a moving grid lose any space? |
| `wholesteps([3.4, 2.7, 6.4], [1, 1, -1])` | Whole steps that join up across seams |
| `cubecheck((x-z)(y-w)=a-b)` | Does a rule for cells fit on a cube? |
| `evenness(shaken)` | Is a pattern even on a big scale? |
| `lacunarity([[1,0,0,0],[0,0,0,0],[0,0,1,1],[0,0,1,1]])` | How gappy a pattern is |
| `axisblur(0.5, 1)` | A page where x and y can’t both be exact |
| `finiteplane(7, 2)` | A page with only 49 spots |
| `ultrametric(5, [1, 6, 26, 3])` | Distance like a family tree |
| `skewfamily(-y, x)` | Straight lines that all miss each other |
| `bottleneck(7, 3)` | How big a border every region has |
| `bottleneck([1,2],[2,3],[3,1],[3,4],[4,5],[5,6],[6,4])` | The narrow neck of a network |
| `wavefit(0.7, 30)` | Is an aerial’s spacing fine enough? |
| `codestrength(rotated, 5)` | How many mistakes a grid of bits can mend |
| `cellreuse(7)` | Phone masts that share channels |
| `latinsquare(5)` | A fair plan for a test |
| `weave(2, 2)` | Cloth from over and under |
| `hopfrings(4, 2, 3)` | Rings that wind, linked 6 times (3D) |
| `discrepancy(halton, 100)` | How evenly do these spots fill a square? |
| `arraystrength([[0,0,0],[0,1,1],[1,0,1],[1,1,0]])` | Is this plan of tests fair from every side? |
| `rodgap(0.2, 8.9, 1, square)` | Colours of light a grid of rods keeps out |
| `powerflow([1, -0.4, -0.6], [1,2,0.1], [2,3,0.2], [1,3,0.2])` | What each power line carries, and if one breaks |
| `turnmatch(square, 5)` | Turns where a copy of the grid lands on itself (Σ) |
| `turnmatch(cubic, [1,1,1])` | The same for a crystal, with its twins |
| `vanishing((0,0), (4,0), (3,2), (1,1.5))` | Vanishing points and horizon of a tile in a picture |
| `softcells((0.9, 0.3), 0.5)` | How much a spot belongs to each cell (fuzzy) |
| `latticescore(34, [1,21])` | How good evenly stepped spots are for averages |
| `pressurecheck(8)` | Can pressure hold the flow on this layout? (inf-sup) |
| `texeldensity(1024, 0.25, 2)` | How sharp a picture looks on a wall |
| `insecteye(25, 1.5, 0.5)` | How well an eye of many lenses sees |
| `readings((1.5, sqrt(3)/2), (1,0), (1/2, sqrt(3)/2))` | read a point two ways on slanted axes, and the partner axes |
| `scaletype(interval)` | what a kind of scale lets you say: names, order, even gaps, true zero |
| `numberworld(modular)` | what an axis of some kind of number looks like |
| `calendars(2026-12-25)` | one day in 15 calendars |
| `clockadd(5, 4, 7)` | add and multiply on a clock |
| `boostaxes(0.6)` | a moving observer’s axes |
| `screwsteps(4, 1)` | a screw axis, step by step |
| `movingframe((cos(t), sin(t), t), 1)` | the small axes that ride along a path |
| `convergence(60, 12, 9)` | how far grid north leans from true north |
| `radicalaxis((0,0), 2, (3,0), 1)` | the line where two circles look equally far |
| `forkdistance(1, 3, 2, 2)` | distance on an axis that splits into arms |
| `wobble(23.44, 25772, 5000)` | an axis that slowly goes round in a cone |
| `distances((0,0), (3,4), 3)` | one gap by many rulers, any power too |
| `windtime((0,0), (6,0), 2, (1,0))` | with the wind and against it |
| `gapround(350, 10)` | gap between angles that wrap round |
| `joineddistance(1, 10, 6, (1,0), (9,0))` | distance when edges are joined |
| `bendangle(1, 1.5, 30)` | how a path bends at a border |
| `conecircle(3, 1, 90)` | once round a point where any number of lines meet, at any angle |
| `balltriangle(90, 90, 90)` | a triangle on a ball |
| `curvedtriangle([1,1,1], -1)` | a triangle in space of any curvature |
| `contactmodes([0,0,0,1], [2,0,0,1])` | how something resting on a wall can start to move |
| `texture([[0,0,0],[90,0,0],[35,45,0]], 15, [0,0,0])` | which way the crystals in a metal point (ODF) |
| `graspcheck([1,0,-1,0], [-1,0,1,0], 0.5)` | will a grip hold? (force closure) |
| `centroidal([2,0,0,0,1,0,0], [1,3,0,0,0,2,0])` | whole-body momentum (centroidal) |
| `windaxes([100,5,8])` | airspeed, angle of attack and sideslip |
| `bodyrates(10, 20, [0,0,5])` | what the gyros feel (quasi-velocities) |
| `gaitphase(62)` | part of a walking step |
| `effectivepotential(-1/r, 1, 1)` | round orbits in any pull (Routh) |

**Particles, quanta and light rays**

| Type | For |
|---|---|
| `fourvector([5,3,0,2])` | mass, pT, η and φ from energy and momentum |
| `mandelstam([5,0,0,5], [5,0,0,-5], [5,3,0,4])` | s, t and u of a collision |
| `dalitz(3, 0.5, 0.5, 0.5, 2)` | what a three-way decay allows |
| `schmidt([[1,0],[0,1]])` | how entangled two systems are |
| `twistor([1,0,0,1], [1,0], [2,0,0,0])` | A ray of light as a twistor |
| `nulltetrad(1, 6)` | four light arrows round a black hole (Newman–Penrose) |
| `jones(1, i)` | jones to Stokes, for polarized light |
| `polarizer([1,0,0,0], 30)` | light through a polarizer (Mueller) |
| `waveplate([1,1,0,0], 45, 90)` | light through a wave plate (Mueller) |

**Molecules and DNA**

| Type | For |
|---|---|
| `hexindices([1,0,0], [1,0,0])` | four-number Miller–Bravais indices |
| `rotamer(-65, 175)` | which way a protein’s side chain is twisted |
| `basestep([[1,0,0],[0,1,0],[0,0,1]], [0,0,0], [[0.809,-0.5878,0],[0.5878,0.809,0],[0,0,1]], [0,0,3.32])` | twist, roll and rise of one DNA step |
| `vibrations([1,1], [[1,-1],[-1,1]])` | how a molecule shakes (mass-weighted modes) |
| `delves([1,1,1], [0,0,0], [1,0,0], [0,2,0])` | three bodies in Delves coordinates |

**Brains and scans**

| Type | For |
|---|---|
| `stereotaxic([0,0,0], [0,-4.2,0], [1.5,2,-3])` | place in a brain from bregma |
| `qspace(1000, 40, 20)` | diffusion MRI: b-value to q |
| `diffusiontensor([[1.7,0,0],[0,0.3,0],[0,0,0.3]])` | fibre direction and FA |
| `fibrespread([[1,0,0],[0,1,0]])` | fibre directions as waves on a ball |
| `corticaldepth(1, 1.6, 0.5)` | depth in a folded cortex (equivolume) |
| `probesite(37, 2, 20, 32)` | where a probe’s channel sits |
| `homunculus(thumb)` | which part of the brain feels a body part |

**Sound, speech and signals**

| Type | For |
|---|---|
| `semitones(440, 220)` | how far apart two pitches sound |
| `vocaltract([1,1,1,1], 17.5)` | vowel sounds from the shape of a throat |
| `chordrole(C, G7)` | what job a chord does in a key |
| `haar([4,6,10,12,8,6,5,5])` | wavelets, level by level |
| `scalespace([0,0,5,0,0,3,3,0], 1)` | blur a list, and see what lasts |
| `phasecongruency([0,0,0,0,1,1,1,1])` | edges, where all waves are in step |

**Chances, money and paths**

| Type | For |
|---|---|
| `fisherrao([0.5,0.5], [0.9,0.1])` | distance between two sets of chances |
| `bellgap(0, 1, 1, 2)` | distance between two bell curves |
| `alphacoords([0.2,0.3,0.5], 0)` | amari’s α-coordinates |
| `portfolio([8,12], [[0.04,0.01],[0.01,0.09]], 3)` | risk and return of a mix |
| `bondrisk(100, 5, 4, 10)` | duration and convexity of a bond |
| `yieldcurve(4, -2, 1, 2)` | yield curve from four numbers |
| `leastcost([[1,1,9],[9,1,9],[9,1,1]], [1,1], [3,3])` | cheapest path across rough land |
| `phylotree((A:1,B:2):1,C:3)` | distances on a family tree |

**Algebra as shapes**

| Type | For |
|---|---|
| `newtonpolygon(x^3+x*y+y^2+1)` | newton polygon of a curve |
| `tropicalcurve(x*y+x+y+1)` | tropical curve |
| `valuation(72, 3)` | how many times a prime divides it |
| `weightedprojective([2,4,24], [1,2,3])` | points of a weighted projective space |
| `mutate([[0,1],[-1,0]], [2,3], [1,2,1,2,1])` | cluster mutation |
| `linemeet((0,0,0), (1,1,1), (1,0,0), (0,1,1))` | do two lines in space meet? (Plücker) |
| `quaternionline([1,2,0,1], [1,0,1,0])` | quaternions as points of a line |
| `momentmap([1,2,2])` | projective space squashed onto a triangle (toric) |
| `liesphere((0,0), 1, (3,0), 2)` | do two circles touch? (Lie spheres) |

**Shaken and pumped systems**

| Type | For |
|---|---|
| `floquet([[0,1],[-1-0.5cos(2t),0]], pi)` | does a pumped swing grow? (Floquet) |
| `returnmap(y, x-x^3-0.25y+0.3cos(t), 2pi, (1,0))` | A photo once in every push (Poincaré section) |
| `melnikov(0.25, 0.3, 1)` | when chaos starts (Melnikov) |

### Earth and sky

These take degrees, and latitude comes first.

| Type | For |
|---|---|
| `utm(48.8583, 2.2945)`, `fromutm(31 N, 448252, 5411943)` | UTM |
| `mgrs(48.8583, 2.2945)`, `mgrs(31U DQ 48251 11943)` | the military grid, both ways |
| `ecef(48.8583, 2.2945, 330)`, `fromecef(...)` | x, y, z from the middle of the Earth |
| `hthree(48.8583, 2.2945, 8)`, `hthree(881fb46623fffff)` | H3 hexagons, both ways |
| `stateplane(40.7128, -74.006)`, `fromstateplane(...)` | the 124 US State Plane zones |
| `geomagnetic(51.5, -0.13)`, `fromgeomagnetic(...)` | measured from the magnetic axis |
| `sky(equatorial, 266.405, -28.936)`, `sky(equatorial to galactic, 17h45m40s, -29d0m28s)` | equatorial, ecliptic, galactic, supergalactic and horizontal |
| `siderealtime(2027-01-01, 21.5, -0.13)` | sidereal time |
| `planet(jupiter, 2020-12-21)`, `orbit(…)`, `orbitelements(…)`, `kepler(1, 0.5)` | planets and orbits, from 1800 to 2050 |
| `sunangle(…)`, `hourangle(…)`, `precess(…)`, `longestday(51.5)`, `clime(16)` | the Sun and stars from where you are |
| `enu(…)`, `ups(85, 30)`, `osgrid(51.5078, -0.1281)`, `indiagrid(28.6139, 77.209)`, `heights(…)`, `eci(…)` | local axes, the poles, Britain, India, heights, and axes that don’t turn |
| `nationalgrid(India zone IIa, 28.6139, 77.209)`, `fromnationalgrid(…)` | the old Survey of India zones, France, Switzerland, the Netherlands, Ireland, Germany, Japan and more |
| `platemotion(India, 28.6, 77.2, Eurasia)`, `platemotion(India, 28.6, 77.2, -5)` | how fast a plate moves, and where a place was 5 million years ago |
| `nad(40.7128, -74.006)`, `fromnad(…)` | GPS to the old US maps (NAD27) and back |
| `mapgrid(proj=tmerc lat_0=0 lon_0=9 …, 52, 9.5)` | any grid in the public register (EPSG), from its PROJ line |
| `plss(T2N, R3W, 14, NENW)`, `dominion(SW, 14, 2, 3, W4)` | how land is divided in the United States and on the Canadian prairies |
| `lookangle(…)`, `barycentre(2026-12-25)` | where a satellite is, what it sees, and the balance point of the solar system |

### Keypad

**Keypad**, at the bottom of the equations panel, has the signs that are hard to type: integrals, sums, limits, slopes, roots, powers, Greek letters and the common functions.

### In words

The box under the equations takes plain English, such as `roots of x^2-4` or `area under x^2 from 0 to 3`. One word on its own, such as `int` or `limit`, adds an example you can change.

## Draw it, get the equation

Pick **Pen** in the tool menu and draw. The app tries a line, circle, ellipse, parabola, wave, growth curve and other simple shapes, and shows the equation of the simplest one that fits. **Use this equation** swaps the drawing for it.

If no simple shape fits, it gives a longer curve in `t` that traces your line. **Trace it exactly** always does that.

It also works on bent grids. On the polar grid, a hand-drawn ring comes out as `y = 2`.

**Paint squares** fills squares of the grid, bent or not. You can turn them into an inequality, or play Conway's Game of Life with them. **Rubber** takes away parts of drawings and squares.

## Drawing tools

The menu at the bottom of the graph has points, segments, lines, arrows, circles, polygons, arcs, midpoints, perpendiculars, tangents, ellipses, hyperbolas, parabolas, reflections, rotations, angles, areas, a pen and more. **Where two curves meet** marks the crossings of two curves you click.

You can drag points, and anything built from them follows. Everything drawn can keep its equation or its shape, like anything typed.

**Points and paths.** `reflect((1,2), x+1)` reflects a point in a line. `locus(P, a, 0, 2pi)` draws the path of a point P as the slider `a` changes. A point's ⋯ menu can also leave a trail behind it.

**Text and labels.** **Text** adds words to the graph. Anything in curly brackets is worked out live, so `area = {a^2}` follows the slider `a`. The ⋯ menu also sets the size, when a line shows (`a > 2`), and what a tap does (`a -> a + 1`).

**Matrices.** A 2×2 matrix has a **Bend the grid with it** button.

**Boxes on the graph.** The ⋯ menu can show a box for a slider or an equation on the graph itself, and set which layer it is drawn on.

**From the keyboard.** Click the graph, then hold `Shift` and press an arrow key to move the chosen point.

**Pictures.** **Image** puts a picture on the graph, and it can bend with the grid.

**Colours.** The ⋯ menu takes any colour, including `rgb(255, 0, 0)` and `hsv(120a, 1, 1)`, which can follow a slider.

## 3D

Switch to **3D** for surfaces, solids and curves in space. Drag to turn the view.

- `z=sin(x)cos(y)`, `x^2+y^2+z^2=4`
- `revolve(sqrt(x),0,3)` spins a curve into a surface
- cubes, boxes, cylinders, cones, pyramids, prisms, balls, doughnuts
- cylindrical, spherical, ring, spheroidal, toroidal, ellipsoidal, conical and many more grids

## Answers that admit when there isn't one

- `dsolve(y'=x^2+y^2)` says it found no formula, and gives a power series that ends in “…”.
- `int(1/x,x,0,1)` says it diverges. It doesn't print a large number.
- `0/0` and `tan(pi/2)` are undefined.
- `sum(1/n^2,n,1,∞)` gives `≈ 1.64493, which matches π²/6`. The word "matches" is deliberate: the app found the exact form by comparing digits, not by proof.
- Algebra answers are checked with numbers before they are shown.
- Whole numbers keep every digit: `fib(100)`, `2^61-1` and `sum(n,n,1,10^10)` are exact. `isprime` is certain up to 3.3 × 10^24, and says so when it can only be almost sure.
- `newton(x^2+1,1)` says it never settles.
- A sum that takes too long stops and says so. The heaviest graphs can still hold the page for a second or two at a time, with “Drawing…” on show.
- When something is left out, such as rows of a very long file or curves after the first 200, it tells you.

## Saving and sharing

Everything is under **Share**, at the top.

- **Save** keeps named graphs in your browser.
- **Copy link** puts the whole graph into a link.
- **Save picture** and **Large picture** download the graph as a PNG. **Print** also prints the equations.
- **SVG** saves a flat graph as a drawing you can scale. **STL** saves a 3D surface for 3D printing.
- **Embed code** gives you HTML that puts the graph on another page.
- **Older versions** goes back to how the graph was a few minutes ago.
- **Undo** and **Redo** also work with `Ctrl+Z` and `Ctrl+Y`.

**Colours.** Press the coloured ring beside a graph to pick any colour. **Colours**, at the top, lists every graph, the axes, the grid lines and the background.

**Side columns.** Drag the edge of either column to resize it. Push it all the way, or click the edge, to hide it. Click or drag the edge again to bring it back.

**Notebook page**, under **View**, puts a wide list beside a smaller graph, for notes and working.

**Play as music**, under **View**, plays every curve at once. The height is the note (60 is middle C) and x is the time in seconds.

**Practice questions** are under **Help**. **View** has exam mode, a replay of how the graph was built, and buttons in Spanish, French, German or Hindi.

**Privacy.** Your graphs stay in your browser. There is no server behind the app and no tracking code in it. If you ask about the weather, an exchange rate or “what is …” something it can’t answer itself, that question alone goes to Open-Meteo, Frankfurter or Wikipedia. Nothing is sent before you ask. The page does load its libraries and fonts from public hosts (cdnjs, jsDelivr and Google Fonts), and GitHub hosts the page itself, so those services see ordinary web requests.

## How it works

| Where | What is in it |
| --- | --- |
| `index.html` | the layout, and the list of scripts in the order they load |
| `css/style.css` | the look, in light and dark, on laptops and phones |
| `js/maths/` | the maths, with no page code: `read` and `equations` turn typing into formulas, `grid` bends the grid, `systems` and `more-systems` list the named grids, `science-systems` and `science-commands` hold the grids and questions from the sciences, `curve-commands`, `more-science` and `nation-grids` hold curves, surfaces, data and country maps, `music-light` and `music-systems` hold notes, rocks, light, spins and machines, `more-slopes` and `more-steps` solve and explain differential equations, `more-measure` holds more facts about a grid, `point-extras` is what a point does nearby, `frames` does turning, crystals, robots and cameras, `earth-sky` does places on the Earth and in the sky, `hold` and `rewrite` keep shapes, `curves` finds what to draw, `algebra` solves, `commands` answers questions like `domain(...)`, `sketch` finds the equation of a drawing, `points` and `made` build grids from points and tools, `fit` fits a grid in a shape, `fields` does symmetry, meshes, quantum states and shapes |
| `js/page/` | the page: `equation-list`, `grid-panel`, `points-panel`, `tools-panel`, `layers` (what the tools draw), `meaning`, `find` (the search box), `keypad`, `draw-2d`, `draw-3d`, `pen`, `save` and so on |
| `js/worker.js` | runs algebra in the background |
| `cli/`, `package.json` | the `btg` command: `btg` reads what you typed, `page` runs the page without a browser, `inside` turns its answers into text and data, `browser` makes the pictures |
| `sw.js`, `manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png` | let the page open with no internet after one visit, and be installed like an app |
| `test.mjs` | checks the maths; run it with `npm test`. GitHub runs it on every push too. Without the internet it skips the algebra part. `test-places.json` holds answers from pyproj, mgrs, h3 and astropy to compare with |

**Asking each spot for its address.** For most grids the app has an exact formula both ways: from an address to a real spot, and from a real spot back to its address. To draw an equation on a bent grid, it asks the visible spots for their addresses and tests the equation there. So the work depends on the size of the screen, not on how far you have moved from the origin.

**Drawing equations.** The app samples the equation across the view, finds where the two sides cross, and sharpens each crossing before joining them up. A graph that takes longer than 0.4 seconds shows roughly first, with “Drawing…” over it, and then in full. In 3D it does the same with small tetrahedra and draws the result with WebGL 2.

**Grid lines.** Lines are drawn at round numbers. Finer lines appear where there is room and drop out where they would crowd together, so every zoom level shows both families.

**Rewriting equations.** To keep a shape, the app puts the grid's own formulas into your equation, then tidies up the result with rules such as `sin² + cos² = 1`.

**Points.** Each spot’s address is the integral along a path that never crosses a cut. The app keeps values at nearby spots, so each new one needs only a short step.

**Fitting a shape.** The app adds simple poles just outside each corner and picks their strengths by least squares, so the edge becomes a grid line. The lines cross at 90° by construction, and the app tells you how closely they follow the edge.

**Seams.** On some grids a spot has several addresses. An angle can always go round one more time, for example. The app follows the neighbouring addresses too, so closed curves stay closed.

**Opening.** After the first visit the page opens from a saved copy, so it is quick on any connection. When there is a new version, the browser fetches all of it in the background and shows it from the next visit. `node docs/make.mjs` writes a new version number into `sw.js` whenever a file changes, so run it before you publish. The tests fail if you forget.

**Algebra.** Solving and factoring run in the background, so a hard question can't freeze the page. They stop after 12 seconds, or 4 for a slope, which is then shown as it comes. If you open `index.html` straight from a folder, browsers don't allow that, so algebra runs on the page itself with no time limit.

## Running it yourself

There is no build step. Download the whole folder and open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000`.

You need an internet connection the first time, for the libraries. After one visit the website also opens with no internet, algebra included. A folder opened from disk still needs it. You also need a recent browser: Chrome or Edge 123, Firefox 125, Safari 17.5, or newer. The 3D view needs WebGL 2.

## On the command line

The whole calculator also works in a terminal, without opening a page. It needs [Node](https://nodejs.org) 22 or newer.

```
npm install -g github:praanjalpanda/bend-the-grid
```

Or, from a downloaded copy of this folder, type `node cli/btg.mjs` wherever this page says `btg`.

```
btg "int(x^2, x, 0, 3)"                          an answer
btg "a=3" "a^2+1"                                several lines, which can use each other
btg "solve(x^2=4)" --steps                       with the steps
btg "y=x^2-4" --facts                            roots, peaks, range and so on
btg "x^2+y^2=4" --grid Polar --keep shape        the same circle, written for a polar grid: y^2 = 4
btg ask "roots of x^2-4"                         plain words

btg draw "y=sin(x)" --grid Polar -o sine.png     a picture
btg draw "y=x^2" --x -5,5 --y -1,9 -o curve.svg
btg draw "z=x*y" --3d -o saddle.stl              a file for a 3D printer
btg draw "x^2+y^2=4" --tool flow --box vx=-y --box vy=x

btg link "y=x^2" --grid Polar                    a link that opens it on the website
btg open "<a link, a code or a .json file>"      reads it, or draws it if you add -o
btg run list.txt                                 one line at a time from a file
btg list grids map                               every grid with “map” in its words
btg help curvature                               what goes in each box
btg                                              type line after line
```

`btg help` lists every option. Put quotes round each line, so the terminal leaves it alone.

**On Windows:** it works in PowerShell 7 and in the command prompt. The older Windows PowerShell may say that running scripts is disabled. `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` turns that on. Don’t call `btg.cmd` from PowerShell instead, because Windows then drops every `^`.

**For other programs:** add `--json` and the answer comes back as data: the value, points, paths, table, steps and text. If something goes wrong, the message goes to the error stream and the exit code is 1. `btg run - --json` reads questions from another program, one a line, and answers each on a line of its own.

**What it uses:** answers come from the same files as the website, so every command and property is there. Pictures come from the real page in a hidden Edge, Chrome, Chromium or Brave, so you need one of those for `.png`, `.svg` and `.stl`. If yours is in an unusual place, put its path in `BTG_BROWSER`. The algebra library and the font are fetched the first time they are needed and kept in your cache folder. After that, none of it needs the internet. Weather, money and encyclopedia look-ups are only on the website for now.

## Known limits

- On **Hyperbolic**, **Rindler**, **Robot arm** and most of the black holes, parts of the plane have no address, so an equation kept as an equation shows only where they do.
- `stateplane(...)` without a zone lists every zone whose outer box covers the place, so near a border you may have to pick. It uses NAD 83, which is 1 to 2 metres away from GPS.
- `geomagnetic(...)` treats the Earth as one bar magnet. The real field is lumpier.
- `sky(...)` uses the sky of the year 2000. It leaves out the slow wobble of the Earth since then, and the bending of light in the air.
- UTM and MGRS stop at 80° south and 84° north. `ups(...)` covers the poles, but not as MGRS squares.
- `nationalgrid(...)` for older grids moves between models of the Earth with one fixed shift, so it is good to a few metres, or about 10 for the old Indian zones. `dominion(...)` follows the plan, not the real corner posts.
- `nextterms` finds a rule that fits. Other rules can fit the same numbers.
- With both axes bent, or with **Keep lines at 90°** off, most addresses belong to two spots. The repeated half is drawn fainter.
- A bent axis that also has a meeting point of its own uses an older drawing method, where the loops don't share one centre.
- Retain can't hold a shape on a typed rule that folds the grid over itself.
- `dsolve` looks for a formula in about 20 ways. If none fits, it says so and gives a power series and a drawn curve. A power series is only good near its starting point.
- `nad(...)` uses one average shift for 48 states, good to about 10 metres. `eeg(...)` treats the head as a perfect ball. `gantry(...)` is for learning, not for treating anyone.
- A list holds up to 100,000 items. Longer sums have `sum(...)`, which has no such limit.
- A CSV file can bring 10,000 rows and 40 columns.
- `penrose`, `wallpaper` and `tiling` fill a patch round the centre, so they don't reach the edges when you zoom far out.
- A few areas that swing for ever only come out as “About …”, like `sum(sin(n)/n,n,1,∞)`.
- `curvegenus` goes up to degree 6 and takes a second or two on hard ones.
- Dragging the grid with handles works in 2D only. So do points, joined grids, and the tools that aren’t marked 3D.
- With two or three uneven holes, a few addresses fit two places in a fitted grid.
- Grids with many points, and shapes held on a fitted grid, can take up to a second to draw.
- The calculus tool uses triangles on a sheet. For boxes in space there is only `meshflux(...)`.
- Because the centre stays at (0, 0), an axis turns into rings as soon as it bends at all. The slide from flat to bent shows only in the **How far to bend it** animation.
- On a few grids, such as log-polar and spiral, no address lands on the centre, so the address (0, 0) sits beside it.
- Some rewritten equations are too long to show in full.
- `solve` gives every answer when an equation repeats, like `sin(x)=1/2`. For other equations that aren’t polynomials it looks closely from −50 to 50 and roughly beyond. Add limits to look closely further out: `solve(sin(x)=x/90, x, -200, 200)`.
- It has been tested in Chromium browsers. Safari, Firefox and real phones have not been tried yet, only checked against what they support.

## Libraries

These are loaded from public hosts and are not part of this repository. Each has its own licence.

| Library | Used for | Licence |
|---|---|---|
| [MathQuill](https://github.com/mathquill/mathquill) 0.10.1 | typing maths | MPL 2.0 |
| [jQuery](https://jquery.com) 3.7.1 | needed by MathQuill | MIT |
| [nerdamer](https://github.com/jiggzson/nerdamer) 1.1.13 | algebra | MIT |
| Hanken Grotesk, STIX Two Text | fonts | SIL Open Font License |

Weather comes from [Open-Meteo](https://open-meteo.com) (CC BY 4.0, free for non-commercial use), exchange rates from [Frankfurter](https://frankfurter.dev), and summaries from Wikipedia (CC BY-SA).

Three things come from others and are in this repository: the H3 maths in `earth-sky.js` and its tables follow [Uber’s H3](https://github.com/uber/h3) (Apache 2.0, see [`H3-LICENSE.txt`](H3-LICENSE.txt)), the reader for squeezed laser scans in `laz.js` follows [laz-perf](https://github.com/hobuinc/laz-perf) (© 2007–2014 Martin Isenburg, rapidlasso; © 2014 Uday Verma, Hobu, Inc.; Apache 2.0, the same licence text), and the State Plane numbers come from the [EPSG registry](https://epsg.org), by way of PROJ. The rest of the code here was written for this project. Desmos, GeoGebra and Wolfram Alpha are trademarks of their owners. The app takes inspiration from them, but is not connected to or endorsed by any of them, and uses none of their code, artwork or text.

## Licence

[GNU Affero General Public License, version 3 or later](LICENSE) © 2026 Praanjal Panda

You may use, change and share it, including in paid work. If you share a changed version, or let people use one over the internet, you have to give them its full code under this same licence, keep the copyright notices, and say what you changed.

Versions up to `8b66939` (25 December 2026) were under the MIT licence. Copies of those stay under it.
