## 1 | Collecting and presenting statistical data | 5T + 4P
Suppose the class wants to know how long students travel to campus. Statistics starts before anyone calculates an average: define whose journeys count, what travel time means, and how the observations will be obtained.
### Definition: data, population, sample, and statistic
Statistics includes collecting data, organizing them, describing patterns, and using samples to reason about a wider population. An observation is one recorded unit, such as one student's usual journey. A variable is a characteristic measured for each observation, such as travel mode or duration. A dataset is not interpretable without knowing its unit and the meanings of its columns.

The population is the group about which the question is asked. A sample is the subset observed. A population mean is a parameter; a sample mean is a statistic. If a form receives 28 replies from a class of 40, the 28 responses are not automatically equivalent to all 40 students. Record who did not respond without inventing their answers.
### Scope and importance of statistics
Descriptive statistics summarize observed data using counts, graphs, and numerical measures. Inferential statistics use sampling and probability assumptions to estimate or test claims about a population. A statement such as “18 of our 28 respondents use the bus” is descriptive. “Most FWU students use the bus” is a much broader inference requiring evidence about representativeness.

In computing, measure page load times, queue lengths, storage use, or user-task completion to compare designs. A metric should reflect the decision. A lower average response time could coexist with some very slow responses, so a service-quality question might also require a percentile or a distribution. Statistics helps reveal that limitation; it does not remove the need to choose a meaningful measure.
### Qualitative and quantitative data
Qualitative variables describe categories. Nominal categories have no intrinsic order, such as bus, bicycle, and walking. Ordinal categories have an ordering, such as low, medium, and high confidence, but equal spacing between categories is not guaranteed. Assigning numerical codes to a category does not make averages of those codes meaningful.

Quantitative variables describe amounts. Counts are discrete, such as the number of assignments. Travel duration is conceptually continuous even if rounded to whole minutes. An ID of 0103 is a label, not a measured quantity. Decide the measurement unit and type before choosing a summary; averaging bus=1 and walk=2 does not produce a sensible average travel mode.
### Methods of data collection
Primary data are gathered for the current question through surveys, direct observation, interviews, or experiments. Secondary data already exist, such as a published register. A census attempts to observe the whole population. A sample survey observes part of it. Random selection helps control selection bias; a convenience sample is easier but may systematically miss some groups.

For a Google or Microsoft Form, specify “one-way travel time to campus yesterday, in minutes,” not merely “travel.” Test the form with two people, check whether multiple selections are allowed, and avoid collecting names unless needed. Do not confuse a missing journey with a zero-minute journey. Preserve consent and describe duplicate-response handling.
### Classification and frequency tables
Group observations into meaningful non-overlapping classes, then count them. For integer travel times, 0-9, 10-19, and 20-29 minutes do not overlap. For continuous times use boundaries such as 0<=t<10 and 10<=t<20; decide where exactly 10 goes before tallying. Include an appropriate class for larger values rather than silently excluding them.

Absolute frequency is a count; relative frequency divides by the chosen total. When excluding two missing times, say “among 26 reported durations,” not “among all 28 respondents.” Check that counts add to the denominator and that percentages sum to approximately 100%, allowing rounding.
### Tabular, diagrammatic, and graphical presentation
Use a table when exact values matter, a bar chart for categories, and a histogram for the distribution of a numeric measurement. Separate bars represent distinct categories; adjacent histogram intervals share a continuous scale. For unequal histogram intervals use frequency density so area, rather than misleading height, represents frequency. A line chart suits ordered time measurements.

```table
Example travel modes among 20 respondents
Mode | Count | Share of respondents
Walking | 7 | 35%
Bus | 8 | 40%
Bicycle | 5 | 25%
Total | 20 | 100%
```

A useful caption is “Bus was the most common reported mode, with 8 of 20 responses.” Do not change this to “most respondents took the bus”: 40% is the largest category but not a majority. This distinction is an important part of interpreting a graph in an exam or report.
### Example
A form records travel mode and travel time for 20 respondents. Mode is nominal; travel time in minutes is quantitative. If eight respondents take a bus, its sample proportion is 8/20=0.40. This describes the 20 respondents, not automatically every FWU student.
### Practice
Design three survey questions for a study of study habits: one nominal, one ordinal, and one numeric. Identify a possible sampling bias.
### Solution
Primary study location is nominal; a five-level confidence rating is ordinal; minutes studied yesterday is numeric. Sharing only in an evening coding club may overrepresent students interested in programming. Document recruitment and avoid treating nonresponse as zero study time.
### Check
Which variable is nominal despite being written with digits?
Study duration in minutes
Number of assignments
*Student identification number
An identifier distinguishes people; arithmetic on its digits is not a meaningful summary.

## 2 | Analysis of univariate data | 4T + 8P
Univariate analysis examines one measured variable at a time. To describe a set of marks, ask where values cluster, how much they vary, whether the pattern is asymmetric, and whether any unusual observation needs explanation.
### Constructing and reading a frequency distribution
Sort the values or specify classes, tally observations, and record counts. For 2,4,4,6, the values 2,4,6 have frequencies 1,2,1. Relative frequencies are 0.25,0.50,0.25. Cumulative counts are 1,3,4, so three observations are at most 4. Cumulative frequency needs a meaningful order; cumulative totals over arbitrary blood groups or student names have no useful interpretation.

With many distinct numeric values, grouped intervals make the pattern readable but lose exact individual values. A mean estimated from grouped midpoints is an approximation unless all observations equal their class midpoints. In SPSS, inspect Frequencies and missing-value settings; in R use `table(x, useNA="ifany")` before calculating summaries.
### Mean, median, and mode
The mean adds every value and divides by its count. It uses magnitude but is sensitive to extreme observations. Sort first for a median: for an odd count take the middle value, and for an even count average the two middle numeric values. The mode is the most frequent value; several values can tie. Only the mode is a direct centre-like summary for unordered categories.

For 2,4,4,6 the mean, median, and mode all equal 4, but for 2,4,4,26 the mean is 9 while the median and mode remain 4. An observation need not be wrong merely because it is large. Investigate its source and report which centre answers the question rather than deleting inconvenient values.
### Dispersion: range, mean deviation, and standard deviation
Range uses just the endpoints (max-min). Mean absolute deviation about the mean averages |x-mean|, retaining the data's units. Variance instead averages squared distances. For an entire population divide by N. For the usual sample estimate of population variance divide by n-1, provided n>1. Standard deviation is the square root of variance and returns to original units.

```table
Compute spread for the four observations 2, 4, 4, 6
Observation | Deviation from mean 4 | Absolute deviation | Squared deviation
2 | -2 | 2 | 4
4 | 0 | 0 | 0
4 | 0 | 0 | 0
6 | 2 | 2 | 4
```

Range=4, mean absolute deviation=4/4=1, population variance=8/4=2, and sample variance=8/3. Sample SD is about 1.633. In R, `sd(c(2,4,4,6))` uses n-1. Deviations themselves sum to zero, which is why simply averaging signed deviations does not measure spread.
### Skewness and kurtosis
Skewness measures asymmetry. A long right tail is called positive skew, even if most observations sit on the left. Some skewness measures use the third standardized moment, involving signed cubed deviations; do not infer the exact value solely by comparing mean and median. The distribution's graph and context should accompany the number.

Kurtosis involves fourth-power standardized deviations, so extreme observations can have strong influence. It is not simply “how pointed the top looks.” Software may report ordinary kurtosis, with normal reference 3, or excess kurtosis, with normal reference 0. State which measure is being used. With very small samples both shape measures are unstable; do not make strong claims about a population from four points.
### Example
For 2,4,4,6 the mean and median are 4, the mode is 4, and the range is 4. Squared deviations are 4,0,0,4. Population variance is 8/4=2; sample variance is 8/3. The corresponding standard deviations are about 1.414 and 1.633. Dividing by the wrong denominator answers a different question.
### Practice
Use R to summarize the sample above, then replace 6 by 26. Compare which centre changes most and explain why.
### Solution
```r
x <- c(2, 4, 4, 6)
table(x); mean(x); median(x); sd(x)
y <- c(2, 4, 4, 26)
mean(y); median(y)
```
R's sd uses the sample denominator. The new mean is 9, while the median stays 4. The changed upper value affects the sum but not either middle observation.
### Check
Which statement about standard deviation is correct?
It always has squared measurement units.
*It measures spread in the original measurement units.
It is the distance between maximum and minimum only.
Taking the square root of variance restores the original units and incorporates deviations from the mean.

## 3 | Analysis of bivariate data | 5T + 5P
Bivariate data contain two measurements on the same observational unit. Keep each pair together: the relationship between hours and scores is destroyed if the two columns are sorted independently.
### Paired observations and their meaning
Let x be study time in hours and y a practice score for the same student. The row (2,4) belongs to one student. Before analyzing, specify which quantity is an explanatory variable and which is a response for a prediction task. For simple association a direction of prediction may not be needed.

Check units, missing entries, and whether several rows come from the same student. Repeated measurements have dependence that a simple independent-observation analysis may ignore. A relationship between class averages need not equal the relationship among individuals. Identify what one dot in the eventual plot actually represents.
### Scatter diagrams
Plot x horizontally and y vertically; one pair makes one point. Examine direction, shape, strength, clusters, and outliers. An upward pattern suggests that higher values of x tend to accompany higher y. A U shape can show a strong relationship even if a fitted straight line has nearly zero slope.

For (1,2),(2,4),(3,3), plot points rather than joining them in arbitrary student order. Connecting unrelated students can imply a time path that does not exist. Label both axes and units. Check whether the pattern changes when a suspected data-entry error is verified, and distinguish correction from excluding an observation only to improve a result.
### Pearson correlation and Spearman rank correlation
Pearson's r measures linear association. Subtract each column mean, sum the products of paired deviations (Sxy), and divide by sqrt(Sxx*Syy), where Sxx and Syy are sums of squared deviations. The range is -1 to 1; r is undefined if either column has zero spread. It has no units.

For x=(1,2,3), y=(2,4,3), means are 2 and 3. Deviations are (-1,0,1) and (-1,1,0). Sxy=1, Sxx=2, Syy=2, so r=1/2. This small example illustrates calculation, not a convincing population conclusion.

Spearman correlation applies Pearson correlation to ranks. Here ranks are (1,2,3) and (1,3,2). With no ties, use 1-6*sum(d^2)/[n(n^2-1)]=1-12/24=0.5. With ties, assign average ranks and correlate those ranks rather than using the no-tie shortcut unmodified. Spearman concerns monotone association, not necessarily a straight line.
### Simple linear regression and residuals
Fit a line y_hat=a+b*x to predict a numeric response. A residual is observed y minus fitted y. Least squares selects a and b minimizing the sum of squared vertical residuals. Squaring makes positive and negative errors contribute without cancellation and weights large errors more heavily.

1. Compute xbar, ybar, Sxx, and Sxy from paired records.
2. If Sxx is nonzero, calculate b=Sxy/Sxx. For the example, b=1/2.
3. Choose a=ybar-b*xbar=3-0.5*2=2. The line passes through the pair of means.
4. At x=2, the fitted value is 3 and the observed score is 4, giving a residual of +1.

### Regression lines and their applications
The y-on-x slope describes the fitted change in y per unit x. Regressing x on y minimizes horizontal rather than vertical deviations in the original plot. Its slope is Sxy/Syy; it is not generally the reciprocal of the y-on-x slope. For the example, x_hat=0.5+0.5*y, while solving y_hat=2+0.5*x algebraically for x gives a different expression.

Use a regression for interpolation when its linear form is appropriate and the new x is within a supported range. Predicting a score at 50 hours from a dataset spanning 1-3 hours is unsupported extrapolation. In R, `fit <- lm(y ~ x)` followed by `fitted(fit)` and `residuals(fit)` helps check the calculation. In SPSS, identify the dependent and independent variables before running Linear Regression. Neither tool converts association into causation.
### Example
For pairs (1,2),(2,3),(3,4), the fitted line is y=1+x and all residuals are zero. Adding (4,2) breaks this perfect linear relation. Plot before calculating: one additional observation can change both the slope and the apparent strength substantially.
### Practice
Fit a line to x=(1,2,3), y=(2,4,3). Find the prediction at x=2 and the corresponding residual. Check with R's lm function.
### Solution
xbar=2, ybar=3, Sxx=2, Sxy=1. Hence b=0.5, a=2, and y_hat(2)=3. The observed y is 4, so the residual is +1. In R: `summary(lm(c(2,4,3) ~ c(1,2,3)))`. Do not interpret three observations as strong population evidence.
### Check
What is the residual when an observed mark is 72 and its fitted value is 68?
*4
-4
140
Residual = observed minus fitted = 72-68.

## 4 | Probability and conditional reasoning | 5T + 7P
Probability measures uncertainty relative to a defined experiment and model. The sample space lists possible outcomes; an event is a set of outcomes.
### Combining events
Probabilities lie between 0 and 1, the sample space has probability 1, and P(not A)=1-P(A). The addition rule is P(A or B)=P(A)+P(B)-P(A and B). Mutually exclusive events cannot occur together. Independence instead means knowing one occurred does not change the probability of the other. Nonempty mutually exclusive events with positive probabilities are not independent.

Conditional probability is P(A given B)=P(A and B)/P(B), requiring P(B)>0. A cross-tabulation makes the changed denominator visible. Empirical probabilities use observed frequencies; model-based probabilities require stated assumptions such as equally likely outcomes.
### Bayes' theorem and base rates
Bayes reverses a condition using P(A given B)=P(B given A)*P(A)/P(B). The total-probability rule computes P(B) by summing over disjoint exhaustive groups. Do not interchange P(positive given fault) and P(fault given positive); the prevalence of faults changes the latter.
### Example
Of 1000 mock devices, 100 are faulty. A test flags 90 of those and also 90 of the 900 good devices. Thus P(flag given fault)=90/100=0.9, but P(fault given flag)=90/180=0.5. False positives from the larger good-device group matter even though its false-positive rate is only 0.1.
### Practice
In a survey of 40 students, 16 attend a club, 10 of those use R, and 8 nonmembers use R. Compute P(R), P(R given club), and P(club given R).
### Solution
There are 18 R users total. The answers are 18/40=0.45, 10/16=0.625, and 10/18, about 0.556. Each question selects a different reference set. In SPSS compare grand-total, row, and column percentages in a crosstab.
### Check
Which denominator belongs in P(A given B)?
P(A)
*P(B)
Always the population size without filtering
Conditioning restricts attention to the outcomes in B.

## 5 | Random variables and probability distributions | 8T + 4P
A random variable maps each outcome to a number. Its distribution describes which values it can take and how probability is assigned.
### Probability mass, density, and moments
For a discrete variable, a probability mass function assigns nonnegative probabilities whose sum equals one. For a continuous variable, a density integrates to one; interval areas are probabilities, not density heights. The probability of one exact point is zero for an absolutely continuous distribution.

Expected value is a probability-weighted average. For a discrete variable E[X]=sum(x*p(x)); variance is E[(X-E[X])^2]=E[X^2]-E[X]^2. The expected value need not be an attainable observation. A mean of 1.5 requests does not imply that a particular interval contains half a request.
### Choosing Binomial or Poisson
A Binomial(n,p) count describes successes in a fixed number n of independent trials with common success probability p. P(X=k)=C(n,k)*p^k*(1-p)^(n-k); its mean is np and variance np(1-p). A Poisson(lambda) count models event counts over exposure under a constant rate and independent increments. P(X=k)=exp(-lambda)*lambda^k/k!, with both mean and variance lambda. Match lambda to the interval length.
### Example
For three independent submissions with probability 0.8 of arriving on time, exactly two on-time submissions have probability 3*(0.8)^2*(0.2)=0.384. If instead requests arrive at a modelled rate of two per hour, the Poisson probability of zero in one hour is exp(-2), about 0.1353. These are different experiments.
### Practice
Under a Poisson model with three requests per hour, find the mean number in 20 minutes and the probability of at least one. Describe a reason this model might be inappropriate during exam registration.
### Solution
The interval mean is 3*(20/60)=1. By the complement rule P(X>=1)=1-exp(-1), about 0.6321. Bursts of coordinated submissions may violate constant-rate or independence assumptions. Compare observed frequencies with model predictions before interpreting the fit.
### Check
Which feature is required for the ordinary Binomial(n,p) model?
An unlimited number of trials until a success
Any continuous measurement
*A fixed count of independent trials with the same success probability
The binomial model counts successes under these specific trial conditions.

## 6 | Statistical inference | 5T + 4P
Inference uses sample data to estimate population quantities or test a specified claim. Uncertainty statements depend on the sampling process and the model, not just software output.
### Sampling distributions and estimation
A sampling distribution describes a statistic across repeated samples of the same size. A point estimate gives one value; an interval estimate communicates uncertainty. For independent observations with population standard deviation sigma, the sample mean's standard error is sigma/sqrt(n). When sigma is unknown, s/sqrt(n) estimates it.

A 95% frequentist confidence procedure is designed to cover the fixed parameter in 95% of repeated applications under its assumptions. It does not state that 95% of individuals lie inside one mean interval. Biased sampling is not fixed by a narrow interval.
### Hypotheses, Z, and t
State H0, H1, direction, and significance level before inspecting results. With known population sigma and suitable distributional conditions, use a Z statistic. For an unknown sigma use the one-sample t statistic (xbar-mu0)/(s/sqrt(n)), with n-1 degrees of freedom under the normal independent-sample model. Examine outliers and assumptions, especially with small samples.

A p-value is the probability, assuming H0 and the model, of a statistic at least as extreme as observed in the specified test. It is not the probability that H0 is true. Report the estimated difference, units, uncertainty, and practical relevance. Failing to reject is not proving equality.
### Example
Suppose n=16 independent approximately normal observations have mean 52 and s=8. Testing H0: mean=50 gives SE=2 and t=1 with 15 degrees of freedom. A two-sided 95% interval uses t*=2.131, so it is 52 +/- 4.262, approximately [47.74,56.26]. It includes 50; this test does not reject at 0.05.
### Practice
Using the same mean and sample size but s=4, recalculate the t statistic and interval. Explain why changing spread changes evidence even with the same sample mean.
### Solution
SE=4/4=1, t=2, interval 52 +/- 2.131=[49.87,54.13]. It still includes 50. Less variability reduces uncertainty, but t=2 remains below the two-sided 5% critical value for 15 degrees of freedom.
### Check
What does a small p-value indicate under a prespecified test?
The null hypothesis has that probability of being true.
*The observed statistic is unusual under the null model.
The effect is necessarily large in practice.
The p-value is calculated conditional on the null hypothesis and modelling assumptions.