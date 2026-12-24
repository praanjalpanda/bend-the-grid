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

## A fact about a curve is a property of an axis

Work out a fact, such as "how far does this line turn in all?", for every line of one axis. Then it belongs to the axis: it is the same for all its lines, it grows or shrinks steadily, or it goes up and down. That is how the app shows them.

## Left out, and why

- **Locks for separable, Egorov and planar cells.** The settings that keep them can't be combined freely, so a lock would have to switch off nearly everything.
- **Projective curvature.** It needs so many slopes of slopes that rounding swamps the answer.
- **Blaschke curvature.** The app's third family is always the diagonals, and for diagonals it is always 0.
- **Holonomy.** On a flat sheet it says the same as the index of a special point.
- **Killing tensors.** They say if a grid is separable, which the app already checks directly.
