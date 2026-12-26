// ---------- worked steps for properties of a whole grid ----------
Object.assign(ASK_STEPS,{
  webfacts:k=>[['Write every family as a power series round the spot'],['Look for a function of each that add up to 0 everywhere. Each separate way to do it is one sum rule',cellOf('webfacts',k,'Sum rules')],['Find the one rule for bent lines that fits four families, and see if a change of letters makes it y″ = 0',cellOf('webfacts',k,'Can all')]],
  surfacenet:k=>[['Slopes along both families give E, F, G. The way the surface bends gives L, M, N'],['F = 0 means they cross at 90°',cellOf('surfacenet',k,'They cross')],['M = 0 means the cells lie flat, and L = N = 0 means the lines run where it doesn’t bend',`${cellOf('surfacenet',k,'Cells lie')},  ${cellOf('surfacenet',k,'Lines run')}`]],
  rulerfacts:k=>[['Work out the curvature from E, F, G and their slopes (Brioschi)',cellOf('rulerfacts',k,'Curvature')],['If it is the same everywhere there are 3 slides. If how fast it changes depends on it alone there is 1. Otherwise none',cellOf('rulerfacts',k,'Ways')]],
  leafkinds:k=>[['Follow lines from the left edge to the right edge, many times over',cellOf('leafkinds',k,'Climb')||ASK.leafkinds[1](k).lines?.[0]],['If the climb for each round is a fraction, some line closes up. If not, none does',ASK.leafkinds[1](k).said[0]]],
  netfacts:k=>[['Count steps outwards from every dot: the first way back is a loop, the last dot reached is the farthest',`${cellOf('netfacts',k,'Shortest')},  ${cellOf('netfacts',k,'Farthest')}`],['Find as many paths as you can that share no dot. The fewest between two dots is how many it takes to cut them',cellOf('netfacts',k,'Fewest')],['Draw one loop, then add the rest a piece at a time, each inside a room where it fits',`no crossings: ${cellOf('netfacts',k,'Can be')}`]],
  barframe:k=>[['Each joint can move two ways, and the whole frame can slide and turn in 3 ways'],['Take one away for every bar',cellOf('barframe',k,'Counting')],['Some bars may repeat each other, so count only those that hold something new',cellOf('barframe',k,'Ways')]],
  walkreturn:k=>k.n(0)<3?[['Add up the chance to be at the start after 2, 4, 6… steps','it grows without end'],['Endlessly many visits mean it surely comes back','1']]:[['Add up the chance to be at the start after 0, 2, 4… steps',cellOf('walkreturn',k,'Visits')],['Chance to come back = 1 − 1 ÷ that',cellOf('walkreturn',k,'Chance')]],
  gridwaves:k=>[['Put a wave on the grid and take differences the way each layout has to'],['Speed on the grid ÷ real speed, along the grid',rowsSaid('gridwaves',k,1)],['And at 45°',rowsSaid('gridwaves',k,2)]],
  timestep:k=>[['A wave may not cross more than one cell in a step: h ÷ (c √d)',cellOf('timestep',k,'Something that travels')],['For spreading: h² ÷ (2 d D)',cellOf('timestep',k,'Something that spreads')]],
  slopeorder:k=>[['Choose weights so that 1, x, x²… all come out right',rowsSaid('slopeorder',k,1,9)],['The first power that comes out wrong sets the order',ASK.slopeorder[1](k).said[0]]],
  meshquality:k=>[['Sides and corners of every cell',`${cellOf('meshquality',k,'Longest')},  ${cellOf('meshquality',k,'Corners')}`],['How far the worst corner is from a perfect cell',cellOf('meshquality',k,'Lopsided')]],
  wholesteps:k=>[['Try whole numbers near each length'],['Keep those that obey the rules, and take the closest',rowsSaid('wholesteps',k,1)||saidOf('wholesteps',k)]],
  cubecheck:k=>[['Start with 4 corners of a cube and work out the next 3 from the rule'],['The last corner can be reached through three faces. Do they agree?',cellOf('cubecheck',k,'Three')]],
  sweptcells:k=>[['Area of the cell after − before',cellOf('sweptcells',k,'Cell grows')],['Area each side sweeps over, added up',cellOf('sweptcells',k,'Swept')],['The quick way: side × speed × time',cellOf('sweptcells',k,'Side ×')]],
  gridclass:k=>[['ad − bc has to be 1 or −1 for the page to join up',ASK.gridclass[1](k).table[1][1]],['a + d says if it goes round, slides or stretches',ASK.gridclass[1](k).table[2]?.[1]||'–']],
  fractaldimension:k=>[['Find the power d where all the sizes to the power d add up to 1',k.l(0).map(v=>`${wellSaid(v)}^d`).join(' + ')+' = 1'],['d',cellOf('fractaldimension',k,'Dimension')]],
  pagecolumns:k=>[['Take the edges and the gaps off the width, then share out the rest'],['Each column',rowsSaid('pagecolumns',k,1,1)]]
});
// pass 2
Object.assign(ASK_STEPS,{
  axisblur:k=>[['The two errors multiplied are at least θ ÷ 2',cellOf('axisblur',k,'The two')||'0'],['So the one fixes the other',cellOf('axisblur',k,'Then')||'nothing']],
  ultrametric:k=>[['For numbers: how often does p divide the difference? The distance is 1 ÷ p to that power'],['Look at every three. Are the two longest sides equal?',ASK.ultrametric[1](k).said[0]]],
  bottleneck:k=>k.args[0]?.[0]==='list'?[['Take every piece with up to half the dots and count the links that leave it'],['Divide by its dots and keep the smallest',cellOf('bottleneck',k,'Links')]]:[['With p sides and q cells at a corner, (q − 2) √(1 − 4 ÷ ((p − 2)(q − 2)))',`p = ${wellSaid(k.n(0))}, q = ${wellSaid(k.n(1))}`],['Border ÷ size',cellOf('bottleneck',k,'Border')]],
  wavefit:k=>[['Waves also add up where sin of the angle is sin of the beam + m ÷ spacing'],['Those within −1 to 1 are real beams',cellOf('wavefit',k,'Extra')],['No extra beam while the spacing is under 1 ÷ (1 + sin of the angle)',cellOf('wavefit',k,'Can turn')]],
  lacunarity:k=>[['For each box size, add up what is inside at every place'],['Average of the squares ÷ square of the average',rowsSaid('lacunarity',k,1,9)]],
  latinsquare:k=>[['Letter: row + column, going round',rowsSaid('latinsquare',k,1,15)],[k.n(0)%2?'Number: row + 2 × column, going round':'With an even size that second rule repeats, so there are only letters',k.n(0)%2?'every pair once':'one square']]
});
// pass 3
Object.assign(ASK_STEPS,{
  arraystrength:k=>[['Look at one column at a time. Does every value turn up equally often?',cellOf('arraystrength',k,'Different')],['Then every two columns together, then every three, until it fails',ASK.arraystrength[1](k).said[0]]],
  powerflow:k=>[['At every place, what goes in = what leaves along its lines'],['Each line carries the difference between its ends ÷ how much it resists',rowsSaid('powerflow',k,1,12)],['Take out one line at a time and do it again',rowsSaid('powerflow',k,2,12)]]
});
Object.assign(ASK_STEPS,{
  softcells:k=>[['Along each axis, a cell counts fully in its middle and fades out over the soft edge'],['Multiply how much x belongs by how much y belongs',rowsSaid('softcells',k,1,9)],['The shares of all cells add up to','1']],
  vanishing:k=>[['Make opposite sides longer until they cross',`${cellOf('vanishing',k,'Sides 1')},  ${cellOf('vanishing',k,'Sides 2')}`],['Join the two crossings',cellOf('vanishing',k,'Horizon')],['The diagonals cross at the real middle',cellOf('vanishing',k,'Middle')]],
  pressurecheck:k=>[['Write down how each pressure pushes each speed, and how stiff the flow is'],['Look for a pressure that pushes nothing, other than an even one',rowsSaid('pressurecheck',k,1)],['Of the rest, the weakest push gives the grip',rowsSaid('pressurecheck',k,2)]],
  texeldensity:k=>[['Dots of the picture that the wall uses',cellOf('texeldensity',k,'Dots across')],['Divide by how wide the wall is',cellOf('texeldensity',k,'Dots for each')]],
  insecteye:k=>[['Lens width ÷ eye radius',cellOf('insecteye',k,'Angle')],['Wavelength ÷ lens width',cellOf('insecteye',k,'Blur')],['Two lenses are needed for one stripe pair',cellOf('insecteye',k,'Finest')]]
});
