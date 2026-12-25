'use strict';
// Topic pages for linear algebra. Mathematics is written between dollar signs; scripts/build-topics.cjs explains the marks.
// tests/topics.test.cjs works out every result again from the numbers in data, so change both together.
module.exports=[
{id:'gram-schmidt',title:'Gram–Schmidt Process: Practice Problems with Answers',
 description:'The Gram–Schmidt process step by step: the formulas, a full example with three vectors, common mistakes, and five practice problems with worked answers. Free.',
 link:'Gram–Schmidt process',heading:'The Gram–Schmidt process',
 lead:'The Gram–Schmidt process turns any basis of a subspace into an orthogonal basis of the same subspace. This page has the steps, one full example and five practice problems with answers.',
 handout:7,lesson:'The Gram–Schmidt Process',
 tools:[['../../../modules/ab01/dist/vectors.html','Work with vectors on the screen'],['../../../modules/ab01/dist/','Start Linear Algebra']],
 data:{example:[[1,2,2],[3,0,3],[7,-1,2]]},
 sections:[
  ['What it does',`
Start with vectors $*x*_1, *x*_2, …, *x*_p$ that are linearly independent. They span a subspace $W$, but they usually meet at slanted angles. Gram–Schmidt straightens them one at a time. It keeps the first vector. From each later vector it subtracts the part that points along the vectors already finished. What is left is perpendicular to all of them.

@figure

An orthogonal basis is worth the work. With one, you find coordinates and projections from dot products alone, with no system of equations to solve.`],
  ['The steps',`
1. Keep the first vector: $*v*_1 = *x*_1$.
2. Subtract from $*x*_2$ its projection onto $*v*_1$:
$$*v*_2 = *x*_2 − \\f{*x*_2 · *v*_1}{*v*_1 · *v*_1} *v*_1$$
3. Subtract from $*x*_3$ its projections onto $*v*_1$ and onto $*v*_2$:
$$*v*_3 = *x*_3 − \\f{*x*_3 · *v*_1}{*v*_1 · *v*_1} *v*_1 − \\f{*x*_3 · *v*_2}{*v*_2 · *v*_2} *v*_2$$
4. Continue in the same way. Each new vector loses its projection onto every $*v*$ found so far.
5. If you need an orthonormal basis, divide each $*v*$ by its length at the end.`],
  ['Worked example: three vectors',`
**Find an orthogonal basis and an orthonormal basis of the span of** $*x*_1 = (1, 2, 2)$, $*x*_2 = (3, 0, 3)$ **and** $*x*_3 = (7, −1, 2)$.

**Step 1.** $*v*_1 = *x*_1 = (1, 2, 2)$, and $*v*_1 · *v*_1 = 1 + 4 + 4 = 9$.

**Step 2.** $*x*_2 · *v*_1 = 3 + 0 + 6 = 9$, so
$$*v*_2 = (3, 0, 3) − \\f{9}{9}(1, 2, 2) = (2, −2, 1)$$
Check: $*v*_1 · *v*_2 = 2 − 4 + 2 = 0$. Also $*v*_2 · *v*_2 = 4 + 4 + 1 = 9$.

**Step 3.** $*x*_3 · *v*_1 = 7 − 2 + 4 = 9$ and $*x*_3 · *v*_2 = 14 + 2 + 2 = 18$, so
$$*v*_3 = (7, −1, 2) − \\f{9}{9}(1, 2, 2) − \\f{18}{9}(2, −2, 1) = (2, 1, −2)$$
Check: $*v*_1 · *v*_3 = 2 + 2 − 4 = 0$ and $*v*_2 · *v*_3 = 4 − 2 − 2 = 0$.

**Answer.** An orthogonal basis is $(1, 2, 2)$, $(2, −2, 1)$, $(2, 1, −2)$. Each of these vectors has length $\\r{9} = 3$, so an orthonormal basis is
$$\\f{1}{3}(1, 2, 2), \\q \\f{1}{3}(2, −2, 1), \\q \\f{1}{3}(2, 1, −2)$$`],
  ['Common mistakes',`
- **Projecting onto the old vectors.** In step 3, use $*v*_1$ and $*v*_2$, not $*x*_1$ and $*x*_2$. The two projections can be subtracted separately only because $*v*_1$ and $*v*_2$ are perpendicular.
- **Forgetting the denominator.** The coefficient is $\\f{*x*_2 · *v*_1}{*v*_1 · *v*_1}$. You may leave out the denominator only when $*v*_1$ has length 1.
- **Carrying fractions you do not need.** You may replace any $*v*$ by a nonzero multiple of itself before you go on. The vectors stay perpendicular, and the later projections do not change.
- **Skipping the check.** A dot product takes a few seconds, and it finds most arithmetic mistakes.`]],
 practice:[
  {id:'gs-1',data:{x:[[3,4],[7,1]]},ask:`Use Gram–Schmidt on $*x*_1 = (3, 4)$ and $*x*_2 = (7, 1)$. Then give an orthonormal basis.`,
   answer:`$*v*_1 = (3, 4)$, with $*v*_1 · *v*_1 = 25$ and $*x*_2 · *v*_1 = 21 + 4 = 25$. So $*v*_2 = (7, 1) − \\f{25}{25}(3, 4) = (4, −3)$. Both vectors have length 5, so an orthonormal basis is $\\f{1}{5}(3, 4)$ and $\\f{1}{5}(4, −3)$.`},
  {id:'gs-2',data:{x:[[1,-1,2],[3,1,1]]},ask:`Find an orthogonal basis of the span of $*x*_1 = (1, −1, 2)$ and $*x*_2 = (3, 1, 1)$. Choose vectors with whole-number entries.`,
   answer:`$*x*_2 · *v*_1 = 3 − 1 + 2 = 4$ and $*v*_1 · *v*_1 = 6$, so $*v*_2 = (3, 1, 1) − \\f{4}{6}(1, −1, 2) = (\\f{7}{3}, \\f{5}{3}, −\\f{1}{3})$. Multiply by 3 to clear the fractions: $(7, 5, −1)$. Check: $7 − 5 − 2 = 0$. An orthogonal basis is $(1, −1, 2)$, $(7, 5, −1)$.`},
  {id:'gs-3',data:{x:[[1,0,1],[3,1,1],[2,1,0]]},ask:`Use Gram–Schmidt on $*x*_1 = (1, 0, 1)$, $*x*_2 = (3, 1, 1)$ and $*x*_3 = (2, 1, 0)$. What happens in the last step, and what does it tell you?`,
   answer:`$*v*_2 = (3, 1, 1) − \\f{4}{2}(1, 0, 1) = (1, 1, −1)$. Then $*v*_3 = (2, 1, 0) − \\f{2}{2}(1, 0, 1) − \\f{3}{3}(1, 1, −1) = (0, 0, 0)$. A zero vector means that $*x*_3$ is already in the span of $*x*_1$ and $*x*_2$. In fact $*x*_3 = *x*_2 − *x*_1$. The three vectors are linearly dependent, and their span is the plane with orthogonal basis $(1, 0, 1)$, $(1, 1, −1)$.`},
  {id:'gs-4',data:{x:[[2,1,2],[5,4,2]]},ask:`Find the QR factorization of $A = \\m{2 5;1 4;2 2}$. The columns of $Q$ are orthonormal, and $R$ is upper triangular with positive numbers on its diagonal.`,
   answer:`Use Gram–Schmidt on the columns. $*v*_1 = (2, 1, 2)$ and $*v*_2 = (5, 4, 2) − \\f{18}{9}(2, 1, 2) = (1, 2, −2)$. Both have length 3. Divide by 3 to get the columns of $Q$, and then $R = Q^TA$:
$$Q = \\f{1}{3}\\m{2 1;1 2;2 -2}, \\q R = \\m{3 6;0 3}$$
Check the second column of $QR$: $6 · \\f{1}{3}(2, 1, 2) + 3 · \\f{1}{3}(1, 2, −2) = (4, 2, 4) + (1, 2, −2) = (5, 4, 2)$.`},
  {id:'gs-5',data:{x:[[1,2,2],[3,0,3]],y:[6,3,3]},ask:`Let $W$ be the span of $(1, 2, 2)$ and $(3, 0, 3)$. Find the point of $W$ closest to $*y* = (6, 3, 3)$ and the distance from $*y*$ to $W$.`,
   answer:`The worked example gives the orthogonal basis $*v*_1 = (1, 2, 2)$, $*v*_2 = (2, −2, 1)$. The closest point is the projection of $*y*$ onto $W$: $\\f{18}{9}(1, 2, 2) + \\f{9}{9}(2, −2, 1) = (4, 2, 5)$. The difference is $(6, 3, 3) − (4, 2, 5) = (2, 1, −2)$, so the distance is $\\r{4 + 1 + 4} = 3$.`}]},

{id:'least-squares',title:'Least-Squares Solutions: Practice Problems with Answers',
 description:'Find a least-squares solution with the normal equations: when to use them, a full line-fitting example, common mistakes, and five practice problems with worked answers.',
 link:'Least-squares solutions',heading:'Least-squares solutions',
 lead:'When a system of equations has no solution, least squares finds the closest thing to one. This page has the method, a line fitted to four points and five practice problems with answers.',
 handout:7,lesson:'Least-Squares Problems',
 tools:[['../../../modules/ab01/dist/','Start Linear Algebra'],['../../../modules/ae01/dist/','Start Statistics']],
 data:{A:[[1,0],[1,1],[1,2],[1,3]],b:[1,3,4,4]},
 sections:[
  ['When you need it',`
A system $A*x* = *b*$ with more equations than unknowns usually has no solution. Then the best you can do is choose $\\h{*x*}$ so that $A\\h{*x*}$ is as close to $*b*$ as possible. Such an $\\h{*x*}$ is called a **least-squares solution**, because it makes the sum of the squared errors as small as possible.

The closest point is the one where the error $*b* − A\\h{*x*}$ is perpendicular to every column of $A$. Written with the transpose, that is $A^T(*b* − A\\h{*x*}) = *0*$. This gives the **normal equations**:
$$A^TA\\h{*x*} = A^T*b*$$`],
  ['The steps',`
1. Write the problem as $A*x* = *b*$.
2. Compute $A^TA$ and $A^T*b*$.
3. Solve $A^TA\\h{*x*} = A^T*b*$. There is always at least one solution, and exactly one when the columns of $A$ are linearly independent.
4. Check that the error $*r* = *b* − A\\h{*x*}$ is perpendicular to each column of $A$.
5. If you are asked for the least-squares error, it is the length of $*r*$.`],
  ['Worked example: the best line through four points',`
**Find the line** $y = c + mx$ **that best fits the points** $(0, 1)$, $(1, 3)$, $(2, 4)$ **and** $(3, 4)$.

**Set up.** Each point gives one equation $c + mx = y$. No line goes through all four points, so the system has no solution:
$$\\m{1 0;1 1;1 2;1 3}\\m{c;m} = \\m{1;3;4;4}$$

**Normal equations.** Multiply both sides on the left by $A^T$:
$$A^TA = \\m{4 6;6 14}, \\q A^T*b* = \\m{12;23}$$

**Solve.** The determinant of $A^TA$ is $4 · 14 − 6 · 6 = 20$, so
$$c = \\f{14 · 12 − 6 · 23}{20} = \\f{30}{20} = 1.5, \\q m = \\f{4 · 23 − 6 · 12}{20} = \\f{20}{20} = 1$$

**Answer.** The least-squares line is $y = 1.5 + x$.

@figure

**Check.** The line gives $1.5, 2.5, 3.5, 4.5$, so the errors are $*r* = (−0.5, 0.5, 0.5, −0.5)$. They add to 0, so $*r*$ is perpendicular to the column of ones. For the column $(0, 1, 2, 3)$ the dot product is $0 + 0.5 + 1 − 1.5 = 0$. The sum of the squared errors is $4 · 0.25 = 1$, so the least-squares error is $\\r{1} = 1$.`],
  ['Common mistakes',`
- **Expecting** $A\\h{*x*} = *b*$. A least-squares solution usually does not solve the original system. It solves the normal equations.
- **Leaving out the column of ones.** Without it you fit $y = mx$, a line that must go through the origin.
- **Cancelling** $A^T$ **from both sides.** $A^T$ is not a square matrix here, so it has no inverse.
- **Measuring the wrong distance.** For a line, least squares uses the vertical distances from the points to the line, not the perpendicular distances.`]],
 practice:[
  {id:'ls-1',data:{A:[[1,0],[0,1],[1,1]],b:[1,2,6]},ask:`Find the least-squares solution of $A*x* = *b*$ and the least-squares error for $A = \\m{1 0;0 1;1 1}$ and $*b* = \\m{1;2;6}$.`,
   answer:`$A^TA = \\m{2 1;1 2}$ and $A^T*b* = \\m{7;8}$. The solution is $\\h{*x*} = (2, 3)$. The error vector is $*r* = (1, 2, 6) − (2, 3, 5) = (−1, −1, 1)$, so the least-squares error is $\\r{3}$, about 1.73.`},
  {id:'ls-2',data:{points:[[-1,0],[0,1],[1,4],[2,5]]},ask:`Find the least-squares line $y = c + mx$ for the points $(−1, 0)$, $(0, 1)$, $(1, 4)$ and $(2, 5)$.`,
   answer:`$A^TA = \\m{4 2;2 6}$ and $A^T*b* = \\m{10;14}$. The determinant is $24 − 4 = 20$, so $c = \\f{60 − 28}{20} = 1.6$ and $m = \\f{56 − 20}{20} = 1.8$. The line is $y = 1.6 + 1.8x$. The errors are $0.2, −0.6, 0.6, −0.2$, and they add to 0.`},
  {id:'ls-3',data:{A:[[1,2],[2,-1],[2,0]],b:[4,-2,9]},ask:`The columns of $A = \\m{1 2;2 -1;2 0}$ are perpendicular. Use this to find the least-squares solution for $*b* = \\m{4;-2;9}$ without solving a system.`,
   answer:`The columns are $*a*_1 = (1, 2, 2)$ and $*a*_2 = (2, −1, 0)$, and $*a*_1 · *a*_2 = 0$. Each unknown is one projection coefficient: $x_1 = \\f{*b* · *a*_1}{*a*_1 · *a*_1} = \\f{18}{9} = 2$ and $x_2 = \\f{*b* · *a*_2}{*a*_2 · *a*_2} = \\f{10}{5} = 2$. So $\\h{*x*} = (2, 2)$. The error vector is $(4, −2, 9) − (6, 2, 4) = (−2, −4, 5)$, with length $\\r{45} = 3\\r{5}$.`},
  {id:'ls-4',data:{A:[[1,2],[1,2],[2,4]],b:[1,3,1]},ask:`Find all least-squares solutions of $A*x* = *b*$ for $A = \\m{1 2;1 2;2 4}$ and $*b* = \\m{1;3;1}$. Why is there more than one?`,
   answer:`$A^TA = \\m{6 12;12 24}$ and $A^T*b* = \\m{6;12}$. Both normal equations say $x_1 + 2x_2 = 1$. The least-squares solutions are $\\h{*x*} = (1 − 2t, t)$ for every number $t$. There is more than one because the columns of $A$ are linearly dependent: the second is twice the first. All of them give the same closest point, $A\\h{*x*} = (1, 1, 2)$.`},
  {id:'ls-5',data:{A:[[1,1],[2,0],[0,1]],b:[5,1,1],x:[1,2]},ask:`A classmate says that $\\h{*x*} = (1, 2)$ is the least-squares solution for $A = \\m{1 1;2 0;0 1}$ and $*b* = \\m{5;1;1}$. Decide whether this is right without solving the normal equations.`,
   answer:`It is not. $A\\h{*x*} = (3, 2, 2)$, so the error is $*r* = (2, −1, −1)$. For a least-squares solution, $*r*$ must be perpendicular to both columns. The first column gives $2 − 2 + 0 = 0$, but the second gives $2 + 0 − 1 = 1$, which is not 0.`}]},

{id:'diagonalization',title:'Diagonalizing a Matrix: Practice Problems with Answers',
 description:'How to diagonalize a matrix: find the eigenvalues and eigenvectors, build P and D, and use them for powers. A full example and five practice problems with worked answers.',
 link:'Diagonalizing a matrix',heading:'Diagonalizing a matrix',
 lead:'To diagonalize a matrix is to write it as a product built from its eigenvalues and eigenvectors. This page has the steps, a full example with a power of a matrix and five practice problems with answers.',
 handout:6,lesson:'Diagonalization',
 tools:[['../../../modules/ab01/dist/matrix.html','Open the Matrix Explorer'],['../../../modules/ab01/dist/','Start Linear Algebra']],
 data:{A:[[7,-8],[4,-5]],power:4},
 sections:[
  ['What it means',`
A square matrix $A$ is **diagonalizable** if you can write
$$A = PDP^{−1}$$
where $D$ is a diagonal matrix and $P$ is invertible. The columns of $P$ are eigenvectors of $A$, and the numbers on the diagonal of $D$ are the matching eigenvalues, in the same order.

An $n × n$ matrix is diagonalizable exactly when it has $n$ linearly independent eigenvectors. If it has $n$ different eigenvalues, this is always true. If an eigenvalue is repeated, you have to count.

The main use is powers. Since $A^k = PD^kP^{−1}$, you only have to raise the diagonal numbers to the power $k$.`],
  ['The steps',`
1. Find the eigenvalues from $\\t{det}(A − λI) = 0$.
2. For each eigenvalue, find a basis of the solutions of $(A − λI)*x* = *0*$.
3. Count the basis vectors. If there are fewer than $n$ in total, $A$ is not diagonalizable, and you stop.
4. Put the eigenvectors into the columns of $P$, and the eigenvalues on the diagonal of $D$ in the same order.
5. Check that $AP = PD$. You do not need $P^{−1}$ for this check.`],
  ['Worked example: diagonalize a matrix and find a power',`
**Diagonalize** $A = \\m{7 -8;4 -5}$ **and use the result to find** $A^4$.

**Eigenvalues.** $\\t{det}(A − λI) = (7 − λ)(−5 − λ) + 32 = λ^2 − 2λ − 3 = (λ − 3)(λ + 1)$. So $λ = 3$ and $λ = −1$.

**Eigenvectors.** For $λ = 3$, $A − 3I = \\m{4 -8;4 -8}$, so $x_1 = 2x_2$ and an eigenvector is $(2, 1)$. For $λ = −1$, $A + I = \\m{8 -8;4 -4}$, so $x_1 = x_2$ and an eigenvector is $(1, 1)$.

**Build P and D.** There are two independent eigenvectors, so $A$ is diagonalizable:
$$P = \\m{2 1;1 1}, \\q D = \\m{3 0;0 -1}$$
Check: $AP = \\m{6 -1;3 -1}$ and $PD = \\m{6 -1;3 -1}$.

**The power.** $\\t{det} P = 1$, so $P^{−1} = \\m{1 -1;-1 2}$. Since $3^4 = 81$ and $(−1)^4 = 1$,
$$A^4 = \\m{2 1;1 1}\\m{81 0;0 1}\\m{1 -1;-1 2} = \\m{162 1;81 1}\\m{1 -1;-1 2} = \\m{161 -160;80 -79}$$`],
  ['Common mistakes',`
- **Mixing up the order.** The first number in $D$ must belong to the first column of $P$. Any order works as long as both matrices use the same one.
- **Stopping at a repeated eigenvalue.** A repeated eigenvalue does not decide the question. Count its independent eigenvectors.
- **Confusing diagonalizable with invertible.** They are different ideas. A matrix with eigenvalue 0 is not invertible, but it can still be diagonalizable.
- **Using the zero vector.** An eigenvector is never $*0*$. If you only find $*0*$, then $λ$ is not an eigenvalue, so check your arithmetic.`]],
 practice:[
  {id:'dg-1',data:{A:[[5,1],[2,4]]},ask:`Diagonalize $A = \\m{5 1;2 4}$.`,
   answer:`$\\t{det}(A − λI) = λ^2 − 9λ + 18 = (λ − 6)(λ − 3)$. For $λ = 6$ an eigenvector is $(1, 1)$. For $λ = 3$ an eigenvector is $(1, −2)$. So $P = \\m{1 1;1 -2}$ and $D = \\m{6 0;0 3}$. Check: $AP$ and $PD$ are both $\\m{6 3;6 -6}$.`},
  {id:'dg-2',data:{A:[[5,1],[-1,3]]},ask:`Show that $A = \\m{5 1;-1 3}$ is not diagonalizable.`,
   answer:`$\\t{det}(A − λI) = λ^2 − 8λ + 16 = (λ − 4)^2$, so the only eigenvalue is 4. $A − 4I = \\m{1 1;-1 -1}$ gives $x_1 = −x_2$, so every eigenvector is a multiple of $(1, −1)$. There is only one independent eigenvector, and a $2 × 2$ matrix needs two.`},
  {id:'dg-3',data:{A:[[3,0,1],[2,2,2],[1,0,3]]},ask:`Is $A = \\m{3 0 1;2 2 2;1 0 3}$ diagonalizable? If it is, find $P$ and $D$.`,
   answer:`Expand along the second column: $\\t{det}(A − λI) = (2 − λ)((3 − λ)^2 − 1) = (2 − λ)(λ − 2)(λ − 4)$. The eigenvalues are 2 (twice) and 4. For $λ = 2$, all three rows of $A − 2I$ say $x_1 + x_3 = 0$, which gives two independent eigenvectors, $(0, 1, 0)$ and $(−1, 0, 1)$. For $λ = 4$ an eigenvector is $(1, 2, 1)$. That makes three, so $A$ is diagonalizable:
$$P = \\m{0 -1 1;1 0 2;0 1 1}, \\q D = \\m{2 0 0;0 2 0;0 0 4}$$`},
  {id:'dg-4',data:{A:[[4,-3],[2,-1]],power:6},ask:`Use diagonalization to find $A^6$ for $A = \\m{4 -3;2 -1}$.`,
   answer:`$\\t{det}(A − λI) = λ^2 − 3λ + 2 = (λ − 1)(λ − 2)$, with eigenvectors $(1, 1)$ for $λ = 1$ and $(3, 2)$ for $λ = 2$. So $P = \\m{1 3;1 2}$ and $P^{−1} = \\m{-2 3;1 -1}$. Since $2^6 = 64$,
$$A^6 = \\m{1 3;1 2}\\m{1 0;0 64}\\m{-2 3;1 -1} = \\m{190 -189;126 -125}$$`},
  {id:'dg-5',data:{},ask:`Decide from the information given. (a) A $3 × 3$ matrix has eigenvalues 1, 2 and 5. Is it diagonalizable? (b) The only eigenvalues of a $4 × 4$ matrix are 2 and 3. The solutions of $(A − 2I)*x* = *0*$ form a line, and the solutions of $(A − 3I)*x* = *0*$ form a plane. Is it diagonalizable?`,
   answer:`(a) Yes. Eigenvectors for different eigenvalues are independent, so there are three independent eigenvectors. (b) No. The line gives one independent eigenvector and the plane gives two. That makes three, and a $4 × 4$ matrix needs four.`}]},

{id:'determinants',title:'Determinants: Practice Problems with Answers',
 description:'Find the determinant of a 2×2, 3×3 or larger matrix by cofactors or row operations, and see what it means. A full example and six practice problems with worked answers.',
 link:'Determinants',heading:'Determinants of matrices',
 lead:'The determinant is one number that tells you whether a square matrix has an inverse and how much it stretches area or volume. This page has the methods, one example done in two ways and six practice problems with answers.',
 handout:4,lesson:'Computing Determinants: Cofactor Expansion',
 tools:[['../../../modules/ab01/dist/matrix.html','Open the Matrix Explorer'],['../../../modules/ab01/dist/','Start Linear Algebra']],
 data:{A:[[2,1,3],[0,-1,4],[1,2,0]],picture:[[4,2],[1,3]]},
 sections:[
  ['What it tells you',`
For a $2 × 2$ matrix, the determinant is
$$\\t{det}\\m{a b;c d} = ad − bc$$

- **Inverse.** A square matrix has an inverse exactly when its determinant is not 0.
- **Area.** The matrix multiplies every area by $|\\t{det} A|$. For a $3 × 3$ matrix the same is true for volume.
- **Direction.** A negative determinant means that the matrix also flips the plane over.

@figure`],
  ['Two ways to compute it',`
**Cofactors.** Choose any row or column. Multiply each entry by the determinant that is left when you cross out its row and column. Add the results with these signs:
$$\\m{+ - +;- + -;+ - +}$$
Choose a row or column with many zeros, because each zero saves you a whole determinant.

**Row operations.** Reduce the matrix to triangular form, and multiply the numbers on the diagonal. Keep track of what each operation does:

- Adding a multiple of one row to another row does not change the determinant.
- Swapping two rows changes its sign.
- Multiplying a row by $k$ multiplies the determinant by $k$.

For a $4 × 4$ matrix or larger, row operations are usually much faster.`],
  ['Worked example: one determinant, two ways',`
**Find the determinant of** $A = \\m{2 1 3;0 -1 4;1 2 0}$.

**With cofactors.** The first column has a zero, so expand along it. Its signs are $+, −, +$:
$$\\t{det} A = 2 \\d{-1 4;2 0} − 0 \\d{1 3;2 0} + 1 \\d{1 3;-1 4}$$
$$= 2(0 − 8) − 0 + 1(4 + 3) = −16 + 7 = −9$$

**With row operations.** Swap rows 1 and 3. This changes the sign:
$$\\t{det} A = −\\d{1 2 0;0 -1 4;2 1 3}$$
Subtract 2 times row 1 from row 3, and then subtract 3 times row 2 from row 3. Neither step changes the determinant:
$$= −\\d{1 2 0;0 -1 4;0 -3 3} = −\\d{1 2 0;0 -1 4;0 0 -9} = −(1)(−1)(−9) = −9$$

**Answer.** Both ways give $\\t{det} A = −9$. It is not 0, so $A$ has an inverse. As a map of space, $A$ multiplies every volume by 9 and reverses orientation.`],
  ['Common mistakes',`
- **Forgetting the signs.** The signs of the cofactors alternate like a chessboard, starting with + in the top left corner.
- **Forgetting a row swap.** Each swap changes the sign. Count the swaps before you write the answer.
- **Splitting a sum.** In general, $\\t{det}(A + B)$ is not $\\t{det} A + \\t{det} B$. Products do work: $\\t{det}(AB) = \\t{det} A · \\t{det} B$.
- **Pulling out a number only once.** For an $n × n$ matrix, $\\t{det}(kA) = k^n \\t{det} A$, because every one of the $n$ rows is multiplied by $k$.`]],
 practice:[
  {id:'dt-1',data:{A:[[6,-2],[5,3]],B:[[4,6],[6,9]]},ask:`Find each determinant, and say whether the matrix has an inverse: (a) $\\m{6 -2;5 3}$ (b) $\\m{4 6;6 9}$`,
   answer:`(a) $6 · 3 − (−2) · 5 = 18 + 10 = 28$. It is not 0, so the matrix has an inverse. (b) $4 · 9 − 6 · 6 = 0$, so the matrix has no inverse. Its second column is 1.5 times its first.`},
  {id:'dt-2',data:{A:[[3,0,2],[1,4,-1],[2,0,5]]},ask:`Find the determinant of $\\m{3 0 2;1 4 -1;2 0 5}$. Choose the row or column that saves the most work.`,
   answer:`The second column has two zeros. Only the 4 counts, and its sign is +: $4 \\d{3 2;2 5} = 4(15 − 4) = 44$.`},
  {id:'dt-3',data:{A:[[1,2,0,1],[2,5,1,0],[0,1,3,2],[1,2,2,4]]},ask:`Use row operations to find the determinant of $\\m{1 2 0 1;2 5 1 0;0 1 3 2;1 2 2 4}$.`,
   answer:`Subtract 2 times row 1 from row 2, and subtract row 1 from row 4. Then subtract row 2 from row 3, and last subtract row 3 from row 4:
$$\\d{1 2 0 1;0 1 1 -2;0 1 3 2;0 0 2 3} = \\d{1 2 0 1;0 1 1 -2;0 0 2 4;0 0 2 3} = \\d{1 2 0 1;0 1 1 -2;0 0 2 4;0 0 0 -1}$$
There were no swaps, so the determinant is $1 · 1 · 2 · (−1) = −2$.`},
  {id:'dt-4',data:{a:3,b:-2,n:3},ask:`$A$ and $B$ are $3 × 3$ matrices with $\\t{det} A = 3$ and $\\t{det} B = −2$. Find (a) $\\t{det}(AB)$ (b) $\\t{det}(2A)$ (c) $\\t{det}(A^{−1})$ (d) $\\t{det}(A^TB^2)$.`,
   answer:`(a) $3 · (−2) = −6$. (b) $2^3 · 3 = 24$. (c) $\\f{1}{3}$. (d) The transpose has the same determinant as $A$, so the answer is $3 · (−2)^2 = 12$.`},
  {id:'dt-5',data:{},ask:`For which values of $k$ does $\\m{1 2 1;0 k 3;2 4 k}$ have no inverse?`,
   answer:`Subtract 2 times row 1 from row 3. The matrix becomes triangular: $\\d{1 2 1;0 k 3;0 0 k−2} = k(k − 2)$. There is no inverse when this is 0, so $k = 0$ or $k = 2$.`},
  {id:'dt-6',data:{triangle:[[1,1],[5,2],[3,6]]},ask:`Use a determinant to find the area of the triangle with vertices $(1, 1)$, $(5, 2)$ and $(3, 6)$.`,
   answer:`Two sides start at $(1, 1)$: $(5, 2) − (1, 1) = (4, 1)$ and $(3, 6) − (1, 1) = (2, 5)$. The parallelogram on these sides has area $|\\t{det}\\m{4 2;1 5}| = |20 − 2| = 18$. The triangle is half of it, so its area is 9.`}]}
];
