(function(root){
'use strict';
const number=(id,label,answer)=>({id,label,kind:'number',answer});
const choice=(id,label,options,answer)=>({id,label,kind:'choice',options:options.map(([value,text])=>({value,label:text})),answer});
const multi=(id,label,options,answer)=>({...choice(id,label,options,answer),kind:'multi'});
const task=(id,group,title,prompt,fields,reason,solution,next,extra={})=>({id,group,title,prompt,fields,reason,solution,next,...extra});
const game=(payoffs)=>({kind:'game',rows:['Top','Bottom'],cols:['Left','Right'],payoffs,description:'A chooses a row. B chooses a column. Each cell lists (A points, B points). More points are preferred.'});
const mainGame=game([[[3,2],[0,4]],[[5,1],[1,3]]]);
const dilemma={...game([[[3,3],[0,5]],[[5,0],[1,1]]]),rows:['Cooperate','Defect'],cols:['Cooperate','Defect']};
const plot=(kind,description,extra={})=>({kind:'plot',curve:kind,description,...extra});
const MODULES={
 aa01:{title:'Secondary-school math',scope:'Selected Pre-Algebra and Algebra I foundations',course:'../modules/aa01/dist/',groups:['Numbers and fractions','Rates and proportions','Expressions and equations','Coordinates and lines','Models and constraints'],tasks:[
 task('aa-f01',0,'Compare two negative numbers','Which number is greater: −3/4 or −0.8?',
  [choice('greater','Greater number',[['fraction','−3/4'],['decimal','−0.8'],['same','They are equal']],'fraction')],
  'Show how you compared the two values. A decimal conversion or number-line explanation is enough.',
  '−3/4 = −0.75, which is to the right of −0.8, so −3/4 is greater.','Compare another negative fraction and decimal before choosing the greater value.'),
 task('aa-f02',0,'Describe a subtraction','Start at −2 on the number line. Find −2 − 5.',[number('value','Result',-7)],
  'Explain the direction and distance of your move.','Subtracting 5 moves five units left from −2 to −7.','Separate the starting point from the signed movement.',{visual:{kind:'numberline',start:-2,min:-8,max:2,description:'A number line from −8 to 2, with a starting dot at −2.'}}),
 task('aa-f03',0,'Combine parts of one whole','Find 1/2 + 1/4. You can enter a fraction or a decimal.',[number('sum','Sum',.75)],
  'Explain why the pieces need a common size before you add them.','One half is two quarters. Two quarters plus one quarter is three quarters, or 0.75.','Use equal-sized parts to add fractions.'),
 task('aa-f04',1,'Find one repeated unit','A runner completes 3 equal laps in 12 minutes at a steady pace. How long do 1 lap and 5 laps take?',
  [number('one','Minutes for 1 lap',4),number('five','Minutes for 5 laps',20)],
  'Explain how you found the time per lap and used it for 5 laps.','12 ÷ 3 = 4 minutes per lap. Five laps take 5 × 4 = 20 minutes at the same pace.','Find the unit rate, then scale it; keep the units visible.'),
 task('aa-f05',1,'Check a proportional relationship','The table shows the number of bottles and their total cost. Is cost proportional to the number of bottles?',
  [choice('proportional','Is it proportional?',[['yes','Yes'],['no','No']],'yes')],
  'Use the cost per bottle and the zero-bottle row to justify your answer.','The nonzero rows give $3 per bottle, and zero bottles cost $0. The rule is C = 3b.','Check both a constant ratio and the value at zero.',{table:{headers:['Bottles','Cost ($)'],rows:[[0,0],[2,6],[5,15]]}}),
 task('aa-f06',1,'Express a part as a percent','12 of 40 tickets have been sold. What percent of the tickets have been sold?',[number('percent','Percent sold (enter the number without %)',30)],
  'Show the part-to-whole ratio and how you converted it to a percent.','12/40 = 0.3 = 30%. The whole is 40 tickets.','Identify the whole before converting a ratio to a percent.'),
 task('aa-f07',2,'Distribute to every term','Choose the expression equal to 2(x + 3) for every x.',
  [choice('expression','Equivalent expression',[['both','2x + 6'],['first','2x + 3'],['square','2x² + 6']],'both')],
  'Explain what the outside 2 multiplies. You can check your rule at one value of x.','The 2 multiplies both x and 3: 2x + 2 × 3 = 2x + 6.','Expand every term inside the parentheses.'),
 task('aa-f08',2,'Keep an equation balanced','Solve 3x − 4 = 11.',[number('x','x',5)],
  'Show what you do to both sides, and check your value in the original equation.','Add 4 to both sides to get 3x = 15, then divide both sides by 3. At x = 5, 15 − 4 = 11.','Explain an equation step as the same operation on both sides.'),
 task('aa-f09',2,'Describe all allowed values','Which inequality describes every solution of 2x + 1 ≤ 9?',
  [choice('range','Solution set',[['le','x ≤ 4'],['lt','x < 4'],['ge','x ≥ 4']],'le')],
  'Explain the boundary value and whether it is included.','Subtract 1 and divide by positive 2 to get x ≤ 4. The boundary x = 4 gives 9, so it is included.','Distinguish a strict inequality from one that includes its boundary.'),
 task('aa-f10',3,'Separate the start from the change','These points lie on one line. Write its rule as y = mx + b by giving m and b.',
  [number('m','Slope m',3),number('b','Starting value b',-1)],
  'Explain which information gives the start and which gives the rate of change.','At x = 0, y = −1, so b = −1. From (0, −1) to (1, 2), y increases 3 per unit of x, so m = 3.','Read the starting value and the change separately.',{table:{headers:['x','y'],rows:[[0,-1],[1,2],[3,8]]}}),
 task('aa-f11',3,'Read a signed slope','A line passes through (−1, 4) and (2, −2). Find its slope.',[number('slope','Slope',-2)],
  'Show the change in y and the change in x, including their signs.','The slope is (−2 − 4)/(2 − (−1)) = −6/3 = −2.','Use change in y divided by change in x, not a point’s height.',{visual:plot('line','A decreasing line through the labeled points (−1, 4) and (2, −2).',{m:-2,b:2,xmin:-2,xmax:3,ymin:-5,ymax:7,points:[[-1,4,'P'],[2,-2,'Q']]})}),
 task('aa-f12',3,'Read an ordered pair','Read the marked point P on the coordinate graph. Give its x- and y-coordinates.',
  [number('x','x-coordinate',3),number('y','y-coordinate',-2)],
  'Explain how the horizontal and vertical moves determine the signs and order.','P is three units right and two units down from the origin, so P = (3, −2).','Keep the horizontal coordinate first and the vertical coordinate second.',{visual:plot('none','Point P is three units right and two units down from the origin.',{xmin:-1,xmax:4,ymin:-3,ymax:2,points:[[3,-2,'P']],hideCoordinates:true,unitGrid:true})}),
 task('aa-f13',4,'Separate a fixed fee from a repeated fee','A club charges $6 once plus $4 per visit. Choose a rule for total cost C after v visits, then find the cost for 3 visits.',
  [choice('rule','Cost rule',[['fixed','C = 6 + 4v'],['repeat','C = 10v'],['switch','C = 4 + 6v']],'fixed'),number('cost','Cost for 3 visits ($)',18)],
  'Explain what each term counts.','The $6 is paid once, and 4v counts the visit fees. At v = 3, C = 6 + 12 = $18.','Name the fixed and repeated quantities before building a rule.'),
 task('aa-f14',4,'Check an area expression','A rectangle is 3 cm high and w cm wide. Remove a strip 2 cm wide across the full height. For w = 6 cm, find the remaining area.',
  [number('area','Remaining area (cm²)',12)],
  'Write an area expression and explain why the removed strip is subtracted.','The remaining width is w − 2, so area is 3(w − 2). At w = 6, the area is 3 × 4 = 12 cm².','Distinguish a length removed from an area removed.',{visual:{kind:'area-strip',height:3,width:6,removed:2,description:'A 3 cm by 6 cm rectangle. A 2 cm wide strip across the full height is marked for removal.'}}),
 task('aa-f15',4,'Check a whole-number limit','The club charges $6 once plus $4 per visit. Your budget is $23. Find the largest whole number of visits you can afford, and check that number and one more visit.',
  [number('visits','Largest whole number of visits',4),number('cost','Cost for that many visits ($)',22),number('next','Cost for one more visit ($)',26)],
  'Explain why your number works and why the next whole number does not.','Four visits cost 6 + 4 × 4 = $22. Five cost $26, above the budget. A fractional calculation must be rounded down for whole visits.','Check the proposed limit and the next whole-number case.')
 ]},
 ab01:{title:'Linear algebra foundations',scope:'Vectors, linear combinations, matrix dimensions, and introductory matrix maps',course:'../modules/ab01/dist/',groups:['Vector meaning and operations','Combinations and reachability','Read a matrix','Apply a map','Structure and equations'],tasks:[
 task('ab-f01',0,'Read a moved arrow','An arrow starts at A = (−1, 1) and ends at B = (2, 3). Find its vector components.',
  [number('x','Horizontal change',3),number('y','Vertical change',2)],
  'Explain why the endpoint alone is not the vector.','Subtract the starting point from the endpoint: (2 − (−1), 3 − 1) = (3, 2).','Compare endpoint minus start for arrows in different positions.',{visual:plot('none','An arrow from A = (−1, 1) to B = (2, 3).',{xmin:-2,xmax:4,ymin:-1,ymax:4,arrows:[[-1,1,2,3]],points:[[-1,1,'A'],[2,3,'B']]})}),
 task('ab-f02',0,'Add two movements','Let u = (2, −1) and v = (−1, 3). Find u + v.',[number('x','Result x',1),number('y','Result y',2)],
  'Explain how the horizontal and vertical changes combine.','Add matching components: (2 + (−1), −1 + 3) = (1, 2).','Add horizontal changes to horizontal changes and vertical changes to vertical changes.'),
 task('ab-f03',0,'Reverse and scale','Let u = (1, −3). Find −2u.',[number('x','Result x',-2),number('y','Result y',6)],
  'Explain the effect of the negative sign and the size 2.','Multiply both components by −2 to get (−2, 6). The vector reverses direction and doubles in length.','Separate a scalar’s sign from its magnitude.'),
 task('ab-f04',1,'Keep both coefficients','Let u = (1, 2) and v = (3, −1). Find 2u − v.',[number('x','Result x',-1),number('y','Result y',5)],
  'Show the scaled contributions before combining them.','2u = (2, 4) and −v = (−3, 1), so 2u − v = (−1, 5).','Write each scaled vector before adding the contributions.'),
 task('ab-f05',1,'Ask what is reachable','Let u = (1, 2) and v = (2, 4). Can any real coefficients a and b make au + bv = (0, 1)?',
  [choice('reachable','Can the target be reached?',[['yes','Yes'],['no','No']],'no')],
  'Describe the line containing every possible combination and compare the target with it.','Every combination is (a + 2b, 2a + 4b), so y = 2x. The target (0, 1) is off that line.','A second arrow on the same line does not add an independent direction.'),
 task('ab-f06',1,'Use two independent directions','Let u = (1, 0) and v = (0, 2). Real coefficients may be positive, negative, or zero. Can au + bv reach every point in the plane?',
  [choice('plane','Reach every point?',[['yes','Yes'],['no','No']],'yes')],
  'Explain how you would choose a and b for a target (x, y).','au + bv = (a, 2b). For any (x, y), choose a = x and b = y/2.','Connect independence to separately controlled coordinates.'),
 task('ab-f07',2,'Read matrix dimensions','The matrix shown has two horizontal rows. Give its numbers of rows and columns. How many components must an input vector have for multiplication by this matrix?',
  [number('rows','Rows',2),number('cols','Columns',3),number('input','Input-vector components',3)],
  'Explain how the input length matches the entries in each row.','The matrix is 2 × 3. Each row combines three input components, producing two output components.','Read rows × columns and match the input to the number of columns.',{matrix:[[1,2,3],[4,5,6]]}),
 task('ab-f08',2,'Use an identity matrix','Apply the identity matrix I shown to v = (−2, 3). Find Iv.',[number('x','Output x',-2),number('y','Output y',3)],
  'Explain why this matrix keeps the vector unchanged.','The columns are (1, 0) and (0, 1), so the same input counts recreate (−2, 3).','Connect the identity matrix to the original coordinate directions.',{matrix:[[1,0],[0,1]]}),
 task('ab-f09',2,'Read a column in order','Give the first column of the matrix A shown, from top to bottom.',[number('x','Top entry',2),number('y','Bottom entry',1)],
  'Explain how a column differs from a row.','The first column is (2, 1), read down the left side. The first row would instead be (2, −1).','Keep row and column ownership distinct.',{matrix:[[2,-1],[1,3]]}),
 task('ab-f10',3,'Calculate a matrix output','For the matrix A shown and v = (1, 3), find Av.',[number('x','Output x',5),number('y','Output y',-3)],
  'Explain your calculation using rows or scaled columns.','1(2, 0) + 3(1, −1) = (5, −3). The input counts stay 1 and 3.','Keep the input coefficients while changing the column directions.',{matrix:[[2,1],[0,-1]]}),
 task('ab-f11',3,'Follow one basis direction','For the matrix A shown, where does the old up-step e₂ = (0, 1) go?',[number('x','New direction x',-1),number('y','New direction y',3)],
  'Explain which column is selected by the input (0, 1).','A(0, 1) is zero copies of the first column plus one copy of the second: (−1, 3).','Relate each basis direction to its corresponding matrix column.',{matrix:[[2,-1],[1,3]]}),
 task('ab-f12',3,'Distinguish a shift from a linear map','The map T sends (x, y) to (x + 1, y). Is T a linear map?',
  [choice('linear','Is it linear?',[['yes','Yes'],['no','No']],'no')],
  'Test what happens to the zero vector.','T(0, 0) = (1, 0). A linear map must send zero to zero, so this translation is affine rather than linear.','Check the zero vector before treating a shifted rule as a linear transformation.'),
 task('ab-f13',4,'Describe a reflection','Apply the matrix R shown to (2, 3). Find the output.',[number('x','Output x',2),number('y','Output y',-3)],
  'Explain which coordinate changes and which axis acts as the mirror.','R keeps x and reverses y, producing (2, −3). This is reflection across the x-axis.','Match coordinate changes with their geometric meaning.',{matrix:[[1,0],[0,-1]]}),
 task('ab-f14',4,'Recognize a collapsed direction','The matrix A shown has columns (1, 2) and (2, 4). As the input ranges over the plane, what outputs are possible?',
  [choice('image','Possible outputs',[['plane','Every point in the plane'],['line','Only points on the line y = 2x'],['zero','Only the zero vector']],'line')],
  'Explain what the two columns can span.','The second column is twice the first. Every output is a multiple of (1, 2), so the image is the line y = 2x.','Connect dependent columns to a map that cannot reach the whole plane.',{matrix:[[1,2],[2,4]]}),
 task('ab-f15',4,'Satisfy both equations','Solve the system x + y = 5 and x − y = 1.',[number('x','x',3),number('y','y',2)],
  'Explain how you found the pair, then check it in both equations.','Adding the equations gives 2x = 6, so x = 3 and y = 2. Both 3 + 2 = 5 and 3 − 2 = 1 hold.','A system’s solution must satisfy every equation at the same time.')
 ]},
 ac01:{title:'Game theory foundations',scope:'Two-player payoff tables and pure-strategy reasoning',course:'../modules/ac01/dist/',groups:['Read the situation','Best responses','Dominance','The prisoner’s dilemma','Test equilibrium'],tasks:[
 task('ac-f01',0,'Read the two players’ points','A chooses Top and B chooses Right. How many points does each player receive?',
  [number('a','A’s points',0),number('b','B’s points',4)],'Explain which cell you used and whose points come first.',
  'Use the Top row and Right column: (0, 4). A receives 0 and B receives 4.','Identify row, column, and payoff order before comparing choices.',{visual:mainGame}),
 task('ac-f02',0,'Change only one player','Start at (Bottom, Left). Only A changes to Top. B stays at Left. Give the points at the new outcome.',
  [number('a','A’s new points',3),number('b','B’s new points',2)],'Explain which row or column changed and which stayed fixed.',
  'A changes the row to Top while the Left column stays fixed. The new outcome is (3, 2).','Keep the other player’s choice fixed in a one-player switch.',{visual:mainGame}),
 task('ac-f03',0,'Separate the players’ preferences','Outcome X gives (4, 1) points and outcome Y gives (2, 5). More own points are preferred. Which outcome does each player prefer?',
  [choice('a','A prefers',[['x','X'],['y','Y']],'x'),choice('b','B prefers',[['x','X'],['y','Y']],'y')],
  'Compare each player’s own points instead of comparing A’s points with B’s.','A prefers X because 4 > 2. B prefers Y because 5 > 1.','A higher total or another player’s payoff does not determine an individual best choice.'),
 task('ac-f04',1,'Fix B’s choice first','B chooses Left. What is A’s best response?',
  [choice('row','A’s best response',[['top','Top'],['bottom','Bottom']],'bottom')],
  'Name the two A-payoffs you compared in the Left column.','With B fixed at Left, A compares 3 for Top with 5 for Bottom. Bottom is better.','A best response is conditional on the opponent’s fixed choice.',{visual:mainGame}),
 task('ac-f05',1,'Read B’s best response','A chooses Top. What is B’s best response?',
  [choice('col','B’s best response',[['left','Left'],['right','Right']],'right')],
  'Name the two B-payoffs you compared in the Top row.','With A at Top, B compares the second numbers 2 and 4. Right is better.','Compare second numbers across a fixed row for player B.',{visual:mainGame}),
 task('ac-f06',1,'Allow a tie','B chooses Left in this table. Select every best response for A.',
  [multi('rows','A’s best responses',[['top','Top'],['bottom','Bottom']],['top','bottom'])],
  'Explain why a tied maximum can give more than one best response.','A gets 2 for either row in the Left column. Both are best responses.','Best responses need not be unique.',{visual:game([[[2,1],[0,2]],[[2,0],[3,1]]])}),
 task('ac-f07',2,'Test every opposing choice','Does A have a strictly dominant strategy in this table? A strictly dominant strategy gives more own points for every choice of B.',
  [choice('dominant','A’s strictly dominant strategy',[['top','Top'],['bottom','Bottom'],['none','None']],'bottom')],
  'Compare A’s choices in both columns.','Bottom gives 5 > 3 against Left and 1 > 0 against Right, so Bottom is strictly dominant.','A dominance claim needs every opposing choice checked.',{visual:mainGame}),
 task('ac-f08',2,'Distinguish strict from weak dominance','Top gives A at least as many points as Bottom in both columns, and more in one column. How does Top dominate Bottom?',
  [choice('type','Dominance type',[['strict','Strictly'],['weak','Weakly, but not strictly'],['none','It does not dominate']],'weak')],
  'Explain what the equality in one column changes.','Against Left, both give A 2. Against Right, Top gives 3 > 1. Top weakly dominates Bottom, but the tie rules out strict dominance.','Separate “at least as good” from “strictly better everywhere”.',{visual:game([[[2,1],[3,0]],[[2,0],[1,2]]])}),
 task('ac-f09',2,'Check when the best choice changes','Does A have a strictly dominant strategy in this table?',
  [choice('dominant','A’s strictly dominant strategy',[['top','Top'],['bottom','Bottom'],['none','None']],'none')],
  'Compare the best row when B chooses Left with the best row when B chooses Right.','A prefers Top against Left (3 > 1) and Bottom against Right (2 > 0). No row is strictly better in both cases.','Conditional best responses do not automatically give a dominant strategy.',{visual:game([[[3,3],[0,1]],[[1,0],[2,2]]])}),
 task('ac-f10',3,'Compare mutual outcomes','In this one-round game, compare both cooperating with both defecting. Which outcome gives both players more points?',
  [choice('mutual','Both players prefer',[['coop','Both Cooperate'],['defect','Both Defect'],['same','They are the same']],'coop')],
  'Use both players’ points to explain the comparison.','Both Cooperate gives (3, 3), while both Defect gives (1, 1). Both prefer mutual cooperation.','Separate a joint change from a one-person incentive.',{visual:dilemma}),
 task('ac-f11',3,'Check a tempting one-person switch','Start with both players cooperating. Only A changes to Defect. How many extra points does A gain?',
  [number('gain','A’s gain in points',2)],'Explain which payoff changed, keeping B’s choice fixed.',
  'A goes from 3 to 5 while B keeps Cooperate, gaining 2 points. This profitable deviation prevents mutual cooperation from being a Nash equilibrium here.','An outcome both prefer can still have a profitable unilateral deviation.',{visual:dilemma}),
 task('ac-f12',3,'Explain the dilemma','Which statement describes this one-round prisoner’s dilemma?',
  [choice('why','Explanation',[['incentive','Defect is strictly dominant for each, but both prefer mutual Cooperate'],['zero','The total points are always the same'],['fair','Every outcome gives equal points']],'incentive')],
  'Check one player’s incentive against each opposing choice, then compare the two mutual outcomes.',
  'Defect gives 5 > 3 against Cooperate and 1 > 0 against Defect for either player. Yet both prefer (3, 3) to (1, 1).','Describe the incentive comparisons and the model’s one-round assumptions.',{visual:dilemma}),
 task('ac-f13',4,'Test every candidate','Select every pure-strategy Nash equilibrium in this table. At an equilibrium, neither player can get more points by changing alone.',
  [multi('cells','Equilibrium outcomes',[['tl','Top / Left'],['tr','Top / Right'],['bl','Bottom / Left'],['br','Bottom / Right']],['tl','br'])],
  'For each selected cell, test A’s switch and B’s switch separately.','At Top/Left, a switch lowers A from 3 to 1 or B from 3 to 1. At Bottom/Right, a switch lowers A from 2 to 0 or B from 2 to 0. Both diagonal outcomes pass.',
  'Test unilateral deviations rather than choosing the largest total.',{visual:game([[[3,3],[0,1]],[[1,0],[2,2]]])}),
 task('ac-f14',4,'Recognize no pure equilibrium','Does this table have any pure-strategy Nash equilibrium? Pure means each player chooses one fixed row or column.',
  [choice('pure','Any pure-strategy equilibrium?',[['yes','Yes'],['no','No']],'no')],
  'Explain why every cell has a player who can gain by changing alone.','On the diagonal, B can switch from −1 to 1. Off the diagonal, A can switch from −1 to 1. No pure cell passes. This does not rule out a mixed-strategy equilibrium.',
  'Check every cell and keep pure and mixed strategies distinct.',{visual:game([[[1,-1],[-1,1]],[[-1,1],[1,-1]]])}),
 task('ac-f15',4,'Keep indifference distinct from improvement','At Top/Left, B can switch to Right and keep the same points. Does that tie alone rule out a Nash equilibrium at Top/Left?',
  [choice('tie','Does the tie rule it out?',[['yes','Yes'],['no','No']],'no')],
  'Test whether either player can get strictly more points by a one-player switch.','A would fall from 2 to 1 by switching. B would keep 2. Neither gains strictly, so Top/Left is a Nash equilibrium.','An indifferent switch is not a profitable deviation.',{visual:game([[[2,2],[2,2]],[[1,1],[1,1]]])})
 ]},
 ad01:{title:'Visual calculus',scope:'Conceptual limits, local change, signed integrals, and accumulation',course:'../modules/ad01/dist/',groups:['Limits and values','Average and instantaneous change','Interpret change','Rectangle sums and sign','Integral direction and connection'],tasks:[
 task('ad-f01',0,'Separate nearby values from the point','For x ≠ 1, f(x) = x + 1. At x = 1, f(1) = 5. As x approaches 1 from both sides, what value does f(x) approach?',
  [number('limit','Two-sided limit',2)],'Explain why the nearby rule and the value at the point answer different questions.',
  'The nearby rule x + 1 approaches 2. The separate value f(1) = 5 does not change that limit.','Describe nearby behavior and the point value separately.',{visual:plot('hole','The line y = x + 1 has an open circle at (1, 2) and a filled point at (1, 5).',{xmin:-1,xmax:3,ymin:-1,ymax:6})}),
 task('ad-f02',0,'Compare the two sides','At x = 0, the graph approaches −1 from the left and 1 from the right. Does its two-sided limit exist?',
  [choice('exists','Two-sided limit exists?',[['yes','Yes'],['no','No']],'no')],
  'Compare the left-hand and right-hand limits.','The two one-sided limits differ. A two-sided limit requires them to agree, so it does not exist.','Do not replace unequal one-sided limits with their average.',{visual:plot('jump','A left branch at y = −1 and a right branch at y = 1 near x = 0.',{xmin:-2,xmax:2,ymin:-2,ymax:2})}),
 task('ad-f03',0,'Use a continuous rule','For f(x) = x², find the limit as x approaches 2.',[number('limit','Limit',4)],
  'Explain why evaluating this continuous rule at 2 gives the nearby limit.','The polynomial x² is continuous, so nearby outputs approach 2² = 4.','Use continuity when connecting a point value to a limit.',{visual:plot('square','The continuous parabola y = x², with the point (2, 4) marked.',{xmin:-1,xmax:3,ymin:-1,ymax:10,points:[[2,4,'P']]})}),
 task('ad-f04',1,'Use an interval for average change','For f(x) = x², find the average rate of change from x = 1 to x = 3.',[number('rate','Average rate of change',4)],
  'Show the change in output and the width of the interval.','The average rate is (9 − 1)/(3 − 1) = 8/2 = 4. This is a secant slope over the interval.','Divide change in output by change in input, using both endpoints.',{visual:plot('square','The parabola y = x² with endpoints (1, 1) and (3, 9).',{xmin:0,xmax:3.5,ymin:-1,ymax:13,points:[[1,1,'P'],[3,9,'Q']],segment:[[1,1],[3,9]]})}),
 task('ad-f05',1,'Read a local slope','For f(x) = x², the tangent at x = 3 has slope 6. What is f′(3)?',
  [choice('derivative','f′(3)',[['six','6'],['nine','9'],['three','3']],'six')],
  'Explain the difference between f′(3) and f(3).','The derivative is the tangent slope, 6. The function value is 9, the height of the point.','Keep a function’s height distinct from its local rate of change.'),
 task('ad-f06',1,'Check a corner','For f(x) = |x| at 0, nearby secant slopes approach −1 from the left and 1 from the right. Does f′(0) exist?',
  [choice('exists','Derivative exists?',[['yes','Yes'],['no','No']],'no')],
  'Explain what the two slope limits must do for a derivative to exist.','The slope limits disagree, so there is no derivative at the corner. Continuity alone is not enough.','Check the slope limit from both directions.',{visual:plot('absolute','The graph y = |x| has a corner at the origin.',{xmin:-2,xmax:2,ymin:-1,ymax:3})}),
 task('ad-f07',2,'Read the sign of a slope','The graph is a line through (0, 4) and (2, 0). What is its derivative at x = 1?',
  [number('derivative','Derivative',-2)],'Use the line’s change to explain the sign, rather than the height at x = 1.',
  'The line has slope (0 − 4)/(2 − 0) = −2 everywhere. Its positive height at x = 1 does not make the slope positive.','Read increasing or decreasing behavior separately from above or below the axis.',{visual:plot('line','A line through (0, 4) and (2, 0).',{m:-2,b:4,xmin:-1,xmax:3,ymin:-3,ymax:7,points:[[0,4,'P'],[2,0,'Q']]})}),
 task('ad-f08',2,'Interpret derivative units','A position s(t) is measured in meters and time t in seconds. At t = 2, s′(2) = 4. What does that 4 describe?',
  [choice('meaning','Meaning',[['velocity','Instantaneous velocity of 4 m/s at 2 seconds'],['position','Position of 4 m at 2 seconds'],['total','Total distance traveled is 4 m']],'velocity')],
  'Explain the output-per-input units and why this is a local statement.','Position change per second has units m/s. The derivative describes velocity at that instant, not position or total distance.','Use the quantities and units to interpret a derivative.'),
 task('ad-f09',2,'Estimate one thin contribution','A(x) = ∫₀ˣ f(t) dt. The function is continuous and stays close to 3 on the small interval from x = 2 to x = 2.1. Estimate A(2.1) − A(2).',
  [number('change','Estimated change in A',.3)],'Explain the height, width, and why your answer is an estimate.',
  'The thin contribution is approximately height × width = 3 × 0.1 = 0.3. It is an estimate because f need not be exactly constant.','Relate a small accumulation change to a narrow rectangle.'),
 task('ad-f10',3,'Add two midpoint rectangles','For f(x) = x on [0, 2], use two equal-width midpoint rectangles. Their sample points are 0.5 and 1.5. Find the rectangle sum.',
  [number('sum','Midpoint rectangle sum',2)],'Explain each height, the common width, and the sum of the two products.',
  'Each width is 1. The heights are 0.5 and 1.5, so the sum is 0.5 × 1 + 1.5 × 1 = 2.','A sample height alone is not a rectangle’s contribution.',{visual:plot('line','The line y = x from 0 to 2, with two midpoint rectangles of width 1 and heights 0.5 and 1.5.',{m:1,b:0,xmin:-.25,xmax:2.25,ymin:-.5,ymax:2.5,rectangles:[[0,1,.5],[1,2,1.5]]})}),
 task('ad-f11',3,'Compare two stated approximations','For x² on [0, 2], a 2-rectangle left sum is 1 and a 4-rectangle left sum is 1.75. The exact integral is 8/3. Which stated sum is closer?',
  [choice('closer','Closer sum',[['two','2 rectangles: 1'],['four','4 rectangles: 1.75']],'four')],
  'Compare the errors using the given exact value. Explain what narrower pieces illustrate in this example.',
  'The errors are 8/3 − 1 = 5/3 and 8/3 − 1.75 = 11/12. Here the four-rectangle estimate is closer. This example does not prove that every finer approximation has smaller error.',
  'Compare approximations with their reference value; a finite picture is not a proof of a limit.'),
 task('ad-f12',3,'Separate signed accumulation from area','For f(x) = x on [−1, 1], find both the signed integral and the total geometric area between the graph and the axis.',
  [number('integral','Signed integral',0),number('area','Total geometric area',1)],
  'Explain how the two triangular regions contribute to each result.','Each triangle has area 1/2. The signed contributions −1/2 and 1/2 cancel; total area adds their magnitudes to 1.','Below-axis contributions are negative in an integral but positive in total area.',{visual:plot('line','The line y = x on [−1, 1], with equal-sized negative and positive triangular regions.',{m:1,b:0,xmin:-1.5,xmax:1.5,ymin:-1.5,ymax:1.5,area:[-1,1]})}),
 task('ad-f13',4,'Reverse the bounds','For the constant function f(x) = 3, ∫₀² f(x) dx = 6. Find ∫₂⁰ f(x) dx.',
  [number('integral','Integral with reversed bounds',-6)],'Explain what reversing the bounds changes.','Reversing the integration direction changes the sign: ∫₂⁰ f = −∫₀² f = −6. The function’s positive height is unchanged.','Distinguish integration direction from the sign of the function.'),
 task('ad-f14',4,'Connect height to accumulation slope','Let A(x) = ∫₀ˣ (t² − 1) dt. Find A′(2).',
  [number('derivative','A′(2)',3)],'Explain which theorem connects the original function to the accumulation function’s slope.',
  'The integrand is continuous. By the Fundamental Theorem of Calculus, A′(x) = x² − 1, so A′(2) = 3. This is not the accumulated value A(2).','Use the original height for the accumulation slope, with the continuity condition.'),
 task('ad-f15',4,'Explain decreasing accumulation','For A(x) = ∫₀ˣ f(t) dt, the continuous function f is −2 throughout [1, 3]. Find A(3) − A(1).',
  [number('change','Change in A',-4)],'Explain why moving the endpoint to the right can make accumulation decrease.',
  'The extra contribution is ∫₁³ (−2) dt = −2 × 2 = −4. A decreases because the added contributions are negative; its starting value is not needed.',
  'An accumulation function’s direction of change follows the sign of its integrand.')
 ]}
};
Object.assign(MODULES,typeof module==='object'&&module.exports?require('./subject-foundations.js'):(root.QuidenceSubjectFoundations||{}));
Object.assign(MODULES,(typeof module==='object'&&module.exports?require('./additional-foundations.js'):root.QuidenceAdditionalFoundations).MODULES);
for(const [module,definition] of Object.entries(MODULES))for(const t of definition.tasks){t.module=module;t.groupName=definition.groups[t.group];t.provenance='Composed for Quidence using standard mathematical ideas; source clearance has not been independently verified.';}
// Version history (2026-12-03). A published question is never edited in place: a saved check keeps showing the
// questions it was taken with. The definitions above are version 1, exactly as published. Version 2 revises only
// Basic Logic's bl-f10: "Children under 12 ride free" states a sufficient condition, so on its own it does not say
// that a 12-year-old pays. The prompt now gives the whole fare rule; the fields and answers are unchanged.
const FIRST='cluevera-foundations-1',SECOND='cluevera-foundations-2';
const revised={
 'bl-f10':t=>({...t,
  prompt:'A bus’s fare rule reads, in full: “Children under 12 ride free; everyone else pays.” Does a child who is exactly 12 years old ride free? Does an 11-year-old ride free? For how many whole-number ages from 0 to 20 does a child ride free?',
  solution:'“Under 12” means younger than 12, so a 12-year-old pays. The free ages are 0, 1, …, 11: twelve ages. Answering 11 leaves out age 0. The rule says who pays as well as who rides free. A sign that said only “Children under 12 ride free” would give a sufficient condition for riding free, not a necessary one, so on its own it would not say that a 12-year-old pays.'})
};
const revise=(modules,changes)=>Object.fromEntries(Object.entries(modules).map(([id,m])=>[id,m.tasks.some(t=>changes[t.id])?{...m,tasks:m.tasks.map(t=>changes[t.id]?changes[t.id](t):t)}:m]));
const V2=revise(MODULES,revised);
// Version 3 rewords only the first sentence of Physics 2's p2-f08 solution. "1/Req = 1/6 + 1/3 = 1/2" drew 1/6, 1/3 and
// 1/2 stacked but kept the slash in 1/Req, because "Req" cannot be read as one quantity; the sentence now says the
// reciprocals add. The prompt, fields, answers and the rest of the solution are unchanged.
const THIRD='cluevera-foundations-3';
const SOLUTION_V2='1/Req = 1/6 + 1/3 = 1/2, so Req = 2 Ω.',SOLUTION_V3='The reciprocals add: 1/6 + 1/3 = 1/2, so Req = 2 Ω.';
const V3=revise(V2,{'p2-f08':t=>{if(!t.solution.startsWith(SOLUTION_V2))throw new Error('p2-f08 no longer holds its published solution');return{...t,solution:SOLUTION_V3+t.solution.slice(SOLUTION_V2.length)};}});
// Version 4 (2026-12-15) rewords only Statistics' ae-f09 prompt. "(score − mean)/standard deviation" kept its slash,
// because a denominator of two words is not drawn as a fraction; the prompt now divides with ÷. The rest of the
// prompt, the fields, answers and solution are unchanged.
const VERSION='cluevera-foundations-4';
const Z_V3='(score − mean)/standard deviation',Z_V4='(score − mean) ÷ standard deviation';
const CURRENT=revise(V3,{'ae-f09':t=>{if(!t.prompt.includes(Z_V3))throw new Error('ae-f09 no longer holds its published prompt');return{...t,prompt:t.prompt.replace(Z_V3,Z_V4)};}});
const api={VERSION,MODULES:CURRENT,HISTORY:{[FIRST]:MODULES,[SECOND]:V2,[THIRD]:V3},SOURCE_FILES:['assets/foundation-bank.js','assets/subject-foundations.js','assets/additional-foundations.js']};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceFoundationBank=api;
})(typeof window==='undefined'?globalThis:window);

