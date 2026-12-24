// ---------- well-known theorems, in plain words. name | other words to find it by | what it says | something to type, if there is one ----------
const THEOREMS=String.raw`Pythagoras|right triangle hypotenuse|In a right triangle, the squares on the two short sides add up to the square on the long side: a² + b² = c².|triangle(3, 4, 5)
Law of cosines|cosine rule triangle|In any triangle, c² = a² + b² − 2ab cos C.|triangle(5, 6, 7)
Law of sines|sine rule triangle|In any triangle, a/sin A = b/sin B = c/sin C.|triangle(5, 6, 7)
Thales|circle diameter right angle|A triangle drawn on a circle’s diameter, with its third corner on the circle, has a right angle there.|semicircle((-2,0),(2,0))
Inscribed angle|circle arc|An angle at the edge of a circle is half the angle at the centre on the same arc.|
Euler line|centroid circumcentre orthocentre triangle|In any triangle the centroid, circumcentre and orthocentre lie on one line.|eulerline((0,0),(4,0),(1,3))
Nine-point circle|feuerbach triangle|The midpoints of a triangle’s sides, the feet of its heights, and the midpoints from its corners to the orthocentre all lie on one circle.|ninepoint((0,0),(4,0),(1,3))
Ceva|cevian concurrent triangle|Three lines from the corners of a triangle meet at one point exactly when the ratios they cut on the sides multiply to 1.|
Menelaus|collinear triangle ratio|A line crossing the three sides of a triangle, extended, cuts them in ratios that multiply to −1 when signs are counted.|
Morley|trisector equilateral|The points where neighbouring angle trisectors of any triangle meet make an equilateral triangle.|
Napoleon|equilateral triangles outer|Build equilateral triangles on the sides of any triangle. Their centres make another equilateral triangle.|
Heron|triangle area sides|A triangle’s area is √(s(s−a)(s−b)(s−c)), where s is half the distance round.|triangle(13, 14, 15)
Ptolemy|cyclic quadrilateral|In a four-sided shape on a circle, the diagonals multiplied equal the sum of the products of opposite sides.|
Pick|lattice polygon area|A polygon with corners on grid points has area I + B/2 − 1, with I points inside and B on the edge.|
Euler polyhedron formula|vertices edges faces planar|For any solid without holes, corners − edges + faces = 2.|net(dodecahedron)
Five regular solids|platonic|Only five solids have identical regular faces with the same number at each corner.|net(icosahedron)
Fundamental theorem of calculus|integral derivative|The integral of f from a to b is F(b) − F(a), where F is any function whose slope is f.|int(x^2,x,0,3)
Mean value theorem|slope derivative average|A smooth curve has some point where its slope equals its average slope between the two ends.|
Rolle|derivative zero|If a smooth curve starts and ends at the same height, its slope is 0 somewhere in between.|
Intermediate value theorem|continuous root|An unbroken curve that goes from one height to another passes every height in between.|
Extreme value theorem|maximum minimum closed interval|An unbroken curve on a closed interval has a highest and a lowest point.|
Squeeze theorem|sandwich limit|A function trapped between two others with the same limit has that limit too.|limit(sin(x)/x, x, 0)
L’Hôpital|lhopital limit indeterminate|If f/g looks like 0/0 or ∞/∞, its limit is the limit of f′/g′, when that one exists.|limit((e^x-1)/x, x, 0)
Taylor|series polynomial approximation|A smooth function near a is close to the polynomial built from its derivatives at a, and the gap is bounded by the next derivative.|taylor(sin(x),0,5)
Green|line integral region plane|The integral of P dx + Q dy round a closed curve equals the integral of ∂Q/∂x − ∂P/∂y over the inside.|
Stokes|curl surface boundary|The integral of a field round the edge of a surface equals the flow of its curl through the surface.|
Divergence theorem|gauss flux volume|The flow of a field out of a closed surface equals the integral of its divergence over the inside.|
Fubini|double integral order|A double integral can be done in either order, if the integral of its size is finite.|
Implicit function theorem|solve locally derivative|If F(x,y)=0 and ∂F/∂y isn’t 0 at a point, y is a smooth function of x near it.|implicitderivative(x^2+y^2=25)
Inverse function theorem|local inverse derivative|A smooth function with a non-zero derivative at a point has a smooth inverse near it.|
Picard–Lindelöf|picard existence uniqueness differential equation|y′ = f(x,y) with a starting point has exactly one solution nearby, if f is Lipschitz in y.|ode(x-y,(0,1))
Fundamental theorem of algebra|polynomial roots complex|A polynomial of degree n has exactly n complex roots, counting repeats.|
Factor theorem|polynomial root|x − a divides a polynomial exactly when a is a root of it.|factor(x^3-6x^2+11x-6)
Remainder theorem|polynomial division|Dividing p(x) by x − a leaves the remainder p(a).|polydiv(x^3-1, x-2)
Rational root theorem|integer polynomial|A fraction p/q in lowest terms that solves a whole-number polynomial has p dividing the last coefficient and q dividing the first.|
Descartes’ rule of signs|positive roots|The number of positive roots is the number of sign changes in the coefficients, or less by an even number.|
Vieta|roots coefficients sum product|For x² + bx + c, the roots add up to −b and multiply to c. Higher degrees work the same way.|
Binomial theorem|expand pascal|(a+b)ⁿ is the sum of C(n,k) aⁿ⁻ᵏ bᵏ for k from 0 to n.|pascal(5)
Abel–Ruffini|quintic radicals galois|There is no formula with roots and arithmetic that solves every equation of degree 5.|group(A5)
De Moivre|complex power angle|(cos θ + i sin θ)ⁿ = cos nθ + i sin nθ.|
Euler’s formula|complex exponential|e^(iθ) = cos θ + i sin θ. At θ = π it gives e^(iπ) + 1 = 0.|e^(i pi)
Cauchy–Riemann|analytic complex derivative|u + iv has a complex derivative exactly when ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x, given smooth u and v.|
Cauchy’s integral theorem|contour analytic|The integral of an analytic function round a closed loop with no holes inside is 0.|
Residue theorem|contour poles|The integral round a loop is 2πi times the sum of the residues inside.|
Liouville|bounded entire|A function that is analytic everywhere and never gets big is constant.|
Maximum modulus principle|analytic|The size of a non-constant analytic function has no peak inside its region.|
Riemann mapping theorem|conformal disc|Any region without holes, except the whole plane, can be mapped onto a disc keeping all angles.|
Riemann–Roch|genus divisor|On a compact surface of genus g, l(D) − l(K − D) = deg D − g + 1.|
Fundamental theorem of arithmetic|prime factorisation unique|Every whole number above 1 is a product of primes in one way only, apart from order.|factor(360)
Euclid’s theorem on primes|infinitely many primes|The primes never run out.|nextprime(1000)
Prime number theorem|prime counting log|The number of primes up to n is about n / ln n.|primepi(1000)
Fermat’s little theorem|prime power remainder|If p is prime, aᵖ and a leave the same remainder when divided by p.|modpow(3, 7, 7)
Euler’s theorem|totient remainder|If a and n share no factor, a^φ(n) leaves remainder 1 when divided by n.|modpow(3, 4, 10)
Wilson|prime factorial|p is prime exactly when (p−1)! + 1 is divisible by p.|
Chinese remainder theorem|congruences coprime|Remainders for divisors that share no factors fix a number uniquely, up to their product.|
Quadratic reciprocity|gauss legendre squares primes|For odd primes p and q, whether p is a square mod q and q a square mod p agree, unless both leave 3 when divided by 4. Then they are opposite.|
Dirichlet’s theorem on primes|arithmetic progression|If a and d share no factor, a, a+d, a+2d, … contains infinitely many primes.|
Fermat’s last theorem|wiles powers|aⁿ + bⁿ = cⁿ has no solution in positive whole numbers when n is above 2.|
Bézout|gcd linear combination|The gcd of a and b can be written as ax + by with whole numbers x and y.|solveint(12x+18y=6)
Lagrange’s four squares|sum of squares|Every whole number is the sum of four squares.|
Sum of two squares|fermat prime|An odd prime is a sum of two squares exactly when it leaves 1 when divided by 4.|
Lagrange’s theorem on groups|subgroup order divides|The size of a subgroup divides the size of the group.|group(S4)
Cauchy’s theorem on groups|element prime order|If a prime p divides the size of a group, some element has order p.|group(A4)
Sylow|subgroups prime power|If pᵏ is the largest power of p dividing the size of a group, it has subgroups of that size, and their number leaves 1 when divided by p.|group(S4)
Cayley|permutation group|Every group is a group of shuffles.|group(Q8)
First isomorphism theorem|homomorphism kernel image|A group divided by the kernel of a map is a copy of the map’s image.|
Classification of finite simple groups|sporadic monster|Every finite simple group is cyclic of prime order, alternating, of Lie type, or one of 26 sporadic groups.|group(A5)
Finite abelian groups|structure cyclic product|Every finite commutative group is a product of cyclic groups of prime-power order.|groupsoforder(16)
Rank–nullity|matrix kernel dimension|For a matrix, rank + dimension of the null space = number of columns.|nullspace([[1,2],[2,4]])
Cayley–Hamilton|characteristic polynomial matrix|A square matrix solves its own characteristic equation.|charpoly([[1,2],[3,4]])
Spectral theorem|symmetric matrix eigenvectors|A symmetric real matrix has real eigenvalues and eigenvectors at right angles.|eigenvectors([[2,1],[1,2]])
Perron–Frobenius|positive matrix eigenvalue|A matrix of positive numbers has one largest positive eigenvalue, with a positive eigenvector.|
Cauchy–Schwarz|inner product inequality|\|u · v\| ≤ \|u\| \|v\|, and they are equal only when the arrows are parallel.|
Triangle inequality|distance|\|a + b\| ≤ \|a\| + \|b\|.|
AM–GM|arithmetic geometric mean inequality|The average of positive numbers is at least their geometric mean, and equal only when they are all the same.|
Jensen|convex inequality|For a convex function, f of the average is at most the average of f.|
Hölder|inequality norms|The sum of \|xy\| is at most the p-norm of x times the q-norm of y, when 1/p + 1/q = 1.|
Central limit theorem|normal average samples|Averages of many independent samples follow a bell curve, whatever they came from, if their spread is finite.|y=normalpdf(x,0,1)
Law of large numbers|average probability|The average of many independent tries closes in on the expected value.|
Bayes|conditional probability|P(A given B) = P(B given A) P(A) / P(B).|
Chebyshev’s inequality|spread probability|At most 1/k² of any distribution lies k or more standard deviations from its mean.|
Pigeonhole principle|boxes counting|Put n + 1 things in n boxes, and some box holds at least two.|
Inclusion–exclusion|union counting sets|\|A ∪ B\| = \|A\| + \|B\| − \|A ∩ B\|. With more sets, keep adding and subtracting.|venn(a or b)
Ramsey|colouring complete graph|Colour the links between enough points with two colours, and some group you asked for is all one colour. Six points force a triangle.|
Hall’s marriage theorem|matching bipartite|Everyone can be matched exactly when every k people have at least k options between them.|
Four colour theorem|map planar graph|Any flat map can be coloured with four colours so that neighbours differ.|
Kuratowski|planar graph k5|A graph can be drawn flat exactly when it holds no stretched copy of K₅ or K₃,₃.|
Eulerian path|königsberg bridges konigsberg degree|A connected graph can be drawn in one stroke exactly when 0 or 2 points have an odd number of links.|
Burnside’s lemma|orbits counting symmetry|The number of patterns that differ is the average number of patterns left alone by each symmetry.|
Brouwer fixed point|continuous disc|A continuous map from a disc to itself leaves some point where it was.|
Borsuk–Ulam|sphere antipodal|A continuous map from a sphere to the plane sends some pair of opposite points to the same place.|
Hairy ball theorem|vector field sphere|You can’t comb a hairy ball flat without a tuft: every smooth arrow field on a sphere is 0 somewhere.|
Jordan curve theorem|inside outside|A closed curve that doesn’t cross itself splits the plane into an inside and an outside.|
Gauss–Bonnet|curvature euler characteristic|The total curvature of a closed surface is 2π times its Euler characteristic.|
Theorema egregium|gauss curvature map|Gaussian curvature depends only on distances inside a surface, so no flat map of the Earth is perfect.|
Banach fixed point|contraction|A map that brings all points closer by a fixed factor has exactly one fixed point, and repeating the map finds it.|cobweb(cos(x), 1, 20)
Bolzano–Weierstrass|bounded sequence subsequence|Every bounded sequence of real numbers has a part that converges.|
Heine–Borel|compact closed bounded|In ordinary space, a set is compact exactly when it is closed and bounded.|
Weierstrass approximation|polynomial uniform|Any unbroken curve on a closed interval can be matched as closely as you like by a polynomial.|
Fourier’s theorem|series sine waves|A reasonable repeating function is a sum of sines and cosines.|fourier(x, 5)
Noether’s theorem|symmetry conservation physics|Every smooth symmetry of a physical system gives something that is conserved.|
Cantor’s theorem|power set infinite|A set always has more subsets than elements, so there is no largest infinity.|
Gödel’s first incompleteness theorem|godel arithmetic unprovable|Any consistent set of rules strong enough for arithmetic has true statements it can’t prove.|
Halting problem|turing computable|No program can decide, for every program, whether it will stop.|
Classification of wallpaper patterns|symmetry plane 17|There are exactly 17 kinds of repeating pattern in the plane.|wallpaper(p6m)`.split('\n').map(l=>l.split(/(?<!\\)\|/).map(t=>t.replace(/\\\|/g,'|')));
const bareName=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'').replace(/theorem|theoremof|the(?=[a-z])/g,'');
function findTheorems(t){const q=bareName(t);if(!q)return[];const w=t.toLowerCase().split(/[^a-zà-ÿ]+/).filter(v=>v.length>3&&v!=='theorem'),score=([n,k])=>{const a=bareName(n),b=bareName(k);return a===q?9:a.startsWith(q)?7:a.includes(q)||q.includes(a)?5:b.includes(q)?4:w.length?w.filter(v=>(a+b).includes(bareName(v))).length/w.length*3:0};return THEOREMS.map(r=>[score(r),r]).filter(r=>r[0]>=1.5).sort((a,b)=>b[0]-a[0]).map(r=>r[1])}
function theoremOf(t){const l=findTheorems(t);if(!l.length)throw Error(`I don’t have a theorem called that. I know ${THEOREMS.length}: try one word, like primes, triangle or group.`);const[n,,says,eg]=l[0];return{answer:{plain:true,said:[n],lines:[says],graph:eg?[eg]:undefined,button:'Try it',note:l.length>1?`Also: ${l.slice(1,7).map(r=>r[0]).join(', ')}`:undefined}}}
