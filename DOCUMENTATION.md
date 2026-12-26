# Bend the grid: everything in it, and what each setting does

This is made from the app itself by `docs/make.mjs`, so it always matches it. For a first look, read the [README](README.md) instead.

It covers 908 properties that are also commands, 333 functions and drawing words, 52 tools, and every slider and setting. Help has more lines than that, because some commands have several examples there.

## Contents

- [How properties work](#how-properties-work)
- [Grid settings](#grid-settings)
- [Axis settings](#axis-settings)
- [Point settings](#point-settings)
- [Tools](#tools)
- [View and keys](#view-and-keys)
- [Letters and rules you can type](#letters-and-rules-you-can-type)
- [What you can do with each line](#what-you-can-do-with-each-line)
- [Grid properties](#grid-properties)
- [Page properties](#page-properties)
- [Ruler properties](#ruler-properties)
- [Time properties](#time-properties)
- [3D space properties](#3d-space-properties)
- [Axis properties](#axis-properties)
- [Point properties](#point-properties)
- [Curve properties](#curve-properties)
- [Everything else you can ask](#everything-else-you-can-ask)
- [Functions and drawing words](#functions-and-drawing-words)

## How properties work

A **property** belongs to the grid, to an axis, or to a point. There are two kinds:

- **Ones you set.** They change something: how an axis bends, how a point pulls, how soft the cell edges are. They sit under Axes, Points, Tools and Show in the Grid panel.
- **Ones you read.** They tell you what is true: the angle between lines, how deep a point sits in a crowd, whether a line closes. Open **Grid → Properties**.

Under **Properties** there are three parts: **The grid**, **The axes** and **A point**. Each fills itself in. For a point, choose which one, or click a spot on the picture. It uses the graph you have chosen in the list, so a point on `y = x^2` also shows its slope, bend and so on.

**Add a property** puts any of the ones below there, with a box for each number. A box with grey writing fills itself from your point or graph. Leave it empty to let it follow. Type in it to use your own. Boxes take numbers, formulas and the names of your sliders.

**Every one of them is a command too.** Type it in the list, like `curvature(x^2, 0)`, or press **Also add it as a command**.

## Grid settings

### Each axis

Under **Axes**. Every axis has its own set. A box takes any number, also past the ends of its slider.

| Setting | What it does | Slider |
|---|---|---|
| Direction (°) | Turns the whole axis. 0 is straight up and it grows clockwise | −180 to 180 |
| Radius of curvature | How tightly the axis bends. ∞ is straight, 1 makes rings with a radius of 1 | 0.1 and up, ∞ is straight |
| Meeting point, how far out | Where all the lines of this family run together. ∞ keeps them parallel | any distance, ∞ is parallel |
| Spacing, × each step | Each step is this many times as long as the one before. 1 keeps them even | any factor above 0. The slider goes from 0.37 to 2.72 |
| Step size, × | Makes every step this many times as long | any factor above 0. The slider goes from 0.37 to 2.72 |
| Spread out from the middle | More makes the steps longer the further out they are. Minus makes them shorter | −1 to 1 |
| Crowd lines towards the edges | More packs the lines closer together near the two ends | 0 to 3 |
| How fast the bend changes | More makes the axis bend harder as it goes on, like a spiral | −1 to 1 |
| Kind of changing bend: −1 steady, 1 log spiral | Which spiral that is: −1 bends more by the same amount each step, 0 by a steady turn, 1 is a log spiral | −1 to 2 |

In 3D each axis also has:

| Setting | What it does | Slider |
|---|---|---|
| Lift out of the flat plane (°) | Lifts the axis out of the flat page, 90 points straight up | −180 to 180 |
| Which way it bends (°) | Which side a bent axis curls to | −180 to 180 |
| Meeting point going along z, how far out | The same, for the third direction | any distance, ∞ is parallel |
| Torsion, twist out of its plane | Turns a bent axis out of its own plane, so it climbs like a spring | −1 to 1 |

### The whole grid

Works on top of the axes. A minus sign turns the pair of points upright.

| Setting | What it does | Slider |
|---|---|---|
| Two foci (ellipses), at ± | Ellipses and hyperbolas round two foci this far from the centre | any distance, ∞ is parallel |
| One focus (parabolas), how wide | Two families of parabolas round one focus | 0.1 and up, ∞ is straight |
| Two meeting points (circles), at ± | Circles through two points this far from the centre | any distance, ∞ is parallel |
| Spiral growth | How much the rings grow on each turn | −1 to 1 |
| Spiral turn | How strongly the straight lines wind | −1 to 1 |
| Two points: α, real part | Lines run between two points, 1/α and 1/β. This is the real part of α | −1 to 1 |
| α, imaginary part | The imaginary part of α | −1 to 1 |
| β, real part | The real part of β | −1 to 1 |
| β, imaginary part | The imaginary part of β | −1 to 1 |

### Twist, waves and more

These work last, on the finished grid, around its centre. A break or fold runs straight up at 0°, and flat at 90°.

| Setting | What it does | Slider |
|---|---|---|
| Twist: turns more, further out | Turns the grid more, the further out you go | −1 to 1 |
| Pinch (+) or bulge (−) | Pulls the middle in (+) or pushes it out (−), like a lens | −0.7 to 2 |
| Squeeze along the diagonal | Stretches one diagonal and shrinks the other. Areas stay the same | −1 to 1 |
| Waves in the x lines, height | How high the waves in the x-lines are | −1 to 1 |
| Waves in the y lines, height | How high the waves in the y-lines are | −1 to 1 |
| Length of those waves | How long one of those waves is | 0.5 to 20 |
| Roughness | Shakes the lines a little, always in the same way | −1 to 1 |
| Break: one side slides by | Cuts the grid along a line and slides one side by this much | −3 to 3 |
| Where it breaks | How far the cut is from the centre | −6 to 6 |
| Direction of the break (°) | Which way the cut runs. 0 is up and down, 90 is flat | −180 to 180 |
| Fold | Folds one side over the other. 1 folds it all the way | −1 to 1 |
| Where it folds | How far the fold is from the centre | −6 to 6 |
| Direction of the fold (°) | Which way the fold runs. 0 is up and down, 90 is flat | −180 to 180 |

### Special points, horizon and curved space

An index of ½ is a focus, 1 a centre like polar, 2 circles that all touch, and −1 crossed hyperbolas.

| Setting | What it does | Slider |
|---|---|---|
| Special point: its index | Turns the centre into a point of this index: ½ a focus, 1 a centre, 2 circles that all touch, −1 a crossing | −1 to 2 |
| Special point: how far out | How far from it the grid looks as it did before | 0.5 to 20 |
| Turn inside out, along x | Turns the page inside out through a circle, moved along x | −0.5 to 0.5 |
| Turn inside out, along y | The same, moved along y | −0.5 to 0.5 |
| Turn inside out, along z | The same, moved along z | −0.5 to 0.5 |
| Horizon: + ahead, − behind | Tips the page like a floor, with its horizon ahead (+) or behind (−) | −0.5 to 0.5 |
| Horizon at the side: + right, − left | The same, with the horizon at the right (+) or left (−) | −0.5 to 0.5 |
| Horizon going up z | A third vanishing point, up z | −0.5 to 0.5 |
| Curvature of space: + ball, − saddle | Draws the grid as if the paper were a ball (+) or a saddle (−) | −1 to 1 |
| Cone: how much of the circle is cut out | Cuts out this share of the circle and joins the edges, like a paper cone | 0 to 0.9 |

### Solid shapes and winding

Spin turns a flat grid into a solid. Try it on an elliptic, bipolar or parabolic tube. The gaps between foci replace the grid with a spheroidal or ellipsoidal one.

| Setting | What it does | Slider |
|---|---|---|
| Spin into a solid, about the y-axis | Spins the flat grid round the y-axis into a solid. 1 is all the way | 0 to 1 |
| Spin into a solid, about the x-axis | Spins it round the x-axis | 0 to 1 |
| Gap between foci, first pair | Confocal shapes: how far apart the first pair of foci is. One gap gives spheroids, two give ellipsoids | 0 to 3 |
| Gap between foci, second pair | How far apart the second pair is | 0 to 3 |
| Twist going up z | Turns each level a bit more than the one below | −1 to 1 |
| Twist going up z, more further out | Turns each level more than the one below, and more further out | −1 to 1 |
| Taper going up z | Makes each level bigger (+) or smaller (−) than the one below | −1 to 1 |
| Winding: z-lines go round as they climb | z-lines go round as they climb, like a spring | −1 to 1 |
| Winding that grows further out | They go round more, the further out they are | −1 to 1 |

### Ready-made grids

Under **Ready-made**. Each is a set of the settings on this page, or a rule of its own.

**In 2D**

- **Common:** Plain, Tilted, Polar, Log-polar, Elliptic, Parabolic, Bipolar
- **Graph paper:** Stretched, Isometric, Hexagonal, Log x, Log y, Log both, Smith chart
- **Distances and angles:** Two distances, Two angles, Tangent circles
- **Ovals, hearts and hyperbolas:** Hyperbolic, Hyperbolas, Cassini ovals, Three foci, Four foci, Five foci, Six foci, Inverse Cassini, Inverse elliptic, Cardioid, Rose
- **Maps of the Earth:** Equirectangular, Mercator, Transverse Mercator, Miller, Equal-area cylinder, Gall–Peters, Gall stereographic, Central cylinder, Sinusoidal, Mollweide, Hammer, Kavrayskiy VII, Globe, Stereographic, Equal-area azimuthal, Equidistant azimuthal, Orthographic, from above, Gnomonic, Conformal cone, Equal-area cone, Equidistant cone, Werner heart, Astrolabe, Cassini–Soldner, Polyconic, Oblique Mercator, Cube map, Octahedral map
- **The hyperbolic plane:** Poincaré disc, Klein disc, Hyperbolic axes, Half-plane, Horocycles
- **Triangles and perspective:** Barycentric, Trilinear, Perspective
- **Space and time:** Light cone, Moving observer, Rindler, Penrose diagram, Spreading heat (similarity), Expanding universe, Redshift space
- **Black holes:** Schwarzschild, Kruskal–Szekeres, Eddington–Finkelstein, Bondi (outgoing light), Gullstrand–Painlevé, Isotropic black hole, Kerr–Schild time, Penrose, black hole
- **Machines:** Robot arm, Action and angle, Phase and amplitude, Phase and decay (isostable), Straightened flow (Koopman), Engine cycle (P–V), Temperature and entropy (T–s), Closed loop (Hall chart), Nichols chart, Damping (z-plane)
- **Air and sea:** Terrain-following (sigma), Hybrid levels, Pressure levels (isobaric), Density layers (isopycnal), Equal-heat layers (isentropic), Weather balloon (skew-T), Moist air (psychrometric), Weather front (geostrophic), Flow round a post (stream function), Sea surface and floor (z*), Tripolar ocean grid, Boundary layer (Blasius), Shock layer (shock-fitted)
- **Music and speech:** Tonnetz, Circle of fifths, Vowel chart
- **Rocks and radar:** Strike and dip net, Slant range (radar), Source and receiver (midpoint, offset), Above the water table
- **Cameras and signals:** Fisheye lens (Kannala–Brandt), Wavelet tiles
- **Plasma, orbits, beams and earthquakes:** Tokamak cross-section, Boozer angle, Hamada angle, Kepler orbits, Earthquake rays, Pseudorapidity, Beam ellipse (Twiss), Dalitz plot, Mandelstam plane
- **Hearing, sight and chance:** Mel scale, Bark scale, ERB scale, Ear to brain (Greenwood), Eye to brain, Log odds (logit), Normal scores (probit), Log ratios (Aitchison), Bell curves (natural), Bell curves (averages), Goods and happiness (Cobb–Douglas)
- **Physics:** Maxwell, Logarithmic, Ln tan, Ln cosh, Elliptic sine, Elliptic cosine

**In 3D**

- **Common:** Plain, Tilted, Hexagonal, Cylindrical, Spherical, Ring
- **Spun round an axis:** Prolate spheroidal, Oblate spheroidal, Parabolic, spun, Bispherical, Toroidal, Tangent spheres, Cardioidal, Inverse prolate, Inverse oblate
- **Cyclides:** Bi-cyclide, Flat-ring cyclide, Disc cyclide, Cap cyclide, Dupin cyclides, Confocal cyclides
- **Three ways at once:** Ellipsoidal, Confocal paraboloidal, Conical, 6-sphere, Riemann sphere, Horospheres
- **Fusion:** Boozer coordinates, Hamada coordinates
- **The Earth:** Longitude, latitude, height
- **Music:** Pitch spiral
- **Black holes:** Boyer–Lindquist
- **One side only:** Möbius band
- **Only level moves:** Heisenberg (level moves only)
- **Flat grids pulled into tubes:** Elliptic tube, Parabolic tube, Bipolar tube, Tangent circles tube, Hyperbolas tube, Cassini ovals tube, Three foci tube, Elliptic sine tube, Inverse Cassini tube, Inverse elliptic tube, Cardioid tube, Rose tube, Logarithmic tube, Ln cosh tube, Maxwell tube

### Time

Under **Properties**, **Time**. **Play** uses them.

| Setting | What it does |
|---|---|
| One run lasts | Seconds from flat to bent, or back |
| Speed on the way | Steady, slow start or end, a spring that goes past, jumps, a bounce, or your own rule in t |
| How many jumps, Damping, Time for 63% | Show up with the speed they belong to. Less damping swings longer |
| Direction | There and back, flat to bent, or bent to flat |
| How many times | A number, or inf for a loop that never ends |
| Stops on the way | How far it is bent at each stop, like 0, 0.6, 0.3, 1. 0 is flat, 1 is bent |
| Between the stops | A straight run, a smooth curve, or a jump |
| Clock speed | 2 plays twice as fast, −1 plays backwards |
| Wait before it starts | Seconds |
| Way to get there | Each axis turns and bends steadily, or every spot runs in a straight line. Both start and end the same. In between they differ |
| Later start further out | 0 moves everything at once. 1 lets the far spots start one run later, so a wave runs through. It uses straight lines |
| Which starts first | The middle, or the left side |
| Show it | Played, or as a strip of 6 pictures. Click one to go there |
| Ghosts of where it was | How many faint older pictures stay behind it |
| Blur, shutter angle | How long the shutter stays open in each picture. 180 is usual in films, 360 is all the time |
| Pictures a second | Empty is as many as your screen can show |
| Shake of each tick | Milliseconds each picture can be early or late, by chance |
| Movement | Calm mode shows only the stops. It can follow the setting of your device |
| Flash guard | Slows a run that would flash more than 3 times a second |
| Count in | Seconds, frames, beats, or 0 to 1 |
| Starts counting from | What the clock says when you press Play |

### 3D space

Under **Properties**, **3D space**, when you are in 3D.

| Setting | What it does |
|---|---|
| Turned round, From above, Head tilted | Where you look from, in degrees |
| Width of view | How wide you see, in degrees. 0 is a flat view, where lines stay parallel |
| Dragging turns it like | A turntable keeps up on top. A trackball turns any way |
| Spin | Degrees a second for the Spin button |
| Axis that points up | x, y or z |
| Hand | Left-handed mirrors the picture |
| Sides of the box | Three numbers that stretch the picture along x, y and z. The numbers on the axes stay true |
| Cut it open, Cut at | Hides everything past a flat cut across x, y or z, or facing you |
| Hide what is nearer than, further than | Distances from your eye |
| Slanted view (oblique) | Draws depth as a slide to the side, as in old technical drawings |
| Light | Soft, shiny, or none |
| See-through | Makes all surfaces glassy at once |
| Far things fade | Mixes far parts with the background |
| Lines behind a surface | Faint, dashed, as clear as the rest, or hidden |
| Show names and numbers | Always, or not when a surface is in front of them |
| Draw the outline | A line where a surface turns away from you |
| Height lines on surfaces | A line at every so much of z |
| For two eyes | Red and cyan glasses, or two pictures side by side. The angle between the eyes sets how deep it looks |
| Address | Where the facts about the grid are worked out |

### Show

Under **Show**.

| Setting | What it does |
|---|---|
| Keep lines at 90° | When one axis bends, the other one’s lines meet at the centre of its rings, so every address has one place |
| Show the plain grid behind | Draws the ordinary grid under yours |
| Show handles to drag the grid | Squares bend an axis, circles turn it or move a pair of points |
| Read places aloud as | For screen readers: coordinates, percent of the picture, or whichever fits |
| Turned copy on top (°) | A second copy of the grid, turned about the centre by this angle. Crossings that meet one of the copy light up, and the line under it says how many do (Σ) |
| Soft cell edges, in steps | Shades the cells like a chessboard whose edges fade into each other. 0 is sharp. At 0.5, a spot within a quarter of a step of an edge belongs partly to both cells |
| Extra families of lines | How many more directions of lines to draw, 0 to 24. The first two are the diagonals |
| Show how small circles stretch | A small ellipse at each crossing shows what a small circle turns into (Tissot) |
| Show where neighbouring lines meet | Dots where lines next to each other would cross (focal curves) |
| Mark special points, with their index | Rings round every spot where the lines have no single direction |
| Mark where each line bends most (dot) and least (square) | Also a cross where it swaps the way it bends |
| Show the evolute of each line | The middles of the circles that fit each line best |

**Keep this true** locks one thing and switches off every setting that would break it: Right angles, Shapes (conformal), Areas, Straight lines, Equal-sided cells, Harmonic, Chebyshev: opposite sides equal, Slip-lines, Lines stay circles or straight, Cell corners on a circle, Heat and waves split (separable), Egorov: stretching from one function, Flat sides on every box.

**Colour the grid by**, in 2D:

| Colour by | What you see |
|---|---|
| Cell size | Red cells are bigger than on the plain grid, blue ones smaller. |
| Angle between lines | No colour means 90°. Red is wider, blue is narrower. |
| How much shapes are distorted | No colour means small circles stay circles. |
| Long or tall cells | Red cells are long along x, blue ones along y. |
| Bend of the x-lines | No colour means straight. Red bends one way, blue the other. |
| Bend of the y-lines | No colour means straight. Red bends one way, blue the other. |
| Spreading of the x-lines | Red is where they fan out, blue where they close in. |
| Spreading of the y-lines | Red is where they fan out, blue where they close in. |
| Which way the y-lines point | No colour means straight up. Red leans clockwise, blue the other way. |
| Length of one step in x | The scale factor of x. Red steps are long, blue ones short. |
| Length of one step in y | The scale factor of y. Red steps are long, blue ones short. |
| How fast x steps change along y | A rotation coefficient: how much the lines turn from one to the next. No colour means the steps stay the same. |
| How fast y steps change along x | A rotation coefficient: how much the lines turn from one to the next. No colour means the steps stay the same. |
| Light: how slow it must go | If this grid were bent light, red is where it must slow down. Exact when small shapes keep their shape. |
| Light: how uneven the stuff must be | No colour means plain glass would do. Red needs stuff that acts differently in different directions. |
| How lopsided the x-lines are | No colour means the bend is the same on both sides, as on a circle. This is its aberrancy. |
| Which conic the x-lines follow | Red follows an ellipse, blue a hyperbola, no colour a parabola or a straight line. This is its affine curvature. |
| Laplace invariant along x | No colour means the lines come from one point, one curve or one direction. |
| How lopsided the y-lines are | No colour means the bend is the same on both sides, as on a circle. This is its aberrancy. |
| Which conic the y-lines follow | Red follows an ellipse, blue a hyperbola, no colour a parabola or a straight line. This is its affine curvature. |
| Laplace invariant along y | No colour means the lines come from one point, one curve or one direction. |
| How good the cells are | No colour is a perfect square. Blue is long or slanted, which makes sums on the grid worse. |
| Cells wider at one end (taper) | No colour means opposite sides match. |
| How much straight paths turn (flexion) | Walk straight on the plain grid. This is how fast you turn here, averaged over every direction. |
| How much straight paths speed up (skewness) | Walk straight on the plain grid. This is how fast your steps grow or shrink here. It equals the flexion wherever small shapes keep their shape. |

In 3D it paints three sheets that cut through space. **Cut through at** says where.

| Colour by | What you see |
|---|---|
| Box size | Red boxes are bigger than on the plain grid, blue ones smaller. |
| Angles away from 90° | No colour means every angle is 90°. |
| How much shapes are distorted | No colour means small balls stay balls. |
| Bend of the x-lines | No colour means straight. |
| Spreading of the x-lines | Red is where they fan out, blue where they close in. |
| Twist of the x-lines | Lines that wind round each other. Red turns one way, blue the other. |
| Uneven spread of the x-lines | They spread more one way than another. |
| Bend of the y-lines | No colour means straight. |
| Spreading of the y-lines | Red is where they fan out, blue where they close in. |
| Twist of the y-lines | Lines that wind round each other. Red turns one way, blue the other. |
| Uneven spread of the y-lines | They spread more one way than another. |
| Bend of the z-lines | No colour means straight. |
| Spreading of the z-lines | Red is where they fan out, blue where they close in. |
| Twist of the z-lines | Lines that wind round each other. Red turns one way, blue the other. |
| Uneven spread of the z-lines | They spread more one way than another. |
| How good the boxes are | No colour means every corner is square. Blue boxes are slanted. |
| Boxes with twisted sides | No colour means the sides of every box are flat. |

### Meaning

Under **Meaning**. What an address stands for. Your equations stay the same, only the reading changes.

| An address is | How to read it | Extra box | Try |
|---|---|---|---|
| A spot | The usual meaning. |  |  |
| A line | x is the way it faces, y is how far it is from the centre. So y = 2 is every line that touches a circle of radius 2. |  | `y=3cos(x)`, `y=2` |
| A circle | x and y are its centre. The third number is its radius, and minus means it turns the other way (cyclographic map). | Radius, usually 1 | `x^2+y^2=9` |
| A triangle | Two corners stay at (−1, 0) and (1, 0), and the address is the third. Size, place and direction don’t count, only shape. Add two points, and I draw the shortest way from one shape to the other. |  | `(-0.5,1)`, `(1.5,2)` |
| A quantum state | One qubit. y is how far down from “surely 0”, x is the phase. All states together make a ball (Bloch sphere). |  | `y=1`, `y=1+0.5sin(3x)` |
| A circle in 4D (Hopf) | Every spot on a ball is really a whole circle in 4D, squashed into space here. Any two of them are linked. |  | `y=1`, `y=2` |
| A plane in space | A plane through the centre, given by the way it faces: x goes round and y goes down from the top. Opposite ways give the same plane. |  | `y=0.8`, `y=x/2` |
| A line inside a plane (flag) | A plane, and one line in it. The third number turns the line. | Turn of the line, usually 0 | `y=0.8` |
| A set of three axes (frame) | Three arrows at right angles: turned x round, tipped y down, then spun by the third number. | Spin, usually 0 | `y=0.8` |
| A plane in 4D | x and y are the two angles between it and the flat plane. The six numbers under it are its Plücker coordinates. |  | `y=x`, `x^2+y^2=1` |
| A bell curve | x is the middle (mean) and y is the spread, which has to be above 0. Add two points, and I draw the shortest way from one bell curve to the other (Fisher distance). |  | `(-2,1)`, `(2,1)` |
| A doughnut shape (torus) | Take a tile with sides (1, 0) and (x, y), and glue its opposite edges. That is a torus, and only y above 0 counts. Many addresses give the same torus, so I also show the tidiest one. |  | `x^2+y^2=1`, `(0.5,sqrt(3)/2)` |
| A robot arm | x turns the shoulder and y turns the elbow. The first arm is 3 long. A curve here is a movement of the arm. | Length of the second arm, usually 2 | `y=x`, `y=1+sin(2x)` |
| A line between two rulers | Two upright rulers. An address joins height x on the left to height y on the right (parallel coordinates). All the spots of one straight line give lines that cross in one place. |  | `y=2-x`, `y=2x` |
| A wobble (s-plane) | x is how fast it grows, or dies away if minus, and y is how fast it wobbles. Left of the middle things settle down, right of it they run away. |  | `x=-0.5`, `x^2+y^2=4` |
| A twist in a protein | x and y are the two twists (φ and ψ) in a protein’s backbone. Repeat them all along the chain, and you get a spiral, a flat strand or something in between. |  | `(-pi/3,-pi/4)`, `(-2pi/3,13pi/18)` |
| A kind of light (polarization) | Light swings as it travels. x is the tilt of the swing, and y is how round it is: 0 is a straight line, π/4 a circle turning one way and −π/4 the other. All kinds together make a ball (Poincaré sphere). |  | `y=0`, `y=pi/8`, `y=0.7sin(2x)` |
| A mix of three | x is the share of A, y the share of B, and C gets the rest. Outside the triangle a share would be below 0, so it can’t be made. |  | `x+y=0.5`, `y=0.2` |
| Three numbers that add to 0 | On a triangle grid a third address is tied to the other two: a + b + c = 0. Try it on Isometric. |  |  |

## Axis settings

Under **Axes**, **How each axis is drawn**. None of these moves a graph. To change where the numbers sit, use [Scale of each axis](#scale-of-each-axis).

### Where it runs

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Show this axis | Shows or hides the line | on or off | on |
| Sits at (a number, edge or far edge) | Where it crosses the other axis. Empty is the middle |  |  |
| Pushed out by (pixels) | Moves the line away from the graphs, without changing its numbers |  |  |
| Drawn from | A number, or data to stop where the graphs do |  |  |
| Drawn to | A number, or data. Only the drawing stops. To stop the numbers too, use Tools, Scale of each axis |  |  |
| Gaps, like 2..3 | Leaves these stretches of the line out |  |  |
| Gaps are marked with | What marks the ends of a gap | Two strokes, A zigzag, Nothing | Two strokes |
| Doubled numbers, like 0 | Two dots that sit in the same place but are not the same number |  |  |
| A copy on the other side | Draws the same axis again on the opposite side | on or off | off |
| In front of the graphs | Draws the line over the graphs, not under them | on or off | off |

### Line and ends

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Thickness | In pixels |  | 2.2 |
| Line | How the line is drawn | Solid, Dashed, Dotted | Solid |
| Arrows | Where there are arrowheads | None, On the plus end, On both ends | None |
| No direction: sizes only | Drops the minus signs, for a line that has no plus side | on or off | off |

### Marks

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Numbers at | A list like 1, 2, 5, or 0 step 0.25. Or cut 0.618: ticks picked by a hidden axis at that slope. Empty picks them for you |  |  |
| A number about every (pixels) | Aims for a number about this far apart |  |  |
| Length of marks (pixels) | How long the marks are |  | 6 |
| Marks point | Which side of the line the marks are on | Both ways, Inside, Outside | Both ways |
| Small marks between | How many small marks between two numbers |  | 0 |
| Tiny marks between those | How many tiny marks between two small ones |  | 0 |
| Each number owns, at x | From and to, like x-0.5, x+0.5 |  |  |
| Each number may be off by, at x | A width for each mark, like 0.1+0.05abs(x) |  |  |
| Whole numbers only: dots, no line | Only whole numbers exist, so they are dots | on or off | off |

### Numbers and names

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Write numbers as | How the numbers are written | As usual, Fixed decimals, 1.5 × 10³, 1.5 k (SI), Per cent, Fractions, Parts of π, Another base, Degrees, minutes, seconds, Dates, Names from a list, Round a clock | As usual |
| Decimals | How many digits after the point |  |  |
| Use × 10ⁿ past this many digits | Longer numbers are written with × 10ⁿ |  |  |
| Take out one multiplier | Writes one factor at the end of the axis and shorter numbers along it | No, × 10ⁿ, picked for you, Thousands, Millions, Billions | No |
| Write every … th number | 2 writes every second one |  | 1 |
| Numbers at the two ends | Whether the first and last number are always written | As usual, Always, Always the first, Always the last, Never | As usual |
| When numbers would touch | What to do when they don’t fit | Leave some out, Use more rows, Turn them, Shorten them, Write them all | Leave some out |
| Base, or size of the clock | For Another base and Round a clock |  | 2 |
| Calendar | For Dates | Gregorian, Julian, Hebrew, Islamic (Umm al-Qura), Islamic (civil), Persian, Indian national, Chinese, Korean, Buddhist, Japanese, Minguo (Taiwan), Coptic, Ethiopic, Maya long count | Gregorian |
| Day at 0 | For Dates: which day the number 0 is |  | 2026-01-01 |
| Names | a, b, c go at 1, 2, 3. Groups: Fruit: apple, pear; Veg: leek |  |  |
| Order of the names | For Names from a list | As typed, A to Z, Z to A, Backwards | As typed |
| Names sit between marks, in bands | Each name gets a stretch, not a spot | on or off | off |
| Before each number | Written before every number |  |  |
| After each number, like a unit | Written after every number |  |  |
| Turn the numbers (°) | Turns the writing |  | 0 |
| Numbers go | Which side of the line the numbers are on | As usual, On the other side | As usual |
| Name of the axis goes | Where the name of the axis is written | Near the middle, At the end, Halfway along, Nowhere | Near the middle |

### Second row and grid lines

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Second row of numbers, by a rule | Like 1.8x+32 for °F over °C |  |  |
| Name of the second row | Written at the second row |  |  |
| Its marks line up with the first row | Off, the second row picks its own round numbers | on or off | off |
| Show its grid lines | Shows or hides the lines that start at this axis | on or off | on |
| Lines on the same spot, like 2x3 | The line at 2, three times over: it is drawn thicker. A smooth curve built on the grid gets a crease there (knot multiplicity) |  |  |
| Its grid lines | How they are drawn | Solid, Dashed, Dotted | Solid |

### Lines, stripes and pointer

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Lines and bands at | Like 3; 1..2 Safe; 0..1 every 12 January |  |  |
| Stripe every other gap | Shades every second gap | on or off | off |
| Follow the pointer | What follows your pointer | No, With a line and its number, And jump to the nearest graph | No |

### Range that follows the graphs

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Keep the graphs in view | The view moves so that the graphs stay in it | on or off | off |
| What counts | Which things have to stay in view | Graphs and points, Points only, Also my lines and bands, Also hidden graphs | Graphs and points |
| Show at least from | The view always reaches at least this low |  |  |
| Show at least to | The view always reaches at least this high |  |  |
| Always show 0 | 0 never leaves the view | on or off | off |
| Extra room (%) | Space left beside the graphs |  | 0 |
| Round the ends | The ends of the view land on round numbers | on or off | on |
| Or pixels for each 1 | A fixed size, whatever the graphs do |  |  |
| Warn me if it exaggerates | Says so when bars or areas look bigger than their numbers | on or off | off |

## Point settings

Under **Points**. Each point of the grid has all of these. **Properties** shows what is true of it.

### Main sliders

| Setting | What it does | Slider |
|---|---|---|
| Index | How many turns the lines make round it: ½ a focus, 1 a centre, 2 circles that all touch, −1 a crossing | −3 to 3 |
| Strength | How strongly it bends the grid. Minus pushes the other way | −5 to 5 |
| Swirl (°) | How much its lines spiral | −180 to 180 |
| Pull | Draws the lines nearby in, or pushes them out if minus | −0.6 to 3 |
| How far it reaches | How far everything this point does nearby spreads out | 0.2 to 8 |

### How its effect spreads

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| How it fades | How its pull dies away with distance | Bell, Slowly, Quickly, Full, then stops, My own rule | Bell |
| Fade rule | s is how far away you are: 0 at the point, 1 where its reach ends. The answer is how strong it still is |  | e^(-s^2/2) |
| Soft middle | With an index, lines stop crowding this close to the point. Without one, the effect is full this far out | 0 to 3 | 0 |
| Shape | What a ring of equal pull looks like | Round, Square, Diamond, Star, My own rule | Round |
| Distance rule | How far a spot counts as being, with x and y measured from the point. abs(y) makes it act along a whole line |  | sqrt(x^2+y^2) |
| Longer one way | Makes the shape an oval, or stretches any other shape | 0.25 to 4 | 1 |
| Turn the shape (°) | Turns that shape | −180 to 180 | 0 |
| How wide it looks (°) | Less than 360 acts on one side only, like a torch beam | 20 to 360 | 360 |
| Which way it looks (°) | 0 is right, 90 is up | −180 to 180 | 0 |
| Edge | 0 fades softly, 1 stops sharply | 0 to 1 | 0 |

### What it does nearby

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Sheets | How many times you go round on the grid while going round once here. Every address then shows up that many times | 1 to 6 | 1 |
| How much it belongs | A fuzzy point: less than 1 makes what it does nearby weaker by that much | 0.05 to 1 | 1 |
| A grid of its own | Puts a whole ready-made grid inside its reach |  |  |
| Size of that grid | How big that grid is | 0.2 to 5 | 1 |
| Turn (°) | Turns the grid near the point, then lets go | −360 to 360 | 0 |
| Stretch | Longer one way and shorter the other | −1.5 to 1.5 | 0 |
| Stretch direction (°) | Which way it stretches | −180 to 180 | 0 |
| Tilt (°) | Changes the angle where lines cross, only near the point | −70 to 70 | 0 |
| Ripples | How strong the rings are | 0 to 0.95 | 0 |
| Ripple spacing | How far apart the rings are | 0.2 to 5 | 1 |
| Ripple start (°) | Moves the rings in or out | −180 to 180 | 0 |
| Mirror the inside | Swaps left and right inside its reach | on or off | off |
| Mirror line (°) | 90 swaps left and right | −180 to 180 | 90 |
| Hole | Lines go round it and none go in | 0 to 4 | 0 |
| Extra lines | This many lines start at the point. Whole numbers join up | −5 to 5 | 0 |
| Which lines (°) | 0 adds y-lines, 90 adds x-lines | −180 to 180 | 0 |

### What it acts on

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Which address | Whether it moves x, y or both |  |  |
| Order | Lower numbers act first. The same number acts together | 1 to 12 | 1 |
| Weight | Where two reach the same place, the heavier one wins | 0 to 3 | 1 |
| Pin its address | The spot keeps the address you give it, whatever the rest of the grid does | on or off | off |
| Pinned x | The address the point always has | −50 to 50 | 0 |
| Pinned y | The same for y | −50 to 50 | 0 |

### How it moves

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Speed across | Steps each second | −5 to 5 | 0 |
| Speed up | Steps each second | −5 to 5 | 0 |
| Spin (° a second) | Turns the point’s own effect | −180 to 180 | 0 |
| Orbit (° a second) | Goes round the centre | −180 to 180 | 0 |
| Path: x at time t | Added to where the point is, like 2cos(t) |  | 0 |
| Path: y at time t | Added to where the point is, like 2sin(t) |  | 0 |
| Pull on other points | Draws the other points in, or pushes them away if minus | −5 to 5 | 0 |
| Pull rule | My own rule for that pull: s is how far away the other point is. Above 0 draws it in |  | 0 |
| Its kind | A number you choose, so that others can pull on this kind only | 0 to 9 | 0 |
| Pulls only on kind | 0 pulls on every point | 0 to 9 | 0 |
| Follows point number | Goes where that point goes. 0 follows none | 0 to 40 | 0 |
| How far behind (seconds) | It goes where the other one was this long ago | 0 to 10 | 0 |
| Its own clock | 2 makes it move twice as fast as the others, 0 stops it | 0 to 5 | 1 |
| Appears at (seconds) | It isn’t there before this | 0 to 20 | 0 |
| Gone at (seconds) | 0 means it stays | 0 to 20 | 0 |

### Copies and strength

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Copies | More of the same point | None, In a ring, In a row, In a lattice, Mirrored | None |
| How many | Counting the point itself | 2 to 24 | 3 |
| Gap | How far apart the copies are | 0.2 to 10 | 2 |
| Direction or mirror line (°) | Which way a row runs, or where the mirror is | −180 to 180 | 0 |
| How many rows | For a lattice | 1 to 24 | 3 |
| Gap between rows | For a lattice | 0.2 to 10 | 2 |
| Direction of the rows (°) | 90 for squares, 60 for triangles | −180 to 180 | 90 |
| How strong, as a formula | Uses your sliders by name, and x and y for the place. 1 is full strength |  | 1 |

### How it looks

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Name | Written beside it |  |  |
| Colour | The colour of its marker |  |  |
| Size | How big its marker is | 0.3 to 4 | 1 |
| How solid | Less than 1 lets the grid show through | 0.1 to 1 | 1 |
| Marker | What its marker looks like | Round, Square, Diamond, Triangle, Star, Cross | Round |
| Colour by rule | A number from 0 to 1 goes once round the colours. Or write hsv(…) or rgb(…). Use x, y, t, your sliders and the facts below |  |  |
| How solid, by rule | From 0 to 1 |  |  |
| Show only when | Use x, y, t, your sliders and the facts below |  |  |
| Facts it carries | Anything you want to note. You can use the names in the three rules above. age and life are there already |  |  |
| Dragging | Which way you may drag it | Any way, Only sideways, Only up and down, Locked | Any way |
| Snaps to every | 0 uses the page’s own setting | 0 to 2 | 0 |
| Grab area (px) | How wide the spot is where you can take hold of it | 24 to 80 | 28 |
| Seen? | Whether it is shown, hidden but there, or not decided yet | Yes, It is there, but hidden from view, Not known yet | Yes |
| Fades away as it gets older | Gets fainter until it is gone | on or off | off |
| Leaves a trail | Draws where it has been | on or off | off |
| Only a helper | Small and pale, and kept in a list of its own | on or off | off |
| Hide it | It still works, but you don’t see it | on or off | off |

### What to draw on it

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Draw | Something small drawn at the point | Nothing, An arrow, A line that touches it, Small axes, The grid’s own axes, A small curve (jet), Its whole path in time | Nothing |
| Direction (°) | 0 is right, 90 is up | −180 to 180 | 0 |
| Length | How long that is | 0.2 to 6 | 1 |
| Slope | How steep the curve is at the point | −6 to 6 | 1 |
| Bend | How fast the slope changes there | −6 to 6 | 0 |
| Change of bend | How fast the bend changes there | −12 to 12 | 0 |
| Circle of doubt | How far off the point may be. Draws a circle that big | 0 to 5 | 0 |

### In space (3D)

| Setting | What it does | Choices | Usually |
|---|---|---|---|
| Height | How far up it is | −10 to 10 | 0 |
| Stretch it into | Spreads the point out along its axis, or into a ring | A point, A line, A ring | A point |
| Ring size | Radius of that ring | 0.3 to 8 | 2 |
| Tip its axis (°) | What it turns round | −180 to 180 | 0 |
| Which way it tips (°) | Which way its axis tips | −180 to 180 | 0 |
| Pinned z | The same for z | −50 to 50 | 0 |

### All points together

| Setting | What it does |
|---|---|
| Time (seconds) | Where moving points are now |
| How they mix | Each keeps its exact index, or they add up like charges |
| Special points pull | Opposite indexes draw together and vanish when they meet. Like ones push apart |
| Count as one when closer than | Their indexes add up. 0 never joins them |
| Plain grid underneath | How much of the plain grid lies under them, when they add up |
| Strength | More makes the lines closer together |
| Swirl (°) | Turns every crossing, so the lines spiral |
| Seams run | Which way the jump goes where the lines can’t match up |

## Tools

Under **Tools**. Boxes that take a number also take the name of a slider. A rule is a formula in the letters its name says.

### Make a grid

#### Rules along an axis (2D and 3D)

Bend, twist and step by a formula instead of one number. s is how far along the line you are.

| Box | What goes in it | Usually |
|---|---|---|
| Bend of the x-axis | a rule | `0.4sin(s)` |
| Bend of the y-lines | a rule | `0` |
| Angle between the lines (°) | a rule | `90` |
| Where line x sits | a rule | `x` |
| Where line y sits | a rule | `y` |
| Twist of the x-axis, in 3D | a rule | `0` |

Ready-made: S-curve, Tightening spiral, Fan, Leaning lines, Uneven steps, Helix.

#### Symmetry

Repeat your graphs, the axes or a point by turning, mirroring, sliding and more.

| Box | What goes in it | Usually |
|---|---|---|
| Move 1 | one of: None, Turn, Mirror, Slide, Slide and mirror, Resize, Turn inside out | Turn |
| at x, or slide x | a number | `0` |
| at y, or slide y | a number | `0` |
| angle (°), size or radius | a number | `60` |
| Move 2 | one of: None, Turn, Mirror, Slide, Slide and mirror, Resize, Turn inside out | None |
| at x, or slide x | a number | `0` |
| at y, or slide y | a number | `0` |
| angle (°), size or radius | a number | `0` |
| Move 3 | one of: None, Turn, Mirror, Slide, Slide and mirror, Resize, Turn inside out | None |
| at x, or slide x | a number | `0` |
| at y, or slide y | a number | `0` |
| angle (°), size or radius | a number | `0` |
| Repeat | one of: My graphs, The axes, Graphs and axes | My graphs |
| Show one tile of the pattern | on or off | on |
| Point to repeat, x | a number | `2` |
| Point to repeat, y | a number | `0.7` |
| Break the symmetry by | a number | `0` |

Ready-made: Six turns, Snowflake, Row, Row with footsteps, Square tiles, Hexagon tiles, Two mirrors, Shrinking spiral, Inside out, Never closes.

#### Elliptic functions

Grids from sn, cn, dn and the Weierstrass ℘. Each is four or three points of index ½, so you can carry on in the Points tab.

| Box | What goes in it | Usually |
|---|---|---|
| Function | one of: sn, cn, dn, Weierstrass ℘ | sn |
| Modulus k, 0 to 1 | 0 to 1 | `0.6` |
| g₂, for ℘ | a number | `4` |
| g₃, for ℘ | a number | `1` |
| Size | a number | `2` |
| Start x at | a number | `0` |
| Start y at | a number | `0` |

#### Fit a shape

A grid whose lines follow the edge of a shape. Drag the corners on the picture.

| Box | What goes in it | Usually |
|---|---|---|
| Shape | one of: My own corners, Square, L-shape, Triangle, Star, Hexagon, Oval, Bean | L-shape |
| Corners | text | `(-3, -3), (3, -3), (3, 0), (0, 0), (0, 3), (-3, 3)` |
| Lines | one of: Rings along the edge, Plain grid of a disc, Four sides, like a box, Flow round the outside | Rings along the edge |
| Box corners, by number | text | `1, 2, 4, 5` |
| Hole 1: radius, 0 for none | a number | `0` |
| Hole 1: x | a number | `-1.5` |
| Hole 1: y | a number | `-1.5` |
| Hole 2: radius, 0 for none | a number | `0` |
| Hole 2: x | a number | `0` |
| Hole 2: y | a number | `0` |
| Hole 3: radius, 0 for none | a number | `0` |
| Hole 3: x | a number | `0` |
| Hole 3: y | a number | `0` |
| Crowd towards the edge | a number | `0` |
| Which edge spot gets angle 0 (°) | a number | `0` |
| Centre x, empty for auto | a number | empty |
| Centre y, empty for auto | a number | empty |

#### Polygon from its angles

Schwarz–Christoffel: the straight line y = 0 folds into a polygon. You choose the corner angles, and where each corner sits on the line.

| Box | What goes in it | Usually |
|---|---|---|
| Corner angles (°) | text | `90, 90, 90` |
| Where on the line | text | `-2, 0, 2` |
| Size | a number | `1` |

Ready-made: Box corner, Step, Half strip, Triangle, Slit.

#### Rings round a curve

Every ring keeps the same distance from the next one, whatever its shape, and straight lines cross them all at 90°. y is the distance and x the direction.

| Box | What goes in it | Usually |
|---|---|---|
| How far out the ring y = 0 is, in direction t | a rule | `0.6cos(2t)` |

Ready-made: Oval, Three-sided, Egg, Rounded square, Plain circles.

#### Crowd the lines

Lines gather where the weight is big. Every cell holds the same amount of it.

| Box | What goes in it | Usually |
|---|---|---|
| On top of the grid | Which ready-made grid this is laid on | Plain |
| Weight at (x, y) | a rule | `1+6exp(-(x^2+y^2))` |

Ready-made: A spot, A ring, A front, Two spots.

#### Wrap round a surface (3D)

x and y run along a surface, and z is how far off it you are.

| Box | What goes in it | Usually |
|---|---|---|
| The surface is | one of: a height, z = f(x, y), an equation F(x, y, z) = 0 round the centre, three rules for X, Y, Z | a height, z = f(x, y) |
| f or F | a rule | `sin(x)cos(y)` |
| X | a rule | `(3+cos(y))cos(x)` |
| Y | a rule | `(3+cos(y))sin(x)` |
| Z | a rule | `sin(y)` |

Ready-made: Hills, Saddle, Bumpy ball, Rounded cube, Ring.

#### Ball made of pieces (3D)

A sphere cut from an icosahedron, cube and more, so there are no crowded poles.

| Box | What goes in it | Usually |
|---|---|---|
| Start from | Which ready-made grid this is laid on | Icosahedron |
| Cuts one way | a number | `4` |
| Cuts the other way | a number | `0` |
| Join the middles instead (Goldberg) | on or off | off |
| Radius | a number | `4` |
| Fill it in | on or off | on |

Ready-made: Class I, Class II, Class III, Football, Cubed sphere.

#### Slide along any curve

Everything slides along the curves where F stays the same, as far as your rule says. Breaks, folds, waves, shears and twists are all this one thing.

| Box | What goes in it | Usually |
|---|---|---|
| On top of the grid | Which ready-made grid this is laid on | Plain |
| F(x, y), which stays the same | a rule | `x^2+y^2-4` |
| How far to slide, by s = F | a rule | `{s>0:1,0}` |
| Times | −3 to 3 | `1` |

Ready-made: Break along a circle, Break along a wave, Fold along a parabola, Shear zone, Twist, Waves round polar, Three breaks at once.

#### Scale of each axis

Where each number lands: log, square root, chance paper, dates with gaps, your own rule and more. With ends, skips, a zoom, and an axis that leans on the other.

| Box | What goes in it | Usually |
|---|---|---|
| On top of the grid | Which ready-made grid this is laid on | Plain |
| x-axis: how its numbers are spaced | one of: Even, Log, Log both ways, straight near 0, asinh: a smooth log both ways, Square root, Power, Box–Cox, One over (1 − 1/x), Log odds (logit), Normal paper (probit), Weibull paper, Gumbel paper, Mercator latitude (°), Decibels: 10 dB a step, Octaves, Mel (Hz), Bark (Hz), By rank in a list (quantiles), Crowded at both ends (tanh), Different going back, Dead zone, My own rule | Even |
| Its number (base, width, power, λ, 0 dB, list) | a rule | empty |
| My rule, with x | a rule | `x+0.5sin(x)` |
| Skip, like 5..7 every 7 | a rule | empty |
| Starts at | a rule | empty |
| Ends at | a rule | empty |
| Numbers past the ends | one of: Don’t exist, Stick to the end, Go round again, Carry on, Go round, and climb each time, Bounce back | Don’t exist |
| Number in the middle | a rule | empty |
| Size of a step (minus flips it) | a rule | `1` |
| Zoom in around | a rule | `0` |
| Zoom strength | −0.9 to 7 | `0` |
| Zoom width | a rule | `1` |
| x-axis: numbers land off by, at each x | a rule | empty |
| Happens twice, like 1..2 | a rule | empty |
| Graphs move in steps | one of: No, smoothly, Equal steps, To the nearest step (resolution), Between my breaks, Equal shares of a list | No, smoothly |
| Step, breaks, or parts: list | a rule | `1` |
| The cut, or a break, belongs to | one of: The number above it, The number below it | The number above it |
| Climbs by, each lap (× on log) | a rule | empty |
| Past the start | one of: Same as past the end, Don’t exist, Stick to the start, Carry on | Same as past the end |
| y-axis: how its numbers are spaced | one of: Even, Log, Log both ways, straight near 0, asinh: a smooth log both ways, Square root, Power, Box–Cox, One over (1 − 1/x), Log odds (logit), Normal paper (probit), Weibull paper, Gumbel paper, Mercator latitude (°), Decibels: 10 dB a step, Octaves, Mel (Hz), Bark (Hz), By rank in a list (quantiles), Crowded at both ends (tanh), Different going back, Dead zone, My own rule | Even |
| Its number (base, width, power, λ, 0 dB, list) | a rule | empty |
| My rule, with x | a rule | `x+0.5sin(x)` |
| Skip, like 5..7 every 7 | a rule | empty |
| Starts at | a rule | empty |
| Ends at | a rule | empty |
| Numbers past the ends | one of: Don’t exist, Stick to the end, Go round again, Carry on, Go round, and climb each time, Bounce back | Don’t exist |
| Number in the middle | a rule | empty |
| Size of a step (minus flips it) | a rule | `1` |
| Zoom in around | a rule | `0` |
| Zoom strength | −0.9 to 7 | `0` |
| Zoom width | a rule | `1` |
| y-axis: numbers land off by, at each x | a rule | empty |
| Happens twice, like 1..2 | a rule | empty |
| Graphs move in steps | one of: No, smoothly, Equal steps, To the nearest step (resolution), Between my breaks, Equal shares of a list | No, smoothly |
| Step, breaks, or parts: list | a rule | `1` |
| The cut, or a break, belongs to | one of: The number above it, The number below it | The number above it |
| Climbs by, each lap (× on log) | a rule | empty |
| Past the start | one of: Same as past the end, Don’t exist, Stick to the start, Carry on | Same as past the end |
| x moves over by, at each y | a rule | empty |
| x is stretched by, at each y | a rule | empty |
| Show everything | on or off | off |

Ready-made: Log and even, Log base 2, both, Through zero, Weibull paper, Weekdays only, Only 0 and up, Goes round (0 to 5), Zoom at 2, Skew-T, Map scale grows with y, Upside down (screens), On polar: r ≥ 0, Climbs each lap, Bounces at both ends, 1 to 2 happens twice, Stairs, one per number, Coarse screen, Dead zone, Crowded at the walls, Different going back, A worn ruler.

#### An axis along any path

The x-axis follows a path you give: curvy, with corners, crossing itself, closed or endlessly rough. y is how far off it you are.

| Box | What goes in it | Usually |
|---|---|---|
| The path | one of: A formula in t, Corners I list, Koch curve (rough) | A formula in t |
| x(t) | a rule | `3sin(t)` |
| y(t) | a rule | `2sin(2t)` |
| t from | a rule | `-pi` |
| t to | a rule | `pi` |
| Corners | a rule | `-5,0; -2,2; 1,-1; 5,1` |
| How deep | a number | `3` |
| Numbers count | one of: Even steps along the path, The letter t | Even steps along the path |

Ready-made: Figure of 8, Corners, Koch curve, Parabola, Closed oval, by t, Spiral.

#### A machine’s real axes

Slides are never perfect. Each can land a little off, drift sideways, tilt as it moves, or not be quite square to the other.

| Box | What goes in it | Usually |
|---|---|---|
| x lands off by, at each x | a rule | `0.15sin(2x)` |
| y lands off by, at each y | a rule | `0` |
| Moving in x drifts y by | a rule | `0.1sin(x)` |
| Moving in y drifts x by | a rule | `0` |
| Moving in x tilts it by (°) | a rule | `0` |
| Out of square by (°) | a number | `3` |
| Measured from | one of: The x-axis, The y-axis | The x-axis |
| Go to, x | a number | `2` |
| Go to, y | a number | `1` |
| Loose by (backlash) | a number | `0` |
| Lands within (spread) | a number | `0` |

Ready-made: Not quite square, Wavy slide, Tilts as it goes, Loose and shaky.

#### A slide that rolls, pitches and yaws (3D)

One slide has six ways to be wrong: along, two sideways, and three tilts.

| Box | What goes in it | Usually |
|---|---|---|
| Lands off by, at each x | a rule | `0` |
| Drifts in y by | a rule | `0.15sin(x)` |
| Drifts in z by | a rule | `0.1cos(x)` |
| Rolls by (°) | a rule | `6x` |
| Pitches by (°) | a rule | `0` |
| Yaws by (°) | a rule | `0` |

Ready-made: Rolls, Pitches, Yaws.

#### What each axis moves

An axis can slide things along, turn them, or both. The second one rides on the end of the first.

| Box | What goes in it | Usually |
|---|---|---|
| x | one of: Slides, Turns, Turns and slides (screw) | Turns |
| then an arm this long | a number | `0` |
| x starts turned by (°) | a number | `0` |
| x slides this far per turn unit | a number | `0.5` |
| y | one of: Slides, Turns, Turns and slides (screw) | Slides |
| then an arm this long | a number | `0` |
| y starts turned by (°) | a number | `0` |
| y slides this far per turn unit | a number | `0.5` |

Ready-made: Turn, then slide (polar), Slide, slide, Two turning arms, Slide, then turn, Turn on a screw.

#### A chain of joints (3D)

x, y and z each turn or slide one joint. Between two joint axes there is one shortest bridge: its length, where it sits, and the twist (Denavit–Hartenberg).

| Box | What goes in it | Usually |
|---|---|---|
| x: joint 1 | one of: Slides, Turns, Turns and slides (screw) | Turns |
| Bridge to the next axis is | a number | `1.5` |
| Bridge sits this far along | a number | `0` |
| Twist to the next axis (°) | a number | `0` |
| Starts turned by (°) | a number | `0` |
| Slides this far per turn unit | a number | `0.5` |
| y: joint 2 | one of: Slides, Turns, Turns and slides (screw) | Turns |
| Bridge to the next axis is | a number | `1.5` |
| Bridge sits this far along | a number | `0` |
| Twist to the next axis (°) | a number | `0` |
| Starts turned by (°) | a number | `0` |
| Slides this far per turn unit | a number | `0.5` |
| z: joint 3 | one of: Slides, Turns, Turns and slides (screw) | Slides |
| Bridge to the next axis is | a number | `0` |
| Bridge sits this far along | a number | `0` |
| Twist to the next axis (°) | a number | `0` |
| Starts turned by (°) | a number | `0` |
| Slides this far per turn unit | a number | `0.5` |

Ready-made: Turn, turn, slide (SCARA), Turn, lift, reach, Three slides, Screw, turn, slide.

#### Joystick dead zone

Small pushes count as none and hard pushes count as full. Worked out on the whole push, or on x and y apart.

| Box | What goes in it | Usually |
|---|---|---|
| Worked out on | one of: The whole push (round), x and y apart (square) | The whole push (round) |
| Nothing below | a number | `0.125` |
| Full above | a number | `0.925` |
| Size of a full push | a number | `5` |

Ready-made: Round, Square.

### Move it, bend light

#### Let it flow

A wind carries the grid along. Keep equation moves a graph with the stuff (Lagrangian). Keep shape holds it still (Eulerian).

| Box | What goes in it | Usually |
|---|---|---|
| Wind, x part | a rule | `-y/(1+(x^2+y^2)/4)` |
| Wind, y part | a rule | `x/(1+(x^2+y^2)/4)` |
| Time | 0 to 6 | `1.5` |
| How much the grid goes along | 0 to 1 | `1` |
| Arrows | one of: None, How the stuff moves, How the grid moves, The stuff, seen from the grid, Where each spot came from | How the stuff moves |
| Number some specks of stuff | on or off | off |
| Copy to a fresh grid, this many times | a number | `0` |
| Cell size of that grid | a number | `0.5` |

Ready-made: Whirlpool, Shear, Whirl that slows down, Stretch, Rows of whirls, Jet, Wind that swings, Spreading out.

#### Bend light

Light runs straight on the plain grid. Bend the grid and the light bends with it. That also says what the stuff has to be made of.

| Box | What goes in it | Usually |
|---|---|---|
| Device | one of: Invisibility cloak, Concentrator, Rotator, Disguise (looks another size), Folded lens (complementary), Beam shifter, Beam bender, waveguide | Invisibility cloak |
| Inner radius | a number | `1.2` |
| Outer radius | a number | `3` |
| Size factor | a number | `2` |
| Angle (°) | a number | `90` |
| Length | a number | `3` |
| Shift | a number | `1.5` |
| Bend radius | a number | `4` |
| Light | one of: None, A straight beam, From one spot | A straight beam |
| Rays | a number | `13` |
| Beam angle (°) | a number | `0` |

Ready-made: Invisibility cloak, Concentrator, Rotator, Disguise, Folded lens, Beam shifter, Beam bender.

#### Let the grid move

The whole grid slides, turns and changes size by any rules in time t. Press Play.

| Box | What goes in it | Usually |
|---|---|---|
| On top of the grid | Which ready-made grid this is laid on | Plain |
| Time t | 0 to 8 | `1` |
| Slid across, at time t | a rule | `0` |
| Slid up, at time t | a rule | `0` |
| Turned (°), at time t | a rule | `30t` |
| Size at time t | a rule | `1` |
| Size up and down, if different | a rule | empty |
| Clocks run this fast, at (x, y) | a rule | `1` |
| Show something moving | on or off | on |
| Where it is: x at time t | a rule | `0.6t` |
| Where it is: y at time t | a rule | `0` |

Ready-made: Spinning, Sliding, Speeding up, Growing, Breathing, Gravity wave, Swinging polar.

### Draw more on top

#### Lines that cross at an angle

A third family that crosses the x-lines at the angle you choose, even one that changes from place to place.

| Box | What goes in it | Usually |
|---|---|---|
| Crossing angle (°), by x and y | a rule | `45` |
| Space between lines | a number | `0.6` |

Ready-made: 45°, Always at 90°, Spiral in, Changing.

#### Stress lines

At every spot a table of numbers stretches things two ways. These lines follow both.

| Box | What goes in it | Usually |
|---|---|---|
| xx | a rule | `x` |
| xy | a rule | `y` |
| yy | a rule | `-x` |
| Colour by how different the two are | on or off | on |
| Space between lines | a number | `0.6` |

Ready-made: Stress round a hole, Bent beam, Lemon, Star, Two spots.

#### Where the grid gives up

Shades spots with no address, marks where cells shrink to nothing or blow up, and counts how much is covered.

| Box | What goes in it | Usually |
|---|---|---|
| Shade spots with no address | on or off | on |
| Mark cells this many times too small or big | a number | `30` |

#### Calculus on a mesh

Slopes, swirl and spread worked out on triangles. Bend the grid: what joins what stays the same, only the measuring changes.

| Box | What goes in it | Usually |
|---|---|---|
| Show | one of: Slope along each edge, Swirl round each triangle, Spread out of each corner, Unevenness (Laplacian), Smoothest surface from its edge, Split: the part that is a slope, Split: the part that only swirls, Split: the part that only goes round the hole | Swirl round each triangle |
| Height f(x, y) | a rule | `x^2-y^2` |
| Flow, x part | a rule | `-y` |
| Flow, y part | a rule | `x` |
| Squares across | a number | `10` |
| Reach | a number | `3` |
| Leave a hole | on or off | off |
| Other mesh | one of: Joins the middles, Joins circle centres | Joins the middles |
| Draw the other mesh | on or off | off |

#### Gaps between cells

Thick bars instead of thin lines. The cells follow the grid, however it bends.

| Box | What goes in it | Usually |
|---|---|---|
| Bar, as a share of a step | a number | `0.2` |
| Look | one of: Soft, Light bars on dark, Dark bars on light | Soft |

#### Where the numbers sit

Weather and flow programs keep different numbers at different spots of a cell.

| Box | What goes in it | Usually |
|---|---|---|
| Layout | one of: A: all together, B: speeds on the corners, C, or MAC: speeds on the sides they cross, D: speeds along the sides, E: chessboard | C, or MAC: speeds on the sides they cross |

#### Lines on a surface (3D)

Draws the way a surface bends most and least, its slices or its normals.

| Box | What goes in it | Usually |
|---|---|---|
| F(x, y, z) = 0 | a rule | `x^2/9+y^2/5+z^2/3-1` |
| Lines | one of: Most and least bent, Slices along x and y, Slices and their partners (conjugate), Where it is flat along the line | Most and least bent |
| Second surface this far out | a number | `0` |
| Show normals | on or off | off |
| Space between lines | a number | `0.7` |

Ready-made: Egg, Saddle, Ring, Waves.

#### Sky on one ball (3D)

Every way to point at the sky, on the same ball seen from outside: by the Earth’s axis, its path round the sun, our galaxy, nearby galaxies, and your own horizon.

| Box | What goes in it | Usually |
|---|---|---|
| Equatorial (Earth’s axis) | on or off | on |
| Ecliptic (path of the sun) | on or off | on |
| Galactic (Milky Way) | on or off | on |
| Supergalactic | on or off | off |
| Horizontal (your horizon) | on or off | on |
| Lines every 30°, not just the equators | on or off | off |
| A star: right ascension (°) | a number | `83.82` |
| and its declination (°) | a number | `-5.39` |
| Your latitude (°) | −90 to 90 | `51.5` |
| Sidereal time (°) | 0 to 360 | `90` |
| Fill it in | on or off | on |

Ready-made: Middle of the Milky Way, Orion’s sword, Pole Star, Virgo cluster.

#### Two families of surfaces (3D)

Shows where they cut each other, and tests if a third family can cross both at 90°.

| Box | What goes in it | Usually |
|---|---|---|
| First family, F = | a rule | `x^2+y^2+z^2` |
| Second family, G = | a rule | `(x^2+y^2)/z` |
| Surfaces of each | a number | `3` |

Ready-made: Balls and cones, Tubes and planes, Not at 90°, Twisted.

#### Read a point two ways

Slide along the other axis, or drop straight down. On slanted axes the two give different numbers. Try it on Tilted.

| Box | What goes in it | Usually |
|---|---|---|
| A, x | a number | `2` |
| A, y | a number | `2` |
| Show the partner axes | on or off | on |

#### More axes with a rule

A third number tied to the first two, like a + b + c = 0, with its own lines and labels.

| Box | What goes in it | Usually |
|---|---|---|
| Third axis = | a rule | `-x-y` |
| Fourth axis = | a rule | empty |
| Lines every | a number | `1` |
| A, x | a number | `1` |
| A, y | a number | `1` |

Ready-made: Add to 0 (hexagons), Add to 1 (mixtures), Distance.

#### Forked axis

A line that splits into arms. Going from one arm to another means going back through the fork.

| Box | What goes in it | Usually |
|---|---|---|
| How many arms | 1 to 12 | `3` |
| Turned by (°) | a number | `90` |
| A is on arm | a number | `1` |
| and this far out | a number | `3` |
| B is on arm | a number | `2` |
| and this far out | a number | `2` |
| Draw a curve on the arms | one of: No, Smooth: slopes add to 0 (Kirchhoff), Held at 0 (Dirichlet), Pulled, with a strength (delta), Each arm level (Neumann) | No |
| Its height at each arm’s end | a rule | `2, 1, -1` |
| How strong the pull is | a number | `1` |

#### Axes that ride a curve

Small axes slide and turn along the chosen graph, with the circle that fits it best.

| Box | What goes in it | Usually |
|---|---|---|
| How far along | 0 to 1 | `0.3` |
| Show the best-fitting circle | on or off | on |

#### Middle line of a shape

Every spot inside the chosen closed graph that is equally near to two parts of its edge.

| Box | What goes in it | Usually |
|---|---|---|
| Leave out faint twigs | 0.1 to 1.4 | `0.6` |

#### Turn axis (3D)

Copies of a small flag round an axis: plain turns, turns that also slide (screws), or turns that also go through a point.

| Box | What goes in it | Usually |
|---|---|---|
| Each step | one of: Turns, Turns and slides, Turns, then goes through the middle | Turns and slides |
| Steps in a full turn | 1 to 12 | `4` |
| Slides up by this many nths | a number | `1` |
| Height of a cell | a number | `2` |
| Cells to draw | a number | `3` |
| How far out the flag is | a number | `2.7` |
| How high it starts | a number | `0.4` |
| Tip the axis (°) | a number | `0` |
| Which way (°) | a number | `0` |

Ready-made: 4₁ screw, 3₁, right-handed, 3₂, its mirror twin, 6-fold, 2-bar is a mirror, 4-bar.

#### Axes that never meet (3D)

Two lines in space that aren’t parallel and don’t touch, and the shortest way between them.

| Box | What goes in it | Usually |
|---|---|---|
| A spot on the first | a rule | `0,0,1` |
| Its direction | a rule | `1,0,0` |
| A spot on the second | a rule | `0,0,-1` |
| Its direction | a rule | `0.3,1,0` |

#### Axes that ride a path (3D)

Three small axes carried along a path. One kind follows its bend, the other never spins.

| Box | What goes in it | Usually |
|---|---|---|
| x(t) | a rule | `3cos(t)` |
| y(t) | a rule | `3sin(t)` |
| z(t) | a rule | `t/3` |
| t from | a number | `-7` |
| t to | a number | `7` |
| How far along | 0 to 1 | `0.4` |
| They | one of: Point into the bend (Frenet), Never spin (Bishop) | Point into the bend (Frenet) |
| Show them all along it | on or off | on |

#### Hidden axis that picks the ticks

A square grid seen at a slant. Only the spots inside a strip land on the axis, so the gaps come in two sizes and never settle into a pattern.

| Box | What goes in it | Usually |
|---|---|---|
| Slope of the axis | a rule | `(sqrt(5)-1)/2` |
| Width of the strip (empty: one cell) | a rule | empty |
| Slide the strip | −1.5 to 1.5 | `0` |

Ready-made: Golden: never repeats, 1/2: repeats, Silver.

#### Straight-line chart (nomogram)

Three scales side by side. A straight line across the outer two reads the answer off the middle one, whose size and place they force.

| Box | What goes in it | Usually |
|---|---|---|
| First scale, f(x) | a rule | `ln(x)` |
| Last scale, g(x) | a rule | `ln(x)` |
| Middle scale, h(x) | a rule | `ln(x)` |
| Size of 1 on the first | a number | `3` |
| Size of 1 on the last | a number | `2` |
| How far apart | a number | `9` |
| First from | a number | `1` |
| to | a number | `10` |
| Last from | a number | `1` |
| to | a number | `20` |
| Read at | −20 to 20 | `3` |
| and at | −20 to 20 | `5` |

Ready-made: Multiply, Add, Longest side of a right triangle.

#### Whose axes?

The same arrows can follow the page, a parent, the thing itself, the nearest graph or your own turn. Turn the parent and see which ones move.

| Box | What goes in it | Usually |
|---|---|---|
| The axes follow | one of: The page (global), The parent, The thing itself (local), The nearest graph (normal), My own turn (cursor) | The thing itself (local) |
| Turn the parent by (°) | −180 to 180 | `30` |
| Turn the thing by (°) | −180 to 180 | `20` |
| My own turn (°) | a number | `45` |
| Parent at, x | a number | `-2` |
| Parent at, y | a number | `-1` |
| Thing sits at, x in the parent | a number | `4` |
| y in the parent | a number | `1` |

#### More axes than the page has room for

Each arrow is an axis. The marks you read a point off are spaced differently from the marks you use to place one.

| Box | What goes in it | Usually |
|---|---|---|
| The axes | a rule | `2,0.5; 0.6,1.6; -1,1` |
| Point, x | a number | `2` |
| Point, y | a number | `1.5` |
| Show marks for | one of: Reading a point off, Placing a point, Both | Both |

#### A crystal and its light (3D)

How much light slows in each direction, the lines along which it doesn’t split in two, and whether the crystal is positive or negative.

| Box | What goes in it | Usually |
|---|---|---|
| Slowing along x | a number | `1.544` |
| along y | a number | `1.544` |
| along z | a number | `1.553` |
| Show the difference bigger | 1 to 60 | `20` |

Ready-made: Quartz (+), Calcite (−), Topaz (+), two axes, Muscovite (−), two axes.

#### Where an arm can go

Every spot on the page is a pair of joint angles. Shaded pairs would hit something. Here the page wraps: the left edge meets the right, and the bottom meets the top.

| Box | What goes in it | Usually |
|---|---|---|
| First arm | a number | `2` |
| Second arm | a number | `1.5` |
| Things in the way: x, y, radius | a rule | `2.2,1.6,0.5; -1.5,2,0.6` |
| First joint (rad) | −3.14 to 3.14 | `0.6` |
| Second joint (rad) | −3.14 to 3.14 | `0.8` |

### Space and forces

#### Carry an arrow round

Carry an arrow round a loop without turning it. In curved space it still comes back turned.

| Box | What goes in it | Usually |
|---|---|---|
| Space is stretched | one of: The same in every direction, My own: E dx² + 2F dx dy + G dy² | The same in every direction |
| How stretched, at (x, y) | a rule | `2/(1+(x^2+y^2)/9)` |
| E, along x | a rule | `1+x^2/4` |
| F, slant | a rule | `x y/4` |
| G, along y | a rule | `1+y^2/4` |
| Loop centre, x | a number | `0` |
| Loop centre, y | a number | `0` |
| Loop radius | a number | `2` |
| Use the chosen graph as the loop | on or off | off |
| Twist of space, x part | a rule | `0` |
| Twist of space, y part | a rule | `0` |

Ready-made: On a ball, On a saddle, Flat, Round a cone, On a bowl.

#### Hidden field and its gauge

Change the gauge and the arrows all change, but the colour and the loop total don’t.

| Box | What goes in it | Usually |
|---|---|---|
| A, x part | a rule | `-y/2` |
| A, y part | a rule | `x/2` |
| Gauge change | a rule | `0` |
| Loop centre, x | a number | `0` |
| Loop centre, y | a number | `0` |
| Loop radius | a number | `2` |

Ready-made: Even field, Same field, other gauge, Thin magnet.

#### Two energy levels

Three rules give a two-level quantum system at every address. The colour shows how its state turns.

| Box | What goes in it | Usually |
|---|---|---|
| σx part | a rule | `sin(x)` |
| σy part | a rule | `sin(y)` |
| σz part | a rule | `1+cos(x)+cos(y)` |
| Colour by | one of: Berry curvature, Gap between the levels, How fast the state changes | Berry curvature |
| Loop centre, x | a number | `0` |
| Loop centre, y | a number | `0` |
| Loop radius | a number | `2` |

Ready-made: Two-way insulator, Ordinary insulator, One spin, Crossing cone.

### Distance, edges and seams

#### Ruler

Choose what distance means. It draws “circles” round A and the shortest way to B. Drag both.

| Box | What goes in it | Usually |
|---|---|---|
| Ruler | one of: Straight line, City blocks, Biggest step, Any power between and past them, Some places are slow to cross, With the wind, or against it, Your own: E dx² + 2F dx dy + G dy², Up and down is stretched by a rule in x, Cheap where there are many spots, A new ruler from the straight one, Any rule for a small step | City blocks |
| Length of a small step (u, v) at (x, y) | a rule | `abs(u)+abs(v)+abs(u-v)` |
| Power (1 city, 2 straight) | a number | `3` |
| How slow it is at (x, y) | a rule | `1+6e^(-x^2-y^2)` |
| Your own speed | a number | `2` |
| Wind, x part | a rule | `1` |
| Wind, y part | a rule | `0` |
| E, stretch along x | a rule | `1/y^2` |
| F, slant | a rule | `0` |
| G, stretch along y | a rule | `1/y^2` |
| Stretch up and down, f(x) | a rule | `cosh(x/2)` |
| The spots | text | `(-2,1), (-1,2), (0,2.3), (1,2.2), (2,1.6)` |
| How far each spot reaches | a number | `0.6` |
| New length, from the old one d | a rule | `d/(1+d/4)` |
| Every length times | a number | `1` |
| Name of the unit, like cm | text | empty |
| Smallest length it can tell (0: any) | a number | `0` |
| Digits shown | a number | `6` |
| Measure | one of: On the page, By the numbers of the grid | On the page |
| A, x | a number | `-3` |
| A, y | a number | `-1` |
| B, x | a number | `3` |
| B, y | a number | `2` |
| How many “circles” | a number | `6` |

Ready-made: City blocks, Six directions, Uphill is harder, Biggest step, Windy, Round a hill, Sand and water, Ball, Half-plane, Whirlpool, Going back costs double.

#### Join the edges

Leave through one edge and come back in through another. Your graphs go round too, and the distance takes the short way.

| Box | What goes in it | Usually |
|---|---|---|
| What it becomes | one of: Tube, Möbius strip, Doughnut, Klein bottle, Projective plane, Choose each pair myself | Doughnut |
| Left and right | one of: Not joined, Joined, Joined with a flip | Joined |
| Top and bottom | one of: Not joined, Joined, Joined with a flip | Joined |
| Slide the top along by | a number | `0` |
| Width | a number | `8` |
| Height | a number | `6` |
| Middle, x | a number | `0` |
| Middle, y | a number | `0` |
| Measure with | one of: Straight line, City blocks, Biggest step | Straight line |
| A, x | a number | `-3` |
| A, y | a number | `-1` |
| B, x | a number | `3` |
| B, y | a number | `2` |
| Show the copies around it | on or off | on |

Ready-made: Tube, Möbius strip, Doughnut, Klein bottle, Projective plane, Doughnut with a twist.

#### Check the seams

Where two grids touch, does the place match, the direction, and the size of the steps? For joined grids, or along any curve of your own rule.

| Box | What goes in it | Usually |
|---|---|---|
| For your own rule: it changes where this is 0 | a rule | `x` |

#### Send a path across

A path meets a border. It can bend like light, bounce, stop or go on.

| Box | What goes in it | Usually |
|---|---|---|
| The other side is where (or leave it empty) | a rule | `x>0` |
| At the border it | one of: Bends, like light, Bounces back, Stops, Goes straight on | Bends, like light |
| How slow this side is, at (x, y) | a rule | `1` |
| How slow the other side is, at (x, y) | a rule | `1.5` |
| Start, x | a number | `-4` |
| Start, y | a number | `-2` |
| Direction (°) | −180 to 180 | `30` |
| How many paths | a number | `1` |
| Spread over (°) | a number | `30` |
| Start side by side, this wide | a number | `0` |

Ready-made: Into water, A lens, Round table (billiards), Lens that focuses to one spot, Many layers, Mirage, Trapped in glass.

#### Split the cells

A finer grid in one area, or finer and finer near a point.

| Box | What goes in it | Usually |
|---|---|---|
| Where | one of: Inside an area, Closer to a point, finer, As many times as a rule says | Inside an area |
| Cut this many times, at (x, y) | a rule | `4-sqrt(x^2+y^2)` |
| The area | a rule | `x^2+y^2<9` |
| The point, x | a number | `1` |
| The point, y | a number | `1` |
| Cut each side into, along x | a number | `2` |
| and along y (empty: the same) | a number | empty |
| How many times | a number | `2` |

Ready-made: Fine disc, Under a curve, Zoom to a point, Thirds, Finer near two points, Thin strips by the axis.

#### Keep something else

Keep equation bends the chosen graph. This redraws it, dashed, with one thing put back. To keep it on the graph itself, use “And also keep” under its line.

| Box | What goes in it | Usually |
|---|---|---|
| Keep | one of: Length, by resizing it, Length, by cutting it, Area inside, Its two ends, Total of a rule along it, Roundness, or length against the gap of its ends, Angle to the grid lines, How it bends (the same shape, carried along), How much it turns in all, Straightness, Closedness, Symmetry, Degree of its equation, The four sides it touches, Chosen spots of it, Stiffness, so it bends as little as it can, Least bending, with its length and ends, Speed: how far you get in the same time, Length, by resizing its formula, Total of a field along it, Length in grid units | Length, by resizing it |
| For a total: the rule at (x, y) | a rule | `1+y^2` |
| For spots and stiffness: where along it, 0 to 1 | text | `0, 0.5, 1` |
| For a field: across, at (x, y) | a rule | `-y` |
| and up | a rule | `x` |

### Drawing tools

The **Tool** menu under the picture.

| Tool | What to pick |
|---|---|
| Move | Drags the page. Click a curve to read it |
| Point | where the point goes |
| Segment | 2 points |
| Line | 2 points |
| Ray | 2 points |
| Arrow | 2 points |
| Circle from centre | the centre, then a point on the circle |
| Where two curves meet | the first curve, then the second curve |
| Circle through 3 points | 3 points |
| Polygon | the corners, then the first one again |
| Regular polygon | 2 points |
| Arc | the centre, then the start, then the end |
| Midpoint | 2 points |
| Middle line | 2 points |
| Perpendicular line | one point on the line, then another point on the line, then where the new line goes through |
| Parallel line | one point on the line, then another point on the line, then where the new line goes through |
| Angle bisector | a point on one side, then the corner, then a point on the other side |
| Tangent | a spot on a curve like y = x² |
| Ellipse | one focus, then the other focus, then a point on the curve |
| Hyperbola | one focus, then the other focus, then a point on the curve |
| Parabola | the focus, then one point on the base line, then another point on the base line |
| Conic through 5 points | 5 points |
| Reflect | the point to reflect, then one point on the mirror line, then another point on the mirror line |
| Rotate 90° | the point to turn, then the centre |
| Translate | the point to move, then the start of the arrow, then the end of the arrow |
| Enlarge × 2 | the point to move, then the centre |
| Distance | 2 points |
| Angle | a point on one side, then the corner, then a point on the other side |
| Area | the corners, then the first one again |
| Slope | 2 points |
| Line at right angles to a curve | a spot on a curve like y = x² |
| Best-fitting circle | a spot on a curve like y = x² |
| Circle inside a triangle | 3 points |
| Centre of the outer circle | 3 points |
| Where the heights meet | 3 points |
| Outline around points | the corners, then the first one again |
| Text | where the text goes |
| Point on a curve | a spot on a curve like y = x² |
| Pen: draw and get its equation | Draw anything, and it finds the equation |
| Paint squares | Drag to fill squares. Start on a filled one to empty them |
| Rubber | Drag over drawings and squares to rub them out |

## View and keys

| Setting | What it does |
|---|---|
| Language | The words of the menus |
| Colours | Light, dark, or the same as your device |
| Grid lines | Shows or hides the lines |
| Half-step lines | Fainter lines between the main ones |
| Numbers | Shows or hides the numbers on the axes |
| Mark crossings, peaks and dips | Dots where graphs cross, turn, or meet an axis |
| Angles in degrees | sin(90) is 1. Off, angles are in radians |
| Big lines and numbers, for a projector | Everything thicker |
| Strong contrast | Darker lines on a clearer page |
| Arrows on the axes | Arrowheads at the plus ends |
| See-through surfaces in 3D | You can see what is behind |
| Colour 3D surfaces by height | Instead of one colour |
| Lock the view | Dragging and zooming do nothing |
| Exam mode | Turns off answers and shows a clock |
| Name of x-axis, y-axis, z-axis | What is written at each axis |
| Numbers on an axis, by a rule | What is written at x, like `10^x`. The lines stay where they are |
| Snap what I drag to every | Dragged points jump to multiples of this |
| Closest and farthest zoom | How narrow and how wide the view may get |
| Lens in 3D, flat to wide | 0 has no perspective, 2 is a wide lens |
| Step on an axis | How far apart the main lines are, like 1 or `pi/2` |
| Notebook page | A wide list beside a smaller graph |
| Play as music | Plays y = f(x): x is seconds, y is the note, 69 is A4 |
| Same scale on both axes | One step is as long up as across |
| Fit height to the graph | Picks the top and bottom for you |
| Edges of the view | The numbers at the left, right, bottom and top |

| Key | What it does |
|---|---|
| Ctrl + K | Find anything |
| Ctrl + Z, Ctrl + Y | Undo, redo |
| Arrows, on the picture | Move the view |
| + and −, on the picture | Zoom |
| N, on the picture | Pick the next point |
| Shift + arrows, on the picture | Move the point you picked |
| . and ,, on the picture | Walk along a curve and hear where you are |
| Space, with a drawing tool | Hold it to move the page |
| Esc | Back to the Move tool |

## Letters and rules you can type

| Type | For |
|---|---|
| `y=x^2` | A curve. Any equation in x and y works |
| `y>x` | A shaded area |
| `(cos(t), sin(t))` | A path, with t from 0 to 2π unless you change it |
| `r=3cos(4θ)` | A polar curve |
| `a=2` | A slider. Use a anywhere |
| `f(x)=x^2` | A function of your own |
| `y={x<0: -x, x^2}` | Pieces |
| `y=x^2 {x>1}` | Only where that holds |
| `[1...10]` | A list |
| `[n^2 for n=[1...5]]` | A list from a rule |
| `a_n=a_{n-1}+a_{n-2}, a_1=1, a_2=1` | A sequence |
| `a -> a+1` | A button that changes a |
| `5 km to miles` | Units |
| `255 to hex` | Other bases |
| `y1 ~ m x1 + b` | Best fit. Ready-made fits: Straight line, Parabola, Cubic, Exponential, Logarithm, Power, Levelling off, Quartic, Wave |

## What you can do with each line

The `…` button beside a line. Which ones show depends on what the line is.

| Setting | What it does |
|---|---|
| Width, See-through, Line, Colour | How the graph is drawn |
| Show only when | A condition, like `a>0` |
| Layer | A bigger number is drawn on top |
| Label, Label goes, Label size | Writing beside a point. Use `${a}` to show a value in it |
| Drag | Which way you may drag a point |
| Join points | Lines between the points of a list |
| Leave a trail | A moving point draws where it has been |
| Hear it, Play the note | Plays a graph, or the note of a sound line |
| Bend the grid with it | Turns a curve into an axis of the grid |
| Tell me about it | Roots, turning points, slope, area, bend and more for a curve |
| Fit the view to it | Moves and zooms so all of it is in view |
| Move up, Move down, Duplicate | Puts it elsewhere in the list, or makes a copy |
| Keep equation, Keep shape | On a bent grid: read x and y on the bent grid, or keep the drawing as it was on plain paper |
| And also keep | One more thing to give back to the graph: length, by resizing it; length, by cutting it; area inside; its two ends; total of a rule along it; roundness, or length against the gap of its ends; angle to the grid lines; how it bends (the same shape, carried along); how much it turns in all; straightness; closedness; symmetry; degree of its equation; the four sides it touches; chosen spots of it; stiffness, so it bends as little as it can; least bending, with its length and ends; speed: how far you get in the same time; length, by resizing its formula; total of a field along it; length in grid units. The bent graph stays as a faint line |
| Retain when I switch | Keeps it when you change grids. A ✕ on each layer takes that one away |
| Slider: Speed, Slider step, When it plays, Repeat every | How a slider moves by itself |
| Slider: When you let go, Back to, How fast, Big step | What it does after you let go |
| Tap to run | An action such as `a -> a+1` when the point is clicked |

| Button under the list | What it adds |
|---|---|
| Table | Columns of numbers, a fit through them, and points you can drag |
| Pieces | A curve from parts, each with its own condition |
| Sheet | A small spreadsheet |
| Note, Folder | Writing, and a place to keep lines together |
| Text, Image | On the picture |
| CSV | A table from a file |

## Grid properties

What a grid is, or what can be done with one. Add any of them under **Properties**, **The grid**, or type it.

### Grid properties: Arms, cameras and sound

**`steering(count, gap, angle, pitch, [speed])`** Point a row of microphones

- `count` how many microphones
- `gap` how far apart, in metres
- `angle` the angle to listen to, in degrees
- `pitch` in Hz
- `speed` *(may be left out)* speed of sound (343)

Example: `steering(8, 0.05, 30, 2000)`

**`waveguide(a, b, m, n, frequency, [speed])`** What passes through a pipe

- `a` one side of the pipe, in metres
- `b` the other side
- `m` half waves across the first side
- `n` half waves across the second
- `frequency` in Hz
- `speed` *(may be left out)* speed of the wave (light, 299792458)

Example: `waveguide(0.02286, 0.01016, 1, 0, 10000000000)`

**`slowness(speed, epsilon, delta, angle)`** Waves in layered rock

- `speed` speed straight down
- `epsilon` Thomsen’s ε
- `delta` Thomsen’s δ
- `angle` the wave’s angle from straight down, in degrees

Example: `slowness(3000, 0.2, 0.1, 45)`

**`upward(length, height)`** Gravity ripples from higher up

- `length` length of one ripple
- `height` how much higher up you measure

Example: `upward(100, 50)`

### Grid properties: Axes and their numbers

**`convergence(lat, lon, middle)`** How far grid north leans from true north

- `lat` latitude, in degrees
- `lon` longitude
- `middle` the map’s middle line

Example: `convergence(60, 12, 9)`

### Grid properties: Brains and scans

**`qspace(b, big, small)`** Diffusion MRI: b-value to q

- `b` the b-value, in s/mm²
- `big` Δ, time between the pushes, in ms
- `small` δ, how long each push lasts, in ms

Example: `qspace(1000, 40, 20)`

### Grid properties: Cells that live by rules

**`automaton(rule, [steps], [kind], [chance])`** Each row from the one above, by rule number

- `rule` the rule’s number, 0 to 255
- `steps` *(may be left out)* how many rows (40)
- `kind` *(may be left out)* reversible, random, one at a time, or sums
- `chance` *(may be left out)* for random: how likely a cell obeys, 0 to 1 (0.5)

Example: `automaton(30, 40)`, `automaton(214, 40, reversible)`

**`cellrule(rule, [steps], [start])`** Your own rule, with any numbers

- `rule` a formula: a is the left neighbour, b the cell, c the right one, p what the cell was before
- `steps` *(may be left out)* how many rows (20)
- `start` *(may be left out)* the first row (one 1)

Example: `cellrule(3.9 (a+2b+c)/4 (1-(a+2b+c)/4), 24, [0.2,0.5,0.2])`

**`life(start, [steps], [born], [stay])`** The game of life, with your own rule too

- `start` glider, another name, or a list of cells
- `steps` *(may be left out)* how many steps (0)
- `born` *(may be left out)* how many neighbours wake a cell ([3])
- `stay` *(may be left out)* how many keep it alive ([2,3])

Example: `life(glider, 12)`

**`blockautomaton(start, [steps], [rule])`** Blocks of four that never lose anything

- `start` a list of cells, or a name
- `steps` *(may be left out)* how many steps (20)
- `rule` *(may be left out)* critters, balls or turns (critters)

Example: `blockautomaton([[0,0],[1,1],[2,1],[5,4]], 20, critters)`

**`netautomaton(links, on, born, stay, steps)`** The game of life on a network

- `links` pairs of dots that are joined
- `on` dots that start lit
- `born` how many lit neighbours wake a dot
- `stay` how many keep it lit
- `steps` how many steps

Example: `netautomaton([[1,2],[2,3],[3,4],[4,5],[5,1],[1,3]], [1], [1], [1,2], 6)`

**`hyperautomaton(sides, corner, born, stay, steps)`** And on a saddle-shaped tiling

- `sides` sides of each tile
- `corner` how many tiles meet at a corner
- `born` counts that wake a tile
- `stay` counts that keep it
- `steps` how many steps

Example: `hyperautomaton(7, 3, [1], [], 4)`

### Grid properties: Cells, water and magnets

**`neighbourswap(a, b, [length])`** Two cells let go, two others touch (T1)

- `a` one end of the wall
- `b` its other end
- `length` *(may be left out)* how long the new wall is (as before)

Example: `neighbourswap((0,0), (0.4,0), 0.5)`

**`tissuecell(corners, [area], [shape])`** Shape number and energy of a living cell

- `corners` the corners of the cell, in order
- `area` *(may be left out)* the area it wants (what it has)
- `shape` *(may be left out)* the shape number it wants (3.81)

Example: `tissuecell([[0,0],[2,0],[2.4,1.4],[1,2.4],[-0.4,1.4]], 3, 3.7)`

**`dividecell(corners, [angle])`** Split a cell across its long way

- `corners` the corners of the cell, in order
- `angle` *(may be left out)* which way the halves lie, in degrees (its long way)

Example: `dividecell([[0,0],[4,0],[4,2],[0,2]])`

**`morphogen(spread, decay, edge, marks)`** Where a fading signal crosses its marks

- `spread` how fast the signal spreads
- `decay` how fast it fades
- `edge` how much there is at the edge
- `marks` the amounts to look for

Example: `morphogen(1, 0.04, 10, [6, 2])`

**`fluxtube(field, radius, field2, [angle])`** How a bundle of field lines widens

- `field` field here
- `radius` radius here
- `field2` field further on
- `angle` *(may be left out)* angle it hits the wall at, in degrees (90)

Example: `fluxtube(5, 0.01, 2.5, 3)`

**`drainage(heights, [show], [stream])`** Flow, stream order, height above the stream

- `heights` a table of heights
- `show` *(may be left out)* 1 flow, 2 stream order, 3 height above the stream, 4 distance to it (1)
- `stream` *(may be left out)* how many cells make a stream

Example: `drainage([[9,8,7,8],[8,6,5,7],[7,5,3,6],[6,4,1,5]], 1)`

### Grid properties: Chances, money and paths

**`leastcost(costs, start, end)`** Cheapest path across rough land

- `costs` a table: the cost of each cell
- `start` [row, column]
- `end` [row, column]

Example: `leastcost([[1,1,9],[9,1,9],[9,1,1]], [1,1], [3,3])`

### Grid properties: Codes and curves

**`hilbert(order)`** A line through every cell

- `order` how many times to fold it, 1 to 6

Example: `hilbert(4)`

**`darboux(table)`** Pair up directions (canonical form)

- `table` a table that changes sign across its diagonal

Example: `darboux([[0,2,1,0],[-2,0,0,1],[-1,0,0,3],[0,-1,-3,0]])`

### Grid properties: Complex numbers

**`harmonicconjugate(f)`** Its partner function

- `f` a formula in x and y

Example: `harmonicconjugate(x^2-y^2)`

### Grid properties: Crystals and molecules

**`miller(x, y, z)`** Miller indices from where a plane cuts

- `x` where the plane cuts the first axis, in cells
- `y` the second axis
- `z` the third, infinity if never

Example: `miller(2, 3, infinity)`

**`dspacing(plane, cell)`** Gap between crystal planes

- `plane` Miller indices [h, k, l]
- `cell` [a, b, c, α, β, γ], angles in degrees

Example: `dspacing([1,1,1],[4,4,4,90,90,90])`

**`reciprocallattice(cell)`** Reciprocal lattice

- `cell` [a, b, c, α, β, γ], angles in degrees

Example: `reciprocallattice([4,4,6,90,90,120])`

**`brillouinzone(a, b)`** Draw the zone of a flat lattice

- `a` one side of the flat cell
- `b` the other side

Example: `brillouinzone([1,0],[1/2,sqrt(3)/2])`

### Grid properties: Crystals, rocks, bodies and building sites

**`taup(thickness, speeds, distance)`** Seismic waves: τ and p

- `thickness` of each layer
- `speeds` wave speed in each layer
- `distance` how far away you listen

Example: `taup([2,3], [3,5], 4)`

**`grain(along, across, shear, squeeze, angle)`** Stiffness across the grain of wood or carbon fibre

- `along` stiffness along the grain
- `across` stiffness across it
- `shear` stiffness in shear
- `squeeze` Poisson’s ratio
- `angle` turned from the grain by, in degrees

Example: `grain(12, 0.8, 0.7, 0.3, 30)`

**`sitegrid(site, map, spot)`** From a dig or building plan to the map (BIM, archaeology)

- `site` stakes on the site’s grid, one row each
- `map` the same stakes on the map
- `spot` a spot on the site grid

Example: `sitegrid([[0,0],[10,0]], [[5000,2000],[5008,2006]], [3,4])`

### Grid properties: Curves from handles and scattered points

**`basisbumps(knots, power)`** The bumps a spline is made of

- `knots` the lines, going up. Repeat one to stack it
- `power` power of the spline

Example: `basisbumps([0,0,0,1,2,3,3,3], 2)`

**`zoombumps(power, from, to)`** Fine detail in one stretch only

- `power` power of the spline, 1 to 4
- `from` where the fine part starts, 0 to 10
- `to` where it ends

Example: `zoombumps(2, 3, 7)`

**`sparsegrid(level)`** Few dots, nearly as good as many

- `level` how fine

Example: `sparsegrid(4)`

### Grid properties: Distance, edges and seams

**`windtime(from, to, speed, wind)`** With the wind and against it

- `from` first place
- `to` second place
- `speed` your own speed
- `wind` the wind, as an arrow

Example: `windtime((0,0), (6,0), 2, (1,0))`

**`bendangle(here, there, angle)`** How a path bends at a border (Snell)

- `here` how slow this side is
- `there` how slow the other side is
- `angle` from the line straight across, in degrees

Example: `bendangle(1, 1.5, 30)`

**`balltriangle(a, b, c, [radius])`** A triangle on a ball, and how far an arrow turns

- `a` first side, in degrees
- `b` second side
- `c` third side
- `radius` *(may be left out)* of the ball (1)

Example: `balltriangle(90, 90, 90)`

**`curvedtriangle(sides, curvature)`** A triangle in a space with any curvature

- `sides` three sides
- `curvature` above 0 a ball, 0 flat, below 0 a saddle

Example: `curvedtriangle([1,1,1], -1)`

### Grid properties: Elements and mesh sizes

**`cellintegral(f, a, b, c, d, spots)`** Add up over a cell from a few spots

- `f` a formula in x and y
- `a` first corner
- `b` second
- `c` third
- `d` fourth
- `spots` how many spots each way, 1 to 20

Example: `cellintegral(x^2+y^2, (0,0), (3,0), (4,2), (0,2), 2)`

**`gridbytes(across, up, bits, width)`** What a grid costs to store, and rounding

- `across` dots across
- `up` dots up
- `bits` for each number, up to 64
- `width` how wide the picture is

Example: `gridbytes(200, 100, 16, 10)`

**`slicetime(table)`** Lapse, shift and tilted light

- `table` how lengths go, time first and counted below 0

Example: `slicetime([[-0.75, 0.5], [0.5, 1]])`

**`gradesizes(sizes, most)`** No sudden jumps in cell size

- `sizes` the cell sizes, in a row
- `most` how many times bigger a neighbour may be

Example: `gradesizes([1, 1, 0.1, 1, 1, 1], 1.5)`

**`metriccells(table, [area])`** How many cells a metric asks for

- `table` how fine the mesh should be
- `area` *(may be left out)* area to cover (1)

Example: `metriccells([[400,0],[0,25]], 3)`

**`layershapes(power)`** Shapes that add up layer by layer

- `power` highest power, 1 to 10

Example: `layershapes(5)`

**`evenball(weight, [cells])`** Even cells on a ball by weight (3D)

- `weight` a formula in x, y and z, above 0 on the ball
- `cells` *(may be left out)* how many each way (12)

Example: `evenball(1+4e^(-3(x^2+y^2)), 12)`

### Grid properties: Equations and spaces with rules

**`wavekind(a, b, c)`** Is it like waves, heat or a stretched sheet?

- `a` in front of u_xx
- `b` in front of u_xy
- `c` in front of u_yy

Example: `wavekind(1, 0, -4)`

**`contourtree(f, [a], [b])`** Every peak, dip and pass, and how they join

- `f` a height, in x and y
- `a` *(may be left out)* the square starts at (−5)
- `b` *(may be left out)* and ends at (5)

Example: `contourtree(e^(-(x-2)^2-y^2)+0.7e^(-(x+2)^2-y^2), -5, 5)`

**`commute(a, b, [spot])`** Does the order of two moves matter?

- `a` first move, a part for each letter
- `b` second move
- `spot` *(may be left out)* where to try it

Example: `commute((1, 0, 0), (0, 1, x), (0,0,0))`

**`reebgraph(surface, [direction])`** Slice a closed surface and count its holes

- `surface` an equation in x, y and z
- `direction` *(may be left out)* which way to slice ((0, 0, 1))

Example: `reebgraph((sqrt(x^2+z^2)-2)^2+y^2=0.5)`

### Grid properties: Grids: distance, bend and best fit

**`howbent(grid, [x0], [x1], [y0], [y1])`** How bent a grid is, from 0 to 100

- `grid` a name from Ready-made, or two rules like (x+y/2, y)
- `x0` *(may be left out)* x from. Left empty, I pick a part that fits (-1)
- `x1` *(may be left out)* x to (1)
- `y0` *(may be left out)* y from (0)
- `y1` *(may be left out)* y to (2)

Example: `howbent(Polar)`, `howbent((x+y/2, y))`

**`gridgap(first, second, [x0], [x1], [y0], [y1])`** How different two grids are

- `first` a name, or two rules like (x+y/2, y)
- `second` the other grid
- `x0` *(may be left out)* x from. Left empty, I pick a part that fits (-1)
- `x1` *(may be left out)* x to (1)
- `y0` *(may be left out)* y from (0)
- `y1` *(may be left out)* y to (2)

Example: `gridgap(Polar, Elliptic)`

**`gridwalk(grid, from, to)`** Distance between two addresses, from the grid’s own steps

- `grid` a name, or two rules like (x+y/2, y)
- `from` the first address, like (0,1)
- `to` the second address

Example: `gridwalk(Polar, (0,1), (pi/2,2))`

**`bestgrid(curve)`** The grid on which a curve is a straight line

- `curve` a formula in x, or a path like (2cos(t), sin(t))

Example: `bestgrid(x^2)`, `bestgrid((2cos(t), sin(t)))`

**`roughgrid(smooth, [height])`** A grid whose lines are fractal

- `smooth` how smooth the lines are, between 0 and 1
- `height` *(may be left out)* how high the first wave is (0.35)

Example: `roughgrid(0.5)`

**`randomgrid(shake, reach, [gap])`** Paper whose spots are shaken at random

- `shake` how far spots are shaken
- `reach` how far one shake reaches
- `gap` *(may be left out)* how far apart two spots are (1)

Example: `randomgrid(0.3, 1, 2)`

**`foldchance(grid, shake, reach, [x0], [x1], [y0], [y1])`** How likely a shaken grid folds over itself

- `grid` a name, or two rules like (x+y/2, y)
- `shake` how far spots are shaken
- `reach` how far one shake reaches, in steps of the grid
- `x0` *(may be left out)* x from. Left empty, I pick a part that fits (-1)
- `x1` *(may be left out)* x to (1)
- `y0` *(may be left out)* y from (0)
- `y1` *(may be left out)* y to (2)

Example: `foldchance(Polar, 0.3, 1)`

### Grid properties: Folds, trees and hills

**`mergetree(heights)`** Dips that fill and join as water rises

- `heights` a row of heights

Example: `mergetree([3, 1, 4, 0, 2, 1.5, 5])`

### Grid properties: Grids: evenness, waves and other pages

**`axisblur(theta, [width])`** A page where x and y can’t both be exact

- `theta` how much x and y differ when swapped
- `width` *(may be left out)* how well x is known

Example: `axisblur(0.5, 1)`

**`bottleneck(sides, corner)`** How big a border every region has

- `sides` sides of each cell
- `corner` cells at each corner

Or `bottleneck(link, …)`

- `link` *(as many as you like)* links by their two ends

Example: `bottleneck(7, 3)`, `bottleneck([1,2],[2,3],[3,1],[3,4],[4,5],[5,6],[6,4])`

**`wavefit(spacing, [angle])`** Is an aerial’s spacing fine enough?

- `spacing` in wavelengths
- `angle` *(may be left out)* where the beam points, in degrees (0)

Example: `wavefit(0.7, 30)`

**`lacunarity(table)`** How gappy a pattern is

- `table` a table of numbers from 0 up

Example: `lacunarity([[1,0,0,0],[0,0,0,0],[0,0,1,1],[0,0,1,1]])`

**`latinsquare(size)`** A fair plan for a test

- `size` 2 to 15

Example: `latinsquare(5)`

**`evenness(pattern)`** Is a pattern even on a big scale?

- `pattern` square, hex, shaken, apart, random, or your own list of spots

Example: `evenness(shaken)`

**`skewfamily(across, up)`** Straight lines that all miss each other

- `across` how far a line moves in x for each step in z
- `up` how far it moves in y

Example: `skewfamily(-y, x)`

**`codestrength(layout, [size])`** How many mistakes a grid of bits can mend

- `layout` rotated, planar or toric
- `size` *(may be left out)* cells across (3)

Example: `codestrength(rotated, 5)`

**`cellreuse(channels, [loss])`** Phone masts that share channels

- `channels` how many sets of channels
- `loss` *(may be left out)* how fast the signal fades, a power (4)

Example: `cellreuse(7)`

**`weave(over, [under], [shift])`** Cloth from over and under

- `over` threads it goes over
- `under` *(may be left out)* threads it goes under (same)
- `shift` *(may be left out)* how far each row moves along (1)

Example: `weave(2, 2)`

### Grid properties: Grids: maps and sums

**`gridwaves(cells)`** Waves drift on a grid: five layouts

- `cells` how many cells one wave covers, 2 or more

Example: `gridwaves(8)`

**`timestep(spacing, speed, [directions])`** Longest safe time step

- `spacing` between two dots
- `speed` of the wave, or how fast it spreads
- `directions` *(may be left out)* 1, 2 or 3 (2)

Example: `timestep(0.1, 340, 2)`

**`slopeorder(places, [which])`** Weights for a slope, and how exact it is

- `places` the dots you use, in steps
- `which` *(may be left out)* 1 slope, 2 its slope (1)

Example: `slopeorder([-1,0,1], 1)`

**`meshquality(corners, cell, …)`** Is this mesh any good?

- `corners` a list of spots
- `cell` *(as many as you like)* each cell by the numbers of its corners

Example: `meshquality([[0,0],[4,0],[4,2],[0,2],[2,1]], [1,2,5], [2,3,5], [3,4,5], [4,1,5])`

**`wholesteps(lengths, rule, …)`** Whole steps that join up across seams

- `lengths` the lengths you would like
- `rule` *(as many as you like)* a number for each length, so that they add up to 0

Example: `wholesteps([3.4, 2.7, 6.4], [1, 1, -1])`

**`cubecheck(rule)`** Does a rule for cells fit on a cube?

- `rule` an equation with x, y, w, z and a, b

Example: `cubecheck((x-z)(y-w)=a-b)`

**`sweptcells(move, corner, [time])`** Does a moving grid lose any space?

- `move` where the address (x, y) is at time t
- `corner` corner of the cell
- `time` *(may be left out)* how long (0.5)

Example: `sweptcells((x cos(t)-y sin(t), x sin(t)+y cos(t)), (0, 0), 0.5)`, `sweptcells((x(1+t), y(1+t/2)), (0, 0), 0.5)`

**`cellsperlevel(name, [level])`** Cells on the whole Earth, level by level

- `name` HEALPix, S2, H3, ISEA3H, ISEA4H, HTM, webmap or Geohash
- `level` *(may be left out)* how fine (8)

Example: `cellsperlevel(H3, 8)`

**`mapscore(map)`** What a flat map gets wrong, in five numbers

- `map` equirectangular, mercator, gallpeters, sinusoidal, mollweide, hammer, kavrayskiy, winkel, equalearth, lambert, equidistant, stereographic, or your own (x, y)

Example: `mapscore(winkel)`

**`pressurecheck(cells)`** Can pressure hold the flow on this layout? (inf-sup)

- `cells` how many across, 3 to 10

Example: `pressurecheck(8)`

**`texeldensity(dots, share, width)`** How sharp a picture looks on a wall

- `dots` how many dots wide the picture is
- `share` how much of its width the wall uses
- `width` how wide the wall is

Example: `texeldensity(1024, 0.25, 2)`

### Grid properties: Grids: patterns and networks

**`netfacts(link, …)`** Loops, width, cuts and crossings of a network

- `link` *(as many as you like)* links by their two ends

Example: `netfacts([1,2],[2,3],[3,4],[4,1],[1,5],[2,6],[3,7],[4,8],[5,6],[6,7],[7,8],[8,5])`

**`barframe(joints, bars)`** How floppy a frame of bars is

- `joints` a list of spots
- `bars` pairs of joint numbers

Or `barframe(across, [up])`

- `across` joints across, 2 to 10
- `up` *(may be left out)* joints up (same)

Example: `barframe([[0,0],[1,0],[1,1],[0,1]], [[1,2],[2,3],[3,4],[4,1]])`, `barframe(10, 10)`

**`fractaldimension(sizes)`** Size of a shape made of copies of itself

- `sizes` the size of each copy, between 0 and 1

Example: `fractaldimension([1/3, 1/3, 1/3, 1/3])`

**`pagecolumns(width, columns, [gap], [edge])`** Columns for a page layout

- `width` of the page
- `columns` how many, 1 to 48
- `gap` *(may be left out)* between them (0)
- `edge` *(may be left out)* on each side (0)

Example: `pagecolumns(1200, 12, 24, 48)`

**`tiling(name)`** Squares that lean both ways

- `name` cells round a corner, like 4.8.8, or just 3, 4, 5 or 6

Example: `tiling(4.8.8)`, `tiling(3.3.4.3.4)`

**`tilingfacts(name)`** Everything about a regular tiling

- `name` cells round a corner, like 4.8.8

Example: `tilingfacts(4.8.8)`

**`percolate(share, [size], [draw])`** Does a random grid let you through?

- `share` how many cells are open, 0 to 1
- `size` *(may be left out)* cells across, 5 to 80 (40)
- `draw` *(may be left out)* another number gives another try (1)

Example: `percolate(0.6, 40)`

**`gridsteps(moves, [steps])`** How far these moves get you

- `moves` 4, 8, king, knight, bishop, hex, or a list like [[1,0],[0,1]]
- `steps` *(may be left out)* how many, 1 to 12 (4)

Example: `gridsteps(knight, 4)`

**`softcells(spot, [width])`** How much a spot belongs to each cell (fuzzy)

- `spot` where
- `width` *(may be left out)* how wide the soft edge is, in steps (0.5)

Example: `softcells((0.9, 0.3), 0.5)`

### Grid properties: Grids: spreading points, light and power

**`arraystrength(runs)`** Is this plan of tests fair from every side?

- `runs` one row for each test

Example: `arraystrength([[0,0,0],[0,1,1],[1,0,1],[1,1,0]])`

**`powerflow(in, line, …)`** What each power line carries, and if one breaks

- `in` power going in at each place, minus for used
- `line` *(as many as you like)* [from, to, how much it resists]

Example: `powerflow([1, -0.4, -0.6], [1,2,0.1], [2,3,0.2], [1,3,0.2])`

**`discrepancy(spots, [count])`** How evenly do these spots fill a square?

- `spots` halton, hammersley, grid, random, golden, or a list of spots from 0 to 1
- `count` *(may be left out)* how many (100)

Example: `discrepancy(halton, 100)`

**`rodgap([radius], [inside], [outside], [grid])`** Colours of light a grid of rods keeps out

- `radius` *(may be left out)* of a rod, in steps, up to 0.5 (0.2)
- `inside` *(may be left out)* ε of the rod (8.9)
- `outside` *(may be left out)* ε round it (1)
- `grid` *(may be left out)* square or triangle (square)

Example: `rodgap(0.2, 8.9, 1, square)`

**`latticescore(spots, [steps])`** How good evenly stepped spots are for averages

- `spots` how many, 2 to 5000
- `steps` *(may be left out)* the steps, like [1,21] (the best ones up to 600 spots)

Example: `latticescore(34, [1,21])`

**`insecteye(lens, radius, [colour])`** How well an eye of many lenses sees

- `lens` width of one lens, in µm
- `radius` of the eye, in mm
- `colour` *(may be left out)* wavelength, in µm (0.5)

Example: `insecteye(25, 1.5, 0.5)`

### Grid properties: Grids: webs, rulers and lines

**`webfacts(family, …)`** Do three sets of lines fit together?

- `family` *(as many as you like)* a formula that stays the same along each line. A spot at the end says where to look

Example: `webfacts(x, y, x/y, (1-y)/(1-x), x(1-y)/(y(1-x)))`, `webfacts(x, y, x+y+x y/4, (1,1))`

**`surfacenet(surface, spot)`** What kind of net this is on a surface

- `surface` three formulas in two letters
- `spot` where

Example: `surfacenet((x, y, x^2-y^2), (0.3, 0.2))`

**`leafkinds(slope)`** Do lines on a doughnut close up?

- `slope` a number, or a formula in y that repeats every 1

Example: `leafkinds(sqrt(2))`, `leafkinds(0.3sin(2pi y))`

**`gridclass(table)`** Can this grid be moved back to the plain one?

- `table` where one step along x and one along y end up

Example: `gridclass([[2,1],[1,1]])`

**`moire(spacing, turn, [spacing2])`** Two grids on top of each other

- `spacing` of the first grid
- `turn` of the second, in degrees
- `spacing2` *(may be left out)* of the second (same)

Example: `moire(0.4, 8)`

**`crosspoints(points, [arms])`** Lines that cut a grid into patches

- `points` rows of [x, y, index]
- `arms` *(may be left out)* how many a cross has (4)

Example: `crosspoints([[-2,0,1/4],[2,0,-1/4]], 4)`

**`turnmatch(grid, [sigma])`** Turns where a copy of the grid lands on itself (Σ)

- `grid` square, hex or cubic
- `sigma` *(may be left out)* which match to draw, like 5. For cubic, the axis [h, k, l]

Example: `turnmatch(square, 5)`, `turnmatch(cubic, [1,1,1])`

**`vanishing(a, b, c, d)`** Vanishing points and horizon of a tile in a picture

- `a` first corner of a tile in a picture
- `b` second
- `c` third
- `d` fourth

Example: `vanishing((0,0), (4,0), (3,2), (1,1.5))`

### Grid properties: Groups and symmetry

**`penrose([steps])`** A tiling that never repeats

- `steps` *(may be left out)* how many times to cut the tiles

Example: `penrose(5)`

**`wallpaper(name)`** One of the 17 patterns

- `name` p1, p2, pm, pg, cm, pmm, pmg, pgg, cmm, p4, p3, p4m, p4g, p3m1, p31m, p6 or p6m

Example: `wallpaper(p4g)`

### Grid properties: Holes, flows and nets

**`meshholes(face, …)`** Loops, rooms and twists of a mesh

- `face` *(as many as you like)* each face by its corners, in order

Example: `meshholes([1,2,3],[1,3,4],[1,4,2],[2,4,3])`

**`lamenet(rules, spot)`** What kind of net a 3D grid is

- `rules` where (u, v, w) goes, three formulas
- `spot` which address

Example: `lamenet((u cos(v), u sin(v), w), (2,1,0))`

**`quadnet(a, b, c, d)`** Circle, square or kite cell?

- `a` first corner
- `b` second
- `c` third
- `d` fourth

Example: `quadnet((0,0), (2,0), (2,1), (0,1))`

**`persistence(spots)`** Which loops in some spots are real

- `spots` 2 to 36 spots

Example: `persistence([[2,0],[1.7,1],[1,1.8],[0,2],[-1.1,1.7],[-1.8,1],[-2,0],[-1.7,-1.1],[-1,-1.7],[0,-2],[0.9,-1.8],[1.8,-0.9]])`

**`meshedit(change, face, …)`** Collapse, split, flip, fuse, spike, open

- `change` collapse, split, flip, fuse, spike or open, with the corners
- `face` *(as many as you like)* each face by its corners

Example: `meshedit(collapse(1,2), [1,2,3],[1,3,4],[1,4,2],[2,4,3])`

### Grid properties: Knots and lattices

**`lattice(a, b, [c])`** A lattice from two arrows

- `a` first arrow
- `b` second arrow
- `c` *(may be left out)* third arrow

Or `lattice(name)`

- `name` square, hexagonal, cubic, bcc, fcc, D4, E8 or Leech

Example: `lattice((2,0),(1,2))`, `lattice(E8)`, `lattice(fcc)`

### Grid properties: Light, spins, scanners and machines

**`bethe(ring, numbers)`** A ring of spins, solved exactly (Bethe rapidities)

- `ring` how many spins
- `numbers` one for each flipped spin

Example: `bethe(6, [-1, 0, 1])`

**`talbot(spacing, wavelength)`** Where light copies a grating (Talbot)

- `spacing` between the lines
- `wavelength` in the same unit

Example: `talbot(10, 0.5)`

### Grid properties: Map grids of single countries

**`nationalgrid(grid, [lat], [lon])`** Old Survey of India zones, and 20 more grids

- `grid` the name, like Swiss LV95. On its own it shows the grid
- `lat` *(may be left out)* latitude
- `lon` *(may be left out)* longitude

Example: `nationalgrid(India zone IIa, 28.6139, 77.209)`, `nationalgrid(France)`

**`fromnationalgrid(grid, east, north)`** From a country’s grid back to latitude and longitude

- `grid` the name
- `east` metres east
- `north` metres north

Example: `fromnationalgrid(Swiss LV95, 2600000, 1200000)`

**`mapgrid(proj, lat, lon)`** Any grid by its EPSG or PROJ line

- `proj` a PROJ line from the EPSG list
- `lat` latitude
- `lon` longitude

Example: `mapgrid(proj=tmerc lat_0=0 lon_0=9 k=1 x_0=3500000 ellps=bessel, 52, 9.5)`

### Grid properties: Materials, chains and flames

**`gridstretch(table)`** The cells a mesh metric asks for

- `table` a 2 by 2 table, the same across its diagonal

Example: `gridstretch([[4, 1], [1, 2]])`

### Grid properties: Meshes and cut cells

**`facelist(face, …)`** Is this mesh closed? Handles, rims, sides

- `face` *(as many as you like)* each face by its corners, in order

Example: `facelist([1,2,3],[1,3,4],[1,4,2],[2,4,3])`

**`dualcell(a, b, c)`** Weights that link a mesh to its crossing mesh

- `a` first corner
- `b` second
- `c` third

Example: `dualcell((0,0), (4,0), (1,3))`

**`edgeflip(a, b, c, d)`** Swap this edge for the other diagonal?

- `a` one end of the edge
- `b` its other end
- `c` the corner on one side
- `d` the corner on the other side

Example: `edgeflip((0,0), (4,0), (2,0.8), (2,-0.8))`

**`cutcell(shape, middle, side)`** How much of a cell is inside a shape

- `shape` a formula that is below 0 inside
- `middle` of the cell
- `side` of the cell

Example: `cutcell(x^2+y^2-4, (1.5,1.5), 1)`

**`regrid(averages, count)`** Move averages to other cells, losing nothing

- `averages` one for each old cell
- `count` how many new cells

Example: `regrid([1, 3, 2, 5], 6)`

**`multigrid(cells)`** Why many grids beat one

- `cells` 8, 16, 32 and so on up to 512

Example: `multigrid(64)`

**`circlepacking(triangle, …)`** One touching circle for each corner

- `triangle` *(as many as you like)* each triangle by its corners

Example: `circlepacking([1,2,3],[1,3,4],[1,4,5],[1,5,6],[1,6,2])`

**`subdivide(solid, [how], [rounds])`** Smooth a solid by cutting its faces (draws in 3D)

- `solid` cube, tetrahedron or octahedron
- `how` *(may be left out)* catmull, loop, butterfly, root3 or doosabin (catmull)
- `rounds` *(may be left out)* 0 to 4 (2)

Example: `subdivide(cube, catmull, 2)`

### Grid properties: Mirrors and endless tilings

**`mirrorgrid(name, [kind])`** Pages cut up by mirrors (A2, B2, G2 … E8)

- `name` A2, B2, G2, or a bigger one up to E8
- `kind` *(may be left out)* affine, finite and more (affine)

Example: `mirrorgrid(G2, affine)`

**`hypertiling(sides, corner)`** Seven-sided tiles, three at a corner

- `sides` sides of each tile, inf works
- `corner` how many meet at a corner, inf works

Example: `hypertiling(7, 3)`, `hypertiling(3, inf)`

**`mirrorhoneycomb(p, q, r, [more, …])`** Space filled with solids, any name (3D)

- `p` sides of a face
- `q` faces at a corner of a solid
- `r` solids round an edge
- `more` *(may be left out)* *(as many as you like)* further numbers

Example: `mirrorhoneycomb(4, 3, 5)`

**`horogrid([spacing], [kind])`** Grid of horocycles, or even distances

- `spacing` *(may be left out)* between lines (0.5)
- `kind` *(may be left out)* 1 horocycles, 2 even distances (1)

Example: `horogrid(0.5)`

**`socolar([sizes])`** The one tile that never repeats

- `sizes` *(may be left out)* how many sizes of triangle, 1 to 5 (4)

Example: `socolar(4)`

**`timetriangles(moments, triangles, [draw])`** Random space and time from triangles

- `moments` how many slices of time
- `triangles` in each strip
- `draw` *(may be left out)* another number gives another one (1)

Example: `timetriangles(8, 14)`

### Grid properties: Mixes, data and choices

**`spectrallayout(links)`** Place the dots of a network

- `links` pairs of dots

Example: `spectrallayout([[1,2],[2,3],[3,4],[4,1],[1,5]])`

### Grid properties: Moving piles and sharing out

**`powerdiagram(spots, [weights])`** Cells where some spots count more

- `spots` a list
- `weights` *(may be left out)* one for each (0)

Example: `powerdiagram([[0,0],[3,0],[1,3]], [0,2,0])`

**`fairshare(spots, [shares])`** Cells of exactly the size you ask for

- `spots` a list
- `shares` *(may be left out)* how much each should get (equal)

Example: `fairshare([[0,0],[3,0],[1,3],[3,3]], [1,1,2,1])`

**`evencells(spots, [rounds])`** Spots that spread out evenly

- `spots` how many, or a list
- `rounds` *(may be left out)* how often to even them out (30)

Example: `evencells(30, 40)`

**`bluenoise(gap, [draw])`** Scattered dots, never crowded

- `gap` smallest gap, 0.2 to 4
- `draw` *(may be left out)* another number gives another one (1)

Example: `bluenoise(0.6)`

**`farthestpoints(count)`** Always the furthest spot next

- `count` how many, 2 to 200

Example: `farthestpoints(25)`

### Grid properties: Patterns, crystals and exact numbers

**`honeycomb(upright, slanted, angle)`** Ribs that make it fatter when pulled

- `upright` length of the upright rib
- `slanted` length of the slanted one
- `angle` how far it leans up, in degrees

Example: `honeycomb(1, 1, -20)`

**`rotatingsquares(side, angle)`** Hinged squares

- `side` of a square
- `angle` gap between two squares, 0 to 90°

Example: `rotatingsquares(1, 30)`

**`bandgap(m1, m2, spring)`** Pitches a chain won’t carry

- `m1` first mass
- `m2` second mass
- `spring` stiffness

Example: `bandgap(1, 2, 100)`

**`barcount(joints, bars, dimensions)`** Enough bars to be stiff?

- `joints` how many
- `bars` how many
- `dimensions` 2 or 3

Example: `barcount(8, 13, 2)`

**`foldtiling(fold, [lines], [shift])`** A pattern with 5 to 14-fold order that never repeats

- `fold` 5 to 14
- `lines` *(may be left out)* lines each way (3)
- `shift` *(may be left out)* slide them (0)

Example: `foldtiling(8, 3)`

**`pinwheel([steps])`** Triangles pointing every way

- `steps` *(may be left out)* 0 to 5 (3)

Example: `pinwheel(3)`

**`rauzy([points])`** A fractal that tiles the page

- `points` *(may be left out)* 10 to 3000 (1500)

Example: `rauzy(1500)`

**`cutproject([slope], [width], [shift])`** A strip of square paper dropped onto a line

- `slope` *(may be left out)* of the line (0.618)
- `width` *(may be left out)* of the strip (1)
- `shift` *(may be left out)* slide the strip (0)

Example: `cutproject((sqrt(5)-1)/2, 1, 0)`

### Grid properties: Places, roads and time

**`lagdistance(across, up, direction, times)`** Distance when one direction counts more

- `across` step across
- `up` step up
- `direction` where things stay alike longest, in degrees
- `times` how many times longer

Example: `lagdistance(3, 4, 30, 2)`

### Grid properties: Planes, states and shapes

**`chern(field)`** Chern number of two bands

- `field` three formulas in x and y, repeating every 2π

Example: `chern((sin(x), sin(y), 1+cos(x)+cos(y)))`

**`su2loop(a, b)`** Go round a square in an SU(2) field

- `a` first field [x, y, z]
- `b` second field

Example: `su2loop([1,0,0],[0,1,0])`

**`meshflux(field, a, b)`** Flow out of a box, two ways

- `field` three formulas in x, y and z
- `a` one corner of the box
- `b` the opposite corner

Example: `meshflux((x^2, y, z), (0,0,0), (1,2,3))`

**`nijenhuis(table)`** Nijenhuis torsion of a table

- `table` formulas in x, y and z

Example: `nijenhuis([[x,0],[0,y]])`

**`haantjes(table)`** Can a table’s directions make a grid?

- `table` formulas in x, y and z

Example: `haantjes([[y,0,0],[0,z,0],[0,0,x]])`

**`mds(distances)`** Map from a table of distances (MDS)

- `distances` a square table

Example: `mds([[0,3,4],[3,0,5],[4,5,0]])`

**`tsne(table, [neighbours])`** Squeeze rows into a flat picture (t-SNE)

- `table` one row for each thing
- `neighbours` *(may be left out)* how many to look at

Example: `tsne([[0,0,0],[0,1,0],[1,0,0],[9,9,9],[9,8,9],[8,9,9]],2)`

### Grid properties: Planets and orbits

**`clime(hours)`** Latitude from the longest day

- `hours` length of the longest day, 12 to 24

Example: `clime(16)`

### Grid properties: Points: land, maps and pictures

**`peaks(f)`** Prominence and isolation of every peak

- `f` a height in x and y, or a table

Example: `peaks([[1,2,1,1,1],[2,9,3,2,1],[1,3,4,7,2],[1,1,2,2,1]])`, `peaks(e^(-(x-2)^2-y^2)+0.7e^(-(x+2)^2-y^2))`

**`hotspots(table)`** Hot and cold spots on a map

- `table` 9 to 900 numbers

Example: `hotspots([[1,1,2,1],[1,8,9,2],[2,9,7,1],[1,1,2,1]])`

### Grid properties: Points: order, data and networks

**`linkcolours(link, …)`** Fewest colours so linked dots differ

- `link` *(as many as you like)* links by their two ends

Example: `linkcolours([1,2],[2,3],[3,1],[3,4],[4,5],[5,1])`

**`spotset(spots)`** Three on a line, four on a circle, outline layers

- `spots` 3 to 60 spots

Example: `spotset([[0,0],[2,0],[2,2],[0,2],[1,1]])`

**`layouttrust(data, layout, neighbours)`** Did a flat layout keep friends together?

- `data` one row for each thing
- `layout` its spot on the page
- `neighbours` how many to look at

Example: `layouttrust([[0,0,0],[1,0,0],[0,1,0],[5,5,5],[6,5,5]], [[0,0],[1,0],[0,1],[5,5],[6,5]], 2)`

### Grid properties: Robots, planes and pushes

**`texture(grains, [blur], [ask])`** Which way the crystals in a metal point (texture, ODF)

- `grains` three Bunge angles each
- `blur` *(may be left out)* 2 to 60 degrees (10)
- `ask` *(may be left out)* the direction to ask about ([0,0,0])

Example: `texture([[0,0,0],[90,0,0],[35,45,0]], 15, [0,0,0])`

### Grid properties: Seams, joins and rounding

**`seamcheck(left, right, address, [address2])`** Do two grids match along a seam?

- `left` rule of the first grid (X, Y)
- `right` rule of the second
- `address` a spot on the seam
- `address2` *(may be left out)* its address on the second (same)

Example: `seamcheck((x, y), (2x, y), (0, 1))`

### Grid properties: Signals and control

**`phaseportrait(u, v, [reach])`** Where every start ends up

- `u` x′ in x and y
- `v` y′
- `reach` *(may be left out)* how far to draw (5)

Example: `phaseportrait(y, -sin(x)-0.2y)`

### Grid properties: 3D: Solids

**`hopfrings([rings], [p], [q])`** Rings that are all linked

- `rings` *(may be left out)* 2 to 24 (8)
- `p` *(may be left out)* turns one way (1)
- `q` *(may be left out)* turns the other way (1)

Example: `hopfrings(8)`, `hopfrings(4, 2, 3)`

### Grid properties: Sound, speech and signals

**`scalespace(list, blur)`** Blur a list, and see what lasts

- `list` numbers
- `blur` how much

Example: `scalespace([0,0,5,0,0,3,3,0], 1)`

### Grid properties: Steps that repeat, and orbits

**`rotationnumber(map, [start])`** How far round each step goes

- `map` a formula in x, one turn is 1
- `start` *(may be left out)* where (0)

Example: `rotationnumber(x+0.3+0.1sin(2pi x), 0)`

**`lagrangepoints(share)`** Five places that keep up with two bodies

- `share` the lighter one's share of the whole mass, up to 0.5

Example: `lagrangepoints(0.0121505)`

### Grid properties: Surfaces, loops and families of lines

**`linking(a, b)`** Linking number of two loops

- `a` a closed path in t
- `b` another

Example: `linking((cos(t), sin(t), 0), (1+cos(t), 0, sin(t)))`

**`godbillonvey(P, Q, R)`** Do planes join into surfaces? Godbillon–Vey

- `P` first part, in x, y and z
- `Q` second
- `R` third

Example: `godbillonvey(-y, x, 1+x^2+y^2)`

### Grid properties: Turning, robots and cameras

**`geotransform(numbers, pixel)`** Satellite picture: pixel to map

- `numbers` left edge, pixel width, slant, top edge, slant, pixel height
- `pixel` [column, row]

Example: `geotransform([500000,10,0,4600000,0,-10],[120,45])`

**`topixel(numbers, place)`** From the map back to a pixel

- `numbers` left edge, pixel width, slant, top edge, slant, pixel height
- `place` [x, y] on the map

Example: `topixel([500000,10,0,4600000,0,-10],[501200,4599550])`

### Grid properties: Waves, links and causes

**`jumpwave(left, right)`** Does a step stay sharp or fan out?

- `left` height on the left
- `right` height on the right

Example: `jumpwave(2, 0)`

**`timeslab(speed, cell, step)`** Is this time step safe?

- `speed` of the wave
- `cell` size of a cell
- `step` in time

Example: `timeslab(340, 0.5, 0.001)`

**`plaquettes(sideways, up)`** Field in each square from turns on its links

- `sideways` turns on the links that go across, in degrees
- `up` turns on the links that go up

Example: `plaquettes([[0,0],[90,90]], [[0,0,0]])`

**`graphwaves(wire, …)`** Notes of a net of wires

- `wire` *(as many as you like)* [from, to, length], and a turn in degrees if you like. End with 0 to hold loose ends

Example: `graphwaves([1,2,1], [2,3,1], [2,4,1.5])`

**`indicatrix(cost)`** A ruler that depends on direction

- `cost` of one step (x, y)

Example: `indicatrix(sqrt(x^2+y^2)+0.4x)`

**`tetraedges(edges)`** Angles and missing angle from edge lengths alone

- `edges` six lengths: 1–2, 1–3, 1–4, 2–3, 2–4, 3–4

Example: `tetraedges([1,1,1,1,1,1])`

**`sprinkle(events, [draw])`** Random events in a diamond of space-time

- `events` 3 to 150
- `draw` *(may be left out)* another number gives another one (1)

Example: `sprinkle(40)`

**`velocityset(name, [density], [speed])`** Ways to go in a lattice Boltzmann flow

- `name` D1Q3, D2Q5, D2Q9, D3Q7, D3Q15, D3Q19 or D3Q27
- `density` *(may be left out)* how much stuff (1)
- `speed` *(may be left out)* which way it flows (0)

Example: `velocityset(D2Q9, 1, (0.1,0))`

### Grid properties: Weights, data and choices

**`isomap(table, neighbours)`** Isomap: unroll data

- `table` one row for each thing
- `neighbours` how many to look at

Example: `isomap([[0,0],[1,1],[2,1.2],[3,0.8],[3.4,0],[3,-1]], 2)`

**`umap(table, neighbours)`** UMAP: data on a flat page

- `table` one row for each thing
- `neighbours` how many to look at

Example: `umap([[0,0,0],[0,1,0],[1,0,0],[9,9,9],[9,8,9],[8,9,9]], 2)`

### Grid properties: Wells, surveys and earthquakes

**`wavemodes(depth, speed, pitch)`** Sound trapped in shallow water (normal modes)

- `depth` in m
- `speed` of sound, in m/s
- `pitch` in Hz

Example: `wavemodes(100, 1500, 50)`

**`affinefit(from, to, ask)`** Fit one grid onto another: photo marks, voxels, seismic lines

- `from` places
- `to` where each should land
- `ask` another place

Example: `affinefit([[0,0],[1,0],[0,1]], [[10,20],[12,20],[10,23]], (2,2))`

**`omegak(frequency, waves)`** Frequency and wavenumber of a wave (ω–k)

- `frequency` in Hz
- `waves` in each metre

Example: `omegak(25, 0.01)`

**`offsetangle(half, depth, [speed])`** Offset to angle and time in seismic gathers

- `half` half the distance from shot to microphone
- `depth` of the layer
- `speed` *(may be left out)* of the wave

Example: `offsetangle(500, 1000, 2000)`

### Grid properties: Where things end up

**`saddleroads(u, v, [reach])`** Where the roads from each pass lead

- `u` x′ in x and y
- `v` y′
- `reach` *(may be left out)* how far to look (6)

Example: `saddleroads(y, x-x^3)`

## Page properties

What the paper itself is. Choose a page and read its facts under **Properties**, **The page**. Add any of these there, or type it.

### Page properties: Distance, edges and seams

**`joineddistance(kind, width, height, a, b)`** Distance when the edges are joined (tube, doughnut, Klein bottle)

- `kind` 1 tube, 2 Möbius strip, 3 doughnut, 4 Klein bottle, 5 projective plane
- `width` of the sheet
- `height` of the sheet
- `a` first spot
- `b` second spot

Example: `joineddistance(1, 10, 6, (1,0), (9,0))`

### Page properties: Folds, trees and hills

**`foldcorner(angles, [open])`** Does this paper corner fold flat?

- `angles` between the creases, in degrees
- `open` *(may be left out)* how far one crease is folded, in degrees

Example: `foldcorner([60, 90, 120, 90], 60)`

### Page properties: Grids: evenness, waves and other pages

**`finiteplane(prime, [slope])`** A page with only so many spots

- `prime` how many numbers there are
- `slope` *(may be left out)* slope of the line to draw (1)

Example: `finiteplane(7, 2)`

### Page properties: Grids: webs, rulers and lines

**`pagekind(page)`** What the page’s shape forces on a grid

- `page` plane, ball, torus, tube, mobius, klein, projective, or a number of handles

Example: `pagekind(torus)`

### Page properties: Holes, flows and nets

**`sheets(curve)`** How answers swap when x walks round

- `curve` a polynomial in x and y, set to 0

Example: `sheets(y^3 - 3y - x)`

### Page properties: Seams, joins and rounding

**`conecap(angle, area)`** Round off a cone’s tip

- `angle` round the tip, in degrees
- `area` of the cap

Example: `conecap(270, 0.5)`

### Page properties: The page

**`pagefacts(page, [edges], [ends], [cones])`** What a page is: handles, sides, edges, loops, and what they force

- `page` plane, sphere, torus, tube, klein, projective, mobius, disc, ring, pants, cone, hyperbolic, a number of handles, or minus a number of one-sided patches
- `edges` *(may be left out)* how many (as it is)
- `ends` *(may be left out)* ways to run off for ever (as it is)
- `cones` *(may be left out)* a list of cone points, like [2,3,7]

Example: `pagefacts(torus)`, `pagefacts(sphere, 0, 0, [2,3,7])`

**`gluingword(sides)`** Glue the sides of a shape and see what page it makes

- `sides` the sides in order, like abAB. A big letter is that side the other way

Example: `gluingword(abAB)`

**`toruspage(width, height, [slide])`** A doughnut from a flat sheet, and its shape number τ

- `width` of the sheet
- `height` of the sheet
- `slide` *(may be left out)* how far the top slides along (0)

Example: `toruspage(4, 3, 1)`

**`conepage(angle)`** A page with a wedge cut out

- `angle` round the tip, in degrees

Example: `conepage(270)`

**`pagecircle(curvature, [radius])`** A circle on a ball or a saddle page

- `curvature` above 0 a ball, below 0 a saddle
- `radius` *(may be left out)* of the circle (1)

Example: `pagecircle(1, 1)`

**`screenfacts(across, up, diagonal, [eyes], [curve])`** Your screen as a page

- `across` dots across
- `up` dots up
- `diagonal` in inches
- `eyes` *(may be left out)* how far away, in cm (60)
- `curve` *(may be left out)* radius of a curved screen, in mm (flat)

Example: `screenfacts(1920, 1080, 15.6, 60)`

**`thicksheet(thickness, folds, [strip])`** Folding real paper, which is thick

- `thickness` of the sheet
- `folds` how many times
- `strip` *(may be left out)* length of the strip

Example: `thicksheet(0.1, 7)`

**`fractalpage(copies, smaller)`** A page made of smaller copies of itself

- `copies` how many copies it is made of
- `smaller` how many times smaller each is

Example: `fractalpage(8, 3)`

## Ruler properties

What distance means on the page. Choose a ruler and read its facts under **Properties**, **The ruler**. Add any of these there, or type it.

### Ruler properties: Distance, edges and seams

**`distances(a, b, [power])`** One gap by many rulers: straight, city blocks, biggest step, any power, light cone

- `a` first spot
- `b` second spot
- `power` *(may be left out)* any power, 1 or more

Example: `distances((0,0), (3,4), 3)`

### Ruler properties: Grids: distance, bend and best fit

**`breakdistance(from, to, slide, [direction], [where])`** Distance across a break, with some or all of the gap

- `from` one spot
- `to` the other
- `slide` how far one side slid
- `direction` *(may be left out)* which way the break runs, in degrees. 0 is up (0)
- `where` *(may be left out)* how far the break is from the middle (0)

Example: `breakdistance((-1,0), (2,1), 1.5, 0, 0.5)`

### Ruler properties: Grids: evenness, waves and other pages

**`ultrametric(prime, numbers)`** Distance like a family tree

- `prime` a prime
- `numbers` whole numbers

Or `ultrametric(table)`

- `table` your own table of distances

Example: `ultrametric(5, [1, 6, 26, 3])`

### Ruler properties: Grids: webs, rulers and lines

**`rulerfacts(E, F, G, [spot])`** What page a ruler belongs to, and how it can slide

- `E` in front of dx²
- `F` half of what is in front of dx dy
- `G` in front of dy²
- `spot` *(may be left out)* where

Example: `rulerfacts(1, 0, x^2, (1, 0))`

### Ruler properties: Holes, flows and nets

**`cutlocus(surface, start)`** Where straight stops being shortest (3D)

- `surface` three formulas in u and v
- `start` where to start from

Example: `cutlocus((cos(u)(3+cos(v)), sin(u)(3+cos(v)), sin(v)), (0,0))`

### Ruler properties: Steps, laps and honest axes

**`onewaydistance(from, to, up, down)`** Going back costs more

- `from` where you start
- `to` where you go
- `up` cost of 1 forward
- `down` cost of 1 back

Example: `onewaydistance(0, 3, 1, 2)`

### Ruler properties: The ruler

**`rulercheck(rule, [spot])`** What a ruler makes of the page: its circle, its π, its areas

- `rule` line, city, step, hexagon, wind, a power, or a rule in u and v, with x and y for the place
- `spot` *(may be left out)* where ((0, 0))

Example: `rulercheck(city)`

**`rulersign(E, F, G)`** A ruler with a minus sign, as for space and time

- `E` in front of dx²
- `F` half of what is in front of dx dy
- `G` in front of dy²

Example: `rulersign(1, 0, -1)`

**`distancetable(table)`** Is this table of distances a proper ruler?

- `table` one row for each spot, inf for out of reach

Example: `distancetable([[0,3,4],[3,0,5],[4,5,0]])`

**`newruler(rule)`** A new ruler from an old one

- `rule` the new length, from the old one d

Example: `newruler(d/(1+d))`

**`measuringstep(curve, [a], [b])`** A length that depends on the ruler (coastline effect)

- `curve` a graph, an equation or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `measuringstep((t, sin(t)+sin(3t)/2+sin(9t)/4+sin(27t)/8+sin(81t)/16), 0, 6)`

**`datadistance(kind, first, second, [data])`** Distances for words and data

- `kind` mahalanobis, cosine, jaccard, hamming, edit or hyperbolic
- `first` a list, or a word
- `second` another
- `data` *(may be left out)* for mahalanobis: rows of data

Example: `datadistance(edit, kitten, sitting)`, `datadistance(mahalanobis, [1,1], [0,0], [[0,0],[1,1],[2,1],[1,3]])`

**`densitydistance(spots, [from], [to], [power])`** The way that keeps to crowded places

- `spots` a list of spots
- `from` *(may be left out)* which one (1)
- `to` *(may be left out)* which one (the last)
- `power` *(may be left out)* of each hop (2)

Example: `densitydistance([[0,0],[1,0.8],[2,1],[3,0.8],[4,0]], 1, 5, 3)`

**`warpedruler(rule, [at])`** A page from a rule for going round

- `rule` how much going round is stretched, at distance r
- `at` *(may be left out)* where to look (1)

Example: `warpedruler(sin(r))`

**`arrowcarry(turn, [grow], [path])`** Your own rule for carrying arrows: twist and drift

- `turn` how much an arrow turns for a step across and up
- `grow` *(may be left out)* how much it grows ((0, 0))
- `path` *(may be left out)* a path in t (a circle)

Example: `arrowcarry((0, 0.2x), (0.1, 0), (cos(t), sin(t)))`

**`roundabout(across, along, up)`** When you may not go straight up

- `across` how far across
- `along` how far along
- `up` how far up

Example: `roundabout(0, 0, 1)`

**`scaleeffect(times)`** What changes when every length is doubled

- `times` what each length is multiplied by

Example: `scaleeffect(2)`

## Time properties

How the bend plays is set under **Properties**, **Time**: length, speed on the way, stops, repeats, direction, ghosts, blur, clock and calm mode. Add any of these there, or type it.

### Time properties: Axes and their numbers

**`clockadd(a, b, size)`** Add and multiply on a clock

- `a` a whole number
- `b` another one
- `size` how many dots the clock has

Example: `clockadd(5, 4, 7)`

**`calendars(date)`** One day in 15 calendars

- `date` a day, like 2026-12-25

Example: `calendars(2026-12-25)`

### Time properties: Steps, laps and honest axes

**`clocktwice(time, place)`** A time that happened twice, or never

- `time` like 2016-11-06 01:30
- `place` like America/New_York

Example: `clocktwice(2016-11-06 01:30, America/New_York)`

### Time properties: The sky

**`siderealtime(date, hour, [lon])`** Sidereal time

- `date` a day
- `hour` UTC
- `lon` *(may be left out)* your longitude (0)

Example: `siderealtime(2027-01-01, 21.5, -0.13)`

### Time properties: Time

**`morphfacts(grid, [share], [spot])`** Half way from flat to bent, three ways

- `grid` two rules, like (x+y/2, y)
- `share` *(may be left out)* how far along, 0 to 1 (0.5)
- `spot` *(may be left out)* where ((0, 0))

Example: `morphfacts((x+y/2, y*sqrt(3)/2), 0.5)`

**`labeltwist(equation, [middle], [radius])`** Do the labels come back after a loop?

- `equation` in x and c, like x^2 = c
- `middle` *(may be left out)* of the circle that c runs round (0)
- `radius` *(may be left out)* of that circle (1)

Example: `labeltwist(x^2-c)`

**`easingfacts(rule, [amount])`** How a run speeds up and slows down

- `rule` in t from 0 to 1, or a name: linear, smooth, in, out, settle, spring, steps, bounce
- `amount` *(may be left out)* jumps, damping or time constant, for a name

Example: `easingfacts(3t^2-2t^3)`, `easingfacts(spring, 0.3)`

**`wagonwheel(spokes, turns, [frames])`** Why wheels seem to turn backwards on film

- `spokes` how many
- `turns` each second
- `frames` *(may be left out)* each second (60)

Example: `wagonwheel(8, 2.9, 24)`

**`flickerfuse(brightness, [slope], [start])`** When flicker looks steady

- `brightness` in cd/m²
- `slope` *(may be left out)* more a second for 10 times brighter (12.5)
- `start` *(may be left out)* at brightness 1 (37)

Example: `flickerfuse(100)`

**`intervalfit(first, second, [now])`** How two spans of time sit (13 ways)

- `first` its start and end, like [1, 3]
- `second` its start and end
- `now` *(may be left out)* the time now

Example: `intervalfit([1, 3], [2, 5], 4)`

**`eventorder(pair, …)`** Order without a clock (Lamport)

- `pair` *(as many as you like)* what comes before what, like ab for “a before b”

Example: `eventorder(ab, bc, ad, de)`

**`timelogic(first, [second])`** Next, always, some day, until

- `first` a list of 1 (true) and 0 (false)
- `second` *(may be left out)* another list, for “until”

Example: `timelogic([1,1,0,1], [0,0,1,0])`

**`clockdrift(drift, [shift], [shake], [days], [limit])`** A clock that runs a little wrong

- `drift` parts per million
- `shift` *(may be left out)* in seconds (0)
- `shake` *(may be left out)* of each tick, in ms (0)
- `days` *(may be left out)* how long (1)
- `limit` *(may be left out)* how far off is allowed, in seconds (1)

Example: `clockdrift(20, 0.5, 2, 30)`

**`timescales(day, [hour])`** Atomic, GPS and Unix time, and leap seconds

- `day` like 2026-12-26
- `hour` *(may be left out)* in UTC (0)

Example: `timescales(2026-12-26)`

**`timeunits(seconds)`** Seconds in other units

- `seconds` how many

Example: `timeunits(1000000)`

**`movingview(speed, [t1], [x1], [t2], [x2])`** Same time for you, not for someone moving

- `speed` share of the speed of light
- `t1` *(may be left out)* time of the first (0)
- `x1` *(may be left out)* its place (0)
- `t2` *(may be left out)* time of the second (0)
- `x2` *(may be left out)* its place (1)

Example: `movingview(0.6, 0, 0, 0, 1)`

**`pitchshift(rate, speed, [wave])`** Ticks from something that moves (Doppler)

- `rate` ticks or waves each second
- `speed` of what moves
- `wave` *(may be left out)* speed of the wave (343)

Example: `pitchshift(440, 30)`

**`lawfacts(rule, [start], [chance])`** What a law of change does: rest, swing, chaos

- `rule` in x, v and t, like −x − 0.4v
- `start` *(may be left out)* where x begins (1)
- `chance` *(may be left out)* how strongly it is shaken (0)

Example: `lawfacts(-x-0.4v, 2)`, `lawfacts(-x, 2, 0.3)`

**`delaylaw(rate, delay)`** A law that knows things late

- `rate` how strongly it corrects itself
- `delay` how late it knows

Example: `delaylaw(1, 1.2)`

**`predictlimit(growth, error, [allowed])`** How long chaos can be foretold

- `growth` Lyapunov exponent
- `error` at the start
- `allowed` *(may be left out)* the biggest error you accept (1)

Example: `predictlimit(0.9, 0.000001, 1)`

**`seriesfacts(list, [season])`** Trend, season and memory of a list

- `list` numbers at equal steps of time
- `season` *(may be left out)* steps in one season (found by itself)

Example: `seriesfacts([3,5,8,6,4,6,9,7,5,7,10,8,6,8,11,9])`

**`spiraltime(list, [turn])`** Time wound into a spiral

- `list` numbers at equal steps of time
- `turn` *(may be left out)* steps in one turn (12)

Example: `spiraltime([1,2,3,2,1,2,3,2,1,2,3,2], 4)`

## 3D space properties

How you look into 3D is set under **Properties**, **3D space**: where you look from, the box, cuts, light, depth and two-eye pictures. Add any of these there, or type it.

### 3D space properties: Grids: patterns and networks

**`walkreturn(dimensions)`** Will a lost walker come back?

- `dimensions` 1 to 12

Example: `walkreturn(3)`

### 3D space properties: Patterns, crystals and exact numbers

**`crystalcell(name)`** Neighbours and packing of sc, bcc, fcc, hcp, diamond

- `name` sc, bcc, fcc, hcp or diamond

Example: `crystalcell(fcc)`

### 3D space properties: Turning, robots and cameras

**`rotation(turn)`** What turn is this table?

- `turn` a 3 by 3 table, or a quaternion [w, x, y, z]

Example: `rotation([[0,-1,0],[1,0,0],[0,0,1]])`, `rotation([1,0,0,1])`

**`eulerangles(a, b, c, [order])`** Euler angles to a table, an axis and a quaternion

- `a` first angle
- `b` second
- `c` third
- `order` *(may be left out)* like zyx or zxz (zyx)

Example: `eulerangles(pi/2, 0, pi/6, zyx)`

**`screw(axis, point, angle, slide)`** Turn about a line and slide along it

- `axis` to turn about
- `point` on that axis
- `angle` how far to turn
- `slide` along the axis

Example: `screw([0,0,1],[1,0,0],pi/2,2)`

**`fromscrew(table)`** Find that line

- `table` 4 by 4

Example: `fromscrew([[0,-1,0,1],[1,0,0,-1],[0,0,1,2],[0,0,0,1]])`

### 3D space properties: 3D space

**`boxvolume(a, b, c)`** Cross product, triple product and hand

- `a` first arrow, like [1, 0, 0]
- `b` second arrow
- `c` third arrow

Example: `boxvolume([1,0,0], [1,2,0], [1,1,3])`

**`turnorder(turn, …)`** Turns in space: the order matters

- `turn` *(as many as you like)* an axis and degrees, like x 90. Two or more

Example: `turnorder(x 90, y 90)`

**`gimballock(first, middle, last, [order])`** When three turning angles lock

- `first` angle, in degrees
- `middle` angle
- `last` angle
- `order` *(may be left out)* like zyx or zxz (zyx)

Example: `gimballock(30, 85, 10)`

**`gridinspace(grid, [spot], [range, …])`** Everything that follows from a 3D grid

- `grid` three rules in x, y and z
- `spot` *(may be left out)* an address ((1, 1, 1))
- `range` *(may be left out)* *(as many as you like)* from and to for x, then y, then z (−2, 2)

Example: `gridinspace((x*y*cos(z), x*y*sin(z), (y^2-x^2)/2), (1, 1.5, 0.7), 0, 2, 0, 2, 0, 2pi)`

**`spacebend(a, b, c, [more, …])`** How space bends under your own ruler

- `a` in front of dx²
- `b` in front of dy²
- `c` in front of dz²
- `more` *(may be left out)* *(as many as you like)* in front of dx dy, dx dz and dy dz, then a spot ((1, 1, 1))

Example: `spacebend(1, sin(x)^2, sin(x)^2 sin(y)^2, (1, 1, 1))`

**`modelspace(name)`** The 8 kinds of space

- `name` E3, S3, H3, S2xR, H2xR, Nil, Sol or SL2

Example: `modelspace(nil)`

**`closedspace(name)`** The 10 ways to close flat space

- `name` torocosm, dicosm, tricosm, tetracosm, hexacosm, didicosm, first amphicosm and so on, or 1 to 10

Example: `closedspace(dicosm)`

**`spacegroup(number)`** The 230 patterns that fill space

- `number` 1 to 230, or a sign like Fm-3m

Example: `spacegroup(225)`

**`solidholes(solid, [reach])`** Pieces, tunnels and hollows of a solid

- `solid` a rule, like x^2+y^2+z^2 < 4
- `reach` *(may be left out)* how far out to look (3)

Example: `solidholes(x^2+y^2+z^2 < 4)`

**`solidfacts(solid)`** A solid with flat faces

- `solid` tetrahedron, cube, octahedron, dodecahedron, icosahedron, cuboctahedron, truncatedoctahedron, rhombicdodecahedron, hexagonalprism, or a list of corners

Example: `solidfacts(dodecahedron)`

**`regularsolids(dimensions)`** Perfect solids in any dimension

- `dimensions` 2 to 30

Example: `regularsolids(4)`

**`ballpacking(dimensions)`** How well balls pack, and how many touch

- `dimensions` 1 to 8, or 24

Example: `ballpacking(3)`

**`foamcell(cell)`** Cells with the least wall

- `cell` cube, prism, rhombic, kelvin, kelvincurved or weairephelan

Example: `foamcell(kelvin)`

**`cellquality(corners)`** How good a 3D mesh cell is

- `corners` a list of 4, 5, 6 or 8 corners, the bottom first

Example: `cellquality([[0,0,0],[1,0,0],[0,1,0],[0,0,1]])`

**`cutcurve(first, second, [reach])`** Where two surfaces cut each other

- `first` a surface
- `second` another, as an equation
- `reach` *(may be left out)* how far out to look

Example: `cutcurve(x^2+y^2+z^2=4, z=x/2)`

**`flowinspace(flow, [spot])`** A flow in space: spin, corkscrew, still spots

- `flow` three rules in x, y and z
- `spot` *(may be left out)* where ((0, 0, 0))

Example: `flowinspace((-y, x, 1), (1, 0, 0))`

**`fourslice(shape, [cut], [turn1], [turn2])`** A slice of a 4D shape

- `shape` 5-cell, tesseract, 16-cell, 24-cell, 120-cell or 600-cell
- `cut` *(may be left out)* where, along the 4th direction (0)
- `turn1` *(may be left out)* in x-y, in degrees (20)
- `turn2` *(may be left out)* between z and the 4th, in degrees (50)

Example: `fourslice(tesseract, 0.3, 20, 50)`

**`fourshadow(shape, [turn1], [turn2], [lamp])`** The shadow of a 4D shape

- `shape` 5-cell, tesseract, 16-cell, 24-cell, 120-cell or 600-cell
- `turn1` *(may be left out)* in x-y, in degrees (0)
- `turn2` *(may be left out)* between z and the 4th, in degrees (0)
- `lamp` *(may be left out)* how far away, above 1 (2.5)

Example: `fourshadow(tesseract, 20, 50)`

**`orbitsin(dimensions)`** Orbits in other dimensions

- `dimensions` 2 to 12

Example: `orbitsin(3)`

**`pulsesin(dimensions)`** Does a clap leave a tail?

- `dimensions` 1 to 30

Example: `pulsesin(3)`

**`mirrortest(what)`** What a mirror does to it

- `what` spin, push, magnetic field, mass, helicity and so on

Example: `mirrortest(spin)`

## Axis properties

What an axis is, and what its numbers do. Add any of them under **Properties**, **The axes**, or type it.

### Axis properties: Addresses in machines and DNA

**`addressparts(address, line, sets)`** Cut a memory address into parts

- `address` the memory address, 0x… works too
- `line` bytes in one cache line, or the page size
- `sets` how many sets the cache has, 1 for a page

Example: `addressparts(0x1F3A4, 64, 128)`

**`dnaspan(first, last)`** One stretch of DNA, counted each way

- `first` first letter, counted from 1
- `last` last letter, counted from 1

Example: `dnaspan(5, 9)`

### Axis properties: Algebra as shapes

**`linemeet(a, b, c, d)`** Do two lines in space meet? (Plücker)

- `a` a point on the first line
- `b` another point on it
- `c` a point on the second line
- `d` another point on it

Example: `linemeet((0,0,0), (1,1,1), (1,0,0), (0,1,1))`

### Axis properties: Arms, cameras and sound

**`gaussbeam(waist, wavelength, distance)`** How a laser beam widens

- `waist` narrowest half-width of the beam
- `wavelength` in the same unit
- `distance` how far along the beam

Example: `gaussbeam(0.001, 0.000000633, 5)`

### Axis properties: Axes and their numbers

**`screwsteps(n, slide)`** A screw axis, step by step

- `n` steps in a full turn, 1 to 24
- `slide` how many nths of a cell each step rises

Example: `screwsteps(4, 1)`

**`forkdistance(arm1, d1, arm2, d2)`** Distance on an axis that splits into arms

- `arm1` which arm the first spot is on
- `d1` how far out it is
- `arm2` which arm the second is on
- `d2` how far out

Example: `forkdistance(1, 3, 2, 2)`

**`boostaxes(speed)`** A moving observer’s axes

- `speed` the other observer’s speed, between −1 and 1 of light

Example: `boostaxes(0.6)`

**`wobble(tip, turn, time)`** An axis that slowly goes round in a cone

- `tip` how far the axis is tipped, in degrees
- `turn` how long one trip round takes
- `time` when

Example: `wobble(23.44, 25772, 5000)`

**`scaletype(kind)`** What a kind of scale lets you say: names, order, even gaps, true zero

- `kind` nominal, ordinal, interval, ratio, logratio, absolute or cyclic

Example: `scaletype(interval)`

**`numberworld(kind)`** What an axis of some kind of number looks like

- `kind` real, whole, rational, complex, modular, padic, dual, finitefield, hyperreal, surreal, tree, longline or twoorigins

Example: `numberworld(modular)`

### Axis properties: Brains and scans

**`homunculus(part)`** Which part of the brain feels a body part

- `part` a body part, like thumb, lips or foot

Example: `homunculus(thumb)`

### Axis properties: Codes and curves

**`padic(number, prime, [digits])`** p-adic digits

- `number` a whole number or fraction
- `prime` a prime under 100
- `digits` *(may be left out)* how many digits (10)

Example: `padic(-1/3, 5)`

### Axis properties: Crystals and molecules

**`chainframes(points)`** A frame on each link of a chain

- `points` the corners of the chain, one row each

Example: `chainframes([[0,0,0],[1,0,0],[1.5,1,0],[1.5,1.5,1]])`

### Axis properties: Crystals, rocks, bodies and building sites

**`zoneaxis(p, q)`** Zone axis of two crystal planes

- `p` first plane [h, k, l]
- `q` second plane

Example: `zoneaxis([1,1,0], [0,1,1])`

**`boneaxes(far, inner, outer)`** Axes of a bone from three markers (ISB, motion capture)

- `far` the far joint [x, y, z]
- `inner` inner bump at the near end
- `outer` outer bump at the near end

Example: `boneaxes([0,30,1], [-3,0,0], [3,0.5,0])`

### Axis properties: Curves from handles and scattered points

**`gridnodes(kind, count)`** Best spots to look at a curve, with weights

- `kind` equal, gauss, lobatto, chebyshev, leja and more
- `count` how many spots

Example: `gridnodes(lobatto, 6)`

### Axis properties: Distance, edges and seams

**`gapround(a, b, [turn])`** Gap between angles that wrap round

- `a` first number
- `b` second number
- `turn` *(may be left out)* size of a full turn (360)

Example: `gapround(350, 10)`

### Axis properties: Light, spins, scanners and machines

**`gantry(gantry, [collimator], [couch], [distance])`** Radiotherapy angles: gantry, collimator, couch (IEC 61217)

- `gantry` in degrees
- `collimator` *(may be left out)* in degrees (0)
- `couch` *(may be left out)* in degrees (0)
- `distance` *(may be left out)* from the source, in cm (100)

Example: `gantry(90, 0, 10)`

**`workoffset(offset, point, [turn], [tool])`** CNC work offset (G54)

- `offset` corner of the workpiece [x, y, z]
- `point` point in the program
- `turn` *(may be left out)* in degrees (0)
- `tool` *(may be left out)* length of the tool (0)

Example: `workoffset([100, 50, -20], [10, 5, 2], 30)`

**`ppm(shift, machine)`** Chemical shift in ppm to Hz (NMR)

- `shift` in parts per million
- `machine` the magnet’s frequency, in MHz

Example: `ppm(7.26, 400)`

**`gradientdir(row, column, direction)`** Diffusion MRI direction, picture to patient

- `row` the way a row of the picture runs
- `column` the way a column runs
- `direction` the direction, on the picture’s axes

Example: `gradientdir([1,0,0], [0,0,-1], [0.6, 0.8, 0])`

### Axis properties: Mixes, data and choices

**`pca(table)`** Main directions of a table, with a biplot

- `table` one row for each thing, one column for each number

Example: `pca([[1,2],[2,4.1],[3,5.9],[4,8.2]])`

### Axis properties: Molecules and DNA

**`hexindices(plane, [second])`** Four-number Miller–Bravais indices

- `plane` three or four Miller indices
- `second` *(may be left out)* another plane, for the angle between

Example: `hexindices([1,0,0], [1,0,0])`

### Axis properties: Patterns, crystals and exact numbers

**`finitefield(prime, power)`** A number system with only so many numbers

- `prime` a prime
- `power` how many digits

Example: `finitefield(2, 3)`

**`modulatedchain(step, wave, size, [phase])`** A crystal with a wave through it

- `step` between two atoms
- `wave` waves in each step
- `size` how far they shift
- `phase` *(may be left out)* in turns (0)

Example: `modulatedchain(1, 0.618, 0.1, 0)`

### Axis properties: Planes, states and shapes

**`frame(arrows)`** Turn arrows into right-angled ones

- `arrows` one row each

Example: `frame([[1,1,0],[1,0,1]])`

**`flag(arrows)`** Check a chain of spaces

- `arrows` one row each

Example: `flag([[1,1,0],[1,0,1],[0,0,1]])`

### Axis properties: Points: order, data and networks

**`orderfacts(step, …)`** Levels, smallest, biggest, and what can’t be compared

- `step` *(as many as you like)* [1,2] means 1 is below 2

Example: `orderfacts([1,2],[1,3],[2,4],[3,4],[4,5])`

### Axis properties: Robots, planes and pushes

**`windaxes(speed)`** Airspeed, angle of attack and sideslip

- `speed` [forward, right, down]

Example: `windaxes([100,5,8])`

**`bodyrates(roll, pitch, rates)`** What the gyros feel (quasi-velocities)

- `roll` in degrees
- `pitch` in degrees
- `rates` how fast roll, pitch and yaw change

Example: `bodyrates(10, 20, [0,0,5])`

**`orientation(phi1, Phi, phi2)`** Crystal orientation from Bunge angles

- `phi1` first Bunge angle, in degrees
- `Phi` second
- `phi2` third

Example: `orientation(35, 45, 10)`

**`rodrigues(vector)`** Rodrigues vector to a turn

- `vector` axis times tan of half the turn

Example: `rodrigues([0.1,0.2,0.3])`

### Axis properties: Solve and rearrange

**`numberline(rule)`** Which numbers work

- `rule` an inequality in one letter

Example: `numberline(x^2>5)`

### Axis properties: Sound, speech and signals

**`semitones(a, b)`** How far apart two pitches sound

- `a` a pitch, in Hz
- `b` another

Example: `semitones(440, 220)`

**`vocaltract(areas, length)`** Vowel sounds from the shape of a throat

- `areas` of each piece, in cm², throat first
- `length` in cm

Example: `vocaltract([1,1,1,1], 17.5)`

### Axis properties: Steps, laps and honest axes

**`stepmap(value, from, to, steps, [owner])`** Turn a range into steps

- `value` the number
- `from` start of the range
- `to` its end
- `steps` what each step gives
- `owner` *(may be left out)* 1 if a break belongs to the step below

Example: `stepmap(50, 10, 100, [1,2,4])`

**`opticsign(x, y, [z])`** Is a crystal positive or negative?

- `x` slowing along x
- `y` along y
- `z` *(may be left out)* along z

Example: `opticsign(1.544, 1.544, 1.553)`

**`wrapto(value, from, to, [owner])`** Put a number back on the circle

- `value` the number
- `from` where the circle is cut
- `to` one full turn on
- `owner` *(may be left out)* 1 to write the cut as the top end

Example: `wrapto(200, 0, 180, 1)`

**`climb(value, from, to, low, high, [rise])`** Go round, and climb each lap

- `value` the number
- `from` start of a lap
- `to` its end
- `low` value at the start
- `high` value at the end
- `rise` *(may be left out)* climb for each lap (high − low)

Example: `climb(25, 0, 10, 0, 5)`

**`quasiticks(slope, [count], [shift])`** Ticks picked by a hidden axis

- `slope` of the hidden axis
- `count` *(may be left out)* how many ticks (8)
- `shift` *(may be left out)* slide the strip (0)

Example: `quasiticks(0.618034, 8)`

**`forkrule(slopes, [value], [pull])`** Do the slopes at a fork add up?

- `slopes` going out along each arm
- `value` *(may be left out)* at the fork (0)
- `pull` *(may be left out)* strength of the pull (0)

Example: `forkrule([1,1,-2], 1, 2)`

**`liefactor(a, b, drawn1, drawn2)`** Does a chart exaggerate?

- `a` first number
- `b` second number
- `drawn1` size it is drawn
- `drawn2` size of the second

Example: `liefactor(18, 27.5, 0.6, 5.3)`

**`middlescale(m1, m2, gap)`** The middle scale of a straight-line chart

- `m1` size of 1 on the first scale
- `m2` on the last
- `gap` how far apart they are

Example: `middlescale(15, 10, 25)`

**`bestrange(low, high, [zero])`** Round ends for an axis

- `low` smallest number
- `high` biggest
- `zero` *(may be left out)* 1 if 0 has to show

Example: `bestrange(3.2, 6.96, 1)`

### Axis properties: Turning, robots and cameras

**`axisangle(axis, angle)`** Turn about an axis

- `axis` [x, y, z]
- `angle` how far to turn

Example: `axisangle([1,1,1], 2pi/3)`

**`inertia(places, [masses])`** Balance point and principal axes of inertia

- `places` one row for each weight
- `masses` *(may be left out)* one for each (1)

Example: `inertia([[0,0,0],[4,0,0],[0,3,0]],[1,1,1])`

**`principalaxes(table)`** Principal axes of a table

- `table` 3 by 3, the same across its diagonal

Example: `principalaxes([[4,-1,0],[-1,3,0],[0,0,6]])`

**`denavit(joints)`** Robot arm from its joints (Denavit–Hartenberg)

- `joints` rows of turn, slide, length, tilt

Example: `denavit([[pi/6,0,3,0],[pi/3,0,2,0]])`

**`cayleyklein(turn)`** A turn as complex numbers

- `turn` a quaternion [w, x, y, z]

Example: `cayleyklein([1,1,1,1])`

**`jointangles(table)`** Knee and elbow angles (Grood–Suntay)

- `table` the second bone's axes, as columns

Example: `jointangles([[1,0,0],[0,0.8660254,-0.5],[0,0.5,0.8660254]])`

### Axis properties: Wells, surveys and earthquakes

**`wellpath(rows)`** Path of a bent well from depth, tilt and direction

- `rows` length down the hole, tilt from straight down, compass direction

Example: `wellpath([[0,0,0],[500,0,0],[1000,30,45],[1500,30,45]])`

**`datumframe(a, b, c, d, e, f, place)`** 3-2-1 datum frame of a part

- `a` first spot on the first face
- `b` second
- `c` third
- `d` first spot on the second face
- `e` second
- `f` the spot on the third face
- `place` the place to measure

Example: `datumframe([0,0,0],[10,0,0],[0,10,0], [0,1,5],[10,1,5], [2,5,5], [4,6,3])`

### Axis properties: Whole numbers

**`roman(number)`** Roman numerals

- `number` 1 to 3999

Example: `roman(2026)`

### Axis properties: More

**`tobase(number, base)`** Write a number in another base

- `number` a whole number
- `base` 2 to 36

Example: `tobase(255, 16)`

## Point properties

What is true of a point. Add any of them under **Properties**, **A point**, or type it. Many fill themselves in from your point and the graph you have chosen.

### Point properties: Algebra as shapes

**`valuation(number, prime)`** How many times a prime divides it

- `number` a whole number or a fraction
- `prime` the prime to divide by

Or `valuation(f)`

- `f` a formula in one letter

Example: `valuation(72, 3)`

**`weightedprojective(numbers, weights)`** Points of a weighted projective space

- `numbers` the numbers of the point
- `weights` a whole weight for each

Example: `weightedprojective([2,4,24], [1,2,3])`

**`quaternionline(a, b)`** Quaternions as points of a line

- `a` first quaternion [w, x, y, z]
- `b` second quaternion

Example: `quaternionline([1,2,0,1], [1,0,1,0])`

**`momentmap(numbers)`** Projective space squashed onto a triangle (toric)

- `numbers` the point’s numbers

Example: `momentmap([1,2,2])`

### Point properties: Arms, cameras and sound

**`armfreedom(L1, L2, angle1, angle2)`** How freely a robot arm can move

- `L1` length of the first arm
- `L2` length of the second arm
- `angle1` first joint, in degrees
- `angle2` second joint, in degrees

Example: `armfreedom(2, 1, 30, 60)`

**`motionfield(spot, depth, move, turn)`** How a spot moves when the camera does

- `spot` where it is in the picture, 1 focal length = 1
- `depth` how far away it is
- `move` how the camera moves [x, y, z]
- `turn` how the camera turns [x, y, z]

Example: `motionfield((0.2,0.1), 4, [0,0,1], [0,0.1,0])`

**`opticalflow(right, up, time)`** How a patch of picture moves

- `right` how brightness changes to the right, one number a pixel
- `up` how it changes upwards
- `time` how it changes in time

Example: `opticalflow([1,0,1,2], [0,1,1,1], [-0.5,0.2,-0.3,-0.8])`

**`ambisonics(left, up)`** A sound’s direction in four channels

- `left` degrees to the left
- `up` degrees up

Example: `ambisonics(90, 0)`

**`husimi(level, x, p)`** A quantum spring, never below 0

- `level` which level of the spring, from 0
- `x` place
- `p` momentum

Example: `husimi(1, 1, 0)`

**`detectorspot(x, y, z)`** A spot in a particle detector

- `x` towards the middle of the ring
- `y` up
- `z` along the beam

Example: `detectorspot(1.2, -0.5, 3.1)`

### Point properties: Axes and their numbers

**`readings(point, axis, …)`** Read a point two ways on slanted axes, and the partner axes

- `point` the point to read
- `axis` *(as many as you like)* the direction of each axis, as many as the point has numbers

Example: `readings((1.5, sqrt(3)/2), (1,0), (1/2, sqrt(3)/2))`

**`radicalaxis(c1, r1, c2, r2)`** The line where two circles look equally far

- `c1` middle of the first circle
- `r1` its radius
- `c2` middle of the second
- `r2` its radius

Example: `radicalaxis((0,0), 2, (3,0), 1)`

**`movingframe(path, t)`** The small axes that ride along a path

- `path` a path in t, like (cos(t), sin(t), t)
- `t` where on the path

Example: `movingframe((cos(t), sin(t), t), 1)`

### Point properties: Brains and scans

**`stereotaxic(bregma, lambda, place)`** Place in a brain from bregma

- `bregma` where the front skull mark is [x, y, z]
- `lambda` where the back skull mark is
- `place` the spot to measure

Example: `stereotaxic([0,0,0], [0,-4.2,0], [1.5,2,-3])`

**`diffusiontensor(table)`** Fibre direction and FA

- `table` a 3 by 3 table of how water spreads

Example: `diffusiontensor([[1.7,0,0],[0,0.3,0],[0,0,0.3]])`

**`fibrespread(directions)`** Fibre directions as waves on a ball

- `directions` a list of directions [x, y, z]

Example: `fibrespread([[1,0,0],[0,1,0]])`

**`corticaldepth(inner, outer, share)`** Depth in a folded cortex (equivolume)

- `inner` area of the inner surface
- `outer` area of the outer surface
- `share` share of the volume, 0 to 1

Example: `corticaldepth(1, 1.6, 0.5)`

**`probesite(channel, columns, rowgap, [colgap])`** Where a probe’s channel sits

- `channel` the channel’s number, from 0
- `columns` how many columns the probe has
- `rowgap` gap between rows, in µm
- `colgap` *(may be left out)* gap between columns (same as the row gap)

Example: `probesite(37, 2, 20, 32)`

### Point properties: Calculus

**`curvature(f, x)`** How sharply it bends

- `f` a formula in x
- `x` where

Example: `curvature(x^2, 0)`

**`implicitderivative(equation)`** Slope of a tangled equation

- `equation` an equation in x and y

Example: `implicitderivative(x^2+y^2=25)`

**`directionalderivative(f, spot, direction)`** Slope in a direction

- `f` a formula in x and y
- `spot` where
- `direction` which way to go, as an arrow

Example: `directionalderivative(x^2 y, (1,2), (3,4))`

**`limitright(f, letter, to)`** Limit from the right

- `f` a formula
- `letter` the letter that moves
- `to` what it moves to

Example: `limitright(1/x, x, 0)`

**`limitleft(f, letter, to)`** Limit from the left

- `f` a formula
- `letter` the letter that moves
- `to` what it moves to

Example: `limitleft(1/x, x, 0)`

**`eulermethod(slope, start, step, [n])`** Euler’s method, step by step

- `slope` y′ as a formula in x and y
- `start` where it starts
- `step` size of one step
- `n` *(may be left out)* how many steps (10)

Example: `eulermethod(x-y, (0,1), 0.1, 10)`

**`rungekutta(slope, start, step, [n])`** Runge–Kutta, step by step

- `slope` y′ as a formula in x and y
- `start` where it starts
- `step` size of one step
- `n` *(may be left out)* how many steps (10)

Example: `rungekutta(x-y, (0,1), 0.1, 10)`

### Point properties: Cells on the Earth and directions

**`geohash(lat, lon, [letters])`** Geohash of a place

- `lat` latitude
- `lon` longitude
- `letters` *(may be left out)* how many letters (9)

Example: `geohash(57.64911, 10.40744, 11)`

**`stwocell(lat, lon, [level])`** Google S2 cell of a place

- `lat` latitude
- `lon` longitude
- `level` *(may be left out)* how fine, 0 to 30

Example: `stwocell(49.703498679, 11.770681595, 30)`

**`healpix(nside, up, along)`** HEALPix pixel of a spot in the sky

- `nside` how many cells along one side of a base cell, a power of 2
- `up` degrees up
- `along` degrees along

Example: `healpix(16, 45, 45)`

**`cubeface(direction)`** A direction as cube map, octahedral and round picture

- `direction` an arrow [x, y, z]

Example: `cubeface([1,0.3,-0.2])`

**`fisheye(direction, focal)`** Where five kinds of lens put a direction

- `direction` an arrow [x, y, z], z straight ahead
- `focal` focal length, in pixels

Example: `fisheye([1,0,1], 100)`

**`disparity(focal, gap, shift)`** Distance from two pictures (stereo)

- `focal` focal length, in pixels
- `gap` how far apart the cameras are
- `shift` how far the spot moves between the pictures, in pixels

Example: `disparity(800, 0.1, 20)`

**`epipolar(table, spot)`** The line a spot must be on in the second picture

- `table` the 3 by 3 fundamental matrix
- `spot` the spot in the first picture

Example: `epipolar([[0,0,0],[0,0,-1],[0,1,0]], (120, 80))`

**`lightfield(a, b, gap, depth)`** A ray by where it crosses two planes

- `a` where the ray crosses the first plane
- `b` where it crosses the second
- `gap` distance between the planes
- `depth` how far on to look

Example: `lightfield((1,2), (3,5), 4, 10)`

**`fromgeohash(code)`** From a geohash back to a place

- `code` the letters of a geohash

Example: `fromgeohash(u4pruydqqvj)`

### Point properties: Cells, water and magnets

**`fluxmap(flux, spot, [reach])`** O-points, X-points and the edge line

- `flux` a formula in x and y
- `spot` the spot to ask about
- `reach` *(may be left out)* how far to look (6)

Example: `fluxmap(y^2/2-x^2/2+x^4/4, (0.5,0))`

**`magneticisland(width, across, angle)`** Inside a magnetic island or not

- `width` full width of the island
- `across` how far from its middle you are
- `angle` the angle along the chain, in degrees

Example: `magneticisland(2, 0.5, 30)`

**`faultstress(stress, strike, dip)`** Which way a fault wants to slip

- `stress` a 3 by 3 table: east, north, up
- `strike` in degrees
- `dip` in degrees

Example: `faultstress([[1,0,0],[0,2,0],[0,0,3]], 0, 60)`

**`directororder(angles)`** Do rods line up? Do arrows?

- `angles` directions, in degrees

Example: `directororder([10, 20, 185, 200, 15])`

### Point properties: Chances, money and paths

**`fisherrao(p, q)`** Distance between two sets of chances

- `p` chances that add up to 1
- `q` another such list

Example: `fisherrao([0.5,0.5], [0.9,0.1])`

**`alphacoords(p, alpha)`** Amari’s α-coordinates

- `p` chances, each above 0
- `alpha` which coordinates, −1 to 1

Example: `alphacoords([0.2,0.3,0.5], 0)`

**`bellgap(m1, s1, m2, s2)`** Distance between two bell curves

- `m1` middle of the first bell curve
- `s1` its spread
- `m2` middle of the second
- `s2` its spread

Example: `bellgap(0, 1, 1, 2)`

**`portfolio(returns, spread, [safe])`** Risk and return of a mix

- `returns` what each is expected to earn
- `spread` table of how they vary together
- `safe` *(may be left out)* what is earned without any risk

Example: `portfolio([8,12], [[0.04,0.01],[0.01,0.09]], 3)`

**`bondrisk(face, coupon, yield, years)`** Duration and convexity of a bond

- `face` face value
- `coupon` yearly interest, in %
- `yield` yield, in %
- `years` years left

Example: `bondrisk(100, 5, 4, 10)`

**`phylotree(branch, …)`** Distances on a family tree

- `branch` *(as many as you like)* the branches with their lengths, like (A:1,B:2):1, C:3

Example: `phylotree((A:1,B:2):1,C:3)`

### Point properties: Codes and curves

**`hough(point, …)`** The line most points share

- `point` *(as many as you like)* points

Example: `hough((0,3),(1,2),(2,1),(3,1))`

**`hilbertindex(order, x, y)`** Place to number along it

- `order` how many times it is folded
- `x` column, from 0
- `y` row, from 0

Example: `hilbertindex(4, 5, 10)`

**`hilbertpoint(order, place)`** From a place along the fold line back to x and y

- `order` how many times it is folded
- `place` how far along the line, from 0

Example: `hilbertpoint(4, 100)`, `hilbertpoint(4, 119)`

**`morton(x, y)`** Shuffled digits (Z-order)

- `x` a whole number
- `y` another one

Example: `morton(5, 9)`

**`mortonpoint(code)`** From shuffled digits back to x and y

- `code` the shuffled number

Example: `mortonpoint(147)`

**`wachspress(corners, spot)`** Weights on a polygon’s corners

- `corners` the corners of the shape
- `spot` a spot inside

Example: `wachspress([[0,0],[4,0],[5,3],[1,4]],[2,2])`

**`meanvalue(corners, spot)`** Weights on the corners of any polygon

- `corners` the corners of the shape
- `spot` a spot inside

Example: `meanvalue([[0,0],[4,0],[2,1],[1,4]],[1,1])`

**`flatindex(place, sizes)`** Place in one long row

- `place` the cell, counted from 0
- `sizes` how many cells along each side

Example: `flatindex([2,0,3],[4,5,6])`

**`fromflatindex(number, sizes)`** From one long row back to the cell

- `number` the place in the long row
- `sizes` how many cells along each side

Example: `fromflatindex(63,[4,5,6])`

**`ellipticadd(a, b, p, q, [prime])`** Add points on an elliptic curve

- `a` the a in y² = x³ + ax + b
- `b` the b
- `p` first point [x, y]
- `q` second point
- `prime` *(may be left out)* count round this prime

Example: `ellipticadd(-7, 10, [1,2], [3,4])`

**`ellipticmultiple(a, b, p, n, [prime])`** Many times over, round a prime

- `a` the a in y² = x³ + ax + b
- `b` the b
- `p` the point [x, y]
- `n` how many times
- `prime` *(may be left out)* count round this prime

Example: `ellipticmultiple(2, 2, [5,1], 9, 17)`

**`jinvariant(x, y)`** One number for a torus shape

- `x` sideways part of the second side
- `y` its height, above 0

Example: `jinvariant(0, 1)`

### Point properties: Complex numbers

**`residue(f, spot)`** Residue

- `f` a formula in z
- `spot` where

Example: `residue(1/(z^2+1), i)`

**`laurent(f, spot, [terms])`** Laurent series

- `f` a formula in z
- `spot` where
- `terms` *(may be left out)* how many powers (3)

Example: `laurent(e^z/z^2, 0, 3)`

**`quaternion(a, [b])`** Quaternion

- `a` [w, x, y, z]
- `b` *(may be left out)* a second one, to multiply

Example: `quaternion([1,2,3,4])`, `quaternion([1,2,3,4],[5,6,7,8])`

### Point properties: Crystals and molecules

**`fractional(place, cell)`** Place inside a cell, in fractions

- `place` [x, y, z]
- `cell` [a, b, c, α, β, γ], angles in degrees

Example: `fractional([1,1,3],[4,4,6,90,90,120])`

**`fromfractional(place, cell)`** From fractions of a cell back to x, y, z

- `place` how many cells along a, b and c
- `cell` [a, b, c, α, β, γ], angles in degrees

Example: `fromfractional([1/2,1/2,1/4],[4,4,6,90,90,120])`

**`bondangle(a, middle, b)`** Angle between two bonds

- `a` one atom
- `middle` the atom in the middle
- `b` the other atom

Example: `bondangle([1,0,0],[0,0,0],[0,1,0])`

**`dihedral(a, b, c, d)`** Twist round a bond (dihedral)

- `a` first atom
- `b` second
- `c` third
- `d` fourth

Example: `dihedral([1,0,0],[0,0,0],[0,0,1],[0,1,1])`

**`jacobicoords(masses, places)`** Jacobi coordinates of several bodies

- `masses` one for each body
- `places` one row for each body

Example: `jacobicoords([1,1,16],[[0,0,1],[0,1,0],[0,0,0]])`

**`ramachandran(phi, psi)`** What shape a protein’s twists make

- `phi` first twist, in degrees
- `psi` second twist, in degrees

Example: `ramachandran(-60, -45)`

**`foldk(wave, cell)`** Move a wave into the first zone

- `wave` the wave’s numbers
- `cell` the sides of the reciprocal cell, one row each

Example: `foldk([4,1],[[3,0],[0,3]])`

**`kpoint(lattice, [name])`** Named spots in the Brillouin zone

- `lattice` sc, fcc, bcc or hex
- `name` *(may be left out)* the spot’s letter, like L or X (all of them)

Example: `kpoint(fcc, L)`

### Point properties: Crystals, rocks, bodies and building sites

**`edwards(d, p, q)`** Add points on an Edwards curve

- `d` the d in x² + y² = 1 + dx²y²
- `p` first point
- `q` second point

Example: `edwards(1/3, (2, 3), (3, 2))`

**`polyspherical(masses, places)`** Polyspherical coordinates of a few bodies

- `masses` one for each body
- `places` one row for each body

Example: `polyspherical([1,1,16],[[0,0,1],[0,1,0],[0,0,0]])`

**`guidingcentre(place, speed, field, [charge])`** Guiding centre of a charged particle

- `place` [x, y, z]
- `speed` [x, y, z]
- `field` magnetic field [x, y, z]
- `charge` *(may be left out)* charge ÷ mass (1)

Example: `guidingcentre([1,0,0], [0,1,0.5], [0,0,2], 1)`

**`panorama(direction, width)`** Where a direction lands on a 360° picture

- `direction` [x ahead, y left, z up]
- `width` width of the whole picture, in pixels

Example: `panorama([1,2,0.5], 2000)`

### Point properties: Curves from handles and scattered points

**`polyweights(corners, spot, [dial])`** Corner weights with a dial

- `corners` the corners of the shape
- `spot` a spot inside
- `dial` *(may be left out)* 0 Wachspress, 1 mean value, 2 harmonic (1)

Example: `polyweights([[0,0],[4,0],[5,3],[1,4]], (2,2), 1)`

**`entropyweights(corners, spot)`** The most even corner weights

- `corners` the corners of the shape
- `spot` a spot inside

Example: `entropyweights([[0,0],[4,0],[5,3],[1,4]], (2,2))`

**`chordweights(corners, spot)`** Corner weights from every chord

- `corners` the corners of the shape
- `spot` a spot inside

Example: `chordweights([[0,0],[4,0],[5,3],[1,4]], (2,2))`

**`scatterfit(data, narrow, spot)`** Bells through scattered values

- `data` rows of [x, y, value]
- `narrow` how narrow the bells are
- `spot` where to read it

Example: `scatterfit([[0,0,1],[2,0,3],[0,2,2],[2,2,6],[1,1,2]], 0.7, (1,0.5))`

**`movingfit(data, reach, x)`** A smooth curve near scattered points

- `data` rows of [x, y]
- `reach` how far “nearby” goes
- `x` where to read it

Example: `movingfit([[0,1],[1,2],[2,1.5],[3,3],[4,4]], 1, 2.5)`

**`particledensity(places, reach, x)`** A fluid as loose particles

- `places` where the particles are
- `reach` size of one particle
- `x` where to read it

Example: `particledensity([0, 0.5, 1, 1.5, 2.2, 3], 0.7, 1.2)`

**`slopeweights(places, x, which)`** Slope from values at any spots

- `places` the spots you know
- `x` where you want the slope
- `which` 1 slope, 2 its slope, and so on

Example: `slopeweights([0, 0.7, 1.5, 3], 1, 1)`

### Point properties: Curves up close

**`curvenumbers(f, x)`** Bend, affine, Möbius and projective curvature, pedal coordinates

- `f` a formula in x
- `x` where

Example: `curvenumbers(x^3, 1)`

**`pedalcurve(f, [point])`** Pedal curve

- `f` a formula in x, or a path
- `point` *(may be left out)* the point to drop onto the tangents ((0, 0))

Example: `pedalcurve(x^2, (0, 0))`

### Point properties: Distance, edges and seams

**`conecircle(arms, radius, angle)`** Once round a point where any number of lines meet, at any angle

- `arms` how many lines meet
- `radius` of the circle
- `angle` between two lines, in degrees

Example: `conecircle(3, 1, 90)`

### Point properties: Elements and mesh sizes

**`cageweights(cage, spot)`** Corner and edge weights (Green)

- `cage` the corners of the cage
- `spot` a spot inside

Example: `cageweights([[0,0],[4,0],[4,3],[0,3]], (1,1))`

**`elementshapes(spots, at)`** How much each spot of an element counts

- `spots` 3, 6 or 10 for a triangle, 4, 8, 9, 12 or 16 for a square
- `at` where in the element

Example: `elementshapes(8, (0.5, 0))`

### Point properties: Equations about slopes

**`centermanifold(slow, fast)`** Slow and fast parts (centre manifold)

- `slow` x′ as a formula
- `fast` y′ as a formula

Example: `centermanifold(x*y, -y-x^2)`

### Point properties: Equations and spaces with rules

**`wavecarried(speed, sound, [gamma])`** Two numbers that ride along with sound

- `speed` speed of the gas
- `sound` speed of sound
- `gamma` *(may be left out)* γ of the gas (1.4)

Example: `wavecarried(50, 340, 1.4)`

**`birkhoff(w, a, b)`** Does a bigger swing go faster?

- `w` how fast small swings go
- `a` in front of q³
- `b` in front of q⁴

Example: `birkhoff(1, 0, -0.0416667)`

**`heisenberg(a, b)`** Moves whose order matters

- `a` first move [x, y, z]
- `b` second move

Example: `heisenberg((1,0,0), (0,1,0))`

**`sidewaysdistance(x, y, z)`** The shortest way when only level moves are allowed

- `x` how far across
- `y` how far along
- `z` how far up

Example: `sidewaysdistance(0, 0, 1)`

**`conformalpoint(a, [b])`** Points as five numbers

- `a` a point
- `b` *(may be left out)* a second one

Example: `conformalpoint((1,2), (4,6))`

**`gaussmap(f, x, y)`** Which way a surface faces

- `f` a surface z = f(x, y)
- `x` where
- `y` and

Example: `gaussmap(x^2-y^2, 0.5, 0.5)`

**`surfaceframe(f, x, y, t)`** The axes that ride on a surface path

- `f` a surface z = f(x, y)
- `x` x along the path, in t
- `y` y along the path
- `t` where on the path

Example: `surfaceframe(x^2+y^2, cos(t), sin(t), 0)`

**`beltrami(X, Y, x, y)`** How far a map squashes circles

- `X` where x goes
- `Y` where y goes
- `x` where
- `y` and

Example: `beltrami(x+0.3x, y, 1, 1)`

**`similaritycurvature(path, t)`** A bend that ignores size

- `path` a path in t
- `t` where on it

Example: `similaritycurvature((e^(0.2t)cos(t), e^(0.2t)sin(t)), 1)`

**`cornerexponent(angle)`** How lines and flows behave at a corner

- `angle` inside the shape, in degrees

Example: `cornerexponent(270)`

**`schwarzian(f, x)`** How far from a circle-keeping map

- `f` a formula in x
- `x` where

Example: `schwarzian(e^(2x), 1)`

**`stresspath(top, side, [slope], [most])`** Squeezed soil: does it hold?

- `top` squeeze from above
- `side` squeeze from the sides
- `slope` *(may be left out)* M of the failure line
- `most` *(may be left out)* the most it was ever squeezed

Example: `stresspath(300, 100, 1.2, 250)`

**`pseudotorsion(a, b, c, d, e)`** Two twists of an RNA letter

- `a` C4′
- `b` P
- `c` C4′
- `d` P
- `e` C4′

Example: `pseudotorsion([0,0,0],[2,3,1],[5,3,3],[6,6,5],[9,6,7])`

**`vivaldi(a, b, [delay])`** How long a message will take

- `a` first computer [x, y, height]
- `b` second computer
- `delay` *(may be left out)* a measured delay

Example: `vivaldi([0,0,5], [30,40,10], 80)`

**`puiseux(curve, [spot])`** How a curve leaves a sharp point

- `curve` an equation in x and y
- `spot` *(may be left out)* where ((0, 0))

Example: `puiseux(y^2 = x^3)`

**`sky(systems, along, up, [more, …])`** The sky by another year’s axes

- `systems` like equatorial to galactic, or just one of them
- `along` right ascension, longitude or azimuth
- `up` declination, latitude or altitude
- `more` *(may be left out)* *(as many as you like)* a year, or your latitude and the sidereal time

Example: `sky(equatorial to galactic, 266.405, -28.936)`, `sky(equatorial to ecliptic, 80, 20, 1850)`, `sky(equatorial, 266.405, -28.936)`, `sky(equatorial to galactic, 17h45m40s, -29d0m28s)`

### Point properties: Points: distance, landmarks and motion

**`indexdistance(index, from, to, [strength])`** Distance between two addresses round one point

- `index` the point’s index
- `from` the first address
- `to` the second address
- `strength` *(may be left out)* the point’s strength (1)

Example: `indexdistance(1/2, (0,1), (1,2))`

**`pointruler(points, spot, [strength])`** What each point does to the size of a step

- `points` each as [x, y, index], in a list
- `spot` where
- `strength` *(may be left out)* strength of the whole grid (1)

Example: `pointruler([[-1,0,1/2],[1,0,1/2]], (0,1))`

**`landmarks(from, to, spot)`** Lay one map on another by its landmarks

- `from` landmarks as (x, y), in a list
- `to` where each one goes
- `spot` what else to move

Example: `landmarks([(0,0),(4,0),(0,4),(4,4)], [(0,0),(5,1),(0,4),(5,6)], (2,2))`

**`foldaddress(share, code)`** An address of 0s and 1s on a fractal

- `share` what is left after each squeeze, between 0 and 0.5
- `code` 0s and 1s with a dot, like 1011.0110

Example: `foldaddress(0.3, 1011.0110)`

**`threebody(masses, places, speeds, [time])`** Three bodies on a figure of eight

- `masses` 2 to 5 masses, in a list
- `places` where each starts
- `speeds` how each moves
- `time` *(may be left out)* how long (10)

Example: `threebody([1,1,1], [(-0.97000436,0.24308753),(0,0),(0.97000436,-0.24308753)], [(0.466203685,0.43236573),(-0.93240737,-0.86473146),(0.466203685,0.43236573)], 6.32591398)`, `threebody([10,1,0.1], [(0,0),(4,0),(4.5,0)], [(0,-0.15),(0,1.5),(0,2.9)], 12)`

### Point properties: Folds, trees and hills

**`treedistance(a, b, same)`** How far apart two family trees are

- `a` inner branch lengths of the first tree
- `b` of the second
- `same` 1 if both branch the same way, else 0

Example: `treedistance([3, 2], [1, 4], 1)`

**`cusp(a, b)`** Where a system rests, and when it jumps

- `a` in front of x²/2
- `b` in front of x

Example: `cusp(-3, 1)`

### Point properties: Holes, flows and nets

**`cornercone(a, b, c, d)`** Do four faces share a cone?

- `a` first edge leaving the corner [x, y, z]
- `b` second
- `c` third
- `d` fourth

Example: `cornercone((1,0,0.3), (0,1,0.3), (-1,0,0.3), (0,-1,0.3))`

**`mirrorthrough(curve, spot)`** Mirror a spot in a curve

- `curve` an equation in x and y
- `spot` the spot to mirror

Example: `mirrorthrough(x^2+y^2=4, (1,0.5))`

### Point properties: Light, spins, scanners and machines

**`stokes(numbers)`** Polarized light (Stokes, Poincaré sphere)

- `numbers` the four Stokes numbers, brightness first

Example: `stokes([1, 0.5, 0.5, 0.4])`

**`majorana(real, [imaginary])`** A spin as stars on a ball (Majorana)

- `real` numbers from the highest state down
- `imaginary` *(may be left out)* their imaginary parts (0)

Example: `majorana([1, 0, 0, 1])`

**`toolpoint(wrist, turn, tip)`** Tip of a robot’s tool

- `wrist` where it is [x, y, z]
- `turn` roll, pitch and yaw, in degrees
- `tip` the tip, seen from the wrist

Example: `toolpoint([500, 0, 400], [0, 90, 0], [0, 0, 120])`

**`fick(right, up)`** Eye angles: Fick to Helmholtz

- `right` degrees right
- `up` degrees up

Example: `fick(20, 10)`

**`helmholtz(right, up)`** Eye angles: Helmholtz to Fick

- `right` degrees right
- `up` degrees up

Example: `helmholtz(20, 10)`

**`eeg(spot, …)`** EEG 10–20 spots on the head

- `spot` *(as many as you like)* names of spots, like C3 or Fz

Example: `eeg(C3, F4)`

### Point properties: Map grids of single countries

**`plss(township, range, section, [parts])`** US land: township, range, section (PLSS)

- `township` like T2N
- `range` like R3W
- `section` 1 to 36
- `parts` *(may be left out)* quarters and halves, smallest first

Example: `plss(T2N, R3W, 14, NENW)`

**`dominion(quarter, section, township, range, meridian)`** Canadian prairie land survey

- `quarter` NE, NW, SE or SW
- `section` 1 to 36
- `township` its number
- `range` its number
- `meridian` like W4

Example: `dominion(SW, 14, 2, 3, W4)`

**`lookangle(lat, lon, slat, slon, height)`** Where to look for a satellite, and what it sees

- `lat` your latitude
- `lon` your longitude
- `slat` latitude under the satellite
- `slon` longitude under it
- `height` its height, in km

Example: `lookangle(28.6139, 77.209, 0, 83, 35786)`

**`barycentre(date, [hour])`** The balance point of the solar system

- `date` a day
- `hour` *(may be left out)* UTC

Example: `barycentre(2026-12-25)`

### Point properties: Materials, chains and flames

**`stretches(table)`** Split a stretch from a turn (deformation gradient)

- `table` where one step right and one step up end up

Example: `stretches([[1.2, 0.5], [0, 0.9]])`

**`cracktip(open, slid, distance, angle)`** Forces next to the tip of a crack

- `open` how strongly it is opened, K₁
- `slid` how strongly it is slid, K₂
- `distance` from the tip
- `angle` from straight ahead, in degrees

Example: `cracktip(1, 0, 0.1, 30)`

**`elementspot(a, b, c, d, s, t)`** A spot inside a four-cornered element

- `a` first corner
- `b` second
- `c` third
- `d` fourth
- `s` −1 to 1 one way
- `t` −1 to 1 the other way

Example: `elementspot((0,0), (4,0), (5,3), (0,2), 0.5, 0)`

**`fabric(angles)`** Which way the grains touch

- `angles` directions, in degrees

Example: `fabric([10, 25, 80, 95, 100, 170])`

**`equivalence(fuel, air, needs)`** Too much fuel, or too little?

- `fuel` mass of fuel
- `air` mass of air
- `needs` air each kilogram of fuel needs

Example: `equivalence(1, 17.2, 17.2)`

**`scalardissipation(diffusivity, slope)`** How fast a mixture evens out

- `diffusivity` how fast things mix
- `slope` how steeply the mixture changes

Example: `scalardissipation(0.0002, 50)`

**`moistair(heat, wet, [pressure])`** Water, dew point and heat in air

- `heat` in °C
- `wet` how full of water, in %
- `pressure` *(may be left out)* in kPa (101.325)

Example: `moistair(25, 60)`

**`pourbaix(volts, electrons, protons, pH)`** Voltage against pH

- `volts` voltage at pH 0
- `electrons` how many take part
- `protons` how many H⁺ take part
- `pH` where

Example: `pourbaix(1.229, 4, 4, 7)`

**`corrosion(v1, i1, s1, v2, i2, s2)`** Where a rusting metal settles (Evans)

- `v1` resting voltage of the metal
- `i1` its resting current
- `s1` volts for 10 times more current
- `v2` resting voltage of what eats it
- `i2` its resting current
- `s2` its volts for 10 times more

Example: `corrosion(-0.44, 0.000001, 0.06, 0, 0.0001, 0.12)`

### Point properties: Mirrors and endless tilings

**`cellcode(numbers)`** Name boxes, faces, edges and corners by number

- `numbers` three whole numbers

Example: `cellcode((2,2,0))`

### Point properties: Mixes, data and choices

**`clr(shares)`** Shares to centred log ratios

- `shares` the parts of a mix

Example: `clr([10,30,60])`

**`ilr(shares)`** Shares to one number fewer

- `shares` the parts of a mix

Example: `ilr([10,30,60])`

**`fromilr(numbers)`** From ratios back to shares

- `numbers` from ilr

Example: `fromilr([-0.7768362,-1.014459])`

**`featuremap(numbers)`** The space behind a kernel

- `numbers` 1 to 6 numbers

Example: `featuremap([1,2])`

**`reactionextent(reaction, start, [how])`** How far a reaction can go

- `reaction` minus for used up, plus for made
- `start` how much of each there is
- `how` *(may be left out)* how far it has gone (as far as it can)

Example: `reactionextent([-2,-1,2],[4,3,0])`

**`dualprices(earns, uses, limits)`** Best plan, and what each limit is worth

- `earns` what each thing earns
- `uses` a table of what each uses
- `limits` how much of each there is

Example: `dualprices([3,2],[[1,1],[1,3]],[4,6])`

### Point properties: Molecules and DNA

**`rotamer(twist, …)`** Which way a protein’s side chain is twisted

- `twist` *(as many as you like)* each twist, in degrees

Example: `rotamer(-65, 175)`

**`basestep(axes1, place1, axes2, place2)`** Twist, roll and rise of one DNA step

- `axes1` 3 by 3 table of the first base pair
- `place1` where it is
- `axes2` table of the second
- `place2` where it is

Example: `basestep([[1,0,0],[0,1,0],[0,0,1]], [0,0,0], [[0.809,-0.5878,0],[0.5878,0.809,0],[0,0,1]], [0,0,3.32])`

**`delves(masses, a, b, c)`** Three bodies in Delves coordinates

- `masses` three
- `a` first place
- `b` second
- `c` third

Example: `delves([1,1,1], [0,0,0], [1,0,0], [0,2,0])`

### Point properties: Moving piles and sharing out

**`belltransport(middle1, spread1, middle2, spread2)`** Turn one bell cloud into another

- `middle1` of the first cloud
- `spread1` its table
- `middle2` of the second
- `spread2` its table

Example: `belltransport([0,0], [[1,0],[0,1]], [3,1], [[4,0],[0,1]])`

**`growormove(a, b, gap, [far])`** Distance when stuff may move or grow

- `a` size of the first heap
- `b` of the second
- `gap` between them
- `far` *(may be left out)* how far counts as far (1)

Example: `growormove(1, 4, 1.2)`

### Point properties: Music and speech

**`vowel(F1, F2)`** Which vowel two formants make

- `F1` first formant, in Hz
- `F2` second formant, in Hz

Example: `vowel(530, 1840)`

**`pitch(note)`** A note: frequency, MIDI, place on the spiral

- `note` like A4 or F#3, or a frequency in Hz

Example: `pitch(A4)`

**`tonnetz(a, [b])`** How close two chords are

- `a` first chord, like C or F#m
- `b` *(may be left out)* second chord

Example: `tonnetz(C, F#m)`

### Point properties: Orbits, the Sun and the universe

**`orbitvariables(a, e, i, node, peri, M, [pull])`** An orbit in Delaunay, Poincaré and equinoctial numbers

- `a` size of the orbit
- `e` how stretched, 0 to 1
- `i` tilt, in degrees
- `node` crossing point Ω
- `peri` nearest point ω
- `M` how far along, in degrees
- `pull` *(may be left out)* μ (1)

Example: `orbitvariables(1, 0.1, 10, 20, 30, 40)`

**`fromequinoctial(p, f, g, h, k, L)`** From equinoctial numbers back to an orbit

- `p` size
- `f` first number
- `g` second
- `h` third
- `k` fourth
- `L` angle, in degrees

Example: `fromequinoctial(0.99, 0.0642788, 0.0766044, 0.0822128, 0.0299230, 101.1)`

**`properelements(e, angle, forced, fangle)`** An asteroid’s own (proper) eccentricity

- `e` how stretched the orbit is
- `angle` its direction, in degrees
- `forced` the part the planets force
- `fangle` its direction

Example: `properelements(0.15, 40, 0.05, 10)`

**`hillframe(place1, speed1, place2, speed2)`** One spacecraft seen from another (Hill frame, LVLH)

- `place1` of the first craft
- `speed1` of the first
- `place2` of the second
- `speed2` of the second

Example: `hillframe([7000,0,0], [0,7.5,0], [7001,2,0.5], [0,7.499,0])`

**`clohessy(place, speed, turn, time)`** Drifting near a space station (Clohessy–Wiltshire)

- `place` [out, along, across]
- `speed` [out, along, across]
- `turn` how fast the orbit turns, in radians a second
- `time` how long

Example: `clohessy([0,-1,0], [0,0,0], 0.0011, 3000)`

**`cosmology(z, [H], [matter])`** Redshift to distance and age (comoving, proper, light-travel)

- `z` redshift
- `H` *(may be left out)* Hubble’s constant (67.66)
- `matter` *(may be left out)* share of matter (0.3111)

Example: `cosmology(1)`

**`kustaanheimo(numbers)`** Four numbers that tame crashing orbits (KS, Levi-Civita)

- `numbers` four numbers

Example: `kustaanheimo([1,2,0,1])`

**`sundisk(date, [lon], [lat])`** Sunspots: Stonyhurst and Carrington longitude

- `date` a day
- `lon` *(may be left out)* of a spot on the Sun, in degrees
- `lat` *(may be left out)* its latitude

Example: `sundisk(2026-12-25)`

**`earthecliptic(date, x, y, z)`** Spacecraft places: HEE and GSE

- `date` a day
- `x` in au, from the Sun
- `y` in au
- `z` in au

Example: `earthecliptic(2026-12-25, 0.5, 0.8, 0.1)`

**`sunmagnetic(lon, lat, plon, plat)`** A spot on the Sun by its magnetic poles

- `lon` longitude of the spot
- `lat` its latitude
- `plon` longitude of the magnetic pole
- `plat` its latitude

Example: `sunmagnetic(30, 10, 120, 80)`

**`magnetosphere(date, hour, x, y, z)`** Places round the Earth’s magnet: GSE, GSM and SM

- `date` a day
- `hour` UTC
- `x` in GSE
- `y` in GSE
- `z` in GSE

Example: `magnetosphere(2026-12-25, 12, 5, 2, 1)`

### Point properties: Particles, light and life

**`pseudorapidity(angle)`** Angle from a particle beam

- `angle` from the beam, in radians

Example: `pseudorapidity(pi/6)`

**`rapidity(energy, push)`** Rapidity: the same push for slower particles

- `energy` of the particle
- `push` along the beam

Example: `rapidity(10, 8)`

**`twiss(beta, alpha, particle)`** A particle in a beam: action and phase

- `beta` β of the beam
- `alpha` α of the beam
- `particle` [place, angle]

Example: `twiss(4, 1.5, [2, -0.3])`

**`blochmix(chances, arrows)`** A mix of quantum states

- `chances` one for each state
- `arrows` one row for each state

Example: `blochmix([0.5,0.5],[[0,0,1],[1,0,0]])`

**`stateangles(parts)`** Angles of a state with many levels

- `parts` each part as [real, imaginary]

Example: `stateangles([[1,0],[0,1],[1,1]])`

**`naturalparams(middle, spread)`** A bell curve in natural and average numbers

- `middle` of the bell curve
- `spread` above 0

Example: `naturalparams(2, 0.5)`

**`scattering(wavelength, angle)`** Scattering angle to q and spacing

- `wavelength` of the ray
- `angle` how far it is turned, in degrees

Example: `scattering(1.54, 38.4)`

**`photon(wavelength)`** Light: wavelength to energy, wavenumber and frequency

- `wavelength` in nanometres

Example: `photon(532)`

**`ramanshift(in, out)`** Raman shift

- `in` light in, in nanometres
- `out` light out, in nanometres

Example: `ramanshift(532, 547.14)`

**`pitchclass(notes)`** Notes on a circle of 12

- `notes` MIDI numbers, 60 is middle C

Example: `pitchclass([60,64,67])`

**`chromosome(chromosome, [base])`** Place in the human genome

- `chromosome` 1 to 22, X or Y, or the one long number
- `base` *(may be left out)* place on it

Example: `chromosome(7, 45000000)`

**`talairach(x, y, z)`** Brain maps: MNI to Talairach

- `x` right, in mm
- `y` forward
- `z` up

Example: `talairach(-40, 20, 30)`

**`mni(x, y, z)`** From the Talairach atlas to the MNI brain

- `x` right, in mm
- `y` forward
- `z` up

Example: `mni(-38.5, 15.5, 31.6)`, `mni(-38.6, 15.5, 31.6)`

### Point properties: Particles, quanta and light rays

**`fourvector(numbers)`** Mass, pT, η and φ from energy and momentum

- `numbers` [energy, x, y, z]

Example: `fourvector([5,3,0,2])`

**`mandelstam(a, b, c)`** s, t and u of a collision

- `a` first particle in [E, x, y, z]
- `b` second in
- `c` first out

Example: `mandelstam([5,0,0,5], [5,0,0,-5], [5,3,0,4])`

**`dalitz(mass, a, b, c, s)`** What a three-way decay allows

- `mass` of what decays
- `a` mass of the first piece
- `b` second
- `c` third
- `s` mass² of the first two together

Example: `dalitz(3, 0.5, 0.5, 0.5, 2)`

**`schmidt(table)`** How entangled two systems are

- `table` a row for each state of the first system

Example: `schmidt([[1,0],[0,1]])`

**`twistor(place, direction, [other])`** A ray of light as a twistor

- `place` [t, x, y, z]
- `direction` two numbers for the way the light goes
- `other` *(may be left out)* another place on the same ray

Example: `twistor([1,0,0,1], [1,0], [2,0,0,0])`

**`nulltetrad(mass, distance)`** Four light arrows round a black hole (Newman–Penrose)

- `mass` of the black hole
- `distance` from its middle

Example: `nulltetrad(1, 6)`

**`jones(x, y)`** Jones to Stokes, for polarized light

- `x` part along x, i works
- `y` part along y

Example: `jones(1, i)`

**`polarizer(light, angle)`** Light through a polarizer (Mueller)

- `light` four Stokes numbers
- `angle` of the filter, in degrees

Example: `polarizer([1,0,0,0], 30)`

**`waveplate(light, angle, delay)`** Light through a wave plate (Mueller)

- `light` four Stokes numbers
- `angle` of the plate, in degrees
- `delay` in degrees

Example: `waveplate([1,1,0,0], 45, 90)`

### Point properties: Patterns, crystals and exact numbers

**`gaussfactor(a, b)`** Split x + yi into primes

- `a` whole number
- `b` in front of i

Example: `gaussfactor(7, 4)`

**`eisenfactor(a, b)`** Split a spot of triangle paper into primes

- `a` whole number
- `b` in front of ω

Example: `eisenfactor(5, 2)`

**`hexspot(spot, [side])`** Which hexagon or triangle a spot is in

- `spot` where
- `side` *(may be left out)* length of a side (1)

Example: `hexspot((2.3, 1.1), 1)`

### Point properties: Places on the Earth

**`utm(lat, lon)`** Latitude and longitude to UTM

- `lat` latitude
- `lon` longitude

Example: `utm(48.8583, 2.2945)`

**`fromutm(zone, east, north)`** From UTM back to latitude and longitude

- `zone` like 31 N
- `east` metres east
- `north` metres north

Example: `fromutm(31 N, 448252, 5411943)`

**`mgrs(lat, lon, [digits])`** Military grid (MGRS)

- `lat` latitude
- `lon` longitude
- `digits` *(may be left out)* 0 to 5 (5)

Or `mgrs(code)`

- `code` a whole reference

Example: `mgrs(48.8583, 2.2945)`, `mgrs(31U DQ 48251 11943)`

**`ecef(lat, lon, height)`** Geodetic to ECEF, from the middle of the Earth

- `lat` latitude
- `lon` longitude
- `height` in metres

Example: `ecef(48.8583, 2.2945, 330)`

**`fromecef(x, y, z)`** From the middle of the Earth back to latitude and longitude

- `x` in metres
- `y` in metres
- `z` in metres

Example: `fromecef(4201000, 168000, 4780000)`

**`geomagnetic(lat, lon)`** Geomagnetic latitude and longitude

- `lat` latitude
- `lon` longitude

Example: `geomagnetic(51.5, -0.13)`

**`fromgeomagnetic(lat, lon)`** From magnetic latitude back to ordinary

- `lat` magnetic latitude
- `lon` magnetic longitude

Example: `fromgeomagnetic(53, 85)`

**`hthree(lat, lon, size)`** H3 hexagon round a place

- `lat` latitude
- `lon` longitude
- `size` 0 huge to 15 tiny

Or `hthree(code)`

- `code` a cell’s code

Example: `hthree(48.8583, 2.2945, 8)`, `hthree(881fb46623fffff)`

**`stateplane(lat, lon, [zone])`** US State Plane

- `lat` latitude
- `lon` longitude
- `zone` *(may be left out)* name of the zone (found for you)

Example: `stateplane(40.7128, -74.006, New York Long Island)`, `stateplane(40.7128, -74.006)`

**`fromstateplane(zone, east, north)`** From US State Plane back to latitude and longitude

- `zone` its name
- `east` metres east
- `north` metres north

Example: `fromstateplane(New York Long Island, 299913, 62161)`

**`indiagrid(lat, lon)`** India’s national grid

- `lat` latitude
- `lon` longitude

Example: `indiagrid(28.6139, 77.209)`

**`fromindiagrid(east, north)`** From India’s grid back to latitude and longitude

- `east` metres east
- `north` metres north

Example: `fromindiagrid(3731496.45, 4504443.32)`

**`enu(lat, lon, height, yourlat, yourlon, yourheight)`** East, north and up from where you stand, and NED

- `lat` of the place
- `lon` of the place
- `height` in metres
- `yourlat` where you stand
- `yourlon` where you stand
- `yourheight` in metres

Example: `enu(48.86, 2.35, 400, 48.8583, 2.2945, 330)`

**`fromenu(east, north, up, yourlat, yourlon, yourheight)`** From east, north and up back to a place

- `east` metres
- `north` metres
- `up` metres
- `yourlat` where you stand
- `yourlon` where you stand
- `yourheight` in metres

Example: `fromenu(100, 200, 10, 48.8583, 2.2945, 330)`

**`ups(lat, lon)`** Grid for the poles

- `lat` latitude
- `lon` longitude

Example: `ups(85, 30)`

**`fromups(half, east, north)`** From the polar grid back to latitude and longitude

- `half` N or S
- `east` metres east
- `north` metres north

Example: `fromups(N, 2277728.696, 1518959.788)`

**`osgrid(lat, lon)`** British National Grid

- `lat` latitude
- `lon` longitude

Example: `osgrid(51.5078, -0.1281)`

**`fromosgrid(reference)`** From the British grid back to latitude and longitude

- `reference` like TQ 30035 80034

Example: `fromosgrid(TQ 30035 80034)`

**`heights(lat, height, geoid)`** GPS height, sea height and dynamic height

- `lat` latitude
- `height` from GPS, in metres
- `geoid` sea level above the smooth Earth, in metres

Example: `heights(46.5, 1500, 48)`

### Point properties: Places, roads and time

**`timeprism(start, end, time, speed)`** Everywhere you could have been

- `start` where you began
- `end` where you ended
- `time` how long you had
- `speed` your top speed

Example: `timeprism((0,0), (3,4), 10, 1)`

**`isovist(from, walls, [reach])`** What you can see from one spot

- `from` where you stand
- `walls` rows of [x, y, x, y]
- `reach` *(may be left out)* how far you see (10)

Example: `isovist((0,0), [[2,-1,2,1.5],[-3,2,0,3],[-2,-2,-1,-3]], 6)`

**`spectralangle(a, b)`** How different two colours are, whatever the light

- `a` one spectrum
- `b` another

Example: `spectralangle([0.2,0.5,0.7], [0.4,0.9,1.5])`

**`turnsround(spot, corner, …)`** How many times a loop goes round a spot

- `spot` the spot
- `corner` *(as many as you like)* corners of the loop

Example: `turnsround((0,0), (2,0), (0,2), (-2,0), (0,-2))`

### Point properties: Planes, states and shapes

**`fubinistudy(a, b)`** Distance between two quantum states

- `a` a state
- `b` another

Example: `fubinistudy([1,0],[1,1])`

**`bloch(real, imaginary)`** Spot of a qubit on the Bloch sphere

- `real` the two real parts
- `imaginary` the two imaginary parts

Example: `bloch([1,0],[0,1])`

**`berryphase(path, [a], [b])`** Berry phase of a loop

- `path` arrows as t goes round
- `a` *(may be left out)* t from (0)
- `b` *(may be left out)* t to (2π)

Example: `berryphase((sin(1)cos(t), sin(1)sin(t), cos(1)), 0, 2pi)`

**`berrycurvature(field, x, y)`** Berry curvature at a spot

- `field` three formulas in x and y
- `x` where
- `y` and

Example: `berrycurvature((sin(x), sin(y), 1+cos(x)+cos(y)), 1, 0.5)`

**`quantummetric(field, x, y)`** Quantum metric at a spot

- `field` three formulas in x and y
- `x` where
- `y` and

Example: `quantummetric((sin(y)cos(x), sin(y)sin(x), cos(y)), 1, 0.5)`

**`fock(counts, [energy])`** Particles in places (Fock state)

- `counts` how many particles in each place
- `energy` *(may be left out)* one step for each place

Example: `fock([2,0,1])`

### Point properties: Planets and orbits

**`sunangle(lat, lon, date, hour)`** Where the Sun is in the sky

- `lat` latitude
- `lon` longitude
- `date` a day
- `hour` UTC

Example: `sunangle(28.6139, 77.209, 2026-12-25, 7)`

**`planet(name, date, [hour])`** Where a planet is

- `name` mercury to neptune
- `date` a day
- `hour` *(may be left out)* UTC (0)

Example: `planet(jupiter, 2020-12-21)`

**`orbit(a, e, i, node, peri, place, [pull])`** Orbital elements to place and speed

- `a` size
- `e` how stretched, 0 to 1
- `i` tilt, in degrees
- `node` crossing point
- `peri` nearest point
- `place` along it, in degrees
- `pull` *(may be left out)* GM (1)

Example: `orbit(1, 0.5, 30, 40, 60, 90)`

**`orbitelements(x, y, z, u, v, w, [pull])`** From place and speed back to an orbit

- `x` place
- `y` place
- `z` place
- `u` speed along x
- `v` speed along y
- `w` speed along z
- `pull` *(may be left out)* GM (1)

Example: `orbitelements(1, 0, 0, 0, 1.2, 0.3)`

**`precess(along, up, year)`** A star by the axes of another year

- `along` right ascension, year 2000
- `up` declination, year 2000
- `year` 1000 to 3000

Example: `precess(266.405, -28.936, 2026)`

**`hourangle(time, along)`** How long since it was due south

- `time` sidereal time, in degrees
- `along` right ascension

Example: `hourangle(100, 83.82)`

**`eci(x, y, z, date, [hour])`** Axes that don’t turn with the Earth

- `x` metres
- `y` metres
- `z` metres
- `date` a day
- `hour` *(may be left out)* UTC (0)

Example: `eci(4201161, 168332, 4780454, 2026-12-25, 18)`

**`longestday(lat)`** Hours of light at a latitude

- `lat` latitude

Example: `longestday(51.5)`

**`planetographic(planet, lat)`** Two kinds of latitude

- `planet` mercury to neptune, or moon
- `lat` latitude measured at the middle

Example: `planetographic(mars, 30)`

### Point properties: Points in networks, triangles and data

**`nodescores(link, …)`** Traffic, closeness, triangles, core of each dot

- `link` *(as many as you like)* links by their two ends

Example: `nodescores([1,2],[2,3],[3,1],[3,4],[4,5])`

**`edgecurvature(link, …)`** How a network bends (Forman, Ollivier)

- `link` *(as many as you like)* links by their two ends

Example: `edgecurvature([1,2],[2,3],[3,1],[3,4],[4,5])`

**`trianglecenter(a, b, c, what)`** Triangle centres X(1) to X(21), partners

- `a` first corner
- `b` second
- `c` third
- `what` a number from Kimberling’s list, 1 to 21, or a point

Example: `trianglecenter((0,0), (6,0), (1,4), 13)`

**`radicalcenter(c1, r1, c2, r2, c3, r3)`** Same power for three circles

- `c1` middle of the first circle
- `r1` its radius
- `c2` middle of the second
- `r2` its radius
- `c3` middle of the third
- `r3` its radius

Example: `radicalcenter((0,0),1, (4,0),2, (1,3),1)`

**`instantcenter(a, va, b, vb)`** What a moving piece turns round

- `a` a point on the piece
- `va` its speed
- `b` another point
- `vb` its speed

Example: `instantcenter((0,0),(1,0), (0,2),(-1,0))`

**`fitinfluence(x, y)`** Which points swing a fit (leverage, Cook)

- `x` the numbers, or a row for each answer
- `y` the answers

Example: `fitinfluence([1,2,3,4,10], [2,3,5,4,9])`

**`lonelyscore(point, …)`** Points that stand apart

- `point` *(as many as you like)* points, then how many neighbours to look at

Example: `lonelyscore((0,0),(1,0),(0,1),(1,1),(6,5), 2)`

**`intrinsicdimension(points)`** How many numbers the data really needs

- `points` one in each row

Example: `intrinsicdimension([[0,0,0],[1,1,0.1],[2,2,0],[3.1,3,0],[4,4.2,0.1],[5.3,5,0]])`

**`uncertaintyellipse(table, [middle], [share])`** Ellipse a guess falls in

- `table` how the guess varies
- `middle` *(may be left out)* of the guess ((0, 0))
- `share` *(may be left out)* how much to hold (0.95)

Example: `uncertaintyellipse([[4,1],[1,2]], (0,0), 0.95)`

**`lidarpoint(flags, [class], [strength], [angle], [source])`** Read one point of a laser scan

- `flags` the flag byte
- `class` *(may be left out)* what it hit
- `strength` *(may be left out)* how strong the echo is
- `angle` *(may be left out)* of the scan
- `source` *(may be left out)* which line it came from

Example: `lidarpoint(82, 5, 812, -4, 17)`

**`creasecurve(corners, sharp)`** Smooth a shape, keep some corners sharp

- `corners` of the shape
- `sharp` 0 to 1 for each corner

Example: `creasecurve([[0,0],[4,0],[4,3],[0,3]], [0,1,0.5,0])`

**`bevelcorners(corners, shares, width)`** Cut the corners off

- `corners` of the shape
- `shares` 0 to 1 for each corner
- `width` of the cut

Example: `bevelcorners([[0,0],[4,0],[4,3],[0,3]], [0,1,0.5,1], 1)`

**`skinpoint(point, weights, moves)`** A point that follows several bones

- `point` the point
- `weights` one for each bone
- `moves` rows of middle x, middle y, turn in degrees, slide x, slide y

Example: `skinpoint((2,0), [0.4,0.6], [[0,0,0,0,0],[1,0,90,0,0]])`

**`fontcurve(points)`** A letter outline, as fonts store it

- `points` rows of [x, y, 1 on or 0 off the outline]

Example: `fontcurve([[0,0,1],[0,4,0],[4,4,0],[4,0,1]])`

### Point properties: Points: atoms and crystals

**`defectenergy(cost, charge, fermi, heat)`** How many defects at this heat

- `cost` in eV
- `charge` of the defect
- `fermi` Fermi level, in eV
- `heat` in kelvin

Example: `defectenergy(2.4, 0, 0, 1000)`

**`sitefactor(full, wobble, gap)`** How full a site is, and its wobble

- `full` 0 to 1
- `wobble` U, in Å²
- `gap` between planes, in Å

Example: `sitefactor(0.9, 0.0063, 1.5)`

**`hybridmix(angle)`** sp, sp² or sp³ from an angle

- `angle` between two bonds, 90 to 180°

Example: `hybridmix(109.47)`

**`handcentre(a, b, c, d)`** Left- or right-handed (R or S)

- `a` most important neighbour [x, y, z]
- `b` second
- `c` third
- `d` least important

Example: `handcentre([0,0,1], [1,0,-0.3], [-0.5,-0.9,-0.3], [-0.5,0.9,-0.3])`

**`densitypoint(cloud, spot)`** Atom, bond, ring or cage

- `cloud` how thick it is, in x, y and z
- `spot` where

Example: `densitypoint(e^(-(x-1)^2-y^2-z^2)+e^(-(x+1)^2-y^2-z^2), (0,0,0))`

**`sitedefect(what, where, [charge])`** Name a defect and its charge (Kröger–Vink)

- `what` what sits there: an atom, vacancy, electron or hole
- `where` the atom that belongs there, or i for a gap
- `charge` *(may be left out)* charges of the atoms

Example: `sitedefect(Y, Zr)`

**`bondsum(atom, other, lengths, [length0])`** Do the bonds add up to its charge?

- `atom` the atom in the middle
- `other` its neighbours
- `lengths` of the bonds, in Å
- `length0` *(may be left out)* the usual length for a full bond

Example: `bondsum(Ti, O, [1.9525,1.9525,1.9525,1.9525,1.9525,1.9525])`

**`oxidation(formula)`** Oxidation state of every atom

- `formula` like KMnO4

Example: `oxidation(KMnO4)`

### Point properties: Points: best spots and games

**`wallprices(goal, rule, …)`** Best spot, and what each limit costs you

- `goal` what should be biggest
- `rule` *(as many as you like)* conditions, like x+y<=4. A spot right after the goal tests that one

Example: `wallprices(3x+2y, x+y<=4, x+3y<=6, x>=0, y>=0)`

**`paretofront(points, [signs])`** Which can’t be beaten on every goal

- `points` a number for each goal, one row each
- `signs` *(may be left out)* 1 for more, −1 for less (all 1)

Example: `paretofront([[1,5],[2,4],[2,2],[4,3],[5,1],[3,1]])`

**`gamebalance(row, [column])`** Where neither player gains by changing

- `row` what the row player gets
- `column` *(may be left out)* what the column player gets (the opposite)

Example: `gamebalance([[3,0],[5,1]], [[3,5],[0,1]])`

### Point properties: Points: land, maps and pictures

**`slopeaspect(f, spot)`** How steep, and which way water runs

- `f` a height, in x and y
- `spot` where

Example: `slopeaspect(4-x^2/4-y^2, (1,0.5))`

**`cornerscore(picture, [strict])`** Corners and edges in a picture (Harris)

- `picture` brightness, as a table
- `strict` *(may be left out)* how strict (0.04)

Example: `cornerscore([[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,9,9,9,9],[0,0,9,9,9,9],[0,0,9,9,9,9],[0,0,9,9,9,9]])`

**`blobsize(f, spot, [most])`** How big is this blob?

- `f` brightness, in x and y
- `spot` where
- `most` *(may be left out)* biggest blur to try (6)

Example: `blobsize(e^(-(x^2+y^2)/4.5), (0,0))`

**`fingerprint(f, spot, [size])`** 128 numbers that describe a spot

- `f` brightness, in x and y
- `spot` where
- `size` *(may be left out)* of the patch (1)

Example: `fingerprint(sin(2x)+cos(3y)+x y/4, (0.5,0.3), 0.4)`

**`foundagain(a, b, close)`** Which spots turn up again?

- `a` spots in one picture
- `b` spots in the other
- `close` how close counts as the same

Example: `foundagain([[0,0],[2,1],[5,5]], [[0.1,0],[2,1.2],[9,9],[4,0]], 0.3)`

**`colourspot(colour)`** A colour as a point, and which text to use

- `colour` [red, green, blue], 0 to 255

Example: `colourspot([255, 99, 71])`

**`colourgap(a, b)`** Can everyone tell these colours apart?

- `a` a colour
- `b` another

Example: `colourgap([214, 39, 40], [44, 160, 44])`

**`framegap(lat, lon, frame)`** How far off is an old map’s frame?

- `lat` latitude
- `lon` longitude
- `frame` 1 Britain, 2 Europe, 3 North America, 4 Japan, 5 Germany, 6 India, 7 Russia and so on

Example: `framegap(51.5, -0.13, 1)`

**`routemeasure(route, measures, at)`** A spot by its distance along a route

- `route` its corners
- `measures` one for each corner, nan if unknown
- `at` the measure to find

Example: `routemeasure([[0,0],[3,0],[3,4],[8,4]], [0,nan,14,24], 5)`

### Point properties: Points: numbers

**`fractionfit(number)`** How fast fractions close in (irrationality exponent)

- `number` any number

Example: `fractionfit(pi)`

**`tropicalpoint(point, prime)`** How often a prime goes into each part

- `point` whole numbers or fractions
- `prime` a prime

Example: `tropicalpoint((12, 3/4), 2)`

**`digitcheck(number, [digits])`** Are the digits even? Normal, random or neither

- `number` pi, e, or any formula
- `digits` *(may be left out)* how many to count

Example: `digitcheck(pi, 1000)`

### Point properties: Points: order, data and networks

**`comparepoints(a, b)`** Is one point below the other?

- `a` first point
- `b` second

Example: `comparepoints((1,2), (2,1))`

**`hubness(points, [neighbours])`** Which points are everyone’s neighbour

- `points` one in each row
- `neighbours` *(may be left out)* how many to look at (3)

Example: `hubness([[0,0],[1,0],[-1,0],[0,1],[0,-1],[5,5]], 2)`

**`supportpoints(a, b)`** The points that hold up a dividing line

- `a` one group of spots
- `b` the other group

Example: `supportpoints([[0,0],[1,0],[0,1]], [[3,3],[4,3],[3,4]])`

**`likelihoodat(list, point)`** How well a bell curve explains one point

- `list` your numbers
- `point` the one to explain

Example: `likelihoodat([4,5,5,6,7,5,4,6], 9)`

**`pagerank(link, …)`** Where a random clicker ends up

- `link` *(as many as you like)* [1,2] is a link from 1 to 2

Example: `pagerank([1,2],[2,3],[3,1],[4,3])`

### Point properties: Points: partners of a point

**`polarline(conic, point)`** The line that belongs to a point

- `conic` a curve of degree 2
- `point` the point

Example: `polarline(x^2/9+y^2/4=1, (4,3))`

**`harmonicpartner(a, b, c)`** Partner across two points

- `a` first point
- `b` second
- `c` one more on the same line

Example: `harmonicpartner((0,0), (4,0), (3,0))`

**`scalecentre(c1, r1, c2, r2)`** Where one circle grows into another

- `c1` middle of the first circle
- `r1` its radius
- `c2` middle of the second
- `r2` its radius

Example: `scalecentre((0,0), 1, (4,0), 2)`

**`brocard(a, b, c)`** The two Brocard points

- `a` first corner
- `b` second
- `c` third

Example: `brocard((0,0), (6,0), (1,4))`

**`contactorder(f, g, x)`** How closely two curves touch

- `f` a formula in x
- `g` another
- `x` where they meet

Example: `contactorder(sin(x), x, 0)`

### Point properties: Points: phases and particles

**`phaserule(substances, phases)`** How many knobs are still free (Gibbs)

- `substances` how many
- `phases` how many

Example: `phaserule(1, 3)`

**`waterphase(heat, pressure)`** Ice, water or steam here?

- `heat` in kelvin
- `pressure` in pascal

Example: `waterphase(273.16, 611.657)`

**`vacuumvalue(a, b)`** How much order it settles at

- `a` in front of φ²/2
- `b` in front of φ⁴/4, above 0

Example: `vacuumvalue(-2, 1)`

**`scalinglaws(nu, eta, dimension)`** All critical powers from two

- `nu` ν
- `eta` η
- `dimension` how many directions

Example: `scalinglaws(0.62999, 0.03631, 3)`

**`swapphase(filling)`** Bosons, fermions and anyons

- `filling` a number, like 1/3

Example: `swapphase(1/3)`

### Point properties: Points: shapes and spaces

**`extremepoint(shape, spot)`** Is it a corner of the shape, and a sharp one?

- `shape` a formula that is 0 or less inside
- `spot` where

Example: `extremepoint(max(abs(x)-1,0)^2+y^2-1, (1,1))`

**`lookalikes(line, …)`** Which points are alike when you may stretch

- `line` *(as many as you like)* lines of a drawing by their ends

Example: `lookalikes([1,2], [2,3], [3,1], [3,4])`

**`escapetime(map, start, [far])`** Steps until a map throws it out

- `map` a formula in z
- `start` where
- `far` *(may be left out)* how far counts as gone (2)

Example: `escapetime(z^2+1, 0, 2)`

**`toldapart(region, …)`** Can regions tell these points apart?

- `region` *(as many as you like)* groups of points, like [1,2]. A last number adds more points

Example: `toldapart([1], [1,2])`

**`purestate(table)`** A state as a point: pure or mixed

- `table` a square table, the same across its diagonal

Example: `purestate([[0.5,0.5],[0.5,0.5]])`

**`smallball(curvature, dimension, radius)`** Room in a small ball where space is curved

- `curvature` scalar curvature there
- `dimension` of the space
- `radius` of the ball

Example: `smallball(2, 2, 0.5)`

### Point properties: Points: space, stress and flow

**`gravityzone(distance, small, big, [yours])`** Whose pull rules here? Hill and influence

- `distance` between the two
- `small` the small mass
- `big` the big mass
- `yours` *(may be left out)* how far from the small one you are

Example: `gravityzone(149600000, 1, 332946, 384400)`

**`lightcones(a, [b])`** What it can reach, and what can reach it

- `a` an event (place, time)
- `b` *(may be left out)* another

Example: `lightcones((0,0), (1,5))`

**`blackhole(radius, [mass])`** Inside, trapped, and time left

- `radius` how far from the middle
- `mass` *(may be left out)* counted as a length (1)

Example: `blackhole(1, 1)`

**`stresspoint(table)`** Pulls, shear and von Mises at a spot

- `table` a 3 by 3 table, pulls on the diagonal

Example: `stresspoint([[80,30,0],[30,20,0],[0,0,0]])`

**`holestress(pull, radius, spot)`** Stress near a round hole

- `pull` far away
- `radius` of the hole
- `spot` where

Example: `holestress(100, 1, (0,1))`

**`holeraise(across, along)`** How much an oval hole raises it

- `across` half-width across the pull
- `along` half-width along it

Example: `holeraise(3, 1)`

**`notchexponent(angle)`** How stress grows at a notch or crack

- `angle` of solid stuff round the tip, above 180°

Example: `notchexponent(270)`

**`flowpoint(u, v, spot, [density])`** Spin, stretch and pressure of a flow

- `u` speed along x
- `v` speed along y
- `spot` where
- `density` *(may be left out)* of the stuff (1000)

Example: `flowpoint(-y, x, (1,0), 1000)`

**`gaspoint(heat, pressure, mass)`** Energy and entropy of a gas, per volume

- `heat` in kelvin
- `pressure` in pascal
- `mass` of an atom, in grams a mole

Example: `gaspoint(298.15, 100000, 39.948)`

**`standingwave(length, speed, note)`** Nodes and antinodes of a string

- `length` of the string
- `speed` of the wave
- `note` 1, 2, 3 and so on

Example: `standingwave(2, 340, 3)`

### Point properties: Robots, planes and pushes

**`gaitphase(percent)`** Part of a walking step

- `percent` of one full step

Example: `gaitphase(62)`

**`centroidal(part, …)`** Whole-body momentum (centroidal)

- `part` *(as many as you like)* mass, x, y, z, then speed three ways

Example: `centroidal([2,0,0,0,1,0,0], [1,3,0,0,0,2,0])`

**`contactmodes(place, …)`** How something resting on a wall can start to move (contact modes)

- `place` *(as many as you like)* [x, y, then the way out of the wall]

Example: `contactmodes([0,0,0,1], [2,0,0,1])`

**`dualquaternion(axis, angle, slide, point)`** A turn and a shift as a dual quaternion

- `axis` to turn about
- `angle` in degrees
- `slide` [x, y, z]
- `point` the point to move

Example: `dualquaternion([0,0,1], 90, [1,2,3], [1,0,0])`

**`exponentials(joint, …)`** Robot arm as a product of exponentials

- `joint` *(as many as you like)* axis, speed at the middle, turn in degrees. The last list is the tip at rest

Example: `exponentials([0,0,1,0,0,0,90], [0,0,1,0,-3,0,-90], [5,0,0])`

**`wrench(push, …)`** Several pushes as one wrench

- `push` *(as many as you like)* a push, then where it acts, in pairs

Example: `wrench([0,0,10], [2,0,0], [0,5,0], [0,0,1])`

**`graspcheck(finger, …)`** Will a grip hold? (force closure)

- `finger` *(as many as you like)* [x, y, then the way in]. The last number is the grip

Example: `graspcheck([1,0,-1,0], [-1,0,1,0], 0.5)`

**`effectivepotential(pull, spin, mass)`** Round orbits in any pull (Routh)

- `pull` stored energy, in one letter
- `spin` angular momentum
- `mass` of the body

Example: `effectivepotential(-1/r, 1, 1)`

### Point properties: Rocks, plates and radar

**`strikedip(strike, dip, [rake])`** A rock layer: strike and dip, with its pole

- `strike` compass direction of a level line
- `dip` how steep, in degrees
- `rake` *(may be left out)* a line on the layer

Example: `strikedip(120, 35)`, `strikedip(120, 35, 40)`

**`twoplanes(a, b)`** Where two layers or faults meet

- `a` [strike, dip] of the first
- `b` of the second

Example: `twoplanes([30, 60], [140, 40])`

**`slantrange(distance, tilt, [height])`** Radar: along the beam, along the ground, height

- `distance` along the beam, in km
- `tilt` up, in degrees
- `height` *(may be left out)* of the radar, in km (0)

Example: `slantrange(100, 0.5)`

**`geostrophic(place, wind, lat)`** Geostrophic coordinates of a weather front

- `place` km east and north
- `wind` m/s east and north
- `lat` latitude

Example: `geostrophic([0, 0], [10, 25], 45)`

**`platemotion(plat, plon, speed, lat, lon)`** How fast a plate moves round its Euler pole, against another one

- `plat` latitude of the pole
- `plon` its longitude
- `speed` degrees in a million years
- `lat` of the place
- `lon` of the place

Or `platemotion(plate, lat, lon, [other])`

- `plate` its name
- `lat` of the place
- `lon` of the place
- `other` *(may be left out)* another plate, or how many million years

Example: `platemotion(51.4, 8.9, 0.52, 28.6, 77.2)`, `platemotion(India, 28.6, 77.2, Eurasia)`, `platemotion(India, 28.6, 77.2, -5)`

**`nad(lat, lon)`** GPS to old US maps (NAD27)

- `lat` latitude
- `lon` longitude

Example: `nad(40.7128, -74.006)`

**`fromnad(lat, lon)`** Old US maps to GPS

- `lat` latitude
- `lon` longitude

Example: `fromnad(40.7127, -74.0064)`

### Point properties: Seams, joins and rounding

**`joincheck(left, right, at, [at2])`** Do two curves meet smoothly? Gap, corner, spacing, bend

- `left` the piece on the left
- `right` the piece on the right
- `at` where they meet
- `at2` *(may be left out)* where the right one starts (same)

Example: `joincheck(x, 2x, 0)`

**`delaypath(rule, before, delay, [time])`** A path that depends on what it was a while ago

- `rule` x′, where x is now and w is a while ago
- `before` what x was before the start
- `delay` how long ago
- `time` *(may be left out)* how long to run (10 delays)

Example: `delaypath(-w, 1, 1, 20)`

**`errorgrowth(f, x)`** How much a small slip grows (condition number)

- `f` a formula in x
- `x` where

Example: `errorgrowth(x^2-1, 1.001)`

**`roundstep(number, [close])`** The computer’s smallest step there, and jagged centres

- `number` how far from 0
- `close` *(may be left out)* how close to a centre there (0)

Example: `roundstep(1000, 0.00000001)`

**`looptwist(surface, spot, out)`** Carry an arrow round a loop: how far does it turn?

- `surface` an equation in x, y and z
- `spot` where
- `out` how far out to walk

Or `looptwist(cone, angle)`

- `cone` the word cone
- `angle` the angle round its tip, in degrees

Example: `looptwist(x^2+y^2+z^2=4, (2,0,0), 0.5)`

### Point properties: Shaken and pumped systems

**`returnmap(u, v, time, [start])`** A photo once in every push (Poincaré section)

- `u` x′ in x, y and t
- `v` y′
- `time` how long until the push repeats
- `start` *(may be left out)* where ((1, 0))

Example: `returnmap(y, x-x^3-0.25y+0.3cos(t), 2pi, (1,0))`

### Point properties: Solve and rearrange

**`exactform(number)`** Guess the exact form

- `number` with as many digits as you have

Example: `exactform(1.6449340668)`

### Point properties: Sound, speech and signals

**`chordrole(key, chord)`** What job a chord does in a key

- `key` like C or Am
- `chord` like G7

Example: `chordrole(C, G7)`

### Point properties: Steps that repeat, and orbits

**`cyclepoint(map, start)`** Period, multiplier, calm or chaotic

- `map` a formula in z
- `start` where

Example: `cyclepoint(z^2-1, 0)`

**`landingrays(c, point, [rays])`** Outside rays that end at a point

- `c` the c in z² + c
- `point` on its Julia set
- `rays` *(may be left out)* how many to find, up to 8 (6)

Example: `landingrays(-1, (1-sqrt(5))/2)`

**`lyapunov(map, start)`** Chaos or not

- `map` a formula in x
- `start` where

Example: `lyapunov(3.9x(1-x), 0.3)`

**`bifurcationtype(f, x, a, [steps])`** Fold, pitchfork, transcritical or doubling

- `f` x′ with x and one other letter
- `x` where
- `a` value of the other letter
- `steps` *(may be left out)* any number, if f is a step and not a speed

Example: `bifurcationtype(a x-x^3, 0, 0)`

**`hillsphere(orbit, stretched, small, big)`** How far out a planet keeps a moon

- `orbit` size of the orbit
- `stretched` 0 to 1
- `small` mass of the planet
- `big` mass of its sun

Example: `hillsphere(149600000, 0.0167, 1, 332946)`

**`lightorder(a, b)`** Could one event cause the other?

- `a` an event (time, place)
- `b` another

Example: `lightorder((0,0), (5,3))`

### Point properties: Surfaces, loops and families of lines

**`surfacecurvature(f, x, y)`** Gauss and mean curvature of a surface

- `f` a surface z = f(x, y)
- `x` where
- `y` and

Example: `surfacecurvature(x^2-y^2, 0, 0)`

**`linefamily(flow, [spot])`** Spread, shear, twist and bend of a flow (Raychaudhuri)

- `flow` arrows in x, y and z
- `spot` *(may be left out)* where

Example: `linefamily((-y, x, 2), (1, 0, 0))`

**`tetracyclic(x, y, [r])`** Tetracyclic coordinates of a point, or a circle

- `x` where
- `y` and
- `r` *(may be left out)* a radius, for a circle

Example: `tetracyclic(2, 1)`

**`pentaspherical(x, y, z, [r])`** Pentaspherical coordinates of a point, or a ball

- `x` where
- `y` and
- `z` and
- `r` *(may be left out)* a radius, for a ball

Example: `pentaspherical(1, 2, 0)`

### Point properties: Turning, robots and cameras

**`hyperspherical(numbers)`** Distance and angles in any dimension

- `numbers` 2 to 50 numbers

Example: `hyperspherical([1,1,1,1])`

**`fromhyperspherical(numbers)`** From distance and angles back to numbers

- `numbers` the distance, then the angles

Example: `fromhyperspherical([2, pi/3, pi/3, pi/4])`

**`worldtoscreen(spot, camera, at, angle, wide, near, far)`** World to view, clip and screen (NDC)

- `spot` [x, y, z]
- `camera` where it is
- `at` what it looks at
- `angle` up and down, in degrees
- `wide` width over height
- `near` closest it sees
- `far` farthest

Example: `worldtoscreen([1,2,0],[6,6,4],[0,0,0],60,16/9,0.1,100)`

**`screentoworld(spot, camera, at, angle, wide, near, far)`** Back from the screen to the world

- `spot` [−1 to 1, −1 to 1, depth]
- `camera` where it is
- `at` what it looks at
- `angle` up and down, in degrees
- `wide` width over height
- `near` closest it sees
- `far` farthest

Example: `screentoworld([0.2,0.1,0.98],[6,6,4],[0,0,0],60,16/9,0.1,100)`

**`dicomspot(corner, row, column, size, pixel)`** Body scan: pixel to LPS and RAS

- `corner` of the picture [x, y, z]
- `row` the way a row runs
- `column` the way a column runs
- `size` of a pixel
- `pixel` [row, column]

Example: `dicomspot([-120,-110,50],[1,0,0],[0,1,0],[0.8,0.8],[100,200])`

**`mohr(x, y, shear)`** Mohr’s circle for stress

- `x` pull along x
- `y` pull along y
- `shear` between them

Example: `mohr(80, 20, 30)`

**`pinhole(spot, focal, middle)`** Where a camera sees a spot, in pixels

- `spot` [right, down, ahead]
- `focal` focal length, in pixels
- `middle` of the picture, in pixels

Example: `pinhole([1,0.5,4], 800, [640,360])`

**`hopfcoordinates(numbers)`** Angles on a ball in 4D

- `numbers` four numbers

Example: `hopfcoordinates([1,1,1,1])`

### Point properties: Waves, links and causes

**`shocktube(left, right, [gamma])`** Two gases and a vanishing wall

- `left` [density, speed, pressure]
- `right` the same
- `gamma` *(may be left out)* γ of the gas (1.4)

Example: `shocktube([1,0,1], [0.125,0,0.1])`

**`causalset(event, …)`** Events, and who can cause whom

- `event` *(as many as you like)* (time, place)

Example: `causalset((0,0), (1,0.5), (1,-0.6), (2,0), (3,0.2))`

**`hingebend(angles, [size])`** Curvature round one hinge

- `angles` of the blocks round it, in degrees
- `size` *(may be left out)* of the hinge (1)

Example: `hingebend([70.5288,70.5288,70.5288,70.5288,70.5288], 1)`

### Point properties: Weights, data and choices

**`naturalneighbour(place, …)`** Natural neighbour (Sibson) weights

- `place` *(as many as you like)* 3 to 60 places, then the spot

Example: `naturalneighbour((0,0), (4,0), (4,3), (0,4), (2,1), (1.5, 1.5))`

**`harmonicweights(corner, …)`** Harmonic weights inside a shape

- `corner` *(as many as you like)* corners in order, then a spot inside

Example: `harmonicweights((0,0), (4,0), (4,1), (1,1), (1,4), (0,4), (0.5, 0.5))`

**`utility(like, prices, money)`** Best choice for your money (utility)

- `like` how much you like x and y
- `prices` of each
- `money` what you have

Example: `utility(x^0.3*y^0.7, [2, 1], 10)`

**`niche(places, ask)`** Does a place suit a species? (ecological niche)

- `places` one row for each place it lives
- `ask` the place to test

Example: `niche([[21,900],[24,1100],[23,1000],[26,1400],[25,1150]], [24, 1200])`

### Point properties: Wells, surveys and earthquakes

**`focalmechanism(strike, dip, rake)`** An earthquake’s two planes, and squeeze and pull axes

- `strike` in degrees
- `dip` up to 90
- `rake` in degrees

Example: `focalmechanism(0, 90, 0)`

**`chainage(corner, …)`** How far along a road or tunnel, and how far off it

- `corner` *(as many as you like)* corners of the line, then the spot

Example: `chainage((0,0), (100,0), (100,50), (80,5))`

**`fromchainage(corner, …)`** From distance along a line back to a place

- `corner` *(as many as you like)* corners of the line, then how far along, then how far to the left

Example: `fromchainage((0,0), (100,0), (100,50), 120, 5)`

**`traverse(start, leg, …)`** A survey by directions and distances

- `start` where
- `leg` *(as many as you like)* [direction, distance]

Example: `traverse((0,0), [0,100], [90,50], [180,100], [270,50])`

**`crosstrack(lat1, lon1, lat2, lon2, lat, lon)`** How far off a flight path (along-track, cross-track)

- `lat1` start of the route
- `lon1` start
- `lat2` end of the route
- `lon2` end
- `lat` where you are
- `lon` where you are

Example: `crosstrack(51.5, -0.1, 40.7, -74, 53, -30)`

**`photocoords(camera, turn, focal, ground)`** A spot on an air photo (collinearity)

- `camera` [x, y, z]
- `turn` ω, φ, κ, in degrees
- `focal` focal length
- `ground` [x, y, z]

Example: `photocoords([0,0,1000], [0,0,0], 0.15, [100,50,0])`

**`watercontent(head, dry, full, alpha, n)`** How much water soil holds (van Genuchten)

- `head` pressure head, minus above the water table
- `dry` θr
- `full` θs
- `alpha` α
- `n` how even the pores are

Example: `watercontent(-100, 0.045, 0.43, 0.145, 2.68)`

### Point properties: What a point is worth

**`criticalpoint(f, spot)`** Which kind of flat spot: ways down, flat ways, family (A, D, E and on)

- `f` a formula in x and y
- `spot` where

Example: `criticalpoint(x^3-3x y^2, (0,0))`

**`surfacepoint(surface, address, [reach])`** Smooth, a pinch, or sheets crossing?

- `surface` three formulas in two letters
- `address` where
- `reach` *(may be left out)* how far to look for others (6)

Example: `surfacepoint((x y, x, y^2), (0,0))`

**`lightdefect(Ex, Ey, [spot])`** C, L and V points of light

- `Ex` light along x, in x, y and i
- `Ey` light along y
- `spot` *(may be left out)* where ((0, 0))

Example: `lightdefect(1+x, i(1-x)+y, (0,0))`

**`wrapnumber(field, [spot], [radius])`** Charge of a 3D spot (hedgehog, Weyl, Bloch)

- `field` arrows, 2 or 3 parts
- `spot` *(may be left out)* where (the middle)
- `radius` *(may be left out)* of the ball round it (0.1)

Example: `wrapnumber((x, y, z), (0,0,0))`

**`zerogap(a, b, [near])`** Gap between the still spots of two fields

- `a` first field (part, part)
- `b` second field
- `near` *(may be left out)* where to start looking ((0, 0))

Example: `zerogap((y, x-1), (x, y-0.2), (0,0))`

**`defectpair(a, b, gap, [core])`** How two special points pull, and when they meet

- `a` index of the first
- `b` index of the second
- `gap` between them
- `core` *(may be left out)* below this they count as one (0.1)

Example: `defectpair(1/2, -1/2, 4, 0.1)`

**`berkovich(prime, middle, radius, [middle2], [radius2])`** Type I, II or III on the p-adic tree

- `prime` a prime
- `middle` of the disc
- `radius` of the disc
- `middle2` *(may be left out)* of another
- `radius2` *(may be left out)* of another

Example: `berkovich(5, 0, 1/25)`

**`pointlimits(f, x)`** Both sides, jump, corner, how smooth

- `f` a formula in x
- `x` where

Example: `pointlimits(abs(x), 0)`

**`convergenceradius(f, x)`** How far a power series works

- `f` a formula in x
- `x` where

Example: `convergenceradius(1/(1+x^2), 0)`

**`windingnumber(curve, point)`** How often a curve goes round a point

- `curve` a closed path in t
- `point` the point

Example: `windingnumber((3cos(t)+cos(3t), 2sin(2t)), (2,0))`

**`normalcone(corner, …)`** Every way that points straight out of a corner

- `corner` *(as many as you like)* corners, then which one

Example: `normalcone((0,0),(4,0),(5,3),(1,4), 2)`

**`mapkind(rule, [spot])`** Does a map fold there, or make a cusp?

- `rule` where (x, y) goes
- `spot` *(may be left out)* where ((0, 0))

Example: `mapkind((x, y^3+x y), (0,0))`

**`cornerkind(shapes)`** Shapes round a corner: point, flat or ripple

- `shapes` how many sides each shape round the corner has

Example: `cornerkind([4,4,4])`

**`residuefield(f, prime)`** Points of a line over a small prime

- `f` a polynomial with whole numbers
- `prime` below 100

Example: `residuefield(x^3+x+1, 2)`

**`pointradii(page, [size, …])`** Safe, convex and focal radius, shortest loop

- `page` plane, torus, tube, Möbius, Klein, sphere, projective, hyperbolic, cone, or a surface
- `size` *(may be left out)* *(as many as you like)* its lengths, or the spot

Example: `pointradii(torus, 10, 6)`, `pointradii(x^2+y^2+z^2=4, (2,0,0))`

**`indexbudget(page, [index, …])`** What the other special points must add up to

- `page` sphere, torus, klein, projective, disc, plane or genus 2
- `index` *(may be left out)* *(as many as you like)* the ones you have

Example: `indexbudget(torus, 1/4, 1/4)`

**`oddspace(name)`** Comb, earring and other odd spaces

- `name` comb, earring, sine, cantor, wedge or plane

Example: `oddspace(comb)`

**`pointword(word)`** Filter, locale, horizon, anyon and more, in words

- `word` like ultrafilter, sober, horizon or anyon

Example: `pointword(ultrafilter)`, `pointword(sober)`

### Point properties: What kind of point is this?

**`gridpoint(index)`** A point of any index: arms, total angle and missing angle

- `index` turns the lines make round it

Example: `gridpoint(1/2)`

**`fromarms(arms)`** Which index gives a point that many arms

- `arms` how many

Example: `fromarms(5)`

**`foldedpoint(fold)`** Folded points and mirror corners (orbifold)

- `fold` how often space is folded over

Example: `foldedpoint(3)`

**`curvepoint(curve, spot)`** Cusp, node, tacnode or lonely point, with δ and μ

- `curve` an equation in x and y
- `spot` where

Example: `curvepoint(y^2 = x^3, (0,0))`

**`stillpoint(u, v, [spot])`** Saddle, node, spiral or centre, with its index and growth rates

- `u` x′ in x and y
- `v` y′
- `spot` *(may be left out)* where ((0, 0))

Example: `stillpoint(y, -x-0.3y, (0,0))`

**`zpoint(f, spot)`** Zero, pole, wild point or branch point

- `f` a formula in z
- `spot` where

Example: `zpoint((e^z-1)/z^3, 0)`

**`circlepower(point, middle, radius)`** Power of a point

- `point` the point
- `middle` of the circle
- `radius` of the circle

Example: `circlepower((5,0), (0,0), 3)`

**`visiblepoint(x, y)`** Can you see this crossing from the middle?

- `x` a whole number
- `y` another

Example: `visiblepoint(4, 6)`

**`pointheight(x, y, …)`** Height of a point with fractions

- `x` a fraction
- `y` *(as many as you like)* more fractions

Example: `pointheight(3/4, 5/6)`

**`homogeneous(numbers)`** Address with a scale, and points at infinity

- `numbers` two or more, the last is the scale

Example: `homogeneous([2,4,2])`

**`ellipticorder(a, b, point)`** How many times until it comes back (torsion order)

- `a` the a in y² = x³ + ax + b
- `b` the b
- `point` [x, y]

Example: `ellipticorder(0, 1, [2,3])`

**`pointdepth(place, …)`** How deep a point sits in a crowd (Tukey depth)

- `place` *(as many as you like)* 2 to 2000 places, then the spot

Example: `pointdepth((0,0), (4,0), (4,4), (0,4), (2,2), (2,2))`, `pointdepth((0,0), (4,0), (4,4), (0,4), (2,2))`

**`ownspace(place, …)`** Its own area and neighbours (Voronoi cell)

- `place` *(as many as you like)* the other places, then the point

Example: `ownspace((0,0), (4,0), (4,3), (0,4), (2,1.5))`

**`pointroughness(f, x)`** How rough a graph is at one point (Hölder)

- `f` a formula in x
- `x` where

Example: `pointroughness(abs(x-1)^0.6, 1)`

**`pointdensity(set, spot)`** How much of a tiny disc is inside

- `set` an inequality in x and y
- `spot` where

Example: `pointdensity(y > abs(x), (0,0))`

**`meetagain(bend)`** Where shortest paths meet again (conjugate point)

- `bend` how much the surface bends everywhere

Example: `meetagain(1/4)`

**`cutpoints(line, …)`** Ends, forks and points that hold a network together

- `line` *(as many as you like)* each line as a pair of dots

Example: `cutpoints([1,2],[2,3],[3,1],[3,4],[4,5])`

**`pointinset(set, spot)`** Inside, edge, crowded or alone, and an end or a fork

- `set` an inequality, an equation, or places
- `spot` where

Example: `pointinset(y > x^2, (1,1))`

**`numberkind(number, …)`** Fraction, algebraic or transcendental, with the equation it solves

- `number` *(as many as you like)* numbers

Example: `numberkind(1+sqrt(2), pi^2, 3/4)`

**`tangentcount(set, spot)`** Smooth or not, and how many directions touch it

- `set` an equation
- `spot` where

Example: `tangentcount(x^2+y^2=z^2, (0,0,0))`

**`jet(f, x, slopes)`** Height, slope, bend and so on at one point

- `f` a formula in x
- `x` where
- `slopes` how many

Example: `jet(sin(x), 1, 3)`

**`localdimension(f, x)`** How crowded an amount is at one point

- `f` how thickly it is spread
- `x` where

Example: `localdimension(abs(x)^(-1/2), 0)`

**`multifractal(share, x)`** Which multifractal class a point is in

- `share` how much goes left at each cut, 0 to 1
- `x` where, 0 to 1

Example: `multifractal(0.3, 1/3)`

**`localholes(set, spot)`** Local holes (homology) at a point

- `set` an equation or inequality
- `spot` where

Example: `localholes(x*y=0, (0,0))`

**`separable(a, b)`** Hausdorff: discs that keep two points apart

- `a` first point
- `b` second

Example: `separable((0,0), (3,4))`

**`pointspace(open, …)`** A small space from its open sets: closed and generic points

- `open` *(as many as you like)* open sets, like [1,2]

Example: `pointspace([1], [1,2], [1,3])`

**`genericpoint(curve)`** The generic point of a curve

- `curve` an equation in x and y

Example: `genericpoint(y^2 = x^3)`

**`sitesymmetry(pattern, x, y)`** Which moves keep a spot of a pattern still, and its Wyckoff letter

- `pattern` one of the 17, like p4m
- `x` place in the cell, 0 to 1
- `y` and

Example: `sitesymmetry(p4m, 0, 0)`

### Point properties: Where things end up

**`comesback(map, start, [close])`** Does it come back near its start?

- `map` a formula in x
- `start` where
- `close` *(may be left out)* how near counts as back (0.01)

Example: `comesback(mod(x+sqrt(2), 1), 0.2, 0.01)`

**`hopfpoint(u, v, spot, value)`** Is a loop born there? (Hopf)

- `u` x′ with a slider letter
- `v` y′
- `spot` the still point
- `value` of the slider

Example: `hopfpoint(a x-y-x(x^2+y^2), x+a y-y(x^2+y^2), (0,0), 0)`

**`endsup(u, v, start)`** Where a flow takes a point

- `u` x′ in x and y
- `v` y′
- `start` where

Example: `endsup(y, x-x^3-0.3y, (1,1))`

**`flowlines(u, v, place, [time])`** Path line, streak line and streamline

- `u` x′ in x, y and t
- `v` y′
- `place` where
- `time` *(may be left out)* when (5)

Example: `flowlines(1, cos(t), (0,0), 6)`

### Point properties: Whole numbers

**`continuedfraction(number)`** Continued fraction

- `number` any number

Example: `continuedfraction(sqrt(2))`

**`repeating(number)`** Repeating decimal

- `number` a fraction

Example: `repeating(1/7)`

**`decimals(number, [digits])`** As many digits as you like

- `number` any number
- `digits` *(may be left out)* how many (50)

Example: `decimals(pi, 50)`

### Point properties: Zooming in on a point

**`invertpoint(point, middle, radius)`** Partner of a point through a circle

- `point` the point
- `middle` of the circle
- `radius` of the circle

Example: `invertpoint((1,0), (0,0), 2)`

**`tangentcone(curve, spot)`** What is left when you zoom in for ever

- `curve` an equation in x and y
- `spot` where

Example: `tangentcone(y^2 = x^2+x^3, (0,0))`

**`blowup(curve, [spot])`** Swap the point for a line of directions

- `curve` an equation in x and y
- `spot` *(may be left out)* where ((0, 0))

Example: `blowup(y^2 = x^2+x^3, (0,0))`

**`curveroom(curve, a, b, t)`** How much room a curve has at one point

- `curve` a path in t
- `a` t from
- `b` t to
- `t` where on it

Example: `curveroom((2cos(t), sin(t)), 0, 2pi, 0)`

**`farheight(point, direction)`** How far ahead, seen from infinitely far away

- `point` the point
- `direction` which way the runner goes

Example: `farheight((3,1), (1,1))`

**`solidangle(edge, …)`** How much of the view a 3D corner fills

- `edge` *(as many as you like)* directions of the edges, in order

Example: `solidangle([1,0,0], [0,1,0], [0,0,1])`

**`copiesof(page, size, …)`** Every copy of a point on an unrolled page

- `page` torus, tube, Möbius, Klein, projective or cone
- `size` *(as many as you like)* its lengths, then the point

Example: `copiesof(torus, 10, 6, (1,2))`

## Curve properties

What is true of a graph, by itself and on the grid. Most of them fill themselves in under **Properties**, **A curve**, for the graph you choose. Add any of them there, or type it.

### Curve properties: About a function

**`domain(f)`** Where it has a value

- `f` a formula in x

Example: `domain(sqrt(x))`

**`range(f)`** Heights it reaches

- `f` a formula in x

Example: `range(x^2)`

**`discontinuities(f)`** Breaks, holes and jumps

- `f` a formula in x

Example: `discontinuities(1/x)`, `discontinuities((x^2-4)/(x-2))`

**`asymptotes(f)`** Lines it closes in on

- `f` a formula in x

Example: `asymptotes(1/x)`

**`period(f)`** How often it repeats

- `f` a formula in x

Example: `period(sin(3x))`

**`parity(f)`** Even or odd

- `f` a formula in x

Example: `parity(x^3)`

### Curve properties: Algebra as shapes

**`newtonpolygon(curve)`** Newton polygon of a curve

- `curve` a polynomial in x and y

Example: `newtonpolygon(x^3+x*y+y^2+1)`

### Curve properties: Calculus

**`arclength(f, a, b)`** Length of a curve

- `f` a formula in x
- `a` from x
- `b` to x

Example: `arclength(x^2, 0, 1)`

**`surfacearea(f, a, b)`** Surface of a spun curve

- `f` a formula in x
- `a` from x
- `b` to x

Example: `surfacearea(x, 0, 1)`

**`averagevalue(f, a, b)`** Average height

- `f` a formula in x
- `a` from x
- `b` to x

Example: `averagevalue(x^2, 0, 3)`

### Curve properties: Curves up close

**`evolute(f)`** Evolute: the middles of the best-fitting circles

- `f` a formula in x

Example: `evolute(x^2)`

**`involute(path, [t0])`** Involute: unwind a string

- `path` a path in t
- `t0` *(may be left out)* where the string starts to come off (0)

Example: `involute((cos(t), sin(t)))`

**`parallelcurve(f, distance)`** Parallel curve, always the same distance away

- `f` a formula in x, or a path
- `distance` how far away

Example: `parallelcurve(x^2, 1)`

**`cesaro(bend)`** A curve from how sharply it bends (Cesàro)

- `bend` the bend as a formula in s, the length so far

Example: `cesaro(s/2)`

**`whewell(angle)`** A curve from which way it faces (Whewell)

- `angle` the direction as a formula in s, in radians

Example: `whewell(s^2/4)`

**`supportcurve(h)`** A curve from its support function, with length and area

- `h` distance from the middle to the tangent facing t

Example: `supportcurve(2+0.2cos(3t))`

**`curvegenus(curve)`** Degree and genus of a curve

- `curve` an equation in x and y

Example: `curvegenus(y^2 = x^3 - x)`

**`elasticdistance(first, second, [a], [b])`** How different two curves are as shapes

- `first` a path in t
- `second` another path
- `a` *(may be left out)* t from (0)
- `b` *(may be left out)* t to (1)

Example: `elasticdistance((t, sin(t)), (t, t^2/4), 0, 3)`

### Curve properties: Equations and spaces with rules

**`envelope(family, [a], [b])`** The edge a family of curves leans on

- `family` an equation with t in it
- `a` *(may be left out)* t from (−10)
- `b` *(may be left out)* t to (10)

Example: `envelope(y=t x-t^2, -4, 4)`

### Curve properties: Holes, flows and nets

**`curveflow(shape, [how], [time], [grain])`** A shape that pulls itself smooth

- `shape` the corners of a closed shape
- `how` *(may be left out)* shorten, keep area, spread, elastic or grain (shorten)
- `time` *(may be left out)* how long (0.5)
- `grain` *(may be left out)* for grain: how many directions (2)

Example: `curveflow([[3,0],[1,1],[0,3],[-1,1],[-3,0],[-1,-1],[0,-3],[1,-1]], shorten, 0.6)`

### Curve properties: Shapes

**`conicparts(conic)`** Foci, axes and area of a conic

- `conic` a curve of degree 2

Example: `conicparts(x^2/9+y^2/4=1)`

### Curve properties: Solve and rearrange

**`degree(f)`** Degree

- `f` a polynomial

Example: `degree(x^3-2x)`

### Curve properties: What a point is worth

**`curvereach(curve, a, b)`** How thick you can make a curve

- `curve` a path in t
- `a` t from
- `b` t to

Example: `curvereach((2cos(t), sin(t)), 0, 2pi)`

### Curve properties: Zooming in on a point

**`turningnumber(curve)`** Full turns made along a curve

- `curve` a closed path in t

Example: `turningnumber((sin(t), sin(2t)))`

### Curve properties: A whole curve

**`curvefacts(curve, [a], [b])`** Everything about a curve: size, bends, loops, symmetry

- `curve` an equation, a graph or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curvefacts(x^2+y^2=1)`, `curvefacts(x^2/4+y^2=1)`

**`algebrafacts(equation)`** What its equation says: degree, class, genus, flexes, asymptotes

- `equation` an equation in x and y

Example: `algebrafacts(x^4+y^4=1)`

**`curvelocks(curve, grid, [a], [b])`** Keep equation against Keep shape

- `curve` an equation, a graph or a path in t
- `grid` tilted, polar, logpolar, or a rule like (x cos(y), x sin(y))
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curvelocks(x^2+y^2=1, logpolar)`

**`gridunits(curve, grid, [a], [b])`** Lengths, areas and angles in grid units

- `curve` an equation, a graph or a path in t
- `grid` tilted, polar, logpolar, or a rule like (x cos(y), x sin(y))
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `gridunits(x^2+y^2=1, tilted)`

**`keepcurve(curve, grid, [what])`** Bend a curve but keep one thing about it

- `curve` an equation, a graph or a path in t
- `grid` tilted, polar, logpolar, or a rule
- `what` *(may be left out)* length, cut, area, ends, total, ratio, angle, bend, turning, straight, closed, symmetry, degree, box, points, stiff, law, speed, formula, flow or gridlength (length)

Or `keepcurve(curve, grid, what, a, b, [rule])`

- `curve` an equation, a graph or a path in t
- `grid` tilted, polar, logpolar, or a rule
- `what` what to keep
- `a` from
- `b` to
- `rule` *(may be left out)* for total a rule in x and y, for flow a field like (-y, x)

Example: `keepcurve(y=x, polar, length, 0, 1)`

**`gridcrossings(curve, [grid])`** A curve against the lines of the grid

- `curve` an equation, a graph or a path in t
- `grid` *(may be left out)* for the angles: tilted, polar, logpolar, or a rule (square)

Or `gridcrossings(curve, a, b)`

- `curve` an equation, a graph or a path in t
- `a` from
- `b` to

Example: `gridcrossings(x^2+y^2=1)`

**`naturalequation(curve, [a], [b])`** A curve told by its own bend (Cesàro and Whewell)

- `curve` an equation, a graph or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `naturalequation((cos(t)+t sin(t), sin(t)-t cos(t)), 0.5, 4)`

**`polarform(equation)`** An equation in r and θ

- `equation` an equation in x and y

Example: `polarform(y=x^2)`

**`pedalequation(curve, [a], [b])`** Pedal equation: tangent distance against distance

- `curve` an equation, a graph or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `pedalequation((e^(0.2t)cos(t), e^(0.2t)sin(t)), 0, 6)`

**`widthof(curve, [a], [b])`** How wide it is, every way (support function)

- `curve` an equation, a graph or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `widthof(x^2/4+y^2=1)`

**`chaincode(curve, [step], [a], [b])`** A curve as steps from dot to dot

- `curve` an equation, a graph or a path in t
- `step` *(may be left out)* how far apart the dots are (0.5)
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `chaincode(x^2+y^2=4, 0.5)`

**`curvegap(first, second, [a], [b])`** How far apart two curves are (Hausdorff, Fréchet)

- `first` a curve
- `second` another curve
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curvegap(x^2+y^2=1, x^2+y^2=1.21)`

**`curvemotion(path, [a], [b])`** Moving along a curve: speed, jerk, action, what is kept

- `path` a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curvemotion((2cos(t), sin(t)), 0, 2pi)`

**`hodograph(path, [a], [b])`** The velocity arrow’s own curve (hodograph)

- `path` a flat path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `hodograph((2cos(t), sin(t)), 0, 2pi)`

**`functionfacts(f)`** What a curve does as a function

- `f` a formula in x

Example: `functionfacts(2sin(3x+1))`

**`graphtotals(f, [a], [b])`** Steepest slope, total up and down, average height

- `f` a formula in x
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `graphtotals(x^3-3x, -2, 2)`

**`ruleof(curve)`** The rule with slopes that a curve obeys

- `curve` a formula in x, an equation or a path in t

Example: `ruleof(2sin(3x))`

**`curveflux(curve, field, [a], [b])`** How much of a field crosses a curve

- `curve` an equation, a graph or a path in t
- `field` two rules, like (x, y)
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curveflux(x^2+y^2=1, (x, y))`

**`weightedlength(curve, weight, [a], [b])`** Length where some places count more

- `curve` an equation, a graph or a path in t
- `weight` how much each spot counts, like x^2+y^2
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `weightedlength(x^2+y^2=1, x^2+y^2)`

**`curvewaves(curve, [a], [b])`** A closed curve from wheels on wheels (Fourier)

- `curve` a closed curve
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `curvewaves((2cos(t)+cos(3t), 2sin(t)-sin(3t)))`

**`roadbank(curve, [speed], [gravity], [a], [b])`** How far a road has to lean in its bends

- `curve` the road, in metres
- `speed` *(may be left out)* metres each second (10)
- `gravity` *(may be left out)* metres each second, each second (9.81)
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `roadbank(x^2/400+y^2/100=1, 8)`

**`loopenergy(curve)`** How tight a loop is: Möbius energy and ropelength

- `curve` a closed curve

Example: `loopenergy(x^2/4+y^2=1)`

**`humoments(curve)`** Seven numbers of a shape (Hu)

- `curve` a closed curve

Example: `humoments(x^2/4+y^2=1)`

**`middleline(curve)`** Middle line of a shape (skeleton)

- `curve` a closed curve

Example: `middleline(x^2/9+y^2=1)`

**`blurredbends(curve)`** Where a curve bends as it is blurred

- `curve` a closed curve

Example: `blurredbends(((3+cos(4t))cos(t), (3+cos(4t))sin(t)))`

**`neighbourlayout(curve, [second])`** What each spot of a shape sees, or how alike two shapes are

- `curve` an equation, a graph or a path in t
- `second` *(may be left out)* another curve, to compare

Example: `neighbourlayout(x^2/4+y^2=1, x^2/9+y^2=1)`

**`smoothingfate(curve)`** What a curve becomes as its bumps melt away

- `curve` an equation, a graph or a path in t

Example: `smoothingfate(((3+cos(4t))cos(t), (3+cos(4t))sin(t)))`

**`crosscurves(family)`** Curves that cross a family at 90°

- `family` a formula in x and y that stays the same along each curve

Example: `crosscurves(x^2+y^2)`

**`isogonal(angle, [grid], [start], [far])`** A path at one angle to the grid lines

- `angle` to the x-lines, in degrees
- `grid` *(may be left out)* tilted, polar, logpolar, or a rule (polar)
- `start` *(may be left out)* the address to start at ((1, 0))
- `far` *(may be left out)* how far to go (6)

Example: `isogonal(45, polar, (1,0), 3)`

**`fitgap(points, [f], [free])`** How well a curve fits spots, with its band

- `points` spots like [[0,1],[1,3],[2,5]]
- `f` *(may be left out)* the curve, a formula in x (x)
- `free` *(may be left out)* how many numbers were fitted (2)

Example: `fitgap([[0,0.1],[1,0.9],[2,2.2],[3,2.8]], x)`

**`knotof(path, [a], [b])`** Which knot a path in space makes

- `path` a closed path in space
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `knotof((sin(t)+2sin(2t), cos(t)-2cos(2t), -sin(3t)))`

**`wholecurve(curve)`** A curve from end to end, both ends for ever

- `curve` a formula in x, an equation or a path in t

Example: `wholecurve(y=x^2)`

**`sightdistance(road, [clear], [speed], [a], [b])`** How far a driver sees round a bend

- `road` the middle of the lane, in metres
- `clear` *(may be left out)* clear space beside it (5)
- `speed` *(may be left out)* metres each second (25)
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `sightdistance(x^2+y^2=90000, 6, 25)`

**`slidetime(curve, [a], [b], [gravity])`** Time to slide down a curve, from each start

- `curve` the slide, with y as height
- `a` *(may be left out)* from
- `b` *(may be left out)* to
- `gravity` *(may be left out)* (9.81)

Example: `slidetime((t-sin(t), cos(t)-1), 0, pi)`

**`hangforce(curve, [a], [b], [weight])`** The pull in a chain of that shape

- `curve` the shape of the chain
- `a` *(may be left out)* from
- `b` *(may be left out)* to
- `weight` *(may be left out)* for each step of length (1)

Example: `hangforce(y=2cosh(x/2), -3, 3, 5)`

**`stiffnesslength(curve, [a], [b])`** How far a thread keeps its way (persistence length)

- `curve` the thread
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `stiffnesslength((t, 0.4sin(3t)+0.3sin(5.3t)+0.2cos(8.1t)), 0, 60)`

**`projectivelength(f, [a], [b])`** A length that every camera angle agrees on

- `f` a graph, like y = x^4
- `a` *(may be left out)* from x (1)
- `b` *(may be left out)* to x (2)

Example: `projectivelength(y=x^4, 1, 2)`

**`surfacefacts(surface, [reach])`** Everything about a surface: area, space inside, holes, bend

- `surface` an equation in x, y and z, or three rules in u and v
- `reach` *(may be left out)* how far out to look

Example: `surfacefacts(x^2+y^2+z^2=1)`

**`keepspace(shape, grid, [what], [rule])`** Bend a curve or surface in space but keep one thing

- `shape` a curve in t, a surface in u and v, or an equation in x, y and z
- `grid` three rules, like (x+y/2, y, z)
- `what` *(may be left out)* length, area, volume and more (length or area)
- `rule` *(may be left out)* for total a rule, for flow a field

Example: `keepspace(x^2+y^2+z^2=1, (x+y/2, y, 2z), volume)`

**`twopins(curve, [pin1], [pin2], [a], [b])`** A curve by its distances from two pins (bipolar equation)

- `curve` a graph, an equation or a path in t
- `pin1` *(may be left out)* ((−1, 0))
- `pin2` *(may be left out)* ((1, 0))
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `twopins(x^2/4+y^2/3=1, (-1, 0), (1, 0))`

**`circlemirror(curve, [a], [b])`** Circles that mirror a curve into itself

- `curve` a graph, an equation or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Example: `circlemirror((x^2+y^2)^2-2(x^2-y^2)+1=0.6561)`

**`shapefingerprint(curve, [a], [b])`** A fingerprint that every moved copy shares

- `curve` a graph, an equation or a path in t
- `a` *(may be left out)* from
- `b` *(may be left out)* to

Or `shapefingerprint(first, second)`

- `first` a curve
- `second` another, to compare

Example: `shapefingerprint(x^2/4+y^2=1)`

**`clearstrip(radius, ahead)`** Clear strip a driver needs beside a bend

- `radius` of the bend
- `ahead` how far the driver has to see

Example: `clearstrip(1150, 425)`

**`colourblind(colour, …)`** Can everyone tell these colours apart?

- `colour` *(as many as you like)* colours like #ff5a9d

Example: `colourblind(#ff5a9d, #ff9a3c, #33c2a8)`

## Everything else you can ask

About a list, a shape, a solid or an equation.

### Everything else you can ask: About a function

**`maximize(f, [rule, …])`** Biggest value

- `f` what should be as big as it can be
- `rule` *(may be left out)* *(as many as you like)* a condition, like x+y=4

Example: `maximize(x(1-x))`, `maximize(x(4-x))`

**`minimize(f, [rule, …])`** Smallest value, with a condition

- `f` what should be as small as it can be
- `rule` *(may be left out)* *(as many as you like)* a condition, like x+y=4

Example: `minimize(x^2+y^2, x+y=4)`

### Everything else you can ask: Algebra as shapes

**`tropicalcurve(curve)`** Tropical curve

- `curve` a polynomial in x and y

Example: `tropicalcurve(x*y+x+y+1)`

**`mutate(table, values, where)`** Cluster mutation

- `table` whole numbers with opposite signs across the middle
- `values` a starting number for each row
- `where` which row to change, one step after another

Example: `mutate([[0,1],[-1,0]], [2,3], [1,2,1,2,1])`

**`liesphere(c1, r1, c2, r2)`** Do two circles touch? (Lie spheres)

- `c1` middle of the first circle
- `r1` its radius
- `c2` middle of the second
- `r2` its radius

Example: `liesphere((0,0), 1, (3,0), 2)`

### Everything else you can ask: Calculus

**`volume(f, a, b)`** Volume of a spun curve

- `f` a formula in x
- `a` from x
- `b` to x

Example: `volume(sqrt(x), 0, 4)`

**`simpson(f, a, b, [n])`** Simpson’s rule

- `f` a formula in x
- `a` from x
- `b` to x
- `n` *(may be left out)* how many strips (10)

Example: `simpson(x^2, 0, 3, 6)`

**`hessian(f)`** All second slopes

- `f` a formula in x and y

Example: `hessian(x^2 y)`

**`jacobian(part, …)`** Jacobian

- `part` *(as many as you like)* the parts of a map, in x and y

Example: `jacobian(x^2 y, x+y)`

**`laplacian(f)`** Laplacian

- `f` a formula in x and y

Example: `laplacian(x^2+y^2)`

**`lineintegral(field, path, a, b)`** Integral along a path

- `field` the arrow field (part, part)
- `path` a path in t
- `a` t from
- `b` t to

Example: `lineintegral((-y, x), (cos(t), sin(t)), 0, 2pi)`

**`bisection(f, a, b)`** Bisection, step by step

- `f` a formula in x
- `a` left end
- `b` right end, where f has the other sign

Example: `bisection(x^2-2, 0, 2)`

**`doubleint(f, low, high, a, b)`** Double integral

- `f` a formula in x and y
- `low` y from, may use x
- `high` y to, may use x
- `a` x from
- `b` x to

Example: `doubleint(x y, 0, x, 0, 1)`

### Everything else you can ask: Chance and statistics

**`stats(list)`** Five-number summary

- `list` numbers

Example: `stats([1,2,3,4,9])`

**`frequencytable(list)`** Frequency table

- `list` numbers

Example: `frequencytable([1,1,2,3])`

**`stemplot(list)`** Stem and leaf

- `list` numbers

Example: `stemplot([12,15,21,28,34])`

**`linearfit(x, y)`** Best line, with r

- `x` the x values
- `y` the y values

Example: `linearfit([1,2,3],[2,4,7])`

**`chance(name, from, to, [number, …])`** Chance between two values, shaded

- `name` normal, t, chi, f, exponential, uniform, lognormal, gamma, beta, weibull, cauchy, logistic, triangle, binomial, poisson, geometric, hypergeometric or negativebinomial
- `from` lowest value
- `to` highest value
- `number` *(may be left out)* *(as many as you like)* the numbers that shape it, like the middle and the spread

Example: `chance(normal, -1, 1)`, `chance(normal, 90, 120, 100, 15)`, `chance(binomial, 3, 6, 10, 0.5)`

### Everything else you can ask: Chances, money and paths

**`yieldcurve(level, slope, hump, where)`** Yield curve from four numbers

- `level` long-run rate
- `slope` short end against long end
- `hump` size of the hump
- `where` where the hump sits, in years

Example: `yieldcurve(4, -2, 1, 2)`

### Everything else you can ask: Chemistry

**`molarmass(formula)`** Mass of a mole

- `formula` a formula like C6H12O6

Example: `molarmass(C6H12O6)`

**`balance(reaction)`** Balance a reaction

- `reaction` both sides, joined by =

Example: `balance(C3H8 + O2 = CO2 + H2O)`

### Everything else you can ask: Codes and curves

**`montgomery(a, b)`** Montgomery to Weierstrass form

- `a` the A in By² = x³ + Ax² + x
- `b` the B

Example: `montgomery(6, 1)`

**`bspline(point, …)`** Smooth curve pulled by points

- `point` *(as many as you like)* the handles of the curve

Example: `bspline((0,0),(1,3),(3,3),(4,0),(6,1))`

**`nurbs(points, [power])`** With weights: this one is a true quarter circle

- `points` rows of [x, y, weight]
- `power` *(may be left out)* the power of the curve (3)

Example: `nurbs([[1,0,1],[1,1,0.7071068],[0,1,1]],2)`

### Everything else you can ask: Colour maps and extras

**`braille(text)`** Braille

- `text` what to write

Example: `braille(x^2+1)`

### Everything else you can ask: Complex numbers

**`poles(f)`** Poles, with residues

- `f` a formula in z

Example: `poles(1/(z^2+1))`

### Everything else you can ask: Crystals and molecules

**`zmatrix(atoms)`** Molecule as bonds, angles and twists

- `atoms` one row [x, y, z] for each atom

Example: `zmatrix([[0,0,0],[0,0,1],[1,0,1.3],[1,1,1.3]])`

**`fromzmatrix(rows)`** From bonds and angles back to x, y, z

- `rows` one row for each atom: distance, angle, twist

Example: `fromzmatrix([[0,0,0],[0.96,0,0],[0.96,104.5,0]])`

**`delocalized(atoms)`** Mixes of stretches, bends and twists

- `atoms` one row [x, y, z] for each atom

Example: `delocalized([[0,0,0],[0,0,1],[1,0,1.3],[1,1,1.3]])`

### Everything else you can ask: Crystals, rocks, bodies and building sites

**`ballmodes(l, [count])`** How a ball rings (normal modes)

- `l` how many waves round the ball
- `count` *(may be left out)* how many notes (5)

Example: `ballmodes(2, 4)`

### Everything else you can ask: Curves from handles and scattered points

**`brokenfit(f, a, b, pieces, power)`** Pieces that needn’t meet

- `f` a formula in x
- `a` from x
- `b` to x
- `pieces` how many pieces
- `power` power of the curve on each

Example: `brokenfit(sin(3x), 0, 2, 4, 1)`

**`chebfit(f, power)`** A curve as a few waves

- `f` a formula in x, on −1 to 1
- `power` how many waves

Example: `chebfit(e^x, 6)`

**`tensortrain(numbers, sizes)`** A big block of numbers as a chain of small ones

- `numbers` all the numbers in one row
- `sizes` how long each side of the block is

Example: `tensortrain([1,2,2,4,3,6,6,12], [2,2,2])`

**`knotinsert(knots, points, at)`** One more handle, same curve

- `knots` the knots, going up
- `points` the handles
- `at` where to add one

Example: `knotinsert([0,0,0,1,2,2,2], [[0,0],[1,3],[3,3],[4,0]], 0.5)`

**`raisedegree(points)`** One power higher, same curve

- `points` the handles

Example: `raisedegree([[0,0],[1,3],[4,0]])`

### Everything else you can ask: Curves up close

**`ribaucour(path, radius)`** Ribaucour partner: roll a circle that changes size

- `path` a path in t
- `radius` the size of the rolling circle, in t

Example: `ribaucour((3cos(t), 3sin(t)), 1+0.5cos(3t))`

**`shapemodes(shape, …)`** The main ways a set of shapes differs

- `shape` *(as many as you like)* three or more shapes, each a list of corners

Example: `shapemodes([[0,0],[4,0],[0,3]], [[0,0],[4,0],[1,3]], [[0,0],[4,0],[2,3.2]], [[0,0],[4,0],[3,2.9]])`

### Everything else you can ask: Equations about slopes

**`legendretransform(f, [slope])`** Legendre transform

- `f` a formula in x
- `slope` *(may be left out)* one slope to read

Example: `legendretransform(x^2/2+x^4/4)`

**`odesystem(table, start)`** A system of equations

- `table` one row for each thing that changes
- `start` where each starts

Example: `odesystem([[1,2],[2,1]], [1,0])`

### Everything else you can ask: Equations and spaces with rules

**`offsetarea(area, edge, r)`** Grow a shape outwards

- `area` of the shape
- `edge` length of its edge
- `r` how far to grow it

Example: `offsetarea(12, 14, 2)`

**`motionrule(energy, [now])`** Equations of motion from the energy

- `energy` moving minus stored energy, in x, y and their speeds v, w
- `now` *(may be left out)* [x, v] or [x, y, v, w]

Example: `motionrule((v^2+x^2 w^2)/2+1/x)`

### Everything else you can ask: Equations with several slopes

**`pdesolve(equation, [condition, …])`** A rod that cools at both ends

- `equation` like u_t = u_xx
- `condition` *(may be left out)* *(as many as you like)* like u(0,t) = 0 or u(x,0) = sin(x)

Example: `pdesolve(u_t = u_xx, u(0,t) = 0, u(1,t) = 0, u(x,0) = x(1-x))`, `pdesolve(u_t = u_xx, u(x,0) = e^(-x^2))`, `pdesolve(u_tt = 4u_xx, u(x,0) = e^(-x^2))`, `pdesolve(u_tt = u_xx, u(0,t) = 0, u(pi,t) = 0, u(x,0) = sin(x)+sin(3x))`

### Everything else you can ask: Groups and symmetry

**`group(name)`** Facts about a group

- `name` like Z6, D4, S4, A5, Q8, Dic3, F21 or Z2xZ4

Example: `group(D4)`, `group(Z2xZ4)`

**`groupsoforder(size)`** Every group of one size

- `size` how many elements

Example: `groupsoforder(12)`

### Everything else you can ask: Holes, flows and nets

**`roundflow(radius, dimension)`** When a ball shrinks away, by each flow

- `radius` of the ball
- `dimension` 1 for a circle, 2 for a ball’s surface

Example: `roundflow(3, 2)`

**`kinkpair(a, b, [time])`** Two twists mixed by algebra (Bäcklund)

- `a` first number, not 0
- `b` second number
- `time` *(may be left out)* when (0)

Example: `kinkpair(1.5, -0.6, 0)`

### Everything else you can ask: Knots and lattices

**`knot(name)`** A knot, with its polynomials

- `name` like trefoil or 5_2

Or `knot(p, q)`

- `p` turns one way
- `q` turns the other way

Or `knot(braid)`

- `braid` a list like [1,-2,1,-2]

Example: `knot(trefoil)`, `knot(3, 4)`, `knot([1,-2,1,-2,1,-2])`

**`hasse(number)`** Divisors, by what divides what

- `number` a whole number

Example: `hasse(60)`

**`net(solid)`** A solid, unfolded

- `solid` cube, tetrahedron, octahedron, dodecahedron or icosahedron

Example: `net(cube)`, `net(dodecahedron)`

### Everything else you can ask: Logic

**`truthtable(logic)`** Truth table

- `logic` letters with and, or, not

Example: `truthtable(p and (q or not r))`

**`venn(logic)`** Venn diagram

- `logic` letters with and, or, not

Example: `venn(a and not b)`

**`circuit(logic)`** Logic gates

- `logic` letters with and, or, not

Example: `circuit((a and b) or not c)`

### Everything else you can ask: Materials, chains and flames

**`chainshape(bead, …)`** How long, wide and stiff a chain of beads is

- `bead` *(as many as you like)* the beads, in order

Example: `chainshape((0,0), (1,0), (1.5,0.9), (2.4,1.3), (3.4,1.2))`

**`wormchain(length, stiff)`** A springy chain: how far apart its ends are

- `length` of the chain
- `stiff` how far it keeps its direction

Example: `wormchain(100, 50)`

**`platesneeded(ease, top, bottom, feed, reflux, [q])`** Steps of a distilling column (McCabe–Thiele)

- `ease` how much easier the first one boils
- `top` share wanted at the top
- `bottom` share at the bottom
- `feed` share in what goes in
- `reflux` how much is sent back
- `q` *(may be left out)* how liquid the feed is (1)

Example: `platesneeded(2.5, 0.95, 0.05, 0.5, 2)`

### Everything else you can ask: Matrices

**`independent(arrow, …)`** Are they independent?

- `arrow` *(as many as you like)* arrows

Example: `independent((1,2), (2,4))`

**`jordan(table)`** Jordan form

- `table` a square table

Example: `jordan([[2,1],[0,2]])`

### Everything else you can ask: Meshes and cut cells

**`inversivedistance(c1, r1, c2, r2)`** One number for how two circles sit

- `c1` middle of the first circle
- `r1` its radius
- `c2` middle of the second
- `r2` its radius

Example: `inversivedistance((0,0), 1, (3,0), 1)`

### Everything else you can ask: Mixes, data and choices

**`copula(a, b)`** How two lists move together

- `a` a list
- `b` another as long

Example: `copula([1,2,3,4,5,6],[2,1,4,3,6,5])`

### Everything else you can ask: Molecules and DNA

**`vibrations(masses, springs)`** How a molecule shakes (mass-weighted modes)

- `masses` one for each atom
- `springs` a square table

Example: `vibrations([1,1], [[1,-1],[-1,1]])`

### Everything else you can ask: Moving piles and sharing out

**`transportplan(have, need, costs)`** Cheapest way to move piles into holes

- `have` what each place has
- `need` what each place needs
- `costs` a table, a row for each place that has some

Example: `transportplan([3,2], [1,4], [[1,4],[2,1]])`

**`blurredplan(have, need, costs, blur)`** Cheapest way to move piles, blurred (Sinkhorn)

- `have` what each place has
- `need` what each place needs
- `costs` a table
- `blur` how much

Example: `blurredplan([3,2], [1,4], [[1,4],[2,1]], 0.5)`

**`transportmap(first, second, a, b)`** Move one pile along a line into another

- `first` how much there is at x
- `second` how much is wanted at x
- `a` from
- `b` to

Example: `transportmap(1, x, 0, 1)`

**`middlepile(piles, [weights])`** The pile halfway between piles

- `piles` one row for each pile
- `weights` *(may be left out)* one for each pile (equal)

Example: `middlepile([[0,1,2],[4,8,9]], [1,1])`

**`slicedistance(a, b)`** Compare clouds by their shadows

- `a` a list of spots
- `b` another with as many

Example: `slicedistance([[0,0],[1,0],[0,1]], [[3,0],[4,0],[3,1]])`

**`codebook(numbers, count)`** The best few numbers to stand for many

- `numbers` a list
- `count` how many stand-ins

Example: `codebook([1,2,2,3,10,11,12,30], 3)`

### Everything else you can ask: Patterns, crystals and exact numbers

**`cyclotomic(n)`** The new steps round a circle

- `n` 1 to 200

Example: `cyclotomic(12)`

### Everything else you can ask: Places, roads and time

**`variogram(places, values, width)`** How alike things are, by distance

- `places` where
- `values` what was measured
- `width` how wide each group of distances is

Example: `variogram([0,1,2,3,4,5], [1,1.4,2.1,2,2.9,3.5], 1)`

### Everything else you can ask: Planes, states and shapes

**`plucker(a, b)`** Plücker numbers of a plane

- `a` an arrow of 3 to 6 numbers
- `b` another

Example: `plucker([1,0,1,0],[0,1,0,1])`

**`subspaceangles(a, b)`** Angles between two planes, in any dimension

- `a` arrows of the first plane, one row each
- `b` arrows of the second

Example: `subspaceangles([[1,0,0,0],[0,1,0,0]],[[1,0,1,0],[0,1,0,1]])`

**`procrustes(a, b)`** How different two shapes are

- `a` the corners of a shape
- `b` another with as many

Example: `procrustes([[0,0],[4,0],[0,3]],[[1,1],[1,5],[-2,1]])`

**`shapebetween(a, b, [t])`** A shape half way between two others

- `a` the corners of a shape
- `b` another with as many
- `t` *(may be left out)* 0 the first, 1 the second (0.5)

Example: `shapebetween([[0,0],[4,0],[0,3]],[[0,0],[2,0],[1,2]],0.5)`

**`meanshape(shape, …)`** Average of several shapes

- `shape` *(as many as you like)* two or more shapes

Example: `meanshape([[0,0],[4,0],[0,3]],[[0,0],[2,0],[1,2]],[[0,0],[3,0],[1,1]])`

**`ladder(size)`** Lowering table

- `size` 2 to 12

Example: `ladder(4)`

### Everything else you can ask: Sequences

**`nextterms(number, …)`** Guess what comes next

- `number` *(as many as you like)* the start of a sequence

Example: `nextterms(1, 4, 9, 16)`

### Everything else you can ask: Shaken and pumped systems

**`floquet(table, time)`** Does a pumped swing grow? (Floquet)

- `table` formulas in t
- `time` how long until it repeats

Example: `floquet([[0,1],[-1-0.5cos(2t),0]], pi)`

**`melnikov(drag, push, speed)`** When chaos starts (Melnikov)

- `drag` how much it is slowed
- `push` how strong the push is
- `speed` how fast the push swings

Example: `melnikov(0.25, 0.3, 1)`

### Everything else you can ask: Shapes

**`relation(a, b, [c, …])`** Parallel, at right angles, the same?

- `a` an equation, or a point
- `b` another
- `c` *(may be left out)* *(as many as you like)* more points

Example: `relation(y=2x, y=1-x/2)`

### Everything else you can ask: Signals and control

**`spectrogram(f, [window])`** Which frequencies, and when

- `f` a formula in x
- `window` *(may be left out)* how wide a piece to listen to (1)

Example: `spectrogram(sin(3x)+sin(x^2))`

**`scalogram(f)`** Which waves, and when (wavelets)

- `f` a formula in x

Example: `scalogram(sin(4x)+sin(x^2))`

**`wigner(f)`** Time and frequency at once

- `f` a formula in x

Example: `wigner(sin(x^2))`

**`cepstrum(list)`** Find echoes and pitch

- `list` 4 to 512 numbers

Example: `cepstrum([1,0,0,0.5,0,0,0.25,0,0,0.1,0,0,0,0,0,0])`

**`nyquist(loop)`** A control loop round −1

- `loop` a formula in s

Example: `nyquist(2/(s+1)^3)`

**`bode(loop)`** Gain and phase, with margins

- `loop` a formula in s

Example: `bode(10/(s(s+1)(s+5)))`

**`polezero(loop)`** Poles, zeros and damping

- `loop` a formula in s

Example: `polezero((s+1)/(s^2+2s+5))`

### Everything else you can ask: Solve and rearrange

**`completesquare(f)`** Complete the square

- `f` a quadratic, or a circle

Example: `completesquare(x^2+4x+1)`

**`polydiv(top, bottom)`** Divide, with remainder

- `top` a polynomial
- `bottom` another

Example: `polydiv(x^3-1, x-1)`

**`coefficients(f)`** Coefficients

- `f` a polynomial

Example: `coefficients(x^3-2x+5)`

**`discriminant(f)`** Discriminant

- `f` a polynomial

Example: `discriminant(x^2+3x+1)`

**`numerator(f)`** Top of a fraction

- `f` a fraction

Example: `numerator((x+1)/(x-2))`

**`denominator(f)`** Bottom of a fraction

- `f` a fraction

Example: `denominator((x+1)/(x-2))`

**`combine(f)`** Make one fraction

- `f` a sum of fractions

Example: `combine(1/x + 1/(x+1))`

**`interpolate(point, …)`** Curve through points

- `point` *(as many as you like)* 2 to 10 points

Example: `interpolate((0,1), (1,3), (2,9))`

**`substitute(f, letter, value)`** Put something in for a letter

- `f` a formula
- `letter` which letter
- `value` what to put there

Example: `substitute(x^2+1, x, 3)`

**`rationalize(number)`** Clear roots from the bottom

- `number` a fraction with roots

Example: `rationalize(1/(1+sqrt(2)))`

**`trigexpand(f)`** Expand sin and cos

- `f` a formula with sin and cos

Example: `trigexpand(sin(2x))`

**`trigcombine(f)`** Combine sin and cos

- `f` a formula with sin and cos

Example: `trigcombine(sin(x)^2)`

**`solveint(equation)`** Whole-number answers only

- `equation` in 2 letters, with whole numbers

Example: `solveint(3x+4y=5)`

**`groebner(f, …)`** Gröbner basis

- `f` *(as many as you like)* polynomials

Example: `groebner(x^2+y^2-1, x-y)`

**`eliminate(equation, …)`** Get rid of a letter

- `equation` *(as many as you like)* equations, then the letter to get rid of

Example: `eliminate(x=t^2, y=t^3, t)`

**`resultant(f, g, [letter])`** Do they share a root?

- `f` a polynomial
- `g` another
- `letter` *(may be left out)* which letter (x)

Example: `resultant(x^2-1, x^2-3x+2, x)`

**`prove(claim)`** Is it always true?

- `claim` an equation or inequality

Example: `prove((a+b)^2 = a^2+2a b+b^2)`

**`allsolutions(equation)`** Every answer, with + 2πn

- `equation` in one letter

Example: `allsolutions(sin(x)=1/2)`

### Everything else you can ask: Sound, speech and signals

**`haar(list)`** Wavelets, level by level

- `list` 2, 4, 8, 16 … numbers

Example: `haar([4,6,10,12,8,6,5,5])`

**`phasecongruency(list)`** Edges, where all waves are in step

- `list` 4 to 512 numbers

Example: `phasecongruency([0,0,0,0,1,1,1,1])`

### Everything else you can ask: Surfaces, loops and families of lines

**`willmore(surface, [end])`** Willmore energy, and holes from total curvature

- `surface` three formulas in u and v
- `end` *(may be left out)* u and v go from 0 to (2π)

Example: `willmore(((sqrt(2)+cos(v))cos(u), (sqrt(2)+cos(v))sin(u), sin(v)))`

**`umbilics(surface)`** Umbilics: where a surface bends the same every way

- `surface` an equation in x, y and z

Example: `umbilics(x^2/9+y^2/5+z^2/3=1)`

**`ruled(curve, direction, [t])`** Ruled surface: its waist (striction curve) and twist

- `curve` a path in t
- `direction` of the line at each t
- `t` *(may be left out)* where to look (0.7)

Example: `ruled((cos(t), sin(t), 0), (-sin(t), cos(t), 1))`

### Everything else you can ask: Tests and intervals

**`ztest(list, guess, spread)`** z-test

- `list` numbers
- `guess` the average to test
- `spread` known spread

Example: `ztest([5.1,4.9,5.6], 5, 0.4)`

**`propztest(yes, all, guess)`** Test a share

- `yes` how many
- `all` out of how many
- `guess` the share to test

Example: `propztest(58, 100, 0.5)`

**`twopropztest(yes1, all1, yes2, all2)`** Compare two shares

- `yes1` in the first group
- `all1` its size
- `yes2` in the second
- `all2` its size

Example: `twopropztest(45, 100, 60, 100)`

**`pairedttest(before, after)`** Paired t-test

- `before` numbers
- `after` as many

Example: `pairedttest([5,6,7],[4,6,5])`

**`chitest(seen, expected)`** Chi-squared test

- `seen` counts
- `expected` counts

Example: `chitest([18,22,20], [20,20,20])`

**`anova(group, …)`** Compare several groups

- `group` *(as many as you like)* 2 or more lists

Example: `anova([5,6,7],[6,8,9],[9,9,11])`

**`tinterval(list, [sure])`** Interval for an average

- `list` numbers
- `sure` *(may be left out)* 0 to 1 (0.95)

Example: `tinterval([5.1,4.9,5.6,5.2], 0.95)`

**`zinterval(list, spread, [sure])`** Interval for an average, spread known

- `list` numbers
- `spread` known spread
- `sure` *(may be left out)* 0 to 1 (0.95)

Example: `zinterval([5.1,4.9,5.6], 0.4, 0.95)`

**`propinterval(yes, all, [sure])`** Interval for a share

- `yes` how many
- `all` out of how many
- `sure` *(may be left out)* 0 to 1 (0.95)

Example: `propinterval(58, 100, 0.95)`

**`samplesize(within, [sure], [share])`** People needed

- `within` how close it has to be
- `sure` *(may be left out)* 0 to 1 (0.95)
- `share` *(may be left out)* your best guess (0.5)

Example: `samplesize(0.03, 0.95)`

### Everything else you can ask: Theorems

**`theorem(name)`** Look up a theorem

- `name` a name, or one word to search

Example: `theorem(pythagoras)`, `theorem(primes)`

### Everything else you can ask: Waves, links and causes

**`worldsheet(string, s0, s1, t0, t1)`** Area a moving string sweeps out

- `string` where it is, in s and t
- `s0` s from
- `s1` s to
- `t0` t from
- `t1` t to

Example: `worldsheet((cos(s)cos(t), sin(s)cos(t)), 0, 2pi, 0, pi/2)`

**`partscheck(f, g, a, b, cells)`** Integration by parts, exact on dots

- `f` a formula in x
- `g` another
- `a` from
- `b` to
- `cells` how many

Example: `partscheck(sin(x), x^2, 0, 1, 10)`

### Everything else you can ask: Weights, data and choices

**`stateprices(pays, prices)`** State prices in finance

- `pays` what each thing pays in each future
- `prices` today

Example: `stateprices([[1,1],[2,0.5]], [0.95, 1])`

### Everything else you can ask: More

**`maximise(f, [rule, …])`** Biggest value

- `f` what should be as big as it can be
- `rule` *(may be left out)* *(as many as you like)* a condition, like x+y=4

Example: 

**`minimise(f, [rule, …])`** Smallest value

- `f` what should be as small as it can be
- `rule` *(may be left out)* *(as many as you like)* a condition, like x+y=4

Example: 

**`rationalise(number)`** Clear roots from the bottom

- `number` a fraction with roots

Example: 

## Functions and drawing words

These work inside any formula, or on a line of their own. Boxes in [ ] may be left out.

### Work out a formula

| Type | What goes in it | What you get |
|---|---|---|
| `solve(equation, …, [letter], [from], [to])` | equation: one or more equations or inequalities<br>letter: the letter to find<br>from: look from<br>to: and up to | The answers. With two or more equations it finds all letters together |
| `factor(f)` | f: a formula, or a whole number | Written as things multiplied |
| `expand(f)` | f: a formula | Brackets multiplied out |
| `simplify(f)` | f: a formula | The shortest way to write it |
| `partfrac(f)` | f: a fraction in x | Split into simple fractions |
| `inversefunction(f)` | f: a formula in x | The function that undoes it |
| `derivative(f)` | f: a formula in x | Its slope, as a formula. d/dx in front does the same |
| `antiderivative(f)` | f: a formula in x | Its integral, as a formula |
| `int(f, letter, from, to)` | f: a formula<br>letter: like x<br>from: lower end<br>to: upper end | The area under it, as a number |
| `sum(f, letter, from, to)` | f: a formula<br>letter: like n<br>from: first<br>to: last, ∞ works | All of them added |
| `prod(f, letter, from, to)` | f: a formula<br>letter: like n<br>from: first<br>to: last | All of them multiplied |
| `limit(f, letter, to)` | f: a formula<br>letter: like x<br>to: what it moves to | Where it heads |
| `gradient(f)` | f: a formula in x and y, or x, y and z | Its slope in each direction |
| `divergence(part, …)` | part: one part for each letter | How much a flow spreads out |
| `curl(part, …)` | part: one part for each letter | How much a flow spins |
| `laplace(f)` | f: a formula in t | Its Laplace transform, in s |
| `invlaplace(F)` | F: a formula in s | Back to a formula in t |
| `dsolve(equation, [condition, …])` | equation: with y, y′, y″ and so on<br>condition: like y(0)=1 | The formula for y |

### Draw from a formula

| Type | What goes in it | What you get |
|---|---|---|
| `roots(f)` | f: a formula in x | Dots where it is 0 |
| `extrema(f)` | f: a formula in x | Dots at its peaks and dips |
| `inflections(f)` | f: a formula in x | Dots where the bend flips |
| `intersect(f, g)` | f: a curve<br>g: another curve | Dots where they meet |
| `tangent(f, x)` | f: a formula in x<br>x: where | The tangent line there |
| `normalline(f, x)` | f: a formula in x<br>x: where | The line at right angles there |
| `osculating(f, x)` | f: a formula in x<br>x: where | The best-fitting circle there |
| `taylor(f, x, [power])` | f: a formula in x<br>x: where<br>power: highest power | The curve of its power series |
| `fourier(f, [count], [half])` | f: a formula in x<br>count: how many waves<br>half: half the length it repeats over | Its Fourier series |
| `riemann(f, from, to, [bars])` | f: a formula in x<br>from: left end<br>to: right end<br>bars: how many | Bars under it, by the middle |
| `leftsum(f, from, to, [bars])` | f: a formula in x<br>from: left end<br>to: right end<br>bars: how many | Bars by the left end |
| `rightsum(f, from, to, [bars])` | f: a formula in x<br>from: left end<br>to: right end<br>bars: how many | Bars by the right end |
| `lowersum(f, from, to, [bars])` | f: a formula in x<br>from: left end<br>to: right end<br>bars: how many | Bars that stay under |
| `uppersum(f, from, to, [bars])` | f: a formula in x<br>from: left end<br>to: right end<br>bars: how many | Bars that go over |
| `trapezoids(f, from, to, [count])` | f: a formula in x<br>from: left end<br>to: right end<br>count: how many | Area with slanted tops |
| `between(f, g, from, to)` | f: a formula in x<br>g: another<br>from: left end<br>to: right end | The area between them |
| `newton(f, start)` | f: a formula in x<br>start: first guess | Newton’s steps to a root |
| `cobweb(f, start, [steps])` | f: a formula in x<br>start: first value<br>steps: how many | The answer fed back in |
| `bifurcation()` |  | The logistic map’s famous picture |
| `slopefield(slope)` | slope: y′ in x and y | Little slopes all over |
| `ode(slope, start)` | slope: y′ in x and y<br>start: a point | The curve through it |
| `vectorfield(u, v, [w])` | u: arrow along x<br>v: along y<br>w: along z, in 3D | Arrows all over |
| `system(u, v, start)` | u: x′ in x and y<br>v: y′<br>start: a point | The path from it |
| `flow(u, v)` | u: x′ in x and y<br>v: y′ | Moving specks |
| `heat(f)` | f: a formula in x and y, or x, y and z in 3D | A colour map |
| `contours(f, [levels])` | f: a formula in x and y<br>levels: a list of heights | Contour lines |
| `complexplot(f)` | f: a formula in z | Colours show direction, brightness shows size |
| `mandelbrot()` |  | The Mandelbrot set |
| `julia(c)` | c: a complex number | The Julia set of z² + c |
| `basins(f)` | f: the step, in z | Colours each spot by where it ends up |
| `fouriertransform(f)` | f: a formula in x that fades away | Its Fourier transform |
| `fractionalderivative(f, order)` | f: a formula in x<br>order: −3 to 4, 1/2 works | A half slope, for example |

### Points, lines and shapes

| Type | What goes in it | What you get |
|---|---|---|
| `segment(a, b)` | a: one end<br>b: the other | A line between them, and its length |
| `line(a, b)` | a: a point<br>b: another | The endless line |
| `ray(a, b)` | a: where it starts<br>b: a point on it | Half a line |
| `vector(a, b)` | a: tail<br>b: tip | An arrow |
| `circle(middle, radius, [facing])` | middle: a point<br>radius: a number, or a point on it<br>facing: in 3D, the way it faces | A circle. Three points give the circle through them |
| `polygon(corner, …)` | corner: 3 or more points | A polygon with its area |
| `polyline(point, …)` | point: 2 or more points | Joined-up lines |
| `regular(a, b, sides)` | a: one end of a side<br>b: the other<br>sides: how many | A regular polygon |
| `triangle(a, b, c)` | a: first side<br>b: second<br>c: third | The triangle with those sides |
| `arc(middle, start, end)` | middle: a point<br>start: a point<br>end: a point | Part of a circle |
| `semicircle(a, b)` | a: one end<br>b: the other | Half a circle |
| `sector(middle, start, end)` | middle: a point<br>start: a point<br>end: a point | A slice of a circle |
| `ellipse(a, b, p)` | a: one focus<br>b: the other<br>p: a point on it | An ellipse |
| `hyperbola(a, b, p)` | a: one focus<br>b: the other<br>p: a point on it | A hyperbola |
| `parabola(focus, a, b)` | focus: a point<br>a: a point on the base line<br>b: another | A parabola |
| `conic(a, b, c, d, e)` | a: point<br>b: point<br>c: point<br>d: point<br>e: point | The conic through five points |
| `spline(point, …)` | point: 3 or more points | A smooth curve through them |
| `midpoint(a, b)` | a: a point<br>b: another | The point halfway |
| `centroid(corner, …)` | corner: 3 or more points | The balance point |
| `bisector(a, b)` | a: a point<br>b: another | The line halfway between |
| `perpendicular(a, b, p)` | a: on the line<br>b: on the line<br>p: where the new one goes through | A line at right angles |
| `parallel(a, b, p)` | a: on the line<br>b: on the line<br>p: where the new one goes through | A line alongside |
| `anglebisector(a, corner, b)` | a: on one side<br>corner: a point<br>b: on the other side | The line that halves the angle |
| `incircle(a, b, c)` | a: corner<br>b: corner<br>c: corner | The circle inside a triangle |
| `incenter(a, b, c)` | a: corner<br>b: corner<br>c: corner | Its middle |
| `excircle(a, b, c)` | a: corner<br>b: corner<br>c: corner | A circle outside, touching all sides |
| `circumcenter(a, b, c)` | a: corner<br>b: corner<br>c: corner | The middle of the circle through the corners |
| `orthocenter(a, b, c)` | a: corner<br>b: corner<br>c: corner | Where the heights meet |
| `ninepoint(a, b, c)` | a: corner<br>b: corner<br>c: corner | The nine-point circle |
| `eulerline(a, b, c)` | a: corner<br>b: corner<br>c: corner | The line through the centres |
| `hull(point, …)` | point: 3 or more points | The outline round them |
| `voronoi(point, …)` | point: 3 or more points | The area nearest to each |
| `delaunay(point, …)` | point: 3 or more points | Triangles between them |
| `spanningtree(point, …)` | point: 2 or more points | The shortest tree that joins them |
| `roundtrip(point, …)` | point: 3 or more points | The shortest round trip |
| `tangentsfrom(p, middle, radius)` | p: a point<br>middle: of the circle<br>radius: of the circle | Both tangents |
| `commontangents(m1, r1, m2, r2)` | m1: middle<br>r1: radius<br>m2: middle<br>r2: radius | Lines that touch both circles |
| `closest(p, f)` | p: a point<br>f: a formula in x | The nearest point on the curve |
| `invert(p, middle, radius)` | p: a point<br>middle: of the circle<br>radius: of the circle | Its partner through the circle |
| `compass(a, b, middle)` | a: a point<br>b: another<br>middle: a point | A circle with the radius ab, put somewhere else |
| `locus(p, at, [from], [to])` | p: a moving point, by t<br>at: the value of t<br>from: t from<br>to: t to | The path of a moving point |

### Move points and shapes

| Type | What goes in it | What you get |
|---|---|---|
| `reflect(thing, a, [b])` | thing: a point or a whole shape<br>a: a line like x+1, or a point on it<br>b: another point on it | Its mirror image |
| `rotate(thing, middle, angle)` | thing: a point or a whole shape<br>middle: a point<br>angle: in radians, or degrees if you set that | Turned |
| `translate(thing, a, b)` | thing: a point or a whole shape<br>a: start of the arrow<br>b: its end | Slid along |
| `dilate(thing, middle, size)` | thing: a point or a whole shape<br>middle: a point<br>size: how many times | Made bigger or smaller |
| `shear(shape, amount)` | shape: a whole shape<br>amount: how far each step up slides | Slanted |
| `stretch(shape, across, up)` | shape: a whole shape<br>across: times wider<br>up: times taller | Stretched |

### Measure

| Type | What goes in it | What you get |
|---|---|---|
| `distance(a, b)` | a: a point<br>b: another | How far apart |
| `angle(a, corner, b)` | a: on one side<br>corner: a point<br>b: on the other side | The angle |
| `area(corner, …)` | corner: 3 or more points | The area |
| `perimeter(corner, …)` | corner: 3 or more points | The way round |
| `slope(a, b)` | a: a point<br>b: another | The slope between them |

### 3D shapes

| Type | What goes in it | What you get |
|---|---|---|
| `sphere(middle, radius)` | middle: a point<br>radius: a number, or a point on it | A ball |
| `plane(a, b, c)` | a: a point<br>b: a point<br>c: a point | The plane through them |
| `cube(middle, side)` | middle: a point<br>side: length of a side | A cube |
| `box(a, b)` | a: one corner<br>b: the opposite corner | A box |
| `cylinder(a, b, radius)` | a: middle of one end<br>b: middle of the other<br>radius: a number | A cylinder |
| `cone(a, b, radius)` | a: middle of the base<br>b: tip<br>radius: a number | A cone |
| `pyramid(corner, …)` | corner: corners of the base, then the tip | A pyramid |
| `prism(corner, …)` | corner: corners of the base, then the height | A prism |
| `tetrahedron(middle, size)` | middle: a point<br>size: a number | 4 triangles |
| `octahedron(middle, size)` | middle: a point<br>size: a number | 8 triangles |
| `icosahedron(middle, size)` | middle: a point<br>size: a number | 20 triangles |
| `dodecahedron(middle, size)` | middle: a point<br>size: a number | 12 pentagons |
| `torus(middle, big, small)` | middle: a point<br>big: radius of the ring<br>small: radius of the tube | A doughnut |
| `ellipsoid(middle, a, b, c)` | middle: a point<br>a: half-width along x<br>b: along y<br>c: along z | A squashed ball |
| `revolve(f, from, to)` | f: a formula in x<br>from: left end<br>to: right end | The curve spun round the x-axis |
| `tangentplane(f, p)` | f: a surface<br>p: a point | The plane that touches it |
| `meet(a, b)` | a: a surface<br>b: another | The curve where they meet |

### Charts from a list

| Type | What goes in it | What you get |
|---|---|---|
| `histogram(list, [width])` | list: numbers<br>width: of a bar | A histogram |
| `boxplot(list)` | list: numbers | A box plot |
| `dotplot(list)` | list: numbers | A dot plot |
| `barchart(list)` | list: numbers | A bar chart |
| `piechart(list)` | list: numbers | A pie chart |
| `linechart(list)` | list: numbers | A line chart |
| `stepplot(list)` | list: numbers | A step chart |
| `normalplot(list)` | list: numbers | Straight if it is bell-shaped |
| `residualplot(x, y)` | x: numbers<br>y: as many | What the best line misses |

### Lists and averages

| Type | What goes in it | What you get |
|---|---|---|
| `mean(list)` | list: numbers | The average. average() too |
| `median(list)` | list: numbers | The middle one |
| `mode(list)` | list: numbers | The most common one |
| `total(list)` | list: numbers | All added |
| `count(list)` | list: numbers | How many. length() too |
| `min(list)` | list: numbers, or several numbers | The smallest |
| `max(list)` | list: numbers, or several numbers | The biggest |
| `variance(list)` | list: numbers | Spread squared, for a sample |
| `stdev(list)` | list: numbers | Spread, for a sample |
| `varp(list)` | list: numbers | Spread squared, for everyone |
| `stdevp(list)` | list: numbers | Spread, for everyone |
| `mad(list)` | list: numbers | Average distance from the average |
| `iqr(list)` | list: numbers | Spread of the middle half |
| `lowerquartile(list)` | list: numbers | A quarter are below it |
| `upperquartile(list)` | list: numbers | Three quarters are below it |
| `quantile(list, share)` | list: numbers<br>share: 0 to 1 | The value with that share below it |
| `percentile(list, percent)` | list: numbers<br>percent: 0 to 100 | The value with that many % below it |
| `quartile(list, which)` | list: numbers<br>which: 1, 2 or 3 | That quartile |
| `geomean(list)` | list: numbers | Average for things that multiply |
| `harmmean(list)` | list: numbers | Average for speeds |
| `rms(list)` | list: numbers | Root of the average square |
| `skewness(list)` | list: numbers | How lopsided |
| `kurtosis(list)` | list: numbers | How heavy the ends are |
| `corr(a, b)` | a: numbers<br>b: as many | Correlation, −1 to 1 |
| `covar(a, b)` | a: numbers<br>b: as many | How they move together |
| `spearman(a, b)` | a: numbers<br>b: as many | Correlation of their ranks |
| `ttest(a, b)` | a: numbers<br>b: as many, or one number | p-value of a t-test |
| `sort(list, [by])` | list: numbers<br>by: another list to sort by | In order |
| `reverse(list)` | list: numbers | Back to front |
| `unique(list)` | list: numbers | Each one once |
| `cumulative(list)` | list: numbers | Running total |
| `differences(list)` | list: numbers | Steps between neighbours |
| `join(list, …)` | list: lists | One after the other |
| `union(list, …)` | list: lists | In any of them |
| `intersection(a, b)` | a: a list<br>b: another | In both |
| `setdiff(a, b)` | a: a list<br>b: another | In the first only |
| `repeat(list, times)` | list: numbers<br>times: how many | Again and again |
| `shuffle(list, [draw])` | list: numbers<br>draw: another number gives another order | Mixed up |
| `random(count, [draw])` | count: how many, or a list to pick from<br>draw: another number gives others | Random numbers from 0 to 1 |
| `movingaverage(list, width)` | list: numbers<br>width: how many at a time | Smoothed |
| `zscores(list)` | list: numbers | How many spreads from the average |
| `residuals(x, y)` | x: numbers<br>y: as many | What the best line misses |
| `next(list)` | list: numbers | The list moved along by one |

### Whole numbers

| Type | What goes in it | What you get |
|---|---|---|
| `primes(count)` | count: how many | The first primes |
| `divisors(n)` | n: a whole number | All its divisors |
| `primefactors(n)` | n: a whole number | Its prime factors |
| `digits(n)` | n: a whole number | Its digits |
| `pascal(n)` | n: which row | A row of Pascal’s triangle |
| `collatzpath(n)` | n: a whole number | Its way down to 1 |
| `isprime(n)` | n: a whole number | 1 if it is prime |
| `nextprime(n)` | n: a number | The next prime |
| `prevprime(n)` | n: a number | The prime before |
| `prime(n)` | n: which one | The nth prime |
| `primepi(n)` | n: a number | How many primes up to it |
| `divisorsum(n)` | n: a whole number | Its divisors added |
| `isperfect(n)` | n: a whole number | 1 if it is perfect |
| `totient(n)` | n: a whole number | How many below it share no factor |
| `mobius(n)` | n: a whole number | The Möbius function |
| `gcd(a, b)` | a: a whole number<br>b: another | Biggest shared divisor |
| `lcm(a, b)` | a: a whole number<br>b: another | Smallest shared multiple |
| `mod(a, b)` | a: a number<br>b: another | The remainder |
| `modpow(a, power, m)` | a: a number<br>power: a whole number<br>m: the clock size | Power, then remainder |
| `modinverse(a, m)` | a: a number<br>m: the clock size | What undoes a times |
| `ncr(n, k)` | n: how many there are<br>k: how many you pick | Ways to choose |
| `npr(n, k)` | n: how many there are<br>k: how many you pick | Ways to choose, order counts |
| `fact(n)` | n: a number | n! |
| `doublefact(n)` | n: a whole number | n!! |
| `subfactorial(n)` | n: a whole number | Orders with nothing in its place |
| `fib(n)` | n: which one | Fibonacci numbers |
| `lucas(n)` | n: which one | Lucas numbers |
| `catalan(n)` | n: which one | Catalan numbers |
| `bell(n)` | n: how many things | Ways to group them |
| `partitions(n)` | n: a whole number | Ways to split it up |
| `bernoulli(n)` | n: which one | Bernoulli numbers |
| `harmonic(n)` | n: how many | 1 + ½ + ⅓ + … |
| `stirling(n, k)` | n: how many things<br>k: how many groups | Ways to group them |
| `polygonal(sides, n)` | sides: of the shape<br>n: which one | Triangle numbers, square numbers and so on |
| `digitsum(n)` | n: a whole number | Its digits added |
| `collatz(n)` | n: a whole number | Steps down to 1 |
| `dicesum(dice, total)` | dice: how many<br>total: what they make | Chance of that total |
| `birthday(people)` | people: how many | Chance of a shared birthday |

### Everyday functions

| Type | What goes in it | What you get |
|---|---|---|
| `sin(x)` | x: an angle | Sine. cos, tan, sec, csc and cot too |
| `asin(x)` | x: −1 to 1 | The angle. acos, atan, asec, acsc and acot too |
| `sinh(x)` | x: a number | Hyperbolic sine. cosh, tanh, sech, csch, coth, asinh, acosh, atanh, asech, acsch and acoth too |
| `atan2(y, x)` | y: up<br>x: across | The angle of the point (x, y) |
| `sqrt(x)` | x: a number | Square root |
| `cbrt(x)` | x: a number | Cube root |
| `nroot(x, n)` | x: a number<br>n: which root | The nth root |
| `abs(x)` | x: a number | Its size without the sign |
| `sign(x)` | x: a number | −1, 0 or 1 |
| `exp(x)` | x: a number | e to that power |
| `ln(x)` | x: above 0 | Natural logarithm |
| `log(x, [base])` | x: above 0<br>base: of the logarithm (10) | Logarithm |
| `logbase(x, base)` | x: above 0<br>base: of the logarithm | Logarithm to any base |
| `floor(x)` | x: a number | Rounded down |
| `ceil(x)` | x: a number | Rounded up |
| `round(x, [places])` | x: a number<br>places: how many decimals (0) | Rounded |
| `roundto(x, places)` | x: a number<br>places: how many decimals | Rounded |
| `trunc(x)` | x: a number | Without its decimals |
| `frac(x)` | x: a number | Only its decimals |
| `step(x)` | x: a number | 0 below 0, 1 from 0 up |
| `sinc(x)` | x: a number | sin(x)/x |
| `sigmoid(x)` | x: a number | An S from 0 to 1 |
| `hav(x)` | x: an angle | Haversine |
| `versin(x)` | x: an angle | 1 − cos x |
| `real(z)` | z: a complex number | The real part. imag, conj, arg too |
| `deadzone(x, [low], [high])` | x: a push, −1 to 1<br>low: nothing below (0.125)<br>high: full above (0.925) | What a joystick gives |
| `stickx(x, y, [low], [high])` | x: push across<br>y: push up<br>low: nothing below (0.125)<br>high: full above (0.925) | The x of a round dead zone. sticky gives the y |

### Letters that remember

| Type | What goes in it | What you get |
|---|---|---|
| `backlash(a, gap)` | a: a slider<br>gap: how loose the fit is | Moves only once the gap is taken up |
| `latch(a, low, high)` | a: a slider<br>low: turns off here<br>high: turns on here | 1 or 0 |
| `highest(a)` | a: a slider | The most it has ever been |
| `lowest(a)` | a: a slider | The least it has ever been |
| `before(a)` | a: a slider | What it was before the last change |
| `lastway(a)` | a: a slider | 1 going up, −1 going down |

### Chance curves

| Type | What goes in it | What you get |
|---|---|---|
| `normalpdf(x, [middle], [spread])` | x: a number<br>middle: 0 if left out<br>spread: 1 if left out | Height of the bell curve |
| `normalcdf(x, [middle], [spread])` | x: a number<br>middle: 0 if left out<br>spread: 1 if left out | Chance to be below x |
| `normalinv(p, [middle], [spread])` | p: a chance<br>middle: 0 if left out<br>spread: 1 if left out | The value with that chance below it |
| `tpdf(x, free)` | x: a number<br>free: degrees of freedom | t curve |
| `tcdf(x, free)` | x: a number<br>free: degrees of freedom | Chance to be below x |
| `tinv(p, free)` | p: a chance<br>free: degrees of freedom | The value |
| `chipdf(x, free)` | x: a number<br>free: degrees of freedom | Chi-squared curve |
| `chicdf(x, free)` | x: a number<br>free: degrees of freedom | Chance to be below x |
| `chiinv(p, free)` | p: a chance<br>free: degrees of freedom | The value |
| `fpdf(x, a, b)` | x: a number<br>a: free on top<br>b: free below | F curve |
| `fcdf(x, a, b)` | x: a number<br>a: free on top<br>b: free below | Chance to be below x |
| `finv(p, a, b)` | p: a chance<br>a: free on top<br>b: free below | The value |
| `exppdf(x, [rate])` | x: a number<br>rate: 1 if left out | Waiting-time curve |
| `expcdf(x, [rate])` | x: a number<br>rate: 1 if left out | Chance to be below x |
| `expinv(p, [rate])` | p: a chance<br>rate: 1 if left out | The value |
| `uniformpdf(x, [from], [to])` | x: a number<br>from: 0 if left out<br>to: 1 if left out | Flat curve |
| `uniformcdf(x, [from], [to])` | x: a number<br>from: 0 if left out<br>to: 1 if left out | Chance to be below x |
| `binompdf(k, n, p)` | k: how many wins<br>n: how many tries<br>p: chance of a win | Chance of exactly k |
| `binomcdf(k, n, p)` | k: how many wins<br>n: how many tries<br>p: chance of a win | Chance of k or fewer |
| `binominv(chance, n, p)` | chance: 0 to 1<br>n: how many tries<br>p: chance of a win | The number of wins |
| `poissonpdf(k, average)` | k: how many<br>average: usual number | Chance of exactly k |
| `poissoncdf(k, average)` | k: how many<br>average: usual number | Chance of k or fewer |
| `poissoninv(chance, average)` | chance: 0 to 1<br>average: usual number | The number |
| `geompdf(k, p)` | k: which try<br>p: chance of a win | First win on try k |
| `geomcdf(k, p)` | k: which try<br>p: chance of a win | First win by try k |
| `hypergeompdf(k, all, wins, draws)` | k: wins drawn<br>all: how many there are<br>wins: how many are wins<br>draws: how many you draw | Drawing without putting back |
| `nbinompdf(k, wins, p)` | k: losses<br>wins: how many wins you wait for<br>p: chance of a win | Losses before that many wins |
| `lognormalpdf(x, [middle], [spread])` | x: above 0<br>middle: 0 if left out<br>spread: 1 if left out | Lognormal curve. lognormalcdf and lognormalinv too |
| `gammapdf(x, shape, [scale])` | x: above 0<br>shape: a number<br>scale: 1 if left out | Gamma curve. gammacdf and gammainv too |
| `betapdf(x, a, b)` | x: 0 to 1<br>a: a number<br>b: a number | Beta curve. betacdf and betainv too |
| `weibullpdf(x, shape, [scale])` | x: above 0<br>shape: a number<br>scale: 1 if left out | Weibull curve. weibullcdf too |
| `cauchypdf(x, [middle], [spread])` | x: a number<br>middle: 0 if left out<br>spread: 1 if left out | Cauchy curve. cauchycdf too |
| `logisticpdf(x, [middle], [spread])` | x: a number<br>middle: 0 if left out<br>spread: 1 if left out | Logistic curve. logisticcdf too |
| `trianglepdf(x, from, peak, to)` | x: a number<br>from: lowest<br>peak: most likely<br>to: highest | Triangle curve |

### Special functions

| Type | What goes in it | What you get |
|---|---|---|
| `gamma(x, [from])` | x: a number<br>from: for the upper part only | Gamma function |
| `beta(a, b)` | a: a number<br>b: a number | Beta function |
| `betaregularized(a, b, x)` | a: a number<br>b: a number<br>x: 0 to 1 | Share of the beta function |
| `gammaregularized(a, x)` | a: a number<br>x: a number | Share of the gamma function |
| `digamma(x)` | x: a number | Slope of ln gamma |
| `polygamma(n, x)` | n: which slope<br>x: a number | Further slopes |
| `erf(x)` | x: a number | Error function. erfc and erfinv too |
| `besselj(n, x)` | n: which one<br>x: a number | Bessel J |
| `bessely(n, x)` | n: which one<br>x: a number | Bessel Y |
| `airyai(x)` | x: a number | Airy Ai. airybi too |
| `lambertw(x, [branch])` | x: a number<br>branch: 0 or −1 (0) | Undoes x·eˣ |
| `zeta(x)` | x: a number | Riemann zeta |
| `sinintegral(x)` | x: a number | Sine integral. cosintegral too |
| `expintegral(x)` | x: a number | Exponential integral |
| `fresnels(x)` | x: a number | Fresnel S. fresnelc too |
| `legendre(n, x)` | n: which one<br>x: a number | Legendre polynomial |
| `chebyshev(n, x)` | n: which one<br>x: a number | Chebyshev polynomial |
| `hermite(n, x)` | n: which one<br>x: a number | Hermite polynomial |
| `laguerre(n, x)` | n: which one<br>x: a number | Laguerre polynomial |
| `ellipk(m)` | m: 0 to 1 | Elliptic integral K. ellipe gives E |
| `jacobisn(x, m)` | x: a number<br>m: 0 to 1 | Jacobi sn. jacobicn and jacobidn too |
| `kepler(M, e)` | M: mean anomaly<br>e: how stretched, 0 to 1 | Solves Kepler’s equation |

### Hearing, chances and genes

| Type | What goes in it | What you get |
|---|---|---|
| `mel(hz)` | hz: a pitch | In mel. frommel goes back |
| `bark(hz)` | hz: a pitch | In Bark. frombark goes back |
| `erbrate(hz)` | hz: a pitch | In ERB. fromerb goes back |
| `logit(p)` | p: a chance | Log odds. expit goes back |
| `probit(p)` | p: a chance | Spreads from the middle |
| `haldane(r)` | r: crossover rate | Centimorgans. kosambi too |
| `wet(heat, share)` | heat: in °C<br>share: 0 to 1 | Water in air, for the moist air grid |

### Money

| Type | What goes in it | What you get |
|---|---|---|
| `payment(rate, times, loan)` | rate: for each time<br>times: how many<br>loan: what you borrow | What you pay each time |
| `futurevalue(rate, times, save, [now])` | rate: for each time<br>times: how many<br>save: each time<br>now: what you have (0) | What you will have |
| `presentvalue(rate, times, pay, [end])` | rate: for each time<br>times: how many<br>pay: each time<br>end: paid at the end (0) | What it is worth today |
| `periods(rate, pay, loan)` | rate: for each time<br>pay: each time<br>loan: what you borrow | How long to pay it off |
| `interestrate(times, pay, loan)` | times: how many<br>pay: each time<br>loan: what you borrow | The rate you are paying |
| `compound(start, rate, times, years)` | start: what you have<br>rate: a year<br>times: times a year<br>years: how long | What it grows to |

### Tables of numbers

| Type | What goes in it | What you get |
|---|---|---|
| `det(table)` | table: square | Determinant |
| `inverse(table)` | table: square | Inverse |
| `transpose(table)` | table: any | Rows become columns |
| `trace(table)` | table: square | The diagonal added |
| `rank(table)` | table: any | How many rows count |
| `rref(table)` | table: any | Row reduced |
| `matmul(a, b)` | a: a table<br>b: another | Multiplied |
| `eigenvalues(table)` | table: square | Eigenvalues |
| `eigenvectors(table)` | table: square | Eigenvectors |
| `charpoly(table)` | table: square | Characteristic polynomial |
| `identity(n)` | n: 1 to 12 | 1s down the diagonal |
| `nullspace(table)` | table: any | What it sends to 0 |
| `columnspace(table)` | table: any | What its columns reach |
| `rowspace(table)` | table: any | What its rows reach |
| `lu(table)` | table: square | LU parts |
| `qr(table)` | table: any | QR parts |
| `svd(table)` | table: any | Singular values, U and V |
| `diagonalize(table)` | table: square | Diagonal form |
| `norm(table)` | table: any | Its length |
| `dot(a, b)` | a: an arrow<br>b: another | Dot product |
| `cross(a, b)` | a: an arrow<br>b: another | Cross product |

### Sound

| Type | What goes in it | What you get |
|---|---|---|
| `tone(hz)` | hz: a pitch | Plays it |
