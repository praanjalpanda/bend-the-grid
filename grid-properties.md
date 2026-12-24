# Grid properties: what is in the app

Checked against your catalogue on 25 December 2026. Every slider was moved through the real page, in 2D and 3D, and the picture changed each time. Two settings only show in some cases: the direction of an axis that points straight up does nothing, and a few sliders stay grey until the setting they depend on is used.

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
| Focal curves, caustics | Show where neighbouring lines meet |
| Jacobian, angle, Tissot, dilatation, aspect, convergence | Colour the grid by, Show how small circles stretch |
| Third family, multigrids | Extra families of lines |
| Locks: orthogonal, conformal, equal-area, straight | Keep this true |
| Chebyshev, rhombic, harmonic, Hencky–Prandtl, separable | About this grid says when they hold |

## Left out, and why

- **Locks for Chebyshev, harmonic, Hencky–Prandtl, Egorov, circular and planar cells.** Only the first three have a check here. No small set of sliders keeps them true, except the plain grid.
- **Facts about one curve:** vertices, total curvature, evolutes, affine and projective curvature. They describe a line, not a grid.
- **Laplace invariants, Killing tensors, Blaschke curvature, holonomy, writhe.** They would be numbers with nothing to see on the graph.
- **Cyclidic systems and ovals with 3 or more foci.** Not built.
- **Heat maps in 3D.** The 3D numbers are in About this grid, at one address.
