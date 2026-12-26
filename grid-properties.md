# Grid properties: what is in the app

Checked against the catalogue on 25 December 2026. Every slider is moved through the real page, in 2D and 3D, and the picture has to change. Two settings only show in some cases: the direction of an axis that points straight up does nothing, and a few sliders stay grey until the setting they depend on is used.

| From the catalogue | In the app |
|---|---|
| Curvature, bend direction, torsion | Radius of curvature, Which way it bends, Torsion |
| Curvature gradient, log-aesthetic slope | How fast the bend changes, Kind of changing bend |
| Splay, meeting point, biaxial splay | Meeting point (one for each other axis in 3D) |
| Twist, rotational transform, magnetic shear | Twist going up z, Winding, and the two "further out" sliders |
| Singularity index | Special point, Mark special points |
| Spacing laws, tanh clustering | Spacing, Step size, Spread out, Crowd lines towards the edges |
| Revolve about an axis | Spin into a solid, about x or y |
| Special conformal inversion | Turn inside out, along x, y or z |
| Perspective | Horizon, three directions |
| Confocal gaps | Gap between foci, two pairs |
| Cyclidic systems | Six cyclide grids in 3D |
| Ovals with 3 or more foci | Three, four, five and six foci |
| Focal curves, caustics | Show where neighbouring lines meet |
| Evolutes, vertices | Show the evolute of each line, Mark where each line bends most and least |
| Jacobian, angle, Tissot, dilatation, aspect, convergence | Colour the grid by, Show how small circles stretch |
| Aberrancy, affine curvature, Laplace invariants | Colour the grid by |
| Heat maps in 3D | Colour the grid by, in 3D, on three sheets you can move |
| Total curvature, turning, closure, length, bending energy, writhe | About this grid, for every line of each axis |
| Third family, multigrids | Extra families of lines |
| Locks: orthogonal, conformal, equal-area, straight | Keep this true |
| Locks: Chebyshev, harmonic, slip-line, rhombic, circular | Keep this true |
| Separable, Egorov, planar and circular cells | About this grid says when they hold |

## From the two later lists

| From the lists | In the app |
|---|---|
| Curvature, torsion, angle and step profiles | Tools, Rules along an axis |
| Scale factors, their ratios and changes, rotation coefficients | Colour the grid by |
| Geodesic and normal curvature, geodesic torsion | About this grid, in 3D |
| Isogonal lines, family compatibility | Tools, Lines that cross at an angle |
| Principal and conjugate lines, implicit surfaces, normals, offsets | Tools, Lines on a surface, Wrap round a surface |
| Triply orthogonal test, surface intersections | Tools, Two families of surfaces |
| Symmetry groups, orbits, one tile, broken symmetry | Tools, Symmetry |
| Jacobi and Weierstrass functions, periods, poles, limits | Tools, Elliptic functions |
| Boundary fitting, holes, corner powers, prevertices, Schwarz–Christoffel | Tools, Fit a shape, Polygon from its angles |
| Tensor eigenwebs, Nijenhuis and Haantjes torsion | Tools, Stress lines, and `nijenhuis(...)`, `haantjes(...)` |
| Lagrangian, Eulerian and ALE grids, strain, remapping | Tools, Let it flow |
| Mesh adaptation | Tools, Crowd the lines |
| Transformation optics | Tools, Bend light, and two ways to colour the grid |
| Discrete exterior calculus | Tools, Calculus on a mesh |
| Staggered grids | Tools, Where the numbers sit |
| Polyhedral and geodesic spheres | Tools, Ball made of pieces |
| Gauge bundles, holonomy, parallel transport | Tools, Hidden field and its gauge, Carry an arrow round, and `su2loop(...)` |
| Quantum geometry | Tools, Two energy levels, Meaning, and commands such as `berryphase(...)` and `chern(...)` |
| Grassmannians, flags, frames, Plücker numbers | Meaning, and `plucker(...)`, `subspaceangles(...)`, `flag(...)`, `frame(...)` |
| Shape spaces | Meaning, and `procrustes(...)`, `shapebetween(...)`, `meanshape(...)` |
| Riemann sphere, horospheres, cyclographic map | Ready-made grids in 3D, and Meaning |
| Points as properties: index, strength, swirl, pull, branches | Points |

## From the list of coordinate systems

| From the list | In the app |
|---|---|
| Barycentric, trilinear, homogeneous | Ready-made: Barycentric, Trilinear, Perspective |
| Lorentz boost, Penrose, FLRW | Ready-made: Moving observer, Penrose diagram, Expanding universe |
| Schwarzschild, Eddington–Finkelstein, Kruskal–Szekeres, Gullstrand–Painlevé, isotropic, Bondi | Ready-made, under Black holes. All on Kruskal’s page |
| Boyer–Lindquist | Ready-made in 3D |
| Action-angle, joint angles | Ready-made: Action and angle, Robot arm |
| Geodesic polar, Riemann normal, Fermi, isothermal, oblique, geodetic, Gauss–Krüger | Already there under other names. Search finds them |
| Euler angles, axis-angle, quaternions, principal axes, hyperspherical | `eulerangles`, `axisangle`, `rotation`, `inertia`, `principalaxes`, `hyperspherical` |
| Miller, reciprocal, fractional, internal coordinates | `miller`, `dspacing`, `reciprocallattice`, `fractional`, `zmatrix`, `dihedral` |
| Denavit–Hartenberg, view, clip and NDC | `denavit`, `worldtoscreen`, `screentoworld` |
| ECEF, UTM, MGRS, H3, State Plane, geomagnetic | `ecef`, `utm`, `mgrs`, `hthree`, `stateplane`, `geomagnetic` |
| Equatorial, ecliptic, galactic, supergalactic, horizontal | `sky(...)`, and Tools, Sky on one ball |
| Fock states, MDS, t-SNE | `fock`, `ladder`, `mds`, `tsne` |
| Normal distributions, torus, configuration space, parallel coordinates | Meaning: A bell curve, A doughnut shape, A robot arm, A line between two rulers |

Checked in the tests: each black hole grid gives the metric from the books, H3 and MGRS match the official libraries on every place tried, UTM, ECEF and State Plane match PROJ to within a millimetre, and the sky matches astropy to within a tenth of a second of arc.

## A fact about a curve is a property of an axis

Work out a fact, such as "how far does this line turn in all?", for every line of one axis. Then it belongs to the axis: it is the same for all its lines, it grows or shrinks steadily, or it goes up and down. That is how the app shows them.

## The last ones from the lists (added last)

| From the lists | In the app |
|---|---|
| Similarity, affine, Möbius and projective curvature, pedal coordinates | `curvenumbers(...)`, checked by moving, slanting and viewing the curve at an angle |
| Evolute, involute, parallel, pedal, Whewell, Cesàro, support function | A command for each |
| Degree and genus | `curvegenus(...)`, exact |
| Linking, Willmore, umbilics and their index | `linking`, `willmore`, `umbilics` |
| Striction curve, distribution parameter | `ruled(...)` |
| Raychaudhuri, expansion, shear, twist | `linefamily(...)` |
| Godbillon–Vey, Frobenius | `godbillonvey(...)` |
| Pentaspherical, tetracyclic | `pentaspherical(...)`, `tetracyclic(...)` |
| Combescure partner, parallel curves as a grid | Tools, Rings round a curve |
| Ribaucour partner | `ribaucour(...)` |
| Locks for separable, Egorov and flat cells | Keep this true |
| Koenigs, incircular, conical | About this grid says when they hold |
| Symmetry group of the grid, cross ratio | About this grid |
| Flexion, skewness, cell quality, taper, twisted sides | Colour the grid by |

## Left out, and why

- **Colouring the grid by projective curvature.** It needs so many slopes of slopes that rounding swamps the answer. For one curve at a time it works, as `curvenumbers(...)`.
- **Local land customs, indigenous wayfinding and body maps on the brain.** They have no formula or shared standard.
- **Blaschke curvature of the diagonals** is always 0. For your own third family, the app now says if the three fit together.
- **Killing tensors.** They say if a grid is separable, which the app already checks directly.
- **Full light and fluid simulations.** The app shows the rays, the material and the grid's motion, but doesn't solve the wave or flow equations.

## Points, breaks and folds (later on 25 December)

| Property | Where it is |
| --- | --- |
| How a point's effect fades, its soft middle, shape, direction, width and edge | Points, How its effect spreads |
| A grid of its own, turn, stretch, tilt, ripples, mirror, hole, extra lines | Points, What it does nearby |
| Which address, order, weight, pinned address | Points, What it acts on |
| Speed, spin, orbit, pull on other points | Points, How it moves |
| Copies, strength by formula | Points, Copies and strength |
| Height, line, ring, tipped axis | Points in 3D, In space |
| Arms, total angle, missing angle, order: one number, shown under each point's index | Points |
| Sheets: how many times round the grid is once round the point | Points, What it does nearby |
| How much it belongs (fuzzy point) | Points, What it does nearby |
| Which way the seams run, at any angle or by dragging, and what all the indexes add up to | Points, All points together |
| Infinity as a point on the page | Points, All points together |
| An arrow, a touching line, small axes, the grid's own axes, or a small curve (jet) on a point | Points, What to draw on it |
| Name, colour, size, how solid, hidden, locked or only one way | Points, How it looks |
| Where a break or fold runs, and at what angle | Axes, Twist, waves and more |

An index sets how many turns the lines make all the way round, so it can't fade out. Everything else can.

## Distance, edges, seams and time (last on 25 December)

| Property | Where it is |
| --- | --- |
| Ruler: straight, city blocks, biggest step, any power, slow places, wind, or your own E, F, G | Tools, Ruler |
| Distances by hand | `distances(...)`, `windtime(...)`, `gapround(...)`, `joineddistance(...)` |
| Joined edges: tube, Möbius strip, doughnut, Klein bottle, projective plane | Tools, Join the edges |
| Seams: smooth, kink, jump, and whether place, direction and step size match | Tools, Check the seams |
| Seams a path meets: bend, mirror, wall | Tools, Send a path across, and `bendangle(...)` |
| Cells split in one area, or finer near a point | Tools, Split the cells |
| Keep length, area or both ends | Tools, Keep something else |
| Grid that slides, spins and grows with time | Tools, Let the grid move |
| Twist (torsion): the gap where a loop should close | Tools, Carry an arrow round |
| Numbers on an axis by any rule: start elsewhere, flipped, wrapped, uneven | Settings, Numbers on the x-axis |
| Three numbers with a + b + c = 0 | Meaning |
| Lens: flat to wide | Settings, Lens in 3D |
| Arms, missing angle, triangle on a ball | `conecircle(...)`, `balltriangle(...)` |

## Special cases made general (25 December, evening)

| Before | Now |
| --- | --- |
| Break, fold, waves and twist: four controls, straight or round the middle only | Tools, Slide along any curve: all of them in one, along any F(x, y), by any rule, on top of any grid |
| Ruler: a fixed list | Also any rule for the length of a small step |
| Paths: one border, two speeds | Slowness can be any rule, so paths curve, and there can be any number of layers |
| Joined edges: five shapes | Each pair joined, flipped or left open, with a slide, anywhere on the page, by three rulers |
| Seam check: the line x = a number | Along any curve |
| Split cells: one area or one point | As many times as a rule says, and differently along x and y |
| Keep: length, area, ends | Also the total of any rule along the line |
| Moving grid: steady slide, spin and growth | Any rules in t, with its own size across and up, on top of any grid |
| Arrow carried round: stretched the same every way | Also any E, F, G |
| Points: 4 fades, 4 shapes, steady motion, 12 points | Any fade, shape or path as a rule, copies in a lattice, 40 points |
| Numbers and steps on the x and y axes | On z too, and up to 24 extra families of lines |
| `solve` with 3 letters, `maximize` and `minimize` with 3, `prove` with 3 | Any number of letters |
| `conecircle` for squares, `balltriangle` for balls, `windtime` in 2D | Any crossing angle, `curvedtriangle` for any curvature, 3D wind |

## The list of 106 axis properties (25 December, evening)

| Rows | Where they are |
| --- | --- |
| A1, A2, A4, A14 heading, bend, twist, squeezed axes | Axes; Tools, Rules along an axis |
| A3, A5, A7, A8, A10, A20 bend by a rule, even or uneven steps, loops, crossings, corners, rough | Tools, An axis along any path |
| A6, A11 to A13, A15 length, gaps, place, start, no direction | Axes, How each axis is drawn; Tools, Scale of each axis |
| A9 fork | Tools, Forked axis, and `forkdistance(...)` |
| A16 to A19 straightest paths, flips, far points, surfaces | Tools, Ruler and Join the edges; Points, Infinity; `x = 2` in 3D |
| B1 to B9, B19 to B21 every number rule, ends, skips, reference, zoom | Tools, Scale of each axis |
| B10 to B13 kinds of number and of scale | `numberworld(...)`, `scaletype(...)`, `clockadd(...)`, whole numbers and clocks on an axis |
| B14 to B18, B22 units, names, groups, bands, calendars, fuzzy marks | Axes, How each axis is drawn |
| C1 to C6, C9, C12, C19 | Axes, Settings and Ruler; swap x and y with your own rule |
| C7, C8 two ways to read, partner axes | Tools, Read a point two ways, and `readings(...)` |
| C10 extra axes with a rule | Tools, More axes with a rule |
| C11 axes that miss each other | Tools in 3D, Axes that never meet |
| C13, E3, E4 light, boosts, acceleration | Ready-made: Moving observer, Rindler; `boostaxes(...)` |
| C14 leaning and stretching axes | Tools, Scale of each axis |
| C15, C16 second numbers, second view | Axes; Settings |
| C17, C18 far points as numbers, small loops that miss | `homogeneous(...)`; Tools, Carry an arrow round |
| D1 to D5 turns, turns through a point, screws, mirrors, two ends | Tools in 3D, Turn axis; Tools, Symmetry; `screwsteps(...)` |
| D6 to D13 | `fractional`, `principalaxes`, `screw`, `centroidal`, `mapgrid`, `convergence`, `conicparts`, `radicalaxis`; Tools, Middle line of a shape |
| E1, E2, E5, E7, E8 | Tools, Let the grid move; `wobble(...)`; any slider |
| E6 axes riding a curve | Tools, Axes that ride a curve; `movingframe(...)` |
| F1 to F24 | Axes, How each axis is drawn; Settings |

## Axis list, pass 2 (rows 107 to 144)

| Rows | Where they are |
| --- | --- |
| 107, 112 to 118, 120 spacing, one multiplier, × 10ⁿ, three levels of marks, end numbers, every nth, touching numbers, break marks | Axes, How each axis is drawn: Marks, Numbers and names, Where it runs |
| 108 to 111 round ends, zero, soft limits, what counts | the same place, Range that follows the graphs, and `bestrange(...)` |
| 119 line that stops with the data | Drawn from and to, write `data` |
| 121 to 123 stripes, lines and bands, pointer lines | Lines, stripes and pointer |
| 124 pixels for each 1 | Range that follows the graphs |
| 125 marks that line up | Second row and grid lines |
| 126 shortest bridge between axes | Tools in 3D, Axes that never meet, A chain of joints |
| 127, 135 to 139 squareness, errors, tilts, backlash, repeatability | Tools, A machine’s real axes; in 3D, A slide that rolls, pitches and yaws; Scale of each axis, Lands off by |
| 128, 129, 134 steps, who owns a break, resolution | Scale of each axis, Graphs move in steps, and `stepmap(...)` |
| 130 a stretch that happens twice | Scale of each axis, Happens twice, and `clocktwice(...)` |
| 131, 132 doubled number, cells | Where it runs, Doubled numbers; Marks, Each number owns |
| 133 going back costs more | Scale of each axis, Different going back; Ruler; `onewaydistance(...)` |
| 140 what an axis moves | Tools, What each axis moves |
| 141, 142 dead zones | Tools, Joystick dead zone; `deadzone`, `stickx`, `sticky` |
| 143 goes home when let go | a slider’s settings, When you let go |
| 144 optic sign | Tools in 3D, A crystal and its light, and `opticsign(...)` |
| The 8th control, memory | `backlash`, `latch`, `highest`, `lowest`, `before`, `lastway`, each with a letter of its own |

## Axis list, pass 3 (rows 145 to 154)

| Row | Where it is |
| --- | --- |
| 145 climb per lap | Scale of each axis, Go round, and climb each time; `climb(...)` |
| 146 whose axes | Tools, Whose axes? |
| 147 rule at a fork | Forked axis, Draw a curve on the arms; `forkrule(...)` |
| 148 read and place marks | Tools, More axes than the page has room for |
| 149 small and big steps | a slider’s settings, Big step |
| 150 cell made of pieces | Lines and bands at, like `0..1 every 12 January` |
| 151 where the cut is | Scale of each axis, start, end and who owns the cut; `wrapto(...)` |
| 152 forced middle scale | Tools, Straight-line chart; `middlescale(...)` |
| 153 honesty | Warn me if it exaggerates; `liefactor(...)` |
| 154 hidden axis | Tools, Hidden axis that picks the ticks; Marks, `cut 0.618`; `quasiticks(...)` |

## Project record 4, sections 22 to 54

Sections 1 to 21 are the catalogue that was added before. These are the later ones. Many names there are another word for something the app already had.

| Section | New | Was already there |
| --- | --- | --- |
| 22 materials, beams, shells | `stretches`, `elementspot` | Let it flow (Lagrangian and Eulerian), Wrap round a surface, `movingframe`, Axes that ride a path (Frenet and Bishop), `principalaxes` |
| 23 sound | `ambisonics`, `steering`, `waveguide` | `ballmodes`, `semitones`, `vocaltract` |
| 24, 45 gravity and earthquakes | `upward`, `slowness` | `taup`, `geomagnetic`, Earthquake rays |
| 25 cracks | `cracktip` | Rings round a curve, An axis along any path, Polar |
| 26 chains | `chainshape`, `wormchain` | `chainframes`, `zmatrix`, `ramachandran` |
| 27 grains | `fabric` | `voronoi`, `delaunay` |
| 28 implicit surfaces | `offsetarea`, `gaussmap` | Middle line of a shape, `supportcurve`, Two families of surfaces |
| 29, 30 flames and charts | `equivalence`, `scalardissipation`, `moistair`, `platesneeded`, `pourbaix`, `corrosion`, Moist air grid | Log x (cooling diagrams), Log both (Ashby), Log y (pressure and enthalpy), Barycentric (three parts) |
| 31, 39 people, roads, sight | `timeprism`, `isovist` | `leastcost`, `chainage`, `windtime` |
| 32 memory | `addressparts` | `flatindex`, `morton` |
| 33 data over places | `variogram`, `lagdistance` | Stretched, Terrain-following, `chainage` |
| 34 DNA | `dnaspan` | `chromosome` |
| 35, 47 pictures | `spectralangle`, `motionfield`, `opticalflow` | `epipolar`, `lightfield`, `pca` |
| 36 atlases | | Cube map, Octahedral map, Ball made of pieces, Join the edges, Check the seams |
| 37 origami | `foldcorner` | Slide along any curve (folds) |
| 38, 42 trees and topology | `treedistance`, `mergetree` | `phylotree`, Forked axis, `isomap`, `umap` |
| 40, 48 fields and phase space | `birkhoff` | Boozer, Hamada, Action and angle, `darboux`, `stokes`, `floquet` |
| 41 meshes | `gridstretch` | Crowd the lines, Let the grid move, `hilbert`, `morton` |
| 43 robots | `armfreedom`, `turnsround`, Where an arm can go | Robot arm, `denavit`, A chain of joints |
| 44, 50 frames and bundles | `surfaceframe` | `frame`, `nulltetrad`, `jet`, `flag` |
| 46 lines | | `plucker`, `screw`, `dualquaternion`, `ruled`, `linefamily` |
| 49 equations of change | `wavekind`, `wavecarried`, Spreading heat grid | Light cone |
| 51 only some moves allowed | `heisenberg`, `sidewaysdistance`, Heisenberg grid | `contactmodes`, Carry an arrow round |
| 52 cones, orbifolds, blow-ups | | `conecircle`, Join the edges, Bend light (the cloak opens a point into a circle) |
| 53 geometric algebra | `conformalpoint` | `quaternion`, `dualquaternion`, `homogeneous` |
| 54 sudden jumps | `cusp` | `discriminant`, `umbilics`, `bifurcation` |

Left out: names that hold measurements and have no formula of their own, such as DRAM banks, activity diaries, contact lists and spectral cubes. `mergetree` is the one-line version of `contourtree`.

## After reading every file again (25 December, night)

Every note, report and list in the folder was read once more and each named idea was looked for in the app. These had no home yet: `envelope(...)`, `beltrami(...)`, `similaritycurvature(...)`, `cornerexponent(...)`, `husimi(...)`, `detectorspot(...)`, strain (now part of `stretches(...)`), and a scale that crowds lines at the walls. `inf` now means ∞.

## The files that had been skipped (25 December, late)

The second transcript, the research report from 04:48 and the older catalogues were read in full too, and the last gaps filled.

| Idea | Where it is |
| --- | --- |
| Contour tree of a whole surface (also its Reeb graph, on a flat square) | `contourtree(...)` |
| Schwarzian: which grids are made from one exponential | `schwarzian(...)` |
| Puiseux: how a curve leaves a sharp point | `puiseux(...)` |
| Hamel, quasi-coordinates: moves that don’t commute | `commute(...)` |
| Kane, Appell: equations of motion | `motionrule(...)` |
| Stress paths and Cam-Clay | `stresspath(...)` |
| RNA pseudotorsions | `pseudotorsion(...)` |
| Vivaldi network places | `vivaldi(...)` |
| The sky by the axes of any year | `sky(..., year)` |
| What each grid’s numbers mean, which it takes, and which come round again | About this grid |

## The last three (25 December, late)

| Idea | Where it is |
| --- | --- |
| Reeb graph of a closed surface, holes and all | `reebgraph(...)`, any direction |
| Partial differential equations, as formulas | `pdesolve(...)`: heat, waves, flow, Laplace, beams, any with fixed numbers in front, on the whole line or between two ends. Also Burgers, Korteweg–de Vries, Fisher, sine-Gordon and the eikonal equation |
| Worked steps for the rarer questions | 80 kinds of question command, on top of the algebra ones |

`pdesolve` puts each formula back into the equation and its conditions, and refuses to show one that doesn’t fit. Still out: equations with their own x-dependent numbers in front of second slopes, ends that move with time, discs and boxes.

## Points, pass 2 (26 December)

All 56 rows of the second points list, and the ideas it says it didn't reach.

| Row | Property | Where it is |
| --- | --- | --- |
| 1–4, 7, 8 | Family (A, D, E), flat directions, hidden dials, rarity, ways down, clean or messy | `criticalpoint(...)` |
| 5, 6 | Pinch point, triple point | `surfacepoint(...)` |
| 9–11 | Tidy nearby, countable zoom, no tiny holes | `oddspace(comb)`, also earring, sine, cantor, wedge, plane |
| 12–15 | Safe, convex and focus radius, shortest loop | `pointradii(...)` on a plane, torus, tube, Möbius strip, Klein bottle, ball, projective plane, saddle plane and cone |
| 16, 17 | Through traffic, triangle share | `nodescores(...)`, with closeness, eigenvector score, furthest dot and core |
| 18, 19 | Ollivier and Forman curvature | `edgecurvature(...)` |
| 20–22 | Triangle centre number, mirror partner, partner line | `trianglecenter(...)`, X(1) to X(21) |
| 23 | C, L and V points of light | `lightdefect(...)` |
| 24 | 3D charge | `wrapnumber(...)` |
| 25 | Gap between two still spots | `zerogap(...)` |
| 26, 27 | Return time, calm or chaotic | `cyclepoint(...)` |
| 28 | Landing rays | `landingrays(...)`, for z² + c |
| 29, 30 | Leverage, Cook's distance | `fitinfluence(...)` |
| 31 | Lonely score | `lonelyscore(...)`, with hubness |
| 32–35 | Trail, show only when, colour by rule, helper | Points, How it looks |
| 36 | Snapping | Points, How it looks, or Snap to for the whole page |
| 37 | Auto special dots | Was in already |
| 38–44 | Laser scan fields | CSV button opens `.las` files. `lidarpoint(...)` reads one point. Any point can carry its own facts |
| 45–47 | Crease, bevel, named weights | `creasecurve(...)`, `bevelcorners(...)`, `skinpoint(...)` |
| 48–50 | Born or dies, pull between defects, merge distance | Points: Add a pair, Special points pull, Count as one when closer than, Appears at, Gone at. Also `defectpair(...)` |
| 51 | Charge budget | `indexbudget(...)`, and the Points tab keeps the total |
| 52 | Berkovich type | `berkovich(...)` |
| 53 | Hit area | 28 pixels with a mouse, 48 with a finger, or set your own |
| 54, 56 | Keyboard, spoken position | Click the picture, `N` for the next point, `Shift` + arrows to move it. Show, Read places aloud as |
| 55 | Hear it | Was in already |

| Not reached by the list | Where it is |
| --- | --- |
| Log canonical threshold, unfolding dimension, Thom–Boardman class | `criticalpoint(...)`, `mapkind(...)` |
| Jump, one-sided values, Lebesgue value, smoothness, subgradient, radius of convergence | `pointlimits(...)`, `convergenceradius(...)` |
| Winding number, how many addresses land on a spot | `windingnumber(...)`, `surfacepoint(...)` |
| Extreme and exposed points, normal cone, reach | `normalcone(...)`, `curvereach(...)` |
| Vertex figure | `cornerkind(...)` |
| Fermat, Brocard, radical and instantaneous centre | `trianglecenter(...)`, `radicalcenter(...)`, `instantcenter(...)` |
| Lagrange points, Hill sphere, causal past and future | `lagrangepoints(...)`, `hillsphere(...)`, `lightorder(...)` |
| Lyapunov exponent, rotation number, escape time, bifurcation type | `lyapunov(...)`, `rotationnumber(...)`, `cyclepoint(...)`, `bifurcationtype(...)` |
| Intrinsic dimension, uncertainty ellipse | `intrinsicdimension(...)`, `uncertaintyellipse(...)` |
| Font points, particle life, tolerance, confidence, M value | `fontcurve(...)`. Points: Pull rule and kinds, Circle of doubt, How much it belongs, Facts it carries |
| Worldline, delay, memory | Points: Its whole path in time, Follows point number, Leaves a trail |
| Residue fields | `residuefield(...)` |
| Filters, locales, computable and random points, circular points, horizons, anyons, triple point, stratum, homogeneous, accessible | `pointword(...)`, in words |
| Markers you can tell apart without colour | Points, Marker |

Limits: `landingrays` tries angles that repeat within 8 doublings. Type IV points can't be given by one radius, so `berkovich` explains them instead.

## The three that were still missing (26 December)

| Idea | Where it is |
| --- | --- |
| Safe, convex and focus radius on any surface | `pointradii(...)` takes an equation, a height, a surface in two letters, or just how lengths go |
| Families past E₈ | `criticalpoint(...)` names every kind with one or two hidden dials: J, X, P, T, E₁₂ to E₂₀, Z, W, Q, S and U. It also lists the terms that pull the spot apart (its unfolding) |
| Squeezed laser scans | The CSV button opens `.laz`, point kinds 0 to 3 and 6 to 8 |

## Points, pass 3 part 1: grid and maths (26 December)

All 42 rows. "In" means it was there before.

| Row | Property | Where it is |
| --- | --- | --- |
| 1, 2, 5, 6, 8 | Sides, jump, slopes, smoothness, power series | In: `pointlimits(...)`, `convergenceradius(...)` |
| 3, 4, 27, 28 | Break type, wobble size, average-faithful and mostly continuous | `pointlimits(...)` says all four now |
| 7 | Roughness exponent | In: `pointroughness(...)` |
| 9 | Geometric join order | `joincheck(...)`. The whole seam checklist: `seamcheck(...)` |
| 10, 12 | Wrap count, link count | In: `windingnumber(...)`, `knot(...)` |
| 11 | Turn count | `turningnumber(...)` |
| 13, 14 | Mirror partner in a circle, unmoved points | `invertpoint(...)` |
| 15 | Loop twist | `looptwist(...)`, on any surface or a cone |
| 16 | Memory state | In: letters that remember (`backlash`, `latch`) |
| 17 | Delay history | `delaypath(...)` |
| 18, 19 | Error amplifier, rounding step | `errorgrowth(...)`, `roundstep(...)` |
| 20–22 | Singularity strength, term map, branch exponents | In: `criticalpoint(...)`, `newtonpolygon(...)`, `puiseux(...)` |
| 23 | Rank drop | In: `mapkind(...)`. It now knows a squashed line, like a polar centre |
| 24, 25 | Lowest-order picture, small-sphere slice | `tangentcone(...)` |
| 26 | Direction circle | `blowup(...)` |
| 29, 30 | Compact patch, shrinkable patch | `oddspace(...)` |
| 31 | Copy set | `copiesof(...)` |
| 32, 33 | Room to roll, outward fan | `curveroom(...)`. In: `curvereach(...)`, `normalcone(...)` |
| 34 | Far-ray height | `farheight(...)` |
| 35, 36, 38 | Spread rate, average turning, change type | In: `lyapunov(...)`, `rotationnumber(...)`, `bifurcationtype(...)`. New: `hopfpoint(...)` |
| 37 | Returns or not | `comesback(...)` |
| 39 | Catchment | `basins(...)` colours the page, `endsup(...)` follows one start |
| 40 | Tag or spot | In: Keep equation and Keep shape |
| 41, 42 | Life path, passed-through-here set | `flowlines(...)`. In: a point's whole path in time |
| Rules c, d | No fixed total on an endless page, cones with a smooth cap | `indexbudget(plane, ...)`, `conecap(...)` |
| Not reached | Unfolding, solid angle and volume density, roads between saddles | `criticalpoint(...)`, `solidangle(...)`, `saddleroads(...)` |

One number in that list looks wrong: a square with sides of 2 has local feature size 1/√2 ≈ 0.707 at the middle of a side, not 1. The diagonals pass that close.

Limits: families stop at two hidden dials, because past that they have no agreed names. `pointradii` looks as far as 30 unless you give a number. Scans with stored wave shapes don't open.

## Project record 5 (26 December)

Checked section by section. Most of the field-aligned, staggered, ball and orientation parts were in already. The rest is new.

| Section | Already in | Added now |
|---|---|---|
| 1, 2. Meshes and their duals | Calculus on a mesh | `facelist`, `dualcell` |
| 3. Growing tissue | Following stuff as it moves | `tissuecell`, `dividecell`, `neighbourswap`, `morphogen` |
| 4. Magnetic fields | Tokamak, Boozer, Hamada, field lines | `fluxmap` (O- and X-points, edge line), `magneticisland`, `fluxtube` |
| 5. Water on land | Heights, slopes | `drainage`: flow, how much gathers, stream order, height above the stream, distance |
| 6. Lattices, exact numbers, balls | Lattices, ball grids, H3, HEALPix | `crystalcell`, `gaussfactor`, `eisenfactor`, `cyclotomic`, `finitefield`, `hexspot`. Two new balls: 30 rhombi and 120 triangles |
| 7, 8. Cut cells, staggered grids | Where the numbers sit | `cutcell`, with mirror spot and merging |
| 9. Rock orientation | Strike, dip, rake, stereonet | `faultstress` |
| 10. Robot forces | Twist, wrench, grasp, arm freedom | – |
| 11. Rods, changing connections | Defects | `directororder`, `edgeflip`, `meshedit` |
| 12. Many grids at once | Layers, split cells | `regrid`, `multigrid` |
| 13. Jumps | Shock-fitted layer | `shocktube`, `jumpwave`, `brokenfit` |
| 14. Space-time | Light cones | `timeslab`, `worldsheet` |
| 15. Where to look at a curve | Chebyshev waves | `gridnodes` (Gauss, Lobatto, Leja, Jacobi and more), `chebfit`, `sparsegrid` |
| 16. Big blocks of numbers | – | `tensortrain`, also Tucker sizes and shared bits |
| 17, 19. Patterns that never repeat | Penrose | `foldtiling` (5 to 14-fold), `pinwheel`, `rauzy`, `cutproject`, `socolar`, `modulatedchain` |
| 18. Links with turns on them | Hidden field and its gauge | `plaquettes` |
| 20. Circles | – | `circlepacking`, `inversivedistance` |
| 21. Nets of wires | Networks | `graphwaves`, with turning phases, free or held ends |
| 22. Made-up materials | – | `honeycomb`, `rotatingsquares`, `bandgap`, `barcount` |
| 23. Rulers that depend on direction | Your own ruler | `indicatrix` |
| 24, 25. Events, blocks | Who can cause whom | `causalset`, `sprinkle`, `tetraedges`, `hingebend`, `timetriangles` |
| 26, 27. Flow programs | – | `velocityset`, `partscheck` |
| 28. Moving piles | Crowd the lines, Fisher–Rao | `transportplan`, `blurredplan`, `transportmap`, `middlepile`, `belltransport`, `slicedistance`, `growormove`, `codebook`, `powerdiagram`, `fairshare`, `evencells`, `bluenoise`, `farthestpoints`, `evenball` |
| 29. Splines, smoothing, scattered points | B-splines, NURBS, corner weights | `knotinsert`, `raisedegree`, `basisbumps`, `zoombumps`, `subdivide`, `polyweights`, `entropyweights`, `chordweights`, `scatterfit`, `movingfit`, `particledensity`, `slopeweights` |
| 30 to 35 | The same things again as lists | – |

## The four review chats, records 2 to 5 (26 December)

Records 3 and 4 only hold what the catalogue and record 4 already gave. Record 2 and the last chapter of record 5 had things of their own.

| Where | What | Now |
|---|---|---|
| Record 2, part 1 | Holes, twists, rim-relative holes, smallest pattern | `meshholes` |
| Record 2, part 1 | Which holes last as the scale grows | `persistence` |
| Record 2, part 1 | Adding up from a few spots | `cellintegral`, `gridnodes` |
| Record 2, part 1 | Element shapes, with and without middle spots, in layers | `elementshapes`, `layershapes` |
| Record 2, part 1 | Shapes and balls that flow | `curveflow`, `roundflow` |
| Record 2, part 1 | Where straight stops being shortest | `cutlocus`. Safe radius was in as `pointradii` |
| Record 2, part 1 | Cost of storing a grid, rounding | `gridbytes` |
| Record 2, part 3 | Kinds of 3D net (Egorov, Guichard) | `lamenet` |
| Record 2, part 3 | Bäcklund steps | `kinkpair` |
| Record 2, part 3 | Mirroring in a curve | `mirrorthrough` |
| Record 2, part 3 | Moments of space (lapse, shift) | `slicetime` |
| Record 2, part 4 | Circular, conical and isothermic cells | `quadnet`, `cornercone` |
| Record 2, part 4 | Sheets that swap, ramification | `sheets` |
| Record 2, part 4 | Size jumps, how many cells a metric asks for | `gradesizes`, `metriccells` |
| Record 4, part 4 | Cage weights with edges (Green) | `cageweights` |
| Record 5, part 4 | One number system for boxes, faces, edges, corners | `cellcode` |
| Record 5, part 11 | Mirrors: chambers, affine, Shi, Catalan, up to E8 | `mirrorgrid` |
| Record 5, part 11 | Hyperbolic tilings, ideal corners, horocycles, honeycombs | `hypertiling`, `horogrid`, `mirrorhoneycomb` |
| Record 5, part 11 | Automata: by rule, sums, random, one at a time, reversible, own rule, blocks, networks, hyperbolic | `automaton`, `cellrule`, `life`, `blockautomaton`, `netautomaton`, `hyperautomaton` |

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| Danzer’s tiles | `foldtiling(7)` gives the 7-fold order, with rhombi | The cutting rule for his three triangles |
| Socolar–Taylor | The triangle lines that force it | The little marks near the corners of each hexagon |
| Circle packing | Flat | The ball and saddle versions of the angle formula |
| Even cells on a ball | Equal shares | The cheapest way to move there |
| Local detail in splines | Along one line (`zoombumps`) | Patches on a surface |
| Random space-time triangles | One space and one time dimension | The moves for more dimensions |
| `cutlocus` | About 1 part in 100 | Finer rays |

## Point properties, run 3 (26 December)

All 39 rows of the list.

| Row | What | In the app | Was it in? |
|---|---|---|---|
| 1 | Corner of a convex shape | `extremepoint` | new |
| 2 | Sharp exposed corner | `extremepoint` | new |
| 3 | Look-alike class | `lookalikes` | new, it was only in words |
| 4 | Reachable edge point | `pointword(accessible)`, `landingrays` | in already |
| 5 | Depth of a corner | `pointdepth` | in already |
| 6 | Escape time | `escapetime`, `mandelbrot()`, `basins` | the count is new |
| 7 | On a link between rest points | `saddleroads` | in already |
| 8 | Algebraic or transcendental | `numberkind` | in already |
| 9 | Inside a gravity zone | `gravityzone`, `hillsphere` | influence, L1 and inside or outside are new |
| 10 | Causal past and future | `lightcones`, `lightorder` | the two wedges are new |
| 11 | Inside a black hole | `blackhole` | new |
| 12 | Trapped | `blackhole`, `pointword(trapped)` | new |
| 13 | Paths that end | `blackhole`, `pointword(singularity)` | new, with the three kinds the list didn’t reach |
| 14 | How many phases meet | `waterphase`, `phaserule` | new |
| 15 | Stress at a point | `stresspoint`, `mohr` | 3D is new |
| 16 | Stress raise | `holestress`, `holeraise` | new |
| 17, 18 | Pressure, flow velocity | `flowpoint`, `flow`, `heat` | the facts at a spot are new |
| 19, 20 | Entropy, energy at a point | `gaspoint` | new |
| 21 | Order at a point | `vacuumvalue`, `directororder` | new |
| 22, 23 | Defect type and its charge | `sitedefect` | new |
| 24 | Cost to make the defect | `defectenergy` | new |
| 25, 26 | How full, wobble size | `sitefactor` | new |
| 27 | Bond budget | `bondsum` | new |
| 28 | Oxidation state | `oxidation` | new |
| 29 | Orbital mix | `hybridmix` | new |
| 30 | Principal or free | `pointword(free)`, `pointword(ultrafilter)` | half was in |
| 31 | Point as a probe | `pointword(probe)`, `pointword(locale)` | half was in |
| 32 | Computable | `pointword(computable)` | in already |
| 33 | Definable | `pointword(definable)` | new. The list didn’t reach it |
| 34, 35 | Truly random, even digits | `digitcheck`, `pointword(random)`, `pointword(normal)` | counting real digits is new |
| 36 | How well fractions fit | `fractionfit` | new |
| 37 | Tropical shadow | `tropicalpoint`, `tropicalcurve` | the point is new |
| 38 | Point as a state | `purestate`, `blochmix` | new |
| 39 | Can it be told apart | `toldapart` | new |

The 24 rows the list calls old were checked too. These had no command of their own, so they got one:

| What | In the app |
|---|---|
| Room in a small ball | `smallball` |
| Crack and notch power | `notchexponent`. `cornerexponent` is a different power, for flows |
| Critical powers | `scalinglaws` |
| Anyon exchange | `swapphase` |
| Nodes, antinodes, resonance | `standingwave` |
| Handedness, R or S | `handcentre` |
| Electron cloud labels | `densitypoint` |
| Frenkel, Schottky, colour centre, caustic, gauge charge, sober | `pointword` |

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Water boils at 101325 Pa | 373.124 K | 373.124 K |
| Entropy of argon at 298.15 K and 1 bar | 154.85 | 154.85 J/(mol K) |
| Entropy of helium there | 126.15 | 126.15 J/(mol K) |
| Notch of 270° | 0.54448 | 0.5445 |
| Earth’s Hill sphere | 1.4966 million km | about 1.5 million km |
| Time left at a horizon, mass 1 | 3.1416 | π |

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| `blackhole` | No spin, no charge | The rotating version of the light fronts |
| `waterphase` | Ordinary ice | The other kinds of ice, above 208 MPa |
| `bondsum` | 17 pairs with oxygen, any other with its length typed in | A bigger table |
| `oxidation` | The school rules | Which atom pulls harder, for odd cases |
| `digitcheck` | Counts digits | A proof for π. Nobody has one |

## Point properties, part 6 and the clean-up (26 December)

The list has 32 new rows, 49 it calls old under a new name, and a clean-up of everything before it. All 32 were checked against the app.

| Row | What | In the app | |
|---|---|---|---|
| N1 | Allowed, and which walls it touches | `wallprices` | new |
| N2 | Price of a wall | `wallprices` | new |
| N3 | Can’t be beaten on every goal | `paretofront` | new |
| N4 | Uphill steepness and direction | `slopeaspect`, `gradient` | slope angle and compass direction are new |
| N5 | How much a peak stands out | `peaks` | new |
| N6 | Distance to higher ground | `peaks` | new |
| N7 | How much water passes through | `drainage` | in already |
| N8 | Blob size | `blobsize` | new |
| N9 | Local fingerprint | `fingerprint` | new |
| N10 | Corner score | `cornerscore` | new |
| N11 | Found again in new views | `foundagain` | new |
| N12 | Nothing below, nothing above | `orderfacts`, `hasse` | new for any order |
| N13 | Level | `orderfacts` | new |
| N14 | Can’t be built from two others | `orderfacts` | new |
| N15 | Can two points be compared | `comparepoints`, `orderfacts` | new |
| N16, N17, N18, N19 | Farthest reach, nearness, well linked, core | `nodescores` | in already. `pagerank` is new |
| N20 | Paired line | `polarline` | new |
| N21 | How often a near neighbour | `hubness` | new |
| N22 | Holds up the boundary | `supportpoints` | new |
| N23 | Missing value | `nan` in `routemeasure` | new |
| N24 | Measure | `routemeasure` | new |
| N25 | Which map frame | `framegap`, `nationalgrid` | the size of the mistake is new |
| N26 | Seen, hidden or not labelled | Points, "Seen?" | new |
| N27 | Age and lifespan | Points, "Fades away as it gets older", and `age` and `life` in its rules | the fading is new |
| N28 | Animation speed | Points, "Its own clock" | new for each point |
| N29 | Who may move it | Points, "Dragging" | locking is in. "Who" isn’t, see below |
| N30 | Colour class | `linkcolours` | new |
| N31 | Convex or general position | `spotset` | new |
| N32 | How well a model explains it | `likelihoodat` | new |

These were among the 49 "old" ones, but had no command of their own:

| What | In the app |
|---|---|
| Game saddle, Nash balance | `gamebalance` |
| Brocard points | `brocard` |
| Homothety centre | `scalecentre` |
| Harmonic conjugate | `harmonicpartner` |
| Order of contact | `contactorder` |
| Embedding distortion | `layouttrust` |
| Markers for colour-blind eyes | `colourgap` |

The list never got to its open search. From that:

| Field | In the app |
|---|---|
| Colour space | `colourspot`, new |
| Disease maps | `hotspots`, new |
| Embeddings | `layouttrust`, new. `pca`, `mds`, `tsne`, `umap` were in |
| Music | `tonnetz`, `pitch`, `pitchclass`, in already |
| Robots | `armfreedom`, `denavit`, `toolpoint`, in already |
| Game maps | `isovist`, `life`, in already |

### Its count of 257

It holds. Every row number is in exactly one group or in the list of 29 repeats: 25 + 38 + 118 + 40 + 36 = 257, and 257 + 29 = 286. Which group a row goes in is still a choice.

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Old Tokyo maps against GPS | 463 m to the north-west | about 450 m to the north-west |
| Black against white | 21 : 1 | 21 : 1 |
| Blob made with spread 1.5 | 1.5001 | 1.5 |
| Brocard angle of an equal-sided triangle | 30° | 30° |
| Prices for 3x+2y with x+y ≤ 4 | 3 and 1 | 3 and 1 |

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| Who may move a point | One lock for everyone | Accounts, so a server |
| `peaks` with a formula | A net of 121 by 121 spots | A finer net round each pass |
| `framegap` | Seven old frames, good to a few metres | Each country’s own correction table |
| `fingerprint` | One spot of a formula | Matching over whole photos |
| `gamebalance` | Two players, up to 7 choices each | A search that doesn’t try every mix |
| `wallprices` | Up to 5 letters | The same |

## Whole-grid properties, 118 rows (26 December)

The count holds: 118 new rows, 55 repeats, 15 known, and 31 with no source.

| Rows | What | In the app | |
|---|---|---|---|
| 1 | Line families | Show, extra lines, and `webfacts` | in already. The count is new |
| 2, 9, 10, 8 | Lines per family, holonomy, fair measure, leaf shape | `leafkinds`, Facts (Closes up) | new |
| 3 | Straight lines | Facts, True everywhere | in already |
| 4, 11 | Web curvature, closure | `webfacts` | new. For lines on a page the two closure tests are the same |
| 5, 6, 7 | Can be straight, rank, from a curve | `webfacts` | new |
| 12 | Direction spread | **Facts, About this grid** | new |
| 13, 14 | Crossing angle, even spacing | **Facts, About this grid** | range over the whole view is new |
| 15 | Woven cloth | Facts, `surfacenet` | in already on the page, new on surfaces |
| 16, 17 | Conjugate, asymptotic | `surfacenet`, Tools, Lines on a surface | the test is new |
| 18 | Liouville | **Facts, About this grid**, `rulerfacts` | new |
| 19 | Shared foci | Ready-made, Elliptic | in already |
| 20, 21 | Page covered, addresses per point | **Facts, About this grid** | new |
| 22 | Charts needed | `pagekind` | new |
| 23 | Break points | Show, Mark special points, and Facts | the total is new |
| 24 | Real coordinates | Tools, Carry an arrow round | in already |
| 25, 29, 30 | Same ruler, free directions, handedness | **Facts, About this grid**, `rulerfacts` | new |
| 26, 27, 28 | Page curvature, harmonic, normal | `rulerfacts`, Tools, Ruler; Ready-made, Riemann normal | curvature and harmonic of any ruler are new |
| 31, 32, 42 to 45 | Repeat steps, turns, cell area, wave grid, shortest steps, packing | `lattice`, `reciprocallattice`, Facts | turns, covering and wave arrows are new |
| 33 | Kind of order | `penrose`, `quasiticks`, `socolar`, Facts (moves) | in already |
| 34 to 41 | Colour pattern, cells, corners, matching sides, dual, Euler | `tilingfacts`, `meshquality`, `pagekind` | new. `tiling` now draws all eleven |
| 46, 47 | Roundness, centre point | **Facts, About this grid** | new |
| 48 | Side midpoints | **Facts, About this grid** | new, added with pass 2 |
| 49, 50 | Structured, blocks | Tools, Split the cells, Join the edges; `facelist` | in already |
| 51, 52 | Size change, stretch | **Facts, About this grid**, `meshquality` | new |
| 53 | Line spacing | Axes | in already |
| 54 | Accuracy order | `slopeorder` | new |
| 55, 59 | Where values sit, wave error | Tools, Where the numbers sit; `gridwaves` | the error is new |
| 56, 66, 67 | Refinement, numbering, rings | `cellsperlevel`, `morton`, `hthree` | new |
| 57, 58 | Circle tests, matrix width | `meshquality`, `netfacts` | new |
| 60 | Time step cap | `timestep` | new |
| 61, 68, 118 | Tilt, Earth model, standard code | `convergence`, `framegap`, `mapgrid` | in already |
| 62 to 65 | Distortion, bending, lopsidedness, cuts | `mapscore`, Facts, Show | whole-map scores are new |
| 69 to 76 | Degree, loop, width, cuts, colours, crossings, handles, growth | `netfacts`, `tilingfacts`, `gridsteps`, `pagekind` | new |
| 77, 78, 80 | Amenable, spectral gap, walk return | `tilingfacts`, `netfacts`, `walkreturn` | new |
| 79 | Leak threshold | `percolate`, `tilingfacts` | new |
| 81, 82 | Neighbours, grid distance | `gridsteps` | new |
| 83 to 86, 89 | Field order, budget, seams, turns, motorcycle graph | `crosspoints`, `indexbudget` | new |
| 87, 88 | Whole steps, edge fit | `wholesteps`; Tools, Fit a shape | the first is new |
| 90, 91 | Moiré, floppiness | `moire`, `barframe` | new |
| 92, 93, 95 | Defects, Poisson ratio, band gap | Points, `honeycomb`, `bandgap` | in already |
| 94 | Sampling | `lattice` | new |
| 96 to 98 | Flat, circular, conical cells | Facts in 3D | in already |
| 99 | Fits on a cube | `cubecheck` | new |
| 100 | Circle pattern | `circlepacking` | in already |
| 101 to 103 | Surface families, three right angles, linked | `lamenet`, `linking`, `hopfrings` | the rings are new |
| 104 to 106 | Moving grid | Tools, Let the grid move, Let it flow | in already |
| 107, 108 | Volume bookkeeping, class | `sweptcells`, `gridclass` | new |
| 109, 110 | Ruler type, fractal dimension | Tools, Ruler, `indicatrix`, `heisenberg`; `fractaldimension` | the dimension is new |
| 111 to 117 | On and off, paper, small lines, zoom, look, snapping, screen reader | Axes, View, Settings, Colours | in already |

From its open list: `pagecolumns` for page layouts. `tonnetz` and `colourspot` were in.

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Walker in 3D comes back | 0.340537 | 0.3405373 |
| Rank of Bol’s five families | 6, and not straight | 6, and not straight |
| Frame of 10 by 10 joints | 17 ways to move | 17 |
| Moiré at 5° | 11.46 | 11.46 |
| Hexagon sampling | 0.866 | 0.866 |
| Kavrayskiy VII, flexion and skewness | 0.70 and 0.44 | 0.69 and 0.41 |
| Special points of polar, elliptic, bipolar | 1, 1, 2 | the list’s own table |

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| `webfacts`, three families that don’t fit | Doesn’t say if they can be made straight | The test for three families, which is much longer than for four |
| `tilingfacts` | The eleven with one kind of corner | The patterns with 2 to 6 kinds |
| `mapscore` | Skewness comes out about 0.03 above the published one | Knowing exactly how they averaged |
| `netfacts` | 60 dots | A quicker way to find cuts |
| `cubecheck` | Tries 40 sets of numbers | A proof by algebra |

## Whole-grid properties, pass 2 (26 December)

| Row | What | In the app | |
|---|---|---|---|
| 1 | Unit circle shape | Tools, Ruler; `indicatrix` | in already |
| 2 | Big-scale evenness | `evenness` | new |
| 3 | Cell size spread | **Facts, About this grid**; `evenness` | new |
| 4 | Axis blur | `axisblur` | new |
| 5 | Number system of addresses | `finiteplane`; `numberworld`, `padic` | the finite page is new |
| 6 | Isosceles distance | `ultrametric` | new |
| 7 | Linked lines | `linking`, `hopfrings` | in already. Rings that wind (Seifert) are new |
| 8 | Skew family | `skewfamily` | new |
| 9 | Spare coordinate | Meaning, three numbers that add to 0; `hexspot` | in already |
| 10 | Bottleneck number | `bottleneck` | new |
| 11, 12 | Open fraction, ghost dots | Tools, Gaps between cells | new, on any bent grid |
| 13 | Squash response | `honeycomb` | in already |
| 14 | Wave fit | `wavefit` | new |
| 15 | Code strength | `codestrength` | new |

The tilted grid’s own numbers (1, 0.5, 1 and an area of 0.866) now show live under Facts. From the list’s “not reached”: `lacunarity`, `latinsquare`, `weave` and `cellreuse`.

### Its count of 144 is 140

The list couldn’t name six rows from pass 1. They are the ones below, found by comparing the two lists. Four are in it twice.

| Row it couldn’t name | |
|---|---|
| Amenable, spectral gap | The list itself calls both repeats of the bottleneck number |
| Poisson ratio | The same as squash response |
| Linked families | The same as linked lines |
| Band gap, deformation class | Rows of their own |

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Spread of cell sizes, random dots | 0.51 on 900 cells | 0.529 |
| Extra beams start at, for squares and triangles | 0.5 and 0.577 waves, 13.4% fewer | the same |
| Surface code, size 5 | [[25, 1, 5]] | [[25, 1, 5]] |
| Border of the {7, 3} pattern | 0.4472 | 1/√5 |

The list gives the flat code as [[2L(L−1), 1, L]]. The app counts the checks and gets 2L(L−1) + 1 bits.

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| `evenness` | Measured on about 2300 dots, so the power is good to about 0.2 | Bigger patterns |
| `finiteplane` | Draws primes up to 31. For 4, 8, 9… it only counts | Adding and multiplying in those fields |
| `skewfamily` | Tries 169 lines, every pair | A proof by algebra |
| Ghost dots | A rule of thumb from contrast, thickness and straightness | Nobody has a formula for it |
| `bottleneck` | Networks up to 18 dots, exact | A quicker way for big ones |

## Whole-grid properties, pass 3 (26 December)

| Row | What | In the app | |
|---|---|---|---|
| 140 | Special fibres | `hopfrings(4, 2, 3)` in 3D | new: it draws both special rings and says how often the others go round |
| 141 | Snug circle in every cell | Facts, True everywhere (incircular) | in already |
| 142 | Grid convergence | Facts, Show, `convergence` | the range over the whole view is new |
| 143 | Over and under | `weave` | in since pass 2 |
| 144 | Line contrast | Facts, from the colours you use | new |
| 145 | Readable by touch | Facts, how wide to print it | new |
| 146 | Projection strength | `arraystrength` | new |
| 147 | Discrepancy | `discrepancy` | new |

Also added: `rodgap` (band gap, row 138, for light among rods), `powerflow` (power grids, which the list didn’t reach), and most stretch ÷ least stretch under Facts, so both ways to measure the worst cell are there.

The list’s count holds: 147 rows, each number once, and 29 repeats. It starts from 139, which fits the 140 above once ruler type and unit circle shape are joined.

### Its fixed test table

| Check | App |
|---|---|
| Special points add up to 1, 1 and 2 for polar, elliptic and bipolar, so infinity holds 1, 1 and 0 | the same |
| 60° grid: 1 by sides, 1.732 by stretch | the same |
| 3 by 3 network: takes 2 dots to cut, 4 steps across, bandwidth 3 | the same |

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Gap of square rods, 0.2 wide, ε 8.9 | 31.4% | 31.4% |
| Gap for both, triangle holes, 0.48 wide, ε 13 | 19.0% | 18.6% in the book, 18.9% in another run |
| Black on white | 21 | 21 |

### Where these stop

| What | How far it goes | What is missing for more |
|---|---|---|
| `rodgap` | Round rods, 60 to 90 plane waves, gaps of 3% or more | More waves, and a quicker way to solve them |
| `powerflow` | The simple model: no losses, no limits on a line | Voltages that differ |
| Line contrast | The main grid lines | The thin ones are fainter on purpose |
| `discrepancy` | Flat squares, up to 2000 spots, exact | More directions |

## Pass 4, and every property as a property (26 December 2026)

Every property in the lists is now in two places: in the Grid panel, on the grid, an axis or a point, and as a command.

- **Properties you set** are under Axes, Points, Tools, Meaning and Show.
- **Properties you read** are under **Properties**. The grid, the axes and the chosen point fill themselves in.
- **Any other one** goes on with **Add a property**, with a box for each number. All 793 are there. A test fails if a command has no boxes.

### The nine rows of Pass 4

| Row | As a property | As a command |
|---|---|---|
| 148 Soft cells | Show, Soft cell edges | `softcells` |
| 149 Gappiness (lacunarity) | Properties, The grid | `lacunarity` |
| 150 Lines on the same spot | Axes, Lines on the same spot | `basisbumps` |
| 151 Turns where a copy matches | Show, Turned copy on top | `turnmatch`, `moire` |
| 152 Vanishing points and horizon | Show, Horizon sliders, and Properties | `vanishing` |
| 153 Clocks at different speeds (lapse) | Tools, Let the grid move | `slicetime` |
| 154 Score for averages (Zaremba ρ) | Properties, The grid | `latticescore` |
| 155 Loops and links (α, γ) | Properties, The grid | `netfacts`, `tilingfacts` |
| 156 How it is stored | Properties, The grid | `gridbytes` |

### Things Pass 4 named but did not reach

| Thing | Where |
|---|---|
| Pressure on a flow grid (inf-sup) | `pressurecheck` |
| Dots of a picture for each metre of wall | `texeldensity` |
| An eye of many lenses | `insecteye` |
| Twins in a crystal | `turnmatch(cubic, [1,1,1])` |
| Two layers with different steps | `moire`, with a third number |

### Checked against known numbers

| What | App | Known |
|---|---|---|
| Square grid, Σ5 and Σ13 | 36.87° and 22.62° | the same |
| Triangle grid, Σ7 | 21.79° | the same |
| Best evenly stepped spots, N = 34 | ρ = 13 | 13 |
| Ghost grid at 5° | 11.46 times the step | the same |
| 10 by 10 frame of bars | 17 ways to move | 17 |

## Curves, Passes 1 and 2: 143 rows and 27 locks

Everything about one graph is under **Properties → A curve**. It fills itself in for the graph you choose, and every part is also a command. "Curve" below means that panel.

### Locks

| Lock | Where | Command |
|---|---|---|
| L1 Keep equation, L2 Keep shape | under every graph, and side by side in Curve, Both locks | `curvelocks` |
| L3 length (resized or cut), L4 area, L5 two ends, total of a rule | And also keep | `keepcurve` |
| L6 angle to the lines | And also keep | `keepcurve(…, angle)`, `isogonal` |
| L7 how it bends, L8 total turning | And also keep | `keepcurve(…, bend)`, `(…, turning)` |
| L9 straight, and staying a shortest way (Pass 2) | And also keep | `keepcurve(…, straight)` |
| L10, L21 closed | And also keep | `keepcurve(…, closed)` |
| L11 symmetry, L12 degree | And also keep | `keepcurve(…, symmetry)`, `(…, degree)` |
| L13 speed | And also keep | `keepcurve(…, speed)` |
| L14 slope in grid units | Keep equation does this | `gridunits` |
| L15 roundness or tortuosity | And also keep | `keepcurve(…, ratio)` |
| L16 the law it follows (least bending) | And also keep | `keepcurve(…, law)` |
| L17 the sides it touches, L18 chosen spots | And also keep | `keepcurve(…, box)`, `(…, points)` |
| L19 as stiff as it can be (ARAP) | And also keep | `keepcurve(…, stiff)` |
| L20 shapes everywhere, and areas everywhere (Pass 2) | Show, Keep this true | |
| Length in grid units (Pass 2) | And also keep, with Keep shape on | `keepcurve(…, gridlength)` |
| Length, by resizing the formula (Pass 2) | And also keep | `keepcurve(…, formula)` |
| Any total of a field (Pass 2) | And also keep | `keepcurve(…, flow)` |

### Properties

| Rows (Pass 1 numbers, N for Pass 2) | Where in Curve | Command |
|---|---|---|
| 1 to 3, 10 to 26: equation, degree, class, genus, crossings, tips, flexes, bitangents, asymptotes, foci, Newton polygon, gonality, family | Its equation | `algebrafacts` |
| 4 polar form, 5 and 6 Whewell and Cesàro, 7 pedal, 8 support, 9 chain code | own cards | `polarform`, `naturalequation`, `pedalequation`, `widthof`, `chaincode` |
| 27 to 33, 37 to 40: turning, bending, vertices, flips, reach, width, roughness | How it bends, How big | `curvefacts` |
| 34 to 36 evolute, involute, parallel curves (and Bertrand mates) | Add a property | `evolute`, `involute`, `parallelcurve` |
| 41 to 48: length, area, roundness, across, middle, spread, arc against chord, circles inside and outside | How big | `curvefacts` |
| 49 to 51, 53 to 58: closed, simple, crossings, winding, pieces, Arnold’s numbers | How it hangs together | `curvefacts` |
| 52 knot, 30 torsion, 53 writhe of a path in space | in 3D: In space | `knotof` |
| 59 to 68, 70: lines crossed and touched, coordinate line, isogonal, function in each address, seams, terms, shared symmetry, crossings hit | Against the grid, Both locks | `gridcrossings` |
| 69 the field it follows | Its equation | `algebrafacts` |
| 71 to 80, 82, N1 to N5: as a function | As a function of x, own card | `functionfacts`, `graphtotals`, `ruleof` |
| 81 Fourier spectrum | own card | `curvewaves` |
| 83 to 91, N7 to N9, N21: motion, velocity picture, net velocity, area swept, bend and speed | own cards, for a path in t | `curvemotion`, `hodograph` |
| 92 to 95 elastica, catenary, cycloid, conic, roulettes | How it bends | `curvefacts` |
| 96 to 98 envelope, curves at 90°, family | Add a property | `envelope`, `crosscurves` |
| 99, 100 Hausdorff and Fréchet, 101 shape space | Add a property, How big | `curvegap`, `procrustes`, `elasticdistance` |
| 102 to 106 splines, joins, fairness | Its equation, How it bends | `algebrafacts`, `bspline`, `raisedegree`, `knotinsert`, `joincheck` |
| 107, 108, 110, 111 fit, noise, band | Add a property | `fitgap` |
| 109 tortuosity | How big | `curvefacts` |
| 113 to 124 colour, width, dash, cut off, detail, raised print, colour-blind | On this screen | `colourblind` |
| 125 affine numbers | What slanting the page keeps | `curvefacts` |
| N6 flow across, N22 weighted length | Add a property | `curveflux`, `weightedlength` |
| N10 to N13 grid units | Both locks | `gridunits` |
| N14, N15 share of a rubber band and of a box, N25 symmetry, N26 what it melts to | How big, How it hangs together | `curvefacts`, `smoothingfate` |
| N16 bends under blur, N17 what each spot sees, N18 middle line, N19 Hu numbers, N20 road bank | own cards | `blurredbends`, `neighbourlayout`, `middleline`, `humoments`, `roadbank` |
| N23 Möbius energy, N24 ropelength | How big, own card | `loopenergy` |

### Checked against the files

| What | App | File |
|---|---|---|
| Unit circle on polar, whole and r ≥ 0 only | 5.8698 and 2.9349 | 5.870 and 2.935 |
| Spiral on polar and tilted | 48.292 and 21.720 | the same |
| Spiral on log-polar | 1285.13 | 1285.14 |
| y = x on tilted, grid length with Keep shape | 1.2296, back to 1.4142 × 1.1501 | the same |
| Circle on tilted, grid area with Keep shape | 3.6276 | the same |
| y = x² on polar, Keep equation | **1.2936** | 1.2943 |
| y = x² on tilted, grid length with Keep shape | **1.3665** | 1.3652 |
| y = x² on polar, grid length with Keep shape | **1.6458** | 1.6461 |
| y = x² on log-polar, Keep equation | **2.7290** | 2.7288 |

The four in bold were worked out again with 200,000 steps, which gave the app’s numbers. The file rounded them from a few steps by hand.

### Added after that: what was not covered

| What | Where | Command |
|---|---|---|
| Locks for shaded areas and polygons | And also keep, under the graph | `keepcurve` takes `polygon(…)` too |
| Locks for curves and surfaces in 3D: 20 for a curve, 14 for a surface | And also keep, in 3D | `keepspace` |
| Facts about a surface: area, space inside, holes, bend, symmetry | Properties, A curve, in 3D | `surfacefacts` |
| Numbers for the whole of a graph that never ends | Properties, A curve | `wholecurve` |
| Sight distance | Add a property | `sightdistance` |
| Tautochrone, isochrone, brachistochrone | Add a property | `slidetime` |
| Tension | Add a property | `hangforce` |
| Persistence length | Add a property | `stiffnesslength` |
| Projective invariant length | own card, for a graph | `projectivelength` |
| Stroke count | own card, for a path in t | `curvemotion` |

### Sources for the rows Pass 2 left without one

These come from search results, not from reading each page in full.

| Row | Source |
|---|---|
| Description length | [Grünwald, minimum description length](https://arxiv.org/pdf/math/0406077), [Kolmogorov complexity](https://en.wikipedia.org/wiki/Kolmogorov_complexity) |
| Asymptotes | [Asymptotes and perfect curves](https://arxiv.org/pdf/1307.6153), [arXiv 2503.03390](https://arxiv.org/pdf/2503.03390) |
| Space filling | [Space-filling curve](https://en.wikipedia.org/wiki/Space-filling_curve), [arXiv 2501.04705](https://arxiv.org/pdf/2501.04705) |
| Catenary, and tension | [Hanging cables and spider threads](https://arxiv.org/pdf/2302.09054), [Cables and the catenary shape, UBC](https://civil-terje.sites.olt.ubc.ca/files/2024/03/Cables-and-the-Catenary-Shape.pdf) |
| Brachistochrone, tautochrone | [MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Brachistochrone/), [Tautochrone curve](https://en.wikipedia.org/wiki/Tautochrone_curve) |
| Roulette | [MathWorld](https://mathworld.wolfram.com/Roulette.html) |
| Tolerance | [lyon, flattening tolerance](https://docs.rs/crate/lyon_bezier/^0.8.5), [arXiv 2405.00127](https://arxiv.org/pdf/2405.00127) |
| Fit error, noise level | [NIST handbook, residual standard deviation](https://itl.nist.gov/div898/handbook/pri/section5/pri599.htm), [and lack of fit](https://itl.nist.gov/div898/handbook/pmd/section4/pmd446.htm) |
| Label | [W3C, SVG accessibility](https://www.w3.org/wiki/SVG_Accessibility/Authoring) |
| Aliasing | [W3C, non-text contrast](https://w3.org/WAI/WCAG22/Understanding/non-text-contrast), which covers anti-aliased thin lines |
| Colour-blind safety | [W3C, use of colour](https://w3.org/WAI/WCAG22/Understanding/use-of-color.html) |
| Is a coordinate line, seam and pole | [Curvilinear coordinates](https://en.wikipedia.org/wiki/Curvilinear_coordinates), [MathWorld](https://mathworld.wolfram.com/CurvilinearCoordinates.html) |
| Shared symmetry with the grid | [Square lattice](https://en.wikipedia.org/wiki/Square_lattice), [dihedral group of order 8](https://en.wikipedia.org/wiki/Dihedral_group_of_order_8) |
| Holonomy | [nLab, parallel transport](https://ncatlab.org/nlab/show/parallel+transport) |
| Action | [Stationary-action principle](https://en.wikipedia.org/wiki/Action_principles) |
| Convex or concave | [OpenStax Calculus 1, section 4.5](https://openstax.org/books/calculus-volume-1/pages/4-5-derivatives-and-the-shape-of-a-graph) |
| Sight distance | [NCHRP report 910](https://nap.nationalacademies.org/read/25537/chapter/3) |
| Stroke count | [Teulings, handwriting strokes](https://www.ai.rug.nl/~lambert/papers/iwfhr1-montreal.pdf) |
| Persistence length on a flat page | [arXiv 1608.01347](https://arxiv.org/pdf/1608.01347) |
| Projective length | [arXiv 1810.06675](https://arxiv.org/pdf/1810.06675) |

The six that were still open got one from Pass 3: see below.

## The page and the ruler (Run 7): 48 and 42 rows

**Properties → The page** and **Properties → The ruler**. Choosing one there changes the picture too.

### The page

| Rows | Where | Command |
|---|---|---|
| 1 to 11 pieces, handles, sides, Euler number, closed, edges, ends, loops, holes by size, unrolled page, wraps | The page, Its shape | `pagefacts` |
| 12 corners, 13 cuts | Tools, Cuts, and Fit a shape | `gluingword`, `sheets` |
| 14 to 16 gluing, copies, basic tile | The page (choose one), Tools, Join the edges | `gluingword`, `toruspage` |
| 17, 18 cone points and the corrected Euler number | Add a property | `pagefacts(sphere, 0, 0, [2,3,7])`, `conepage` |
| 19 layers | Add a property | `sheets` |
| 20 to 23 dimension, sheet-like, points told apart, smooth | The page, Its shape | `pagefacts`, `gluingword(aaa)` shows one that is not a sheet |
| 24 to 26 model, angle shape τ, kind of angles | The page, Its shape and Its size | `toruspage`, `pagefacts` |
| 27 to 30 network, fractal, pixel, finite page | Add a property | `netfacts`, `fractalpage`, `gridsteps`, `finiteplane` |
| 31 to 33 in space, keeping lengths, bent | The page, Its shape | `pagefacts` |
| 34, 35 creases, thickness | Add a property | `foldcorner`, `foldtiling`, `thicksheet` |
| 36, 37 ready-made pages, ways to draw one | The page, Ready-made grids, the ball or saddle slider | `pagefacts`, `pagecircle` |
| 38 to 41, 46, 47 screen, shape, dots, curve, eyes | The page, Your screen | `screenfacts` |
| 42 to 45, 48 window, zoom, squareness, detail, background | The page, What you see of it | |

### The ruler

| Rows | Where | Command |
|---|---|---|
| 1 to 7 rules a distance has to keep | The ruler, A small step | `rulercheck`, `distancetable` |
| 8 to 17 curvature, complete, moves, size, area, cut points, safe radius | The ruler, Bending, and The whole page | `rulerfacts`, `pagecircle`, `toruspage`, `cutlocus` |
| 18 to 20, 23 unit circle, both ways, one way only, π | The ruler, A small step | `rulercheck` |
| 21, 22 wind, changes from place to place | The ruler (choose it) | `rulercheck(wind)` |
| 24 signs | Add a property | `rulersign` |
| 25 only some ways allowed | Add a property | `roundabout` |
| 26 to 29, 31 carrying arrows, twist, drift, holonomy, straightest | The ruler, The whole page, and Tools, Carry an arrow round | `arrowcarry` |
| 30 area rules | The ruler, A small step | `rulercheck` |
| 32, 33, 36 place weight, crowded places, warped | The ruler (choose it) | `densitydistance`, `warpedruler` |
| 34, 35 mesh, data | Add a property | `netfacts`, `datadistance` |
| 37 to 39, 41 smallest length, unit, scale, digits | Tools, Ruler, and The ruler | `scaleeffect` |
| 40 measuring step | Add a property | `measuringstep` |
| 42 a ruler from a ruler | The ruler (choose it) | `newruler` |

### Checked against the file

| What | App | File |
|---|---|---|
| Circle of radius 1 on a ball, a saddle and a 270° cone | 5.2871, 7.384, 4.7124 | 5.287, 7.384, 4.712 |
| π for city blocks, biggest step, ellipse, hexagon | 4, 4, 3.1416, 3 | the same |
| (0, 0) to (3, 4): city, step, ellipse | 7, 4, 4.272 | the same |
| Wind 0.5: how much worse the other way | 3 | 3 |
| Octant of a ball, its angles | 270° | 270° |
| Handles 2 | Euler number −2 | −2 |

## Curves, Pass 3: 9 new rows

| Row | Where | Command |
|---|---|---|
| N1 two-pin (bipolar) equation | A curve, own card | `twopins` |
| N2 circle-mirror symmetry | A curve, own card | `circlemirror` |
| N3 length and bend that survive perspective | A curve, own card | `projectivelength` |
| N4 fingerprint (signature curve) | A curve, own card | `shapefingerprint` |
| N5 pull along a cable | Add a property | `hangforce` |
| N6 persistence length | Add a property | `stiffnesslength` |
| N7 sight-line offset | Add a property | `clearstrip`, and `sightdistance` the other way |
| N8 corner count | Both locks, and under a pen drawing | `curvefacts` |
| N9 stroke count | Under a pen drawing, and own card for a path in t | `curvemotion` |

Conic type is now “kind within its degree”: `algebrafacts` names the kind of a cubic too. Sources for the six rows that had none, as given in Pass 3: [conic foci](https://mathworld.wolfram.com/ConicSection.html), [dense curves](https://www.parabola.unsw.edu.au/sites/default/files/2024-02/vol58_no3_3.pdf), [tangents along the grid](https://sites.und.edu/timothy.prescott/apex/web/apex.Ch10.S3.html), [branches](https://nucinkis-lab.cc.ic.ac.uk/HELM/workbooks/workbook_2/2_6_circle.pdf), [terms](https://en.wikipedia.org/wiki/Descartes%27_rule_of_signs), [roots](https://faculty.sites.iastate.edu/jia/files/inline-files/polyroots.pdf). I took these from the file and did not open them.

## Time (64 rows)

| Rows | Where | Command |
|---|---|---|
| T1 to T6 shape, grain, extent, frame, order, arrow | Time, What follows. Repeats, jumps, later start and direction change them | `eventorder` |
| T7 to T9 now, events, how two spans sit | Add a property | `intervalfit` |
| T10 always, until | Add a property | `timelogic` |
| T11 to T15 unit, zero, speed, tick, shake | Time, Its clock, How it plays, How it looks | `timeunits`, `clockdrift` |
| T16 to T20 drift, offset, leap steps, scales, sync | Add a property | `clockdrift`, `timescales` |
| T21, T58, T59 same time, moving frame, pitch shift | Add a property | `movingview`, `pitchshift` |
| T22 order counter | Add a property | `eventorder` |
| T23 to T26, T29 to T34 laws of change | Add a property | `lawfacts`, `seriesfacts` |
| T27 delay | Add a property | `delaylaw` |
| T28, T36, T37, T39 retrace, joinable, no folds, distortion | Time, On the way | `morphfacts` |
| T38 labels after a loop | Add a property | `labeltwist` |
| T35 how far ahead | Add a property | `predictlimit` |
| T40, T42 to T48 length, speed, stops, wait, repeats, direction, stagger | Time, How it plays | `easingfacts` |
| T41, T50, T51, T54, T55 pictures a second, ghosts, blur, calm, flash guard | Time, How it looks | |
| T49 drag time | the slider How far to bend it | |
| T52, T56 wheels turning backwards, flicker | Add a property | `wagonwheel`, `flickerfuse` |
| T53 lines stay themselves | always on: every line keeps its colour and number | |
| T57 played or drawn | Time, How it looks, Show it | |
| T60 to T63 trend, season, lag, calendar | Add a property | `seriesfacts`, `calendars`, `timeunits` |
| T64 spiral | Add a property | `spiraltime` |

## 3D space (83 rows)

| Rows | Where | Command |
|---|---|---|
| D1 hand | 3D space, The box | `boxvolume` |
| D2, D3, D4 kinds of space, how it bends, closed ones | The space itself | `modelspace`, `spacebend`, `closedspace` |
| D5 to D8 knots, loops, tunnels, hollows | The space itself | `knotof`, `solidholes` |
| D9 the 230 patterns | Add a property | `spacegroup` |
| D10 to D17 turning, lock, four numbers, screw | Add a property | `rotation`, `turnorder`, `eulerangles`, `gimballock`, `screw` |
| D18, D19 grid families | Ready-made grids in 3D | |
| D20 to D25 stretch, room, sheets, angles, where it breaks | This grid at an address | `gridinspace` |
| D26 arrow equations | The space itself | |
| D27 to D32, D34, D38 to D40 surfaces | Properties, A curve, in 3D | `surfacefacts`, `surfaceframe`, `ruled`, `willmore` |
| D33, D35 level sheets, sheets in u and v | type them as graphs | |
| D36, D41 height lines, outline | 3D space, Light and depth | |
| D37 where two sheets cut | Add a property | `cutcurve` |
| D42, D43 Euler count, perfect solids | Add a property | `solidfacts`, `regularsolids` |
| D44 to D46 foam, packing, touching | Add a property | `foamcell`, `ballpacking` |
| D47 to D49 cells, quality, neighbours | Add a property | `cellquality`, `solidholes` |
| D50, D53 cross and triple product | Add a property | `boxvolume` |
| D51, D52, D55, D56 spin, corkscrew, vortex lines, still spots | Add a property | `flowinspace` |
| D54, D57 flow through, stress | Add a property | `meshflux`, `stresspoint` |
| D58 mirror test | Add a property | `mirrortest` |
| D59 to D61, D70 to D73 eye, width, projection, flip, turning, up | 3D space, Where you look from, and The box | |
| D62, D64, D65, D75 near and far, box, slice, ratios | 3D space, The box | |
| D63, D66 to D69, D74 depth, light, glass, two eyes, names | 3D space, Light and depth | |
| D76, D77 keys and speech, print | arrow keys, Read places aloud, and Share, STL | |
| D78 to D80 four dimensions | Add a property | `fourshadow`, `fourslice` |
| D81 to D83 walks, orbits, pulses | Add a property | `walkreturn`, `orbitsin`, `pulsesin` |

### Checked against the two files

| What | App | File |
|---|---|---|
| Tilt 90° to 60°, half way: angle, and area both ways | 75°, 0.9659, 0.9330 | the same |
| Slanted cube: room, sheets | 0.70711, 70.529° | 0.7071, 70.53° |
| Cylinder, ball and parabolic grids: stretch, sheets, where they break | all agree | |
| Chance to come home, 3D and 4D | 0.340537, 0.1932 | the same |
| Space groups | 230, of which 92 with an inversion and 65 with only turns | 230 |
| Clear strip, R = 1150, S = 425 | 19.577 | 19.6 |
