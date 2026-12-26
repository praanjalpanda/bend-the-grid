// ---------- what goes in each box of every command, in plain words. The Properties panel and the documentation are both made from this ----------
// name | G the grid, A an axis, P a point, C a curve, S the page, R the ruler, T time, D 3D space, - something else | box=what it is; box?=may be left out (what is used then); box...=as many as you like. Two ways to fill it: a || between them
// @ at the end says where it comes from by itself: @x @y @p the point, @z the point as x + iy, @o all your points, @i its index, @f the graph as a formula, @F as an equation, @H as a height, @C as a path, @R as an area, @u @v as a flow, @K as whatever kind of curve it is, @a @b the part of it that is drawn
const INPUTS_TEXT=`domain|C|f=a formula in x@f
range|C|f=a formula in x@f
discontinuities|C|f=a formula in x@f
asymptotes|C|f=a formula in x@f
period|C|f=a formula in x@f
parity|C|f=a formula in x@f
maximize|-|f=what should be as big as it can be@f;rule?...=a condition, like x+y=4
minimize|-|f=what should be as small as it can be@f;rule?...=a condition, like x+y=4
maximise|-|f=what should be as big as it can be@f;rule?...=a condition, like x+y=4
minimise|-|f=what should be as small as it can be@f;rule?...=a condition, like x+y=4
addressparts|A|address=the memory address, 0x… works too;line=bytes in one cache line, or the page size;sets=how many sets the cache has, 1 for a page
dnaspan|A|first=first letter, counted from 1;last=last letter, counted from 1
newtonpolygon|C|curve=a polynomial in x and y@F
tropicalcurve|-|curve=a polynomial in x and y@F
valuation|P|number=a whole number or a fraction;prime=the prime to divide by||f=a formula in one letter
weightedprojective|P|numbers=the numbers of the point;weights=a whole weight for each
mutate|-|table=whole numbers with opposite signs across the middle;values=a starting number for each row;where=which row to change, one step after another
linemeet|A|a=a point on the first line;b=another point on it;c=a point on the second line;d=another point on it
quaternionline|P|a=first quaternion [w, x, y, z];b=second quaternion
momentmap|P|numbers=the point’s numbers
liesphere|-|c1=middle of the first circle;r1=its radius;c2=middle of the second;r2=its radius
armfreedom|P|L1=length of the first arm;L2=length of the second arm;angle1=first joint, in degrees;angle2=second joint, in degrees
motionfield|P|spot=where it is in the picture, 1 focal length = 1@p;depth=how far away it is;move=how the camera moves [x, y, z];turn=how the camera turns [x, y, z]
opticalflow|P|right=how brightness changes to the right, one number a pixel;up=how it changes upwards;time=how it changes in time
ambisonics|P|left=degrees to the left;up=degrees up
steering|G|count=how many microphones;gap=how far apart, in metres;angle=the angle to listen to, in degrees;pitch=in Hz;speed?=speed of sound (343)
waveguide|G|a=one side of the pipe, in metres;b=the other side;m=half waves across the first side;n=half waves across the second;frequency=in Hz;speed?=speed of the wave (light, 299792458)
gaussbeam|A|waist=narrowest half-width of the beam;wavelength=in the same unit;distance=how far along the beam
slowness|G|speed=speed straight down;epsilon=Thomsen’s ε;delta=Thomsen’s δ;angle=the wave’s angle from straight down, in degrees
upward|G|length=length of one ripple;height=how much higher up you measure
husimi|P|level=which level of the spring, from 0;x=place;p=momentum
detectorspot|P|x=towards the middle of the ring;y=up;z=along the beam
readings|P|point=the point to read@p;axis...=the direction of each axis, as many as the point has numbers
clockadd|T|a=a whole number;b=another one;size=how many dots the clock has
radicalaxis|P|c1=middle of the first circle;r1=its radius;c2=middle of the second;r2=its radius
screwsteps|A|n=steps in a full turn, 1 to 24;slide=how many nths of a cell each step rises
movingframe|P|path=a path in t, like (cos(t), sin(t), t)@C;t=where on the path
convergence|G|lat=latitude, in degrees@y;lon=longitude;middle=the map’s middle line
forkdistance|A|arm1=which arm the first spot is on;d1=how far out it is;arm2=which arm the second is on;d2=how far out
boostaxes|A|speed=the other observer’s speed, between −1 and 1 of light
wobble|A|tip=how far the axis is tipped, in degrees;turn=how long one trip round takes;time=when
scaletype|A|kind=nominal, ordinal, interval, ratio, logratio, absolute or cyclic
numberworld|A|kind=real, whole, rational, complex, modular, padic, dual, finitefield, hyperreal, surreal, tree, longline or twoorigins
calendars|T|date=a day, like 2026-12-25
stereotaxic|P|bregma=where the front skull mark is [x, y, z];lambda=where the back skull mark is;place=the spot to measure
qspace|G|b=the b-value, in s/mm²;big=Δ, time between the pushes, in ms;small=δ, how long each push lasts, in ms
diffusiontensor|P|table=a 3 by 3 table of how water spreads
fibrespread|P|directions=a list of directions [x, y, z]
corticaldepth|P|inner=area of the inner surface;outer=area of the outer surface;share=share of the volume, 0 to 1
probesite|P|channel=the channel’s number, from 0;columns=how many columns the probe has;rowgap=gap between rows, in µm;colgap?=gap between columns (same as the row gap)
homunculus|A|part=a body part, like thumb, lips or foot
arclength|C|f=a formula in x@f;a=from x@a;b=to x@b
volume|-|f=a formula in x@f;a=from x;b=to x
surfacearea|C|f=a formula in x@f;a=from x;b=to x
averagevalue|C|f=a formula in x@f;a=from x;b=to x
simpson|-|f=a formula in x@f;a=from x;b=to x;n?=how many strips (10)
curvature|P|f=a formula in x@f;x=where@x
implicitderivative|P|equation=an equation in x and y@F
hessian|-|f=a formula in x and y@H
jacobian|-|part...=the parts of a map, in x and y
laplacian|-|f=a formula in x and y@H
directionalderivative|P|f=a formula in x and y@H;spot=where@p;direction=which way to go, as an arrow
lineintegral|-|field=the arrow field (part, part);path=a path in t@C;a=t from;b=t to
limitright|P|f=a formula@f;letter=the letter that moves;to=what it moves to@x
limitleft|P|f=a formula@f;letter=the letter that moves;to=what it moves to@x
eulermethod|P|slope=y′ as a formula in x and y;start=where it starts@p;step=size of one step;n?=how many steps (10)
rungekutta|P|slope=y′ as a formula in x and y;start=where it starts@p;step=size of one step;n?=how many steps (10)
bisection|-|f=a formula in x@f;a=left end;b=right end, where f has the other sign
doubleint|-|f=a formula in x and y;low=y from, may use x;high=y to, may use x;a=x from;b=x to
geohash|P|lat=latitude;lon=longitude;letters?=how many letters (9)
stwocell|P|lat=latitude;lon=longitude;level?=how fine, 0 to 30
healpix|P|nside=how many cells along one side of a base cell, a power of 2;up=degrees up;along=degrees along
cubeface|P|direction=an arrow [x, y, z]
fisheye|P|direction=an arrow [x, y, z], z straight ahead;focal=focal length, in pixels
disparity|P|focal=focal length, in pixels;gap=how far apart the cameras are;shift=how far the spot moves between the pictures, in pixels
epipolar|P|table=the 3 by 3 fundamental matrix;spot=the spot in the first picture@p
lightfield|P|a=where the ray crosses the first plane@p;b=where it crosses the second;gap=distance between the planes;depth=how far on to look
fromgeohash|P|code=the letters of a geohash
automaton|G|rule=the rule’s number, 0 to 255;steps?=how many rows (40);kind?=reversible, random, one at a time, or sums;chance?=for random: how likely a cell obeys, 0 to 1 (0.5)
cellrule|G|rule=a formula: a is the left neighbour, b the cell, c the right one, p what the cell was before;steps?=how many rows (20);start?=the first row (one 1)
life|G|start=glider, another name, or a list of cells;steps?=how many steps (0);born?=how many neighbours wake a cell ([3]);stay?=how many keep it alive ([2,3])
blockautomaton|G|start=a list of cells, or a name;steps?=how many steps (20);rule?=critters, balls or turns (critters)
netautomaton|G|links=pairs of dots that are joined;on=dots that start lit;born=how many lit neighbours wake a dot;stay=how many keep it lit;steps=how many steps
hyperautomaton|G|sides=sides of each tile;corner=how many tiles meet at a corner;born=counts that wake a tile;stay=counts that keep it;steps=how many steps
neighbourswap|G|a=one end of the wall;b=its other end;length?=how long the new wall is (as before)
tissuecell|G|corners=the corners of the cell, in order;area?=the area it wants (what it has);shape?=the shape number it wants (3.81)
dividecell|G|corners=the corners of the cell, in order;angle?=which way the halves lie, in degrees (its long way)
morphogen|G|spread=how fast the signal spreads;decay=how fast it fades;edge=how much there is at the edge;marks=the amounts to look for
fluxmap|P|flux=a formula in x and y@H;spot=the spot to ask about@p;reach?=how far to look (6)
magneticisland|P|width=full width of the island;across=how far from its middle you are;angle=the angle along the chain, in degrees
fluxtube|G|field=field here;radius=radius here;field2=field further on;angle?=angle it hits the wall at, in degrees (90)
drainage|G|heights=a table of heights;show?=1 flow, 2 stream order, 3 height above the stream, 4 distance to it (1);stream?=how many cells make a stream
faultstress|P|stress=a 3 by 3 table: east, north, up;strike=in degrees;dip=in degrees
directororder|P|angles=directions, in degrees
stats|-|list=numbers
frequencytable|-|list=numbers
stemplot|-|list=numbers
linearfit|-|x=the x values;y=the y values
chance|-|name=normal, t, chi, f, exponential, uniform, lognormal, gamma, beta, weibull, cauchy, logistic, triangle, binomial, poisson, geometric, hypergeometric or negativebinomial;from=lowest value;to=highest value;number?...=the numbers that shape it, like the middle and the spread
fisherrao|P|p=chances that add up to 1;q=another such list
alphacoords|P|p=chances, each above 0;alpha=which coordinates, −1 to 1
bellgap|P|m1=middle of the first bell curve;s1=its spread;m2=middle of the second;s2=its spread
portfolio|P|returns=what each is expected to earn;spread=table of how they vary together;safe?=what is earned without any risk
bondrisk|P|face=face value;coupon=yearly interest, in %;yield=yield, in %;years=years left
yieldcurve|-|level=long-run rate;slope=short end against long end;hump=size of the hump;where=where the hump sits, in years
leastcost|G|costs=a table: the cost of each cell;start=[row, column];end=[row, column]
phylotree|P|branch...=the branches with their lengths, like (A:1,B:2):1, C:3
molarmass|-|formula=a formula like C6H12O6
balance|-|reaction=both sides, joined by =
hough|P|point...=points@o
hilbert|G|order=how many times to fold it, 1 to 6
hilbertindex|P|order=how many times it is folded;x=column, from 0@x;y=row, from 0@y
hilbertpoint|P|order=how many times it is folded;place=how far along the line, from 0
morton|P|x=a whole number@x;y=another one@y
mortonpoint|P|code=the shuffled number
wachspress|P|corners=the corners of the shape;spot=a spot inside@P
meanvalue|P|corners=the corners of the shape;spot=a spot inside@P
flatindex|P|place=the cell, counted from 0;sizes=how many cells along each side
fromflatindex|P|number=the place in the long row;sizes=how many cells along each side
ellipticadd|P|a=the a in y² = x³ + ax + b;b=the b;p=first point [x, y];q=second point;prime?=count round this prime
ellipticmultiple|P|a=the a in y² = x³ + ax + b;b=the b;p=the point [x, y];n=how many times;prime?=count round this prime
montgomery|-|a=the A in By² = x³ + Ax² + x;b=the B
padic|A|number=a whole number or fraction;prime=a prime under 100;digits?=how many digits (10)
darboux|G|table=a table that changes sign across its diagonal
jinvariant|P|x=sideways part of the second side@x;y=its height, above 0@y
bspline|-|point...=the handles of the curve@o
nurbs|-|points=rows of [x, y, weight];power?=the power of the curve (3)
braille|-|text=what to write
residue|P|f=a formula in z;spot=where
poles|-|f=a formula in z
laurent|P|f=a formula in z;spot=where;terms?=how many powers (3)
harmonicconjugate|G|f=a formula in x and y@H
quaternion|P|a=[w, x, y, z];b?=a second one, to multiply
miller|G|x=where the plane cuts the first axis, in cells;y=the second axis;z=the third, infinity if never
dspacing|G|plane=Miller indices [h, k, l];cell=[a, b, c, α, β, γ], angles in degrees
reciprocallattice|G|cell=[a, b, c, α, β, γ], angles in degrees
fractional|P|place=[x, y, z];cell=[a, b, c, α, β, γ], angles in degrees
fromfractional|P|place=how many cells along a, b and c;cell=[a, b, c, α, β, γ], angles in degrees
bondangle|P|a=one atom;middle=the atom in the middle;b=the other atom
dihedral|P|a=first atom;b=second;c=third;d=fourth
zmatrix|-|atoms=one row [x, y, z] for each atom
fromzmatrix|-|rows=one row for each atom: distance, angle, twist
jacobicoords|P|masses=one for each body;places=one row for each body
delocalized|-|atoms=one row [x, y, z] for each atom
chainframes|A|points=the corners of the chain, one row each
ramachandran|P|phi=first twist, in degrees;psi=second twist, in degrees
foldk|P|wave=the wave’s numbers;cell=the sides of the reciprocal cell, one row each
brillouinzone|G|a=one side of the flat cell;b=the other side
kpoint|P|lattice=sc, fcc, bcc or hex;name?=the spot’s letter, like L or X (all of them)
edwards|P|d=the d in x² + y² = 1 + dx²y²;p=first point;q=second point
zoneaxis|A|p=first plane [h, k, l];q=second plane
polyspherical|P|masses=one for each body;places=one row for each body
guidingcentre|P|place=[x, y, z];speed=[x, y, z];field=magnetic field [x, y, z];charge?=charge ÷ mass (1)
taup|G|thickness=of each layer;speeds=wave speed in each layer;distance=how far away you listen
ballmodes|-|l=how many waves round the ball;count?=how many notes (5)
grain|G|along=stiffness along the grain;across=stiffness across it;shear=stiffness in shear;squeeze=Poisson’s ratio;angle=turned from the grain by, in degrees
boneaxes|A|far=the far joint [x, y, z];inner=inner bump at the near end;outer=outer bump at the near end
sitegrid|G|site=stakes on the site’s grid, one row each;map=the same stakes on the map;spot=a spot on the site grid
panorama|P|direction=[x ahead, y left, z up];width=width of the whole picture, in pixels
brokenfit|-|f=a formula in x@f;a=from x;b=to x;pieces=how many pieces;power=power of the curve on each
chebfit|-|f=a formula in x, on −1 to 1@f;power=how many waves
tensortrain|-|numbers=all the numbers in one row;sizes=how long each side of the block is
knotinsert|-|knots=the knots, going up;points=the handles;at=where to add one
raisedegree|-|points=the handles
basisbumps|G|knots=the lines, going up. Repeat one to stack it;power=power of the spline
zoombumps|G|power=power of the spline, 1 to 4;from=where the fine part starts, 0 to 10;to=where it ends
polyweights|P|corners=the corners of the shape;spot=a spot inside@p;dial?=0 Wachspress, 1 mean value, 2 harmonic (1)
entropyweights|P|corners=the corners of the shape;spot=a spot inside@p
chordweights|P|corners=the corners of the shape;spot=a spot inside@p
scatterfit|P|data=rows of [x, y, value];narrow=how narrow the bells are;spot=where to read it@p
movingfit|P|data=rows of [x, y];reach=how far “nearby” goes;x=where to read it@x
particledensity|P|places=where the particles are;reach=size of one particle;x=where to read it@x
slopeweights|P|places=the spots you know;x=where you want the slope@x;which=1 slope, 2 its slope, and so on
gridnodes|A|kind=equal, gauss, lobatto, chebyshev, leja and more;count=how many spots
sparsegrid|G|level=how fine
curvenumbers|P|f=a formula in x@f;x=where@x
evolute|C|f=a formula in x@f
involute|C|path=a path in t@C;t0?=where the string starts to come off (0)
parallelcurve|C|f=a formula in x, or a path@f;distance=how far away
pedalcurve|P|f=a formula in x, or a path@f;point?=the point to drop onto the tangents ((0, 0))@p
ribaucour|-|path=a path in t;radius=the size of the rolling circle, in t
cesaro|C|bend=the bend as a formula in s, the length so far
whewell|C|angle=the direction as a formula in s, in radians
supportcurve|C|h=distance from the middle to the tangent facing t
curvegenus|C|curve=an equation in x and y@F
shapemodes|-|shape...=three or more shapes, each a list of corners
elasticdistance|C|first=a path in t;second=another path;a?=t from (0);b?=t to (1)
distances|R|a=first spot;b=second spot@p;power?=any power, 1 or more
windtime|G|from=first place;to=second place;speed=your own speed;wind=the wind, as an arrow
gapround|A|a=first number;b=second number;turn?=size of a full turn (360)
joineddistance|S|kind=1 tube, 2 Möbius strip, 3 doughnut, 4 Klein bottle, 5 projective plane;width=of the sheet;height=of the sheet;a=first spot;b=second spot
bendangle|G|here=how slow this side is;there=how slow the other side is;angle=from the line straight across, in degrees
conecircle|P|arms=how many lines meet;radius=of the circle;angle=between two lines, in degrees
balltriangle|G|a=first side, in degrees;b=second side;c=third side;radius?=of the ball (1)
curvedtriangle|G|sides=three sides;curvature=above 0 a ball, 0 flat, below 0 a saddle
cellintegral|G|f=a formula in x and y@H;a=first corner;b=second;c=third;d=fourth;spots=how many spots each way, 1 to 20
gridbytes|G|across=dots across;up=dots up;bits=for each number, up to 64;width=how wide the picture is
slicetime|G|table=how lengths go, time first and counted below 0
gradesizes|G|sizes=the cell sizes, in a row;most=how many times bigger a neighbour may be
metriccells|G|table=how fine the mesh should be;area?=area to cover (1)
cageweights|P|cage=the corners of the cage;spot=a spot inside@p
elementshapes|P|spots=3, 6 or 10 for a triangle, 4, 8, 9, 12 or 16 for a square;at=where in the element
layershapes|G|power=highest power, 1 to 10
evenball|G|weight=a formula in x, y and z, above 0 on the ball;cells?=how many each way (12)
centermanifold|P|slow=x′ as a formula;fast=y′ as a formula
legendretransform|-|f=a formula in x@f;slope?=one slope to read
odesystem|-|table=one row for each thing that changes;start=where each starts
wavekind|G|a=in front of u_xx;b=in front of u_xy;c=in front of u_yy
wavecarried|P|speed=speed of the gas;sound=speed of sound;gamma?=γ of the gas (1.4)
birkhoff|P|w=how fast small swings go;a=in front of q³;b=in front of q⁴
heisenberg|P|a=first move [x, y, z];b=second move
sidewaysdistance|P|x=how far across@x;y=how far along@y;z=how far up
conformalpoint|P|a=a point@p;b?=a second one
gaussmap|P|f=a surface z = f(x, y)@H;x=where@x;y=and@y
offsetarea|-|area=of the shape;edge=length of its edge;r=how far to grow it
surfaceframe|P|f=a surface z = f(x, y)@H;x=x along the path, in t;y=y along the path;t=where on the path
envelope|C|family=an equation with t in it;a?=t from (−10);b?=t to (10)
beltrami|P|X=where x goes;Y=where y goes;x=where@x;y=and@y
similaritycurvature|P|path=a path in t@C;t=where on it
cornerexponent|P|angle=inside the shape, in degrees
contourtree|G|f=a height, in x and y@H;a?=the square starts at (−5);b?=and ends at (5)
schwarzian|P|f=a formula in x@f;x=where@x
commute|G|a=first move, a part for each letter;b=second move;spot?=where to try it
motionrule|-|energy=moving minus stored energy, in x, y and their speeds v, w;now?=[x, v] or [x, y, v, w]
stresspath|P|top=squeeze from above;side=squeeze from the sides;slope?=M of the failure line;most?=the most it was ever squeezed
pseudotorsion|P|a=C4′;b=P;c=C4′;d=P;e=C4′
vivaldi|P|a=first computer [x, y, height];b=second computer;delay?=a measured delay
puiseux|P|curve=an equation in x and y@F;spot?=where ((0, 0))@p
howbent|G|grid=a name from Ready-made, or two rules like (x+y/2, y);x0?=x from. Left empty, I pick a part that fits (-1);x1?=x to (1);y0?=y from (0);y1?=y to (2)
gridgap|G|first=a name, or two rules like (x+y/2, y);second=the other grid;x0?=x from. Left empty, I pick a part that fits (-1);x1?=x to (1);y0?=y from (0);y1?=y to (2)
gridwalk|G|grid=a name, or two rules like (x+y/2, y);from=the first address, like (0,1);to=the second address
breakdistance|R|from=one spot;to=the other;slide=how far one side slid;direction?=which way the break runs, in degrees. 0 is up (0);where?=how far the break is from the middle (0)
bestgrid|G|curve=a formula in x, or a path like (2cos(t), sin(t))@f
roughgrid|G|smooth=how smooth the lines are, between 0 and 1;height?=how high the first wave is (0.35)
randomgrid|G|shake=how far spots are shaken;reach=how far one shake reaches;gap?=how far apart two spots are (1)
foldchance|G|grid=a name, or two rules like (x+y/2, y);shake=how far spots are shaken;reach=how far one shake reaches, in steps of the grid;x0?=x from. Left empty, I pick a part that fits (-1);x1?=x to (1);y0?=y from (0);y1?=y to (2)
indexdistance|P|index=the point’s index;from=the first address;to=the second address;strength?=the point’s strength (1)
pointruler|P|points=each as [x, y, index], in a list;spot=where@p;strength?=strength of the whole grid (1)
landmarks|P|from=landmarks as (x, y), in a list;to=where each one goes;spot=what else to move@p
foldaddress|P|share=what is left after each squeeze, between 0 and 0.5;code=0s and 1s with a dot, like 1011.0110
threebody|P|masses=2 to 5 masses, in a list;places=where each starts;speeds=how each moves;time?=how long (10)
reebgraph|G|surface=an equation in x, y and z@F;direction?=which way to slice ((0, 0, 1))
sky|P|systems=like equatorial to galactic, or just one of them;along=right ascension, longitude or azimuth;up=declination, latitude or altitude;more?...=a year, or your latitude and the sidereal time
pdesolve|-|equation=like u_t = u_xx;condition?...=like u(0,t) = 0 or u(x,0) = sin(x)
foldcorner|S|angles=between the creases, in degrees;open?=how far one crease is folded, in degrees
treedistance|P|a=inner branch lengths of the first tree;b=of the second;same=1 if both branch the same way, else 0
mergetree|G|heights=a row of heights
cusp|P|a=in front of x²/2;b=in front of x
axisblur|G|theta=how much x and y differ when swapped;width?=how well x is known
ultrametric|R|prime=a prime;numbers=whole numbers||table=your own table of distances
bottleneck|G|sides=sides of each cell;corner=cells at each corner||link...=links by their two ends
wavefit|G|spacing=in wavelengths;angle?=where the beam points, in degrees (0)
lacunarity|G|table=a table of numbers from 0 up
latinsquare|G|size=2 to 15
evenness|G|pattern=square, hex, shaken, apart, random, or your own list of spots
finiteplane|S|prime=how many numbers there are;slope?=slope of the line to draw (1)
skewfamily|G|across=how far a line moves in x for each step in z;up=how far it moves in y
codestrength|G|layout=rotated, planar or toric;size?=cells across (3)
cellreuse|G|channels=how many sets of channels;loss?=how fast the signal fades, a power (4)
weave|G|over=threads it goes over;under?=threads it goes under (same);shift?=how far each row moves along (1)
gridwaves|G|cells=how many cells one wave covers, 2 or more
timestep|G|spacing=between two dots;speed=of the wave, or how fast it spreads;directions?=1, 2 or 3 (2)
slopeorder|G|places=the dots you use, in steps;which?=1 slope, 2 its slope (1)
meshquality|G|corners=a list of spots;cell...=each cell by the numbers of its corners
wholesteps|G|lengths=the lengths you would like;rule...=a number for each length, so that they add up to 0
cubecheck|G|rule=an equation with x, y, w, z and a, b
sweptcells|G|move=where the address (x, y) is at time t;corner=corner of the cell;time?=how long (0.5)
cellsperlevel|G|name=HEALPix, S2, H3, ISEA3H, ISEA4H, HTM, webmap or Geohash;level?=how fine (8)
mapscore|G|map=equirectangular, mercator, gallpeters, sinusoidal, mollweide, hammer, kavrayskiy, winkel, equalearth, lambert, equidistant, stereographic, or your own (x, y)
netfacts|G|link...=links by their two ends
barframe|G|joints=a list of spots;bars=pairs of joint numbers||across=joints across, 2 to 10;up?=joints up (same)
walkreturn|D|dimensions=1 to 12
fractaldimension|G|sizes=the size of each copy, between 0 and 1
pagecolumns|G|width=of the page;columns=how many, 1 to 48;gap?=between them (0);edge?=on each side (0)
tiling|G|name=cells round a corner, like 4.8.8, or just 3, 4, 5 or 6
tilingfacts|G|name=cells round a corner, like 4.8.8
percolate|G|share=how many cells are open, 0 to 1;size?=cells across, 5 to 80 (40);draw?=another number gives another try (1)
gridsteps|G|moves=4, 8, king, knight, bishop, hex, or a list like [[1,0],[0,1]];steps?=how many, 1 to 12 (4)
arraystrength|G|runs=one row for each test
powerflow|G|in=power going in at each place, minus for used;line...=[from, to, how much it resists]
discrepancy|G|spots=halton, hammersley, grid, random, golden, or a list of spots from 0 to 1;count?=how many (100)
rodgap|G|radius?=of a rod, in steps, up to 0.5 (0.2);inside?=ε of the rod (8.9);outside?=ε round it (1);grid?=square or triangle (square)
webfacts|G|family...=a formula that stays the same along each line. A spot at the end says where to look
surfacenet|G|surface=three formulas in two letters;spot=where@p
rulerfacts|R|E=in front of dx²;F=half of what is in front of dx dy;G=in front of dy²;spot?=where@p
leafkinds|G|slope=a number, or a formula in y that repeats every 1
gridclass|G|table=where one step along x and one along y end up
moire|G|spacing=of the first grid;turn=of the second, in degrees;spacing2?=of the second (same)
crosspoints|G|points=rows of [x, y, index];arms?=how many a cross has (4)
pagekind|S|page=plane, ball, torus, tube, mobius, klein, projective, or a number of handles
group|-|name=like Z6, D4, S4, A5, Q8, Dic3, F21 or Z2xZ4
groupsoforder|-|size=how many elements
penrose|G|steps?=how many times to cut the tiles
wallpaper|G|name=p1, p2, pm, pg, cm, pmm, pmg, pgg, cmm, p4, p3, p4m, p4g, p3m1, p31m, p6 or p6m
meshholes|G|face...=each face by its corners, in order
lamenet|G|rules=where (u, v, w) goes, three formulas;spot=which address
quadnet|G|a=first corner;b=second;c=third;d=fourth
cornercone|P|a=first edge leaving the corner [x, y, z];b=second;c=third;d=fourth
sheets|S|curve=a polynomial in x and y, set to 0
roundflow|-|radius=of the ball;dimension=1 for a circle, 2 for a ball’s surface
kinkpair|-|a=first number, not 0;b=second number;time?=when (0)
mirrorthrough|P|curve=an equation in x and y@F;spot=the spot to mirror@p
curveflow|C|shape=the corners of a closed shape;how?=shorten, keep area, spread, elastic or grain (shorten);time?=how long (0.5);grain?=for grain: how many directions (2)
persistence|G|spots=2 to 36 spots
cutlocus|R|surface=three formulas in u and v;start=where to start from
meshedit|G|change=collapse, split, flip, fuse, spike or open, with the corners;face...=each face by its corners
knot|-|name=like trefoil or 5_2||p=turns one way;q=turns the other way||braid=a list like [1,-2,1,-2]
lattice|G|a=first arrow;b=second arrow;c?=third arrow||name=square, hexagonal, cubic, bcc, fcc, D4, E8 or Leech
hasse|-|number=a whole number
net|-|solid=cube, tetrahedron, octahedron, dodecahedron or icosahedron
stokes|P|numbers=the four Stokes numbers, brightness first
majorana|P|real=numbers from the highest state down;imaginary?=their imaginary parts (0)
bethe|G|ring=how many spins;numbers=one for each flipped spin
gantry|A|gantry=in degrees;collimator?=in degrees (0);couch?=in degrees (0);distance?=from the source, in cm (100)
workoffset|A|offset=corner of the workpiece [x, y, z];point=point in the program;turn?=in degrees (0);tool?=length of the tool (0)
toolpoint|P|wrist=where it is [x, y, z];turn=roll, pitch and yaw, in degrees;tip=the tip, seen from the wrist
turnmatch|G|grid=square, hex or cubic;sigma?=which match to draw, like 5. For cubic, the axis [h, k, l]
softcells|G|spot=where@p;width?=how wide the soft edge is, in steps (0.5)
vanishing|G|a=first corner of a tile in a picture;b=second;c=third;d=fourth
latticescore|G|spots=how many, 2 to 5000;steps?=the steps, like [1,21] (the best ones up to 600 spots)
pressurecheck|G|cells=how many across, 3 to 10
texeldensity|G|dots=how many dots wide the picture is;share=how much of its width the wall uses;width=how wide the wall is
insecteye|G|lens=width of one lens, in µm;radius=of the eye, in mm;colour?=wavelength, in µm (0.5)
ppm|A|shift=in parts per million;machine=the magnet’s frequency, in MHz
fick|P|right=degrees right;up=degrees up
helmholtz|P|right=degrees right;up=degrees up
talbot|G|spacing=between the lines;wavelength=in the same unit
gradientdir|A|row=the way a row of the picture runs;column=the way a column runs;direction=the direction, on the picture’s axes
eeg|P|spot...=names of spots, like C3 or Fz
truthtable|-|logic=letters with and, or, not
venn|-|logic=letters with and, or, not
circuit|-|logic=letters with and, or, not
nationalgrid|G|grid=the name, like Swiss LV95. On its own it shows the grid;lat?=latitude;lon?=longitude
fromnationalgrid|G|grid=the name;east=metres east;north=metres north
mapgrid|G|proj=a PROJ line from the EPSG list;lat=latitude;lon=longitude
plss|P|township=like T2N;range=like R3W;section=1 to 36;parts?=quarters and halves, smallest first
dominion|P|quarter=NE, NW, SE or SW;section=1 to 36;township=its number;range=its number;meridian=like W4
lookangle|P|lat=your latitude;lon=your longitude;slat=latitude under the satellite;slon=longitude under it;height=its height, in km
barycentre|P|date=a day;hour?=UTC
stretches|P|table=where one step right and one step up end up
cracktip|P|open=how strongly it is opened, K₁;slid=how strongly it is slid, K₂;distance=from the tip;angle=from straight ahead, in degrees
gridstretch|G|table=a 2 by 2 table, the same across its diagonal
elementspot|P|a=first corner;b=second;c=third;d=fourth;s=−1 to 1 one way;t=−1 to 1 the other way
fabric|P|angles=directions, in degrees
chainshape|-|bead...=the beads, in order
wormchain|-|length=of the chain;stiff=how far it keeps its direction
equivalence|P|fuel=mass of fuel;air=mass of air;needs=air each kilogram of fuel needs
scalardissipation|P|diffusivity=how fast things mix;slope=how steeply the mixture changes
moistair|P|heat=in °C;wet=how full of water, in %;pressure?=in kPa (101.325)
platesneeded|-|ease=how much easier the first one boils;top=share wanted at the top;bottom=share at the bottom;feed=share in what goes in;reflux=how much is sent back;q?=how liquid the feed is (1)
pourbaix|P|volts=voltage at pH 0;electrons=how many take part;protons=how many H⁺ take part;pH=where
corrosion|P|v1=resting voltage of the metal;i1=its resting current;s1=volts for 10 times more current;v2=resting voltage of what eats it;i2=its resting current;s2=its volts for 10 times more
independent|-|arrow...=arrows
jordan|-|table=a square table
facelist|G|face...=each face by its corners, in order
dualcell|G|a=first corner;b=second;c=third
edgeflip|G|a=one end of the edge;b=its other end;c=the corner on one side;d=the corner on the other side
cutcell|G|shape=a formula that is below 0 inside;middle=of the cell@p;side=of the cell
regrid|G|averages=one for each old cell;count=how many new cells
multigrid|G|cells=8, 16, 32 and so on up to 512
inversivedistance|-|c1=middle of the first circle;r1=its radius;c2=middle of the second;r2=its radius
circlepacking|G|triangle...=each triangle by its corners
subdivide|G|solid=cube, tetrahedron or octahedron;how?=catmull, loop, butterfly, root3 or doosabin (catmull);rounds?=0 to 4 (2)
cellcode|P|numbers=three whole numbers
mirrorgrid|G|name=A2, B2, G2, or a bigger one up to E8;kind?=affine, finite and more (affine)
hypertiling|G|sides=sides of each tile, inf works;corner=how many meet at a corner, inf works
mirrorhoneycomb|G|p=sides of a face;q=faces at a corner of a solid;r=solids round an edge;more?...=further numbers
horogrid|G|spacing?=between lines (0.5);kind?=1 horocycles, 2 even distances (1)
socolar|G|sizes?=how many sizes of triangle, 1 to 5 (4)
timetriangles|G|moments=how many slices of time;triangles=in each strip;draw?=another number gives another one (1)
clr|P|shares=the parts of a mix
ilr|P|shares=the parts of a mix
fromilr|P|numbers=from ilr
pca|A|table=one row for each thing, one column for each number
copula|-|a=a list;b=another as long
featuremap|P|numbers=1 to 6 numbers
reactionextent|P|reaction=minus for used up, plus for made;start=how much of each there is;how?=how far it has gone (as far as it can)
spectrallayout|G|links=pairs of dots
dualprices|P|earns=what each thing earns;uses=a table of what each uses;limits=how much of each there is
hexindices|A|plane=three or four Miller indices;second?=another plane, for the angle between
rotamer|P|twist...=each twist, in degrees
basestep|P|axes1=3 by 3 table of the first base pair;place1=where it is;axes2=table of the second;place2=where it is
vibrations|-|masses=one for each atom;springs=a square table
delves|P|masses=three;a=first place;b=second;c=third
transportplan|-|have=what each place has;need=what each place needs;costs=a table, a row for each place that has some
blurredplan|-|have=what each place has;need=what each place needs;costs=a table;blur=how much
transportmap|-|first=how much there is at x;second=how much is wanted at x;a=from;b=to
middlepile|-|piles=one row for each pile;weights?=one for each pile (equal)
belltransport|P|middle1=of the first cloud;spread1=its table;middle2=of the second;spread2=its table
slicedistance|-|a=a list of spots;b=another with as many
growormove|P|a=size of the first heap;b=of the second;gap=between them;far?=how far counts as far (1)
codebook|-|numbers=a list;count=how many stand-ins
powerdiagram|G|spots=a list;weights?=one for each (0)
fairshare|G|spots=a list;shares?=how much each should get (equal)
evencells|G|spots=how many, or a list;rounds?=how often to even them out (30)
bluenoise|G|gap=smallest gap, 0.2 to 4;draw?=another number gives another one (1)
farthestpoints|G|count=how many, 2 to 200
vowel|P|F1=first formant, in Hz;F2=second formant, in Hz
pitch|P|note=like A4 or F#3, or a frequency in Hz
tonnetz|P|a=first chord, like C or F#m;b?=second chord
orbitvariables|P|a=size of the orbit;e=how stretched, 0 to 1;i=tilt, in degrees;node=crossing point Ω;peri=nearest point ω;M=how far along, in degrees;pull?=μ (1)
fromequinoctial|P|p=size;f=first number;g=second;h=third;k=fourth;L=angle, in degrees
properelements|P|e=how stretched the orbit is;angle=its direction, in degrees;forced=the part the planets force;fangle=its direction
hillframe|P|place1=of the first craft;speed1=of the first;place2=of the second;speed2=of the second
clohessy|P|place=[out, along, across];speed=[out, along, across];turn=how fast the orbit turns, in radians a second;time=how long
cosmology|P|z=redshift;H?=Hubble’s constant (67.66);matter?=share of matter (0.3111)
kustaanheimo|P|numbers=four numbers
sundisk|P|date=a day;lon?=of a spot on the Sun, in degrees;lat?=its latitude
earthecliptic|P|date=a day;x=in au, from the Sun;y=in au;z=in au
sunmagnetic|P|lon=longitude of the spot;lat=its latitude;plon=longitude of the magnetic pole;plat=its latitude
magnetosphere|P|date=a day;hour=UTC;x=in GSE;y=in GSE;z=in GSE
pseudorapidity|P|angle=from the beam, in radians
rapidity|P|energy=of the particle;push=along the beam
twiss|P|beta=β of the beam;alpha=α of the beam;particle=[place, angle]
blochmix|P|chances=one for each state;arrows=one row for each state
stateangles|P|parts=each part as [real, imaginary]
naturalparams|P|middle=of the bell curve;spread=above 0
scattering|P|wavelength=of the ray;angle=how far it is turned, in degrees
photon|P|wavelength=in nanometres
ramanshift|P|in=light in, in nanometres;out=light out, in nanometres
pitchclass|P|notes=MIDI numbers, 60 is middle C
chromosome|P|chromosome=1 to 22, X or Y, or the one long number;base?=place on it
talairach|P|x=right, in mm;y=forward;z=up
mni|P|x=right, in mm;y=forward;z=up
fourvector|P|numbers=[energy, x, y, z]
mandelstam|P|a=first particle in [E, x, y, z];b=second in;c=first out
dalitz|P|mass=of what decays;a=mass of the first piece;b=second;c=third;s=mass² of the first two together
schmidt|P|table=a row for each state of the first system
twistor|P|place=[t, x, y, z];direction=two numbers for the way the light goes;other?=another place on the same ray
nulltetrad|P|mass=of the black hole;distance=from its middle
jones|P|x=part along x, i works;y=part along y
polarizer|P|light=four Stokes numbers;angle=of the filter, in degrees
waveplate|P|light=four Stokes numbers;angle=of the plate, in degrees;delay=in degrees
gaussfactor|P|a=whole number@x;b=in front of i@y
eisenfactor|P|a=whole number@x;b=in front of ω@y
cyclotomic|-|n=1 to 200
finitefield|A|prime=a prime;power=how many digits
hexspot|P|spot=where@p;side?=length of a side (1)
modulatedchain|A|step=between two atoms;wave=waves in each step;size=how far they shift;phase?=in turns (0)
honeycomb|G|upright=length of the upright rib;slanted=length of the slanted one;angle=how far it leans up, in degrees
rotatingsquares|G|side=of a square;angle=gap between two squares, 0 to 90°
bandgap|G|m1=first mass;m2=second mass;spring=stiffness
barcount|G|joints=how many;bars=how many;dimensions=2 or 3
foldtiling|G|fold=5 to 14;lines?=lines each way (3);shift?=slide them (0)
pinwheel|G|steps?=0 to 5 (3)
rauzy|G|points?=10 to 3000 (1500)
cutproject|G|slope?=of the line (0.618);width?=of the strip (1);shift?=slide the strip (0)
crystalcell|D|name=sc, bcc, fcc, hcp or diamond
utm|P|lat=latitude;lon=longitude
fromutm|P|zone=like 31 N;east=metres east;north=metres north
mgrs|P|lat=latitude;lon=longitude;digits?=0 to 5 (5)||code=a whole reference
ecef|P|lat=latitude;lon=longitude;height=in metres
fromecef|P|x=in metres;y=in metres;z=in metres
geomagnetic|P|lat=latitude;lon=longitude
fromgeomagnetic|P|lat=magnetic latitude;lon=magnetic longitude
hthree|P|lat=latitude;lon=longitude;size=0 huge to 15 tiny||code=a cell’s code
stateplane|P|lat=latitude;lon=longitude;zone?=name of the zone (found for you)
fromstateplane|P|zone=its name;east=metres east;north=metres north
indiagrid|P|lat=latitude;lon=longitude
fromindiagrid|P|east=metres east;north=metres north
enu|P|lat=of the place;lon=of the place;height=in metres;yourlat=where you stand;yourlon=where you stand;yourheight=in metres
fromenu|P|east=metres;north=metres;up=metres;yourlat=where you stand;yourlon=where you stand;yourheight=in metres
ups|P|lat=latitude;lon=longitude
fromups|P|half=N or S;east=metres east;north=metres north
osgrid|P|lat=latitude;lon=longitude
fromosgrid|P|reference=like TQ 30035 80034
heights|P|lat=latitude;height=from GPS, in metres;geoid=sea level above the smooth Earth, in metres
timeprism|P|start=where you began;end=where you ended;time=how long you had;speed=your top speed
isovist|P|from=where you stand@p;walls=rows of [x, y, x, y];reach?=how far you see (10)
variogram|-|places=where;values=what was measured;width=how wide each group of distances is
lagdistance|G|across=step across;up=step up;direction=where things stay alike longest, in degrees;times=how many times longer
spectralangle|P|a=one spectrum;b=another
turnsround|P|spot=the spot@p;corner...=corners of the loop
plucker|-|a=an arrow of 3 to 6 numbers;b=another
subspaceangles|-|a=arrows of the first plane, one row each;b=arrows of the second
frame|A|arrows=one row each
flag|A|arrows=one row each
fubinistudy|P|a=a state;b=another
bloch|P|real=the two real parts;imaginary=the two imaginary parts
berryphase|P|path=arrows as t goes round;a?=t from (0);b?=t to (2π)
berrycurvature|P|field=three formulas in x and y;x=where@x;y=and@y
quantummetric|P|field=three formulas in x and y;x=where@x;y=and@y
chern|G|field=three formulas in x and y, repeating every 2π
su2loop|G|a=first field [x, y, z];b=second field
procrustes|-|a=the corners of a shape;b=another with as many
shapebetween|-|a=the corners of a shape;b=another with as many;t?=0 the first, 1 the second (0.5)
meanshape|-|shape...=two or more shapes
meshflux|G|field=three formulas in x, y and z;a=one corner of the box;b=the opposite corner
nijenhuis|G|table=formulas in x, y and z
haantjes|G|table=formulas in x, y and z
fock|P|counts=how many particles in each place;energy?=one step for each place
ladder|-|size=2 to 12
mds|G|distances=a square table
tsne|G|table=one row for each thing;neighbours?=how many to look at
sunangle|P|lat=latitude;lon=longitude;date=a day;hour=UTC
planet|P|name=mercury to neptune;date=a day;hour?=UTC (0)
orbit|P|a=size;e=how stretched, 0 to 1;i=tilt, in degrees;node=crossing point;peri=nearest point;place=along it, in degrees;pull?=GM (1)
orbitelements|P|x=place;y=place;z=place;u=speed along x;v=speed along y;w=speed along z;pull?=GM (1)
precess|P|along=right ascension, year 2000;up=declination, year 2000;year=1000 to 3000
hourangle|P|time=sidereal time, in degrees;along=right ascension
eci|P|x=metres;y=metres;z=metres;date=a day;hour?=UTC (0)
longestday|P|lat=latitude
clime|G|hours=length of the longest day, 12 to 24
planetographic|P|planet=mercury to neptune, or moon;lat=latitude measured at the middle
nodescores|P|link...=links by their two ends
edgecurvature|P|link...=links by their two ends
trianglecenter|P|a=first corner;b=second;c=third;what=a number from Kimberling’s list, 1 to 21, or a point@p
radicalcenter|P|c1=middle of the first circle;r1=its radius;c2=middle of the second;r2=its radius;c3=middle of the third;r3=its radius
instantcenter|P|a=a point on the piece;va=its speed;b=another point;vb=its speed
fitinfluence|P|x=the numbers, or a row for each answer;y=the answers
lonelyscore|P|point...=points, then how many neighbours to look at@o
intrinsicdimension|P|points=one in each row
uncertaintyellipse|P|table=how the guess varies;middle?=of the guess ((0, 0))@p;share?=how much to hold (0.95)
lidarpoint|P|flags=the flag byte;class?=what it hit;strength?=how strong the echo is;angle?=of the scan;source?=which line it came from
creasecurve|P|corners=of the shape;sharp=0 to 1 for each corner
bevelcorners|P|corners=of the shape;shares=0 to 1 for each corner;width=of the cut
skinpoint|P|point=the point@p;weights=one for each bone;moves=rows of middle x, middle y, turn in degrees, slide x, slide y
fontcurve|P|points=rows of [x, y, 1 on or 0 off the outline]
defectenergy|P|cost=in eV;charge=of the defect;fermi=Fermi level, in eV;heat=in kelvin
sitefactor|P|full=0 to 1;wobble=U, in Å²;gap=between planes, in Å
hybridmix|P|angle=between two bonds, 90 to 180°
handcentre|P|a=most important neighbour [x, y, z];b=second;c=third;d=least important
densitypoint|P|cloud=how thick it is, in x, y and z;spot=where
sitedefect|P|what=what sits there: an atom, vacancy, electron or hole;where=the atom that belongs there, or i for a gap;charge?=charges of the atoms
bondsum|P|atom=the atom in the middle;other=its neighbours;lengths=of the bonds, in Å;length0?=the usual length for a full bond
oxidation|P|formula=like KMnO4
wallprices|P|goal=what should be biggest;rule...=conditions, like x+y<=4. A spot right after the goal tests that one
paretofront|P|points=a number for each goal, one row each;signs?=1 for more, −1 for less (all 1)
gamebalance|P|row=what the row player gets;column?=what the column player gets (the opposite)
slopeaspect|P|f=a height, in x and y@H;spot=where@p
peaks|G|f=a height in x and y, or a table@H
cornerscore|P|picture=brightness, as a table;strict?=how strict (0.04)
blobsize|P|f=brightness, in x and y@H;spot=where@p;most?=biggest blur to try (6)
fingerprint|P|f=brightness, in x and y@H;spot=where@p;size?=of the patch (1)
foundagain|P|a=spots in one picture;b=spots in the other;close=how close counts as the same
colourspot|P|colour=[red, green, blue], 0 to 255
colourgap|P|a=a colour;b=another
hotspots|G|table=9 to 900 numbers
framegap|P|lat=latitude;lon=longitude;frame=1 Britain, 2 Europe, 3 North America, 4 Japan, 5 Germany, 6 India, 7 Russia and so on
routemeasure|P|route=its corners;measures=one for each corner, nan if unknown;at=the measure to find
fractionfit|P|number=any number@x
tropicalpoint|P|point=whole numbers or fractions@p;prime=a prime
digitcheck|P|number=pi, e, or any formula;digits?=how many to count
orderfacts|A|step...=[1,2] means 1 is below 2
comparepoints|P|a=first point;b=second@p
hubness|P|points=one in each row;neighbours?=how many to look at (3)
supportpoints|P|a=one group of spots;b=the other group
likelihoodat|P|list=your numbers;point=the one to explain
linkcolours|G|link...=links by their two ends
spotset|G|spots=3 to 60 spots
pagerank|P|link...=[1,2] is a link from 1 to 2
layouttrust|G|data=one row for each thing;layout=its spot on the page;neighbours=how many to look at
polarline|P|conic=a curve of degree 2@F;point=the point@p
harmonicpartner|P|a=first point;b=second;c=one more on the same line
scalecentre|P|c1=middle of the first circle;r1=its radius;c2=middle of the second;r2=its radius
brocard|P|a=first corner;b=second;c=third
contactorder|P|f=a formula in x@f;g=another;x=where they meet@x
phaserule|P|substances=how many;phases=how many
waterphase|P|heat=in kelvin;pressure=in pascal
vacuumvalue|P|a=in front of φ²/2;b=in front of φ⁴/4, above 0
scalinglaws|P|nu=ν;eta=η;dimension=how many directions
swapphase|P|filling=a number, like 1/3
extremepoint|P|shape=a formula that is 0 or less inside;spot=where@p
lookalikes|P|line...=lines of a drawing by their ends
escapetime|P|map=a formula in z;start=where@z;far?=how far counts as gone (2)
toldapart|P|region...=groups of points, like [1,2]. A last number adds more points
purestate|P|table=a square table, the same across its diagonal
smallball|P|curvature=scalar curvature there;dimension=of the space;radius=of the ball
gravityzone|P|distance=between the two;small=the small mass;big=the big mass;yours?=how far from the small one you are
lightcones|P|a=an event (place, time)@p;b?=another
blackhole|P|radius=how far from the middle;mass?=counted as a length (1)
stresspoint|P|table=a 3 by 3 table, pulls on the diagonal
holestress|P|pull=far away;radius=of the hole;spot=where@p
holeraise|P|across=half-width across the pull;along=half-width along it
notchexponent|P|angle=of solid stuff round the tip, above 180°
flowpoint|P|u=speed along x@u;v=speed along y@v;spot=where@p;density?=of the stuff (1000)
gaspoint|P|heat=in kelvin;pressure=in pascal;mass=of an atom, in grams a mole
standingwave|P|length=of the string;speed=of the wave;note=1, 2, 3 and so on
gaitphase|P|percent=of one full step
centroidal|P|part...=mass, x, y, z, then speed three ways
contactmodes|P|place...=[x, y, then the way out of the wall]
windaxes|A|speed=[forward, right, down]
bodyrates|A|roll=in degrees;pitch=in degrees;rates=how fast roll, pitch and yaw change
orientation|A|phi1=first Bunge angle, in degrees;Phi=second;phi2=third
texture|G|grains=three Bunge angles each;blur?=2 to 60 degrees (10);ask?=the direction to ask about ([0,0,0])
rodrigues|A|vector=axis times tan of half the turn
dualquaternion|P|axis=to turn about;angle=in degrees;slide=[x, y, z];point=the point to move
exponentials|P|joint...=axis, speed at the middle, turn in degrees. The last list is the tip at rest
wrench|P|push...=a push, then where it acts, in pairs
graspcheck|P|finger...=[x, y, then the way in]. The last number is the grip
effectivepotential|P|pull=stored energy, in one letter;spin=angular momentum;mass=of the body
strikedip|P|strike=compass direction of a level line;dip=how steep, in degrees;rake?=a line on the layer
twoplanes|P|a=[strike, dip] of the first;b=of the second
slantrange|P|distance=along the beam, in km;tilt=up, in degrees;height?=of the radar, in km (0)
geostrophic|P|place=km east and north;wind=m/s east and north;lat=latitude
platemotion|P|plat=latitude of the pole;plon=its longitude;speed=degrees in a million years;lat=of the place;lon=of the place||plate=its name;lat=of the place;lon=of the place;other?=another plate, or how many million years
nad|P|lat=latitude;lon=longitude
fromnad|P|lat=latitude;lon=longitude
joincheck|P|left=the piece on the left@f;right=the piece on the right;at=where they meet@x;at2?=where the right one starts (same)
seamcheck|G|left=rule of the first grid (X, Y);right=rule of the second;address=a spot on the seam;address2?=its address on the second (same)
delaypath|P|rule=x′, where x is now and w is a while ago;before=what x was before the start;delay=how long ago;time?=how long to run (10 delays)
errorgrowth|P|f=a formula in x@f;x=where@x
roundstep|P|number=how far from 0@x;close?=how close to a centre there (0)
conecap|S|angle=round the tip, in degrees;area=of the cap
looptwist|P|surface=an equation in x, y and z@F;spot=where@p;out=how far out to walk||cone=the word cone;angle=the angle round its tip, in degrees
nextterms|-|number...=the start of a sequence
floquet|-|table=formulas in t;time=how long until it repeats
returnmap|P|u=x′ in x, y and t;v=y′;time=how long until the push repeats;start?=where ((1, 0))@p
melnikov|-|drag=how much it is slowed;push=how strong the push is;speed=how fast the push swings
relation|-|a=an equation, or a point;b=another;c?...=more points
conicparts|C|conic=a curve of degree 2@F
spectrogram|-|f=a formula in x@f;window?=how wide a piece to listen to (1)
scalogram|-|f=a formula in x@f
wigner|-|f=a formula in x@f
cepstrum|-|list=4 to 512 numbers
nyquist|-|loop=a formula in s
bode|-|loop=a formula in s
polezero|-|loop=a formula in s
phaseportrait|G|u=x′ in x and y@u;v=y′@v;reach?=how far to draw (5)
hopfrings|G|rings?=2 to 24 (8);p?=turns one way (1);q?=turns the other way (1)
completesquare|-|f=a quadratic, or a circle@F
polydiv|-|top=a polynomial;bottom=another
coefficients|-|f=a polynomial@f
degree|C|f=a polynomial@f
discriminant|-|f=a polynomial@f
numerator|-|f=a fraction@f
denominator|-|f=a fraction@f
combine|-|f=a sum of fractions@f
interpolate|-|point...=2 to 10 points@o
substitute|-|f=a formula;letter=which letter;value=what to put there
rationalize|-|number=a fraction with roots
rationalise|-|number=a fraction with roots
trigexpand|-|f=a formula with sin and cos@f
trigcombine|-|f=a formula with sin and cos@f
solveint|-|equation=in 2 letters, with whole numbers
groebner|-|f...=polynomials
eliminate|-|equation...=equations, then the letter to get rid of
resultant|-|f=a polynomial;g=another;letter?=which letter (x)
prove|-|claim=an equation or inequality
allsolutions|-|equation=in one letter
exactform|P|number=with as many digits as you have@x
numberline|A|rule=an inequality in one letter
semitones|A|a=a pitch, in Hz;b=another
vocaltract|A|areas=of each piece, in cm², throat first;length=in cm
haar|-|list=2, 4, 8, 16 … numbers
scalespace|G|list=numbers;blur=how much
phasecongruency|-|list=4 to 512 numbers
chordrole|P|key=like C or Am;chord=like G7
cyclepoint|P|map=a formula in z;start=where@z
landingrays|P|c=the c in z² + c;point=on its Julia set@z;rays?=how many to find, up to 8 (6)
lyapunov|P|map=a formula in x@f;start=where@x
rotationnumber|G|map=a formula in x, one turn is 1;start?=where (0)
bifurcationtype|P|f=x′ with x and one other letter;x=where;a=value of the other letter;steps?=any number, if f is a step and not a speed
lagrangepoints|G|share=the lighter one's share of the whole mass, up to 0.5
hillsphere|P|orbit=size of the orbit;stretched=0 to 1;small=mass of the planet;big=mass of its sun
lightorder|P|a=an event (time, place);b=another
stepmap|A|value=the number;from=start of the range;to=its end;steps=what each step gives;owner?=1 if a break belongs to the step below
onewaydistance|R|from=where you start;to=where you go;up=cost of 1 forward;down=cost of 1 back
opticsign|A|x=slowing along x;y=along y;z?=along z
wrapto|A|value=the number;from=where the circle is cut;to=one full turn on;owner?=1 to write the cut as the top end
climb|A|value=the number;from=start of a lap;to=its end;low=value at the start;high=value at the end;rise?=climb for each lap (high − low)
quasiticks|A|slope=of the hidden axis;count?=how many ticks (8);shift?=slide the strip (0)
forkrule|A|slopes=going out along each arm;value?=at the fork (0);pull?=strength of the pull (0)
liefactor|A|a=first number;b=second number;drawn1=size it is drawn;drawn2=size of the second
middlescale|A|m1=size of 1 on the first scale;m2=on the last;gap=how far apart they are
bestrange|A|low=smallest number;high=biggest;zero?=1 if 0 has to show
clocktwice|T|time=like 2016-11-06 01:30;place=like America/New_York
linking|G|a=a closed path in t;b=another
surfacecurvature|P|f=a surface z = f(x, y)@H;x=where@x;y=and@y
willmore|-|surface=three formulas in u and v;end?=u and v go from 0 to (2π)
umbilics|-|surface=an equation in x, y and z@F
ruled|-|curve=a path in t@C;direction=of the line at each t;t?=where to look (0.7)
linefamily|P|flow=arrows in x, y and z;spot?=where
godbillonvey|G|P=first part, in x, y and z;Q=second;R=third
tetracyclic|P|x=where@x;y=and@y;r?=a radius, for a circle
pentaspherical|P|x=where;y=and;z=and;r?=a radius, for a ball
ztest|-|list=numbers;guess=the average to test;spread=known spread
propztest|-|yes=how many;all=out of how many;guess=the share to test
twopropztest|-|yes1=in the first group;all1=its size;yes2=in the second;all2=its size
pairedttest|-|before=numbers;after=as many
chitest|-|seen=counts;expected=counts
anova|-|group...=2 or more lists
tinterval|-|list=numbers;sure?=0 to 1 (0.95)
zinterval|-|list=numbers;spread=known spread;sure?=0 to 1 (0.95)
propinterval|-|yes=how many;all=out of how many;sure?=0 to 1 (0.95)
samplesize|-|within=how close it has to be;sure?=0 to 1 (0.95);share?=your best guess (0.5)
siderealtime|T|date=a day;hour=UTC;lon?=your longitude (0)
theorem|-|name=a name, or one word to search
hyperspherical|P|numbers=2 to 50 numbers
fromhyperspherical|P|numbers=the distance, then the angles
rotation|D|turn=a 3 by 3 table, or a quaternion [w, x, y, z]
eulerangles|D|a=first angle;b=second;c=third;order?=like zyx or zxz (zyx)
axisangle|A|axis=[x, y, z];angle=how far to turn
inertia|A|places=one row for each weight;masses?=one for each (1)
principalaxes|A|table=3 by 3, the same across its diagonal
denavit|A|joints=rows of turn, slide, length, tilt
worldtoscreen|P|spot=[x, y, z];camera=where it is;at=what it looks at;angle=up and down, in degrees;wide=width over height;near=closest it sees;far=farthest
screentoworld|P|spot=[−1 to 1, −1 to 1, depth];camera=where it is;at=what it looks at;angle=up and down, in degrees;wide=width over height;near=closest it sees;far=farthest
cayleyklein|A|turn=a quaternion [w, x, y, z]
geotransform|G|numbers=left edge, pixel width, slant, top edge, slant, pixel height;pixel=[column, row]
topixel|G|numbers=left edge, pixel width, slant, top edge, slant, pixel height;place=[x, y] on the map
dicomspot|P|corner=of the picture [x, y, z];row=the way a row runs;column=the way a column runs;size=of a pixel;pixel=[row, column]
jointangles|A|table=the second bone's axes, as columns
mohr|P|x=pull along x;y=pull along y;shear=between them
screw|D|axis=to turn about;point=on that axis;angle=how far to turn;slide=along the axis
fromscrew|D|table=4 by 4
pinhole|P|spot=[right, down, ahead];focal=focal length, in pixels;middle=of the picture, in pixels
hopfcoordinates|P|numbers=four numbers
shocktube|P|left=[density, speed, pressure];right=the same;gamma?=γ of the gas (1.4)
jumpwave|G|left=height on the left;right=height on the right
timeslab|G|speed=of the wave;cell=size of a cell;step=in time
worldsheet|-|string=where it is, in s and t;s0=s from;s1=s to;t0=t from;t1=t to
plaquettes|G|sideways=turns on the links that go across, in degrees;up=turns on the links that go up
graphwaves|G|wire...=[from, to, length], and a turn in degrees if you like. End with 0 to hold loose ends
indicatrix|G|cost=of one step (x, y)
causalset|P|event...=(time, place)
tetraedges|G|edges=six lengths: 1–2, 1–3, 1–4, 2–3, 2–4, 3–4
hingebend|P|angles=of the blocks round it, in degrees;size?=of the hinge (1)
partscheck|-|f=a formula in x;g=another;a=from;b=to;cells=how many
sprinkle|G|events=3 to 150;draw?=another number gives another one (1)
velocityset|G|name=D1Q3, D2Q5, D2Q9, D3Q7, D3Q15, D3Q19 or D3Q27;density?=how much stuff (1);speed?=which way it flows (0)
naturalneighbour|P|place...=3 to 60 places, then the spot@o
harmonicweights|P|corner...=corners in order, then a spot inside@o
isomap|G|table=one row for each thing;neighbours=how many to look at
umap|G|table=one row for each thing;neighbours=how many to look at
stateprices|-|pays=what each thing pays in each future;prices=today
utility|P|like=how much you like x and y;prices=of each;money=what you have
niche|P|places=one row for each place it lives;ask=the place to test
wavemodes|G|depth=in m;speed=of sound, in m/s;pitch=in Hz
wellpath|A|rows=length down the hole, tilt from straight down, compass direction
focalmechanism|P|strike=in degrees;dip=up to 90;rake=in degrees
affinefit|G|from=places;to=where each should land;ask=another place@p
chainage|P|corner...=corners of the line, then the spot@o
fromchainage|P|corner...=corners of the line, then how far along, then how far to the left
traverse|P|start=where@p;leg...=[direction, distance]
crosstrack|P|lat1=start of the route;lon1=start;lat2=end of the route;lon2=end;lat=where you are;lon=where you are
omegak|G|frequency=in Hz;waves=in each metre
offsetangle|G|half=half the distance from shot to microphone;depth=of the layer;speed?=of the wave
photocoords|P|camera=[x, y, z];turn=ω, φ, κ, in degrees;focal=focal length;ground=[x, y, z]
datumframe|A|a=first spot on the first face;b=second;c=third;d=first spot on the second face;e=second;f=the spot on the third face;place=the place to measure
watercontent|P|head=pressure head, minus above the water table;dry=θr;full=θs;alpha=α;n=how even the pores are
criticalpoint|P|f=a formula in x and y@H;spot=where@p
surfacepoint|P|surface=three formulas in two letters;address=where@p;reach?=how far to look for others (6)
lightdefect|P|Ex=light along x, in x, y and i;Ey=light along y;spot?=where ((0, 0))@p
wrapnumber|P|field=arrows, 2 or 3 parts;spot?=where (the middle);radius?=of the ball round it (0.1)
zerogap|P|a=first field (part, part);b=second field;near?=where to start looking ((0, 0))@p
defectpair|P|a=index of the first;b=index of the second;gap=between them;core?=below this they count as one (0.1)
berkovich|P|prime=a prime;middle=of the disc;radius=of the disc;middle2?=of another;radius2?=of another
pointlimits|P|f=a formula in x@f;x=where@x
convergenceradius|P|f=a formula in x@f;x=where@x
windingnumber|P|curve=a closed path in t@C;point=the point@p
normalcone|P|corner...=corners, then which one
mapkind|P|rule=where (x, y) goes;spot?=where ((0, 0))@p
curvereach|C|curve=a path in t@C;a=t from@a;b=t to@b
cornerkind|P|shapes=how many sides each shape round the corner has
residuefield|P|f=a polynomial with whole numbers;prime=below 100
pointradii|P|page=plane, torus, tube, Möbius, Klein, sphere, projective, hyperbolic, cone, or a surface;size?...=its lengths, or the spot
indexbudget|P|page=sphere, torus, klein, projective, disc, plane or genus 2;index?...=the ones you have
oddspace|P|name=comb, earring, sine, cantor, wedge or plane
pointword|P|word=like ultrafilter, sober, horizon or anyon
gridpoint|P|index=turns the lines make round it@i
fromarms|P|arms=how many
foldedpoint|P|fold=how often space is folded over
curvepoint|P|curve=an equation in x and y@F;spot=where@p
stillpoint|P|u=x′ in x and y@u;v=y′@v;spot?=where ((0, 0))@p
zpoint|P|f=a formula in z;spot=where@z
circlepower|P|point=the point@p;middle=of the circle;radius=of the circle
visiblepoint|P|x=a whole number@x;y=another@y
pointheight|P|x=a fraction@x;y...=more fractions@y
homogeneous|P|numbers=two or more, the last is the scale
ellipticorder|P|a=the a in y² = x³ + ax + b;b=the b;point=[x, y]
pointdepth|P|place...=2 to 2000 places, then the spot@o
ownspace|P|place...=the other places, then the point@o
pointroughness|P|f=a formula in x@f;x=where@x
pointdensity|P|set=an inequality in x and y@R;spot=where@p
meetagain|P|bend=how much the surface bends everywhere
cutpoints|P|line...=each line as a pair of dots
pointinset|P|set=an inequality, an equation, or places@R;spot=where@p
numberkind|P|number...=numbers@x
tangentcount|P|set=an equation@F;spot=where@p
jet|P|f=a formula in x@f;x=where@x;slopes=how many
localdimension|P|f=how thickly it is spread@f;x=where@x
multifractal|P|share=how much goes left at each cut, 0 to 1;x=where, 0 to 1
localholes|P|set=an equation or inequality@F;spot=where@p
separable|P|a=first point;b=second@p
pointspace|P|open...=open sets, like [1,2]
genericpoint|P|curve=an equation in x and y@F
sitesymmetry|P|pattern=one of the 17, like p4m;x=place in the cell, 0 to 1;y=and
comesback|P|map=a formula in x@f;start=where@x;close?=how near counts as back (0.01)
hopfpoint|P|u=x′ with a slider letter;v=y′;spot=the still point@p;value=of the slider
endsup|P|u=x′ in x and y@u;v=y′@v;start=where@p
saddleroads|G|u=x′ in x and y@u;v=y′@v;reach?=how far to look (6)
flowlines|P|u=x′ in x, y and t@u;v=y′@v;place=where@p;time?=when (5)
continuedfraction|P|number=any number@x
roman|A|number=1 to 3999
repeating|P|number=a fraction@x
decimals|P|number=any number@x;digits?=how many (50)
turningnumber|C|curve=a closed path in t@C
invertpoint|P|point=the point@p;middle=of the circle;radius=of the circle
tangentcone|P|curve=an equation in x and y@F;spot=where@p
blowup|P|curve=an equation in x and y@F;spot?=where ((0, 0))@p
curveroom|P|curve=a path in t@C;a=t from;b=t to;t=where on it
farheight|P|point=the point@p;direction=which way the runner goes
solidangle|P|edge...=directions of the edges, in order
copiesof|P|page=torus, tube, Möbius, Klein, projective or cone;size...=its lengths, then the point
curvefacts|C|curve=an equation, a graph or a path in t@K;a?=from@a;b?=to@b
algebrafacts|C|equation=an equation in x and y@F
curvelocks|C|curve=an equation, a graph or a path in t@K;grid=tilted, polar, logpolar, or a rule like (x cos(y), x sin(y));a?=from@a;b?=to@b
gridunits|C|curve=an equation, a graph or a path in t@K;grid=tilted, polar, logpolar, or a rule like (x cos(y), x sin(y));a?=from@a;b?=to@b
keepcurve|C|curve=an equation, a graph or a path in t@K;grid=tilted, polar, logpolar, or a rule;what?=length, cut, area, ends, total, ratio, angle, bend, turning, straight, closed, symmetry, degree, box, points, stiff, law, speed, formula, flow or gridlength (length)||curve=an equation, a graph or a path in t@K;grid=tilted, polar, logpolar, or a rule;what=what to keep;a=from;b=to;rule?=for total a rule in x and y, for flow a field like (-y, x)
gridcrossings|C|curve=an equation, a graph or a path in t@K;grid?=for the angles: tilted, polar, logpolar, or a rule (square)||curve=an equation, a graph or a path in t;a=from;b=to
naturalequation|C|curve=an equation, a graph or a path in t@K;a?=from@a;b?=to@b
polarform|C|equation=an equation in x and y@F
pedalequation|C|curve=an equation, a graph or a path in t@K;a?=from@a;b?=to@b
widthof|C|curve=an equation, a graph or a path in t@K;a?=from@a;b?=to@b
chaincode|C|curve=an equation, a graph or a path in t@K;step?=how far apart the dots are (0.5);a?=from@a;b?=to@b
curvegap|C|first=a curve@K;second=another curve;a?=from@a;b?=to@b
curvemotion|C|path=a path in t@C;a?=from@a;b?=to@b
hodograph|C|path=a flat path in t@C;a?=from@a;b?=to@b
functionfacts|C|f=a formula in x@f
graphtotals|C|f=a formula in x@f;a?=from@a;b?=to@b
ruleof|C|curve=a formula in x, an equation or a path in t@K
curveflux|C|curve=an equation, a graph or a path in t@K;field=two rules, like (x, y);a?=from@a;b?=to@b
weightedlength|C|curve=an equation, a graph or a path in t@K;weight=how much each spot counts, like x^2+y^2;a?=from@a;b?=to@b
curvewaves|C|curve=a closed curve@K;a?=from@a;b?=to@b
roadbank|C|curve=the road, in metres@K;speed?=metres each second (10);gravity?=metres each second, each second (9.81);a?=from@a;b?=to@b
loopenergy|C|curve=a closed curve@K
humoments|C|curve=a closed curve@K
middleline|C|curve=a closed curve@K
blurredbends|C|curve=a closed curve@K
neighbourlayout|C|curve=an equation, a graph or a path in t@K;second?=another curve, to compare
smoothingfate|C|curve=an equation, a graph or a path in t@K
crosscurves|C|family=a formula in x and y that stays the same along each curve@H
isogonal|C|angle=to the x-lines, in degrees;grid?=tilted, polar, logpolar, or a rule (polar);start?=the address to start at ((1, 0));far?=how far to go (6)
fitgap|C|points=spots like [[0,1],[1,3],[2,5]];f?=the curve, a formula in x (x)@f;free?=how many numbers were fitted (2)
knotof|C|path=a closed path in space@C;a?=from@a;b?=to@b
wholecurve|C|curve=a formula in x, an equation or a path in t@K
sightdistance|C|road=the middle of the lane, in metres@K;clear?=clear space beside it (5);speed?=metres each second (25);a?=from@a;b?=to@b
slidetime|C|curve=the slide, with y as height@K;a?=from@a;b?=to@b;gravity?=(9.81)
hangforce|C|curve=the shape of the chain@K;a?=from@a;b?=to@b;weight?=for each step of length (1)
stiffnesslength|C|curve=the thread@K;a?=from@a;b?=to@b
projectivelength|C|f=a graph, like y = x^4@f;a?=from x (1);b?=to x (2)
surfacefacts|C|surface=an equation in x, y and z, or three rules in u and v;reach?=how far out to look
keepspace|C|shape=a curve in t, a surface in u and v, or an equation in x, y and z;grid=three rules, like (x+y/2, y, z);what?=length, area, volume and more (length or area);rule?=for total a rule, for flow a field
pagefacts|S|page=plane, sphere, torus, tube, klein, projective, mobius, disc, ring, pants, cone, hyperbolic, a number of handles, or minus a number of one-sided patches;edges?=how many (as it is);ends?=ways to run off for ever (as it is);cones?=a list of cone points, like [2,3,7]
gluingword|S|sides=the sides in order, like abAB. A big letter is that side the other way
toruspage|S|width=of the sheet;height=of the sheet;slide?=how far the top slides along (0)
conepage|S|angle=round the tip, in degrees
pagecircle|S|curvature=above 0 a ball, below 0 a saddle;radius?=of the circle (1)
screenfacts|S|across=dots across;up=dots up;diagonal=in inches;eyes?=how far away, in cm (60);curve?=radius of a curved screen, in mm (flat)
thicksheet|S|thickness=of the sheet;folds=how many times;strip?=length of the strip
fractalpage|S|copies=how many copies it is made of;smaller=how many times smaller each is
rulercheck|R|rule=line, city, step, hexagon, wind, a power, or a rule in u and v, with x and y for the place;spot?=where ((0, 0))
rulersign|R|E=in front of dx²;F=half of what is in front of dx dy;G=in front of dy²
distancetable|R|table=one row for each spot, inf for out of reach
newruler|R|rule=the new length, from the old one d
measuringstep|R|curve=a graph, an equation or a path in t@K;a?=from@a;b?=to@b
datadistance|R|kind=mahalanobis, cosine, jaccard, hamming, edit or hyperbolic;first=a list, or a word;second=another;data?=for mahalanobis: rows of data
densitydistance|R|spots=a list of spots;from?=which one (1);to?=which one (the last);power?=of each hop (2)
warpedruler|R|rule=how much going round is stretched, at distance r;at?=where to look (1)
arrowcarry|R|turn=how much an arrow turns for a step across and up;grow?=how much it grows ((0, 0));path?=a path in t (a circle)
roundabout|R|across=how far across;along=how far along;up=how far up
scaleeffect|R|times=what each length is multiplied by
twopins|C|curve=a graph, an equation or a path in t@K;pin1?=((−1, 0));pin2?=((1, 0));a?=from@a;b?=to@b
circlemirror|C|curve=a graph, an equation or a path in t@K;a?=from@a;b?=to@b
shapefingerprint|C|curve=a graph, an equation or a path in t@K;a?=from@a;b?=to@b||first=a curve;second=another, to compare
clearstrip|C|radius=of the bend;ahead=how far the driver has to see
morphfacts|T|grid=two rules, like (x+y/2, y);share?=how far along, 0 to 1 (0.5);spot?=where ((0, 0))
labeltwist|T|equation=in x and c, like x^2 = c;middle?=of the circle that c runs round (0);radius?=of that circle (1)
easingfacts|T|rule=in t from 0 to 1, or a name: linear, smooth, in, out, settle, spring, steps, bounce;amount?=jumps, damping or time constant, for a name
wagonwheel|T|spokes=how many;turns=each second;frames?=each second (60)
flickerfuse|T|brightness=in cd/m²;slope?=more a second for 10 times brighter (12.5);start?=at brightness 1 (37)
intervalfit|T|first=its start and end, like [1, 3];second=its start and end;now?=the time now
eventorder|T|pair...=what comes before what, like ab for “a before b”
timelogic|T|first=a list of 1 (true) and 0 (false);second?=another list, for “until”
clockdrift|T|drift=parts per million;shift?=in seconds (0);shake?=of each tick, in ms (0);days?=how long (1);limit?=how far off is allowed, in seconds (1)
timescales|T|day=like 2026-12-26;hour?=in UTC (0)
timeunits|T|seconds=how many
movingview|T|speed=share of the speed of light;t1?=time of the first (0);x1?=its place (0);t2?=time of the second (0);x2?=its place (1)
pitchshift|T|rate=ticks or waves each second;speed=of what moves;wave?=speed of the wave (343)
lawfacts|T|rule=in x, v and t, like −x − 0.4v;start?=where x begins (1);chance?=how strongly it is shaken (0)
delaylaw|T|rate=how strongly it corrects itself;delay=how late it knows
predictlimit|T|growth=Lyapunov exponent;error=at the start;allowed?=the biggest error you accept (1)
seriesfacts|T|list=numbers at equal steps of time;season?=steps in one season (found by itself)
spiraltime|T|list=numbers at equal steps of time;turn?=steps in one turn (12)
boxvolume|D|a=first arrow, like [1, 0, 0];b=second arrow;c=third arrow
turnorder|D|turn...=an axis and degrees, like x 90. Two or more
gimballock|D|first=angle, in degrees;middle=angle;last=angle;order?=like zyx or zxz (zyx)
gridinspace|D|grid=three rules in x, y and z;spot?=an address ((1, 1, 1));range?...=from and to for x, then y, then z (−2, 2)
spacebend|D|a=in front of dx²;b=in front of dy²;c=in front of dz²;more?...=in front of dx dy, dx dz and dy dz, then a spot ((1, 1, 1))
modelspace|D|name=E3, S3, H3, S2xR, H2xR, Nil, Sol or SL2
closedspace|D|name=torocosm, dicosm, tricosm, tetracosm, hexacosm, didicosm, first amphicosm and so on, or 1 to 10
spacegroup|D|number=1 to 230, or a sign like Fm-3m
solidholes|D|solid=a rule, like x^2+y^2+z^2 < 4;reach?=how far out to look (3)
solidfacts|D|solid=tetrahedron, cube, octahedron, dodecahedron, icosahedron, cuboctahedron, truncatedoctahedron, rhombicdodecahedron, hexagonalprism, or a list of corners
regularsolids|D|dimensions=2 to 30
ballpacking|D|dimensions=1 to 8, or 24
foamcell|D|cell=cube, prism, rhombic, kelvin, kelvincurved or weairephelan
cellquality|D|corners=a list of 4, 5, 6 or 8 corners, the bottom first
cutcurve|D|first=a surface;second=another, as an equation;reach?=how far out to look
flowinspace|D|flow=three rules in x, y and z;spot?=where ((0, 0, 0))
fourslice|D|shape=5-cell, tesseract, 16-cell, 24-cell, 120-cell or 600-cell;cut?=where, along the 4th direction (0);turn1?=in x-y, in degrees (20);turn2?=between z and the 4th, in degrees (50)
fourshadow|D|shape=5-cell, tesseract, 16-cell, 24-cell, 120-cell or 600-cell;turn1?=in x-y, in degrees (0);turn2?=between z and the 4th, in degrees (0);lamp?=how far away, above 1 (2.5)
orbitsin|D|dimensions=2 to 12
pulsesin|D|dimensions=1 to 30
mirrortest|D|what=spin, push, magnetic field, mass, helicity and so on
colourblind|C|colour...=colours like #ff5a9d
tobase|A|number=a whole number;base=2 to 36`;
const INPUTS=Object.fromEntries(INPUTS_TEXT.split('\n').map(l=>{const[n,own,...r]=l.split('|');return[n,{own,forms:r.join('|').split('||').map(f=>f.split(';').map(s=>{const i=s.indexOf('='),m=/^(\w+)(\?)?(\.\.\.)?$/.exec(s.slice(0,i)),c=/^(.*)@([a-zA-Z])$/.exec(s.slice(i+1));return{k:m[1],opt:!!m[2],more:!!m[3],d:c?c[1]:s.slice(i+1),from:c?.[2]||''}}))}]}));
