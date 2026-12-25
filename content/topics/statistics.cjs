'use strict';
// Topic pages for statistics. The marks are the same as in linear-algebra.cjs, and tests/topics.test.cjs recomputes every result.
// All the surveys and experiments are made up.
module.exports=[
{id:'chi-square-tests',title:'Chi-Square Test for Homogeneity vs. Independence: Practice',
 description:'Tell the chi-square test for homogeneity from the test for independence, then carry out either one: a full example and five practice problems with worked answers. Free.',
 link:'Chi-square tests: homogeneity or independence',heading:'Chi-square tests: homogeneity or independence?',
 lead:'The two tests use the same table and the same formula, but they answer different questions. This page shows how to tell them apart, works through one test in full and has five practice problems with answers.',
 handout:10,lesson:'The Chi-Square Test for Homogeneity',
 tools:[['../../../modules/ae01/dist/','Start Statistics'],['../../../courses/probability/','Start Probability']],
 data:{table:[[54,36,30],[51,69,60]]},
 sections:[
  ['How to tell them apart',`
Look at how the data were collected, not at the table.

@table compare

If there is **one sample and only one variable**, it is neither of these. Comparing one list of counts with a claimed distribution is a chi-square test for goodness of fit.`],
  ['The steps',`
Both tests are carried out in the same way.

1. **State** the hypotheses in words, and the significance level $α$.
2. **Check** the conditions: random sampling or random assignment; when you sample without replacement, each sample is at most 10% of its population; every expected count is at least 5.
3. **Expected counts.** For each cell,
$$\\t{expected} = \\f{\\t{row total} × \\t{column total}}{\\t{table total}}$$
4. **Statistic.** Add over all the cells:
$$χ^2 = Σ \\f{(\\t{observed} − \\t{expected})^2}{\\t{expected}}$$
5. **Degrees of freedom** are $(r − 1)(c − 1)$ for $r$ rows and $c$ columns. The P-value is the area to the right of $χ^2$.
6. **Conclude** in context. Compare the P-value with $α$.`],
  ['Worked example: two campuses',`
**A college takes independent random samples of 120 students from its North campus and 180 students from its South campus, and asks how they usually get to class. Each campus has several thousand students. Is there convincing evidence at** $α = 0.05$ **that the distribution of answers is different on the two campuses?**

@table observed

**Which test?** There are two separate samples and one variable, so this is a test for homogeneity.

**State.** $H_0$: the distribution of the way students get to class is the same on both campuses. $H_a$: the distributions are not the same.

**Check.** The samples are random and independent. Each one is less than 10% of its campus. For the expected counts, North has $\\f{120}{300} = 0.4$ of all the students and South has 0.6:

@table expected

All six are at least 5.

**Compute.** The six parts of $χ^2$ are

@table parts

They add to $χ^2 = 8.81$, with $(2 − 1)(3 − 1) = 2$ degrees of freedom. The P-value is 0.0122.

**Conclude.** Since 0.0122 is less than 0.05, reject $H_0$. There is convincing evidence that students on the two campuses do not get to class in the same way. The largest part comes from walking on the North campus: 54 students walk, but only 42 were expected.`],
  ['Common mistakes',`
- **Choosing the test from the table.** Both tests can start from the same table. Only the design tells you which one it is.
- **Checking the observed counts.** The condition is about the expected counts. A small observed count is fine.
- **Entering the totals into the calculator.** The matrix of observed counts has only the cells, without the row and column totals.
- **Saying that you proved $H_0$.** A large P-value means there is not convincing evidence against $H_0$. It does not show that $H_0$ is true.
- **Claiming a cause.** A test for independence uses one sample from a population. It can show an association, but not that one variable causes the other.`]],
 tables:{
  compare:{caption:'Homogeneity and independence compared',head:['','Homogeneity','Independence'],rows:[
   ['Samples','Two or more separate samples, or the groups of an experiment','One sample'],
   ['What you record','One categorical variable','Two categorical variables for each person'],
   ['Totals fixed in advance','The size of each sample or group','Only the size of the whole sample'],
   ['$H_0$ says','The distribution of the variable is the same in every population','The two variables are not associated in the population']]},
  observed:{caption:'Observed counts',head:['','Walk','Bus','Car','Total'],rows:[['North','54','36','30','120'],['South','51','69','60','180'],['Total','105','105','90','300']],numeric:true},
  expected:{caption:'Expected counts',head:['','Walk','Bus','Car'],rows:[['North','42','42','36'],['South','63','63','54']],numeric:true},
  parts:{caption:'Parts of chi-square',head:['','Walk','Bus','Car'],rows:[['North','3.429','0.857','1.000'],['South','2.286','0.571','0.667']],numeric:true},
  library:{caption:'Observed counts',head:['','Print','E-book','Audio','Total'],rows:[['Weekday','86','44','30','160'],['Weekend','34','28','18','80'],['Total','120','72','48','240']],numeric:true},
  clubs:{caption:'Observed counts',head:['','Chess','Debate','Drama','Total'],rows:[['Grade 9','14','2','4','20'],['Grade 10','21','6','3','30'],['Total','35','8','7','50']],numeric:true}},
 practice:[
  {id:'cs-1',data:{},ask:`Name the right chi-square test for each study. (a) A random sample of 500 adults is asked about their education level and whether they exercise every week. (b) Volunteers are randomly assigned to three study methods, and each one then passes or fails a test. (c) A random sample of 200 shoppers picks one of four package colors, and a company wants to know whether all four are equally popular.`,
   answer:`(a) Independence: one sample, two variables. (b) Homogeneity: the groups of an experiment, and one variable, pass or fail. (c) Goodness of fit: one sample and one variable, compared with a claimed distribution of 25% for each color.`},
  {id:'cs-2',data:{table:'library'},ask:`A large library takes a random sample of 240 of its members and records when they usually visit and what they borrow most: print books, e-books or audiobooks.

@table library

(a) Which test fits? (b) Find the expected counts. (c) Find $χ^2$ and the degrees of freedom. (d) The P-value is 0.256. What do you conclude at $α = 0.05$?`,
   answer:`(a) Independence: one sample and two variables. (b) Weekday: 80, 48, 32. Weekend: 40, 24, 16. (c) $χ^2 = 0.450 + 0.333 + 0.125 + 0.900 + 0.667 + 0.250 = 2.725$, with $(2 − 1)(3 − 1) = 2$ degrees of freedom. (d) Since 0.256 is greater than 0.05, do not reject $H_0$. There is not convincing evidence of an association between when members visit and what they borrow.`},
  {id:'cs-3',data:{n:[200,200],yes:[64,46]},ask:`A shop randomly assigns 400 customers to two email subject lines, 200 to each. Of these, 64 open the first email and 46 open the second. (a) Find $χ^2$ for the $2 × 2$ table of opened and not opened. (b) Find the two-proportion $z$ statistic with the pooled proportion. How are the two numbers related?`,
   answer:`(a) In all, 110 emails were opened and 290 were not, so the expected counts are 55 and 145 in each group. Each cell is 9 away from its expected count: $χ^2 = \\f{81}{55} + \\f{81}{145} + \\f{81}{55} + \\f{81}{145} = 4.06$, with 1 degree of freedom and P-value 0.044. (b) The pooled proportion is $\\f{110}{400} = 0.275$, and $z = \\f{0.32 − 0.23}{\\r{\\f{0.275 · 0.725}{200} + \\f{0.275 · 0.725}{200}}} = 2.02$. The square of $z$ is $χ^2$, and the two-sided P-values are the same.`},
  {id:'cs-4',data:{table:'clubs'},ask:`A random sample of 50 students who belong to one of three clubs gives this table.

@table clubs

Can you use a chi-square test for independence here? If not, what could you do?`,
   answer:`Not with this table. For example, the expected count for Grade 9 and Drama is $\\f{20 · 7}{50} = 2.8$, which is less than 5. The other expected counts for Debate and Drama are 3.2, 4.8 and 4.2, so they are too small as well. You could collect a larger sample. You could also combine Debate and Drama into one column if that group makes sense for your question, because the expected counts would then be 6 and 9.`},
  {id:'cs-5',data:{},ask:`A test for independence with a random sample of adults gives a P-value of 0.003 for owning a dog and walking every day. A newspaper writes, “Owning a dog makes people walk more.” What is wrong with this sentence, and what can you say instead?`,
   answer:`The sentence claims a cause, but nobody was randomly assigned to own a dog. People who like to walk may be more likely to get one. You can say that there is convincing evidence of an association between owning a dog and walking every day among the adults in that population.`}]},

{id:'confidence-interval-for-a-proportion',title:'Confidence Interval for a Proportion: Practice with Answers',
 description:'Build and interpret a confidence interval for a proportion, check its conditions and choose a sample size: a full example and six practice problems with worked answers.',
 link:'Confidence interval for a proportion',heading:'Confidence interval for a proportion',
 lead:'A confidence interval gives a range of believable values for the proportion of a whole population. This page has the steps, a full example and six practice problems with answers.',
 handout:8,lesson:'A Confidence Interval for a Proportion',
 tools:[['../../../modules/ae01/dist/','Start Statistics'],['../../../courses/probability/','Start Probability']],
 data:{n:250,x:140,z:1.96},
 sections:[
  ['What it tells you',`
You want to know a proportion $p$ of a population, but you only have a sample. The sample proportion $\\h{p}$ is a good guess, and it is almost never exactly right. A confidence interval adds a margin of error on both sides:
$$\\h{p} ± z^* \\r{\\f{\\h{p}(1 − \\h{p})}{n}}$$

The number $z^*$ depends on the confidence level.

@table critical`],
  ['The steps',`
1. **State** which proportion you are estimating, and the confidence level.
2. **Check** the conditions. The sample is random. When you sample without replacement, it is at most 10% of the population. There are at least 10 successes and at least 10 failures in the sample.
3. **Compute** $\\h{p}$, the standard error $\\r{\\f{\\h{p}(1 − \\h{p})}{n}}$ and the margin of error.
4. **Interpret** the interval in context: “We are 95% confident that the interval from … to … captures the proportion of all …”`],
  ['Worked example: a new bus route',`
**In a random sample of 250 adults in a large city, 140 support a new bus route. Find a 95% confidence interval for the proportion of all adults in the city who support it. Is there convincing evidence that more than half of them do?**

**Check.** The sample is random, and 250 is less than 10% of the adults in a large city. There are 140 successes and 110 failures, both at least 10.

**Compute.** $\\h{p} = \\f{140}{250} = 0.56$. The standard error is
$$\\r{\\f{0.56 · 0.44}{250}} = 0.0314$$
The margin of error is $1.96 · 0.0314 = 0.0615$, so the interval is $0.56 ± 0.0615$, or 0.498 to 0.622.

**Interpret.** We are 95% confident that the interval from 0.498 to 0.622 captures the proportion of all adults in the city who support the new route.

**The question about half.** The interval contains 0.5 and values just below it, so these are still believable values of $p$. The sample does not give convincing evidence that more than half of the adults support the route, even though 56% of the sample does.`],
  ['Common mistakes',`
- **Saying that $p$ has a 95% chance of being in this interval.** The proportion $p$ is a fixed number, and the interval from 0.498 to 0.622 either contains it or does not. The 95% describes the method: in the long run, about 95% of the intervals made this way capture $p$.
- **Making a statement about the sample.** You already know that 56% of the sample supports the route. The interval is about all adults in the city.
- **Rounding too early.** Keep at least four decimal places until the last step.
- **Trusting the margin of error too much.** It only covers chance in random sampling. It does not correct a biased sample or a badly worded question.`]],
 tables:{critical:{caption:'Common critical values',head:['Confidence level','90%','95%','99%'],rows:[['$z^*$','1.645','1.960','2.576']],numeric:true}},
 practice:[
  {id:'ci-1',data:{n:120,x:72,z:1.645},ask:`In a random sample of 120 students at a large university, 72 have a part-time job. Find a 90% confidence interval for the proportion of all students there who have one.`,
   answer:`There are 72 successes and 48 failures, and 120 is less than 10% of the students at a large university. $\\h{p} = 0.6$, and the standard error is $\\r{\\f{0.6 · 0.4}{120}} = 0.0447$. The margin of error is $1.645 · 0.0447 = 0.0736$. The interval is 0.526 to 0.674. We are 90% confident that it captures the proportion of all students at the university who have a part-time job.`},
  {id:'ci-2',data:{},ask:`A 95% confidence interval for the proportion of a town’s households that recycle is 0.61 to 0.69. Say whether each statement is right. (a) About 95% of the households recycle. (b) We are 95% confident that the interval from 0.61 to 0.69 captures the proportion of all the town’s households that recycle. (c) If we took many samples of the same size, about 95% of the sample proportions would be between 0.61 and 0.69.`,
   answer:`(a) Wrong. The 95% is the confidence level, not the proportion. (b) Right. (c) Wrong. Other samples would give other intervals. About 95% of those intervals would capture the true proportion, but nothing says that 95% of the sample proportions fall in this one.`},
  {id:'ci-3',data:{margin:.03,z:1.96,guess:.2},ask:`You want a 95% confidence interval with a margin of error of at most 3 percentage points. (a) How large a sample do you need if you know nothing about $p$? (b) What if an earlier study suggests that $p$ is about 0.2?`,
   answer:`Solve $1.96 \\r{\\f{p(1 − p)}{n}} ≤ 0.03$ for $n$. (a) Use 0.5, which gives the largest possible margin: $n ≥ \\f{1.96^2 · 0.25}{0.03^2} = 1067.1$, so you need 1068 people. (b) $n ≥ \\f{1.96^2 · 0.16}{0.03^2} = 682.95$, so you need 683 people. Always round up.`},
  {id:'ci-4',data:{},ask:`Why should you not use this interval in each case? (a) In a random sample of 150 light bulbs from a large shipment, 8 are broken. (b) A school has 400 students, and 60 of them are chosen at random without replacement. (c) A website asks its visitors to vote, and 5,000 do.`,
   answer:`(a) There are only 8 successes, and you need at least 10. (b) The sample is 15% of the population, more than 10%, so the formula for the standard error is not right. (c) The sample is not random. People choose to take part, and a large number of votes does not repair that.`},
  {id:'ci-5',data:{},ask:`What happens to the margin of error (a) if you take 4 times as many people and $\\h{p}$ stays the same? (b) if you change from 95% to 99% confidence with the same sample?`,
   answer:`(a) It is cut in half, because $n$ is under a square root and $\\r{4} = 2$. (b) It becomes larger by the factor $\\f{2.576}{1.960} = 1.31$, so the interval is about 31% wider. More confidence costs precision.`},
  {id:'ci-6',data:{low:.42,high:.5},ask:`A confidence interval for a proportion runs from 0.42 to 0.50. Find $\\h{p}$ and the margin of error.`,
   answer:`$\\h{p}$ is the middle of the interval: $\\f{0.42 + 0.50}{2} = 0.46$. The margin of error is half of its width: $\\f{0.50 − 0.42}{2} = 0.04$.`}]}
];
