window.ML_COURSE.units.push({
  id: "supervised-learning",
  number: 2,
  title: "Supervised Learning",
  icon: "trend",
  color: "#0891b2",
  description:
    "Predict numbers with linear and multiple regression, then predict categories with logistic regression.",
  lessons: [
    {
      id: "linear-regression",
      title: "Linear Regression",
      summary:
        "Fit a line to data using least squares. Learn slope, intercept, residuals, RSS, and R².",
      minutes: 12,
      goals: [
        "Explain what linear regression is trying to do",
        "Write the simple linear regression model",
        "Understand slope and intercept",
        "Interpret fitted values and residuals",
        "Understand the least-squares objective and R²",
      ],
      content: `
## What is linear regression?

Linear regression models a relationship between an input variable and a numerical outcome. In simple linear regression, we use one predictor $x$ to model one response $y$:

$$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$

where $\\beta_0$ is the intercept, $\\beta_1$ is the slope, and $\\varepsilon_i$ is the error term for observation $i$.

- The **intercept** is the predicted value of $y$ when $x = 0$.
- The **slope** tells us how much the prediction changes when $x$ increases by one unit.

## Fitted values and residuals

A regression model produces predictions, also called fitted values:

$$\\hat{y}_i = \\hat{\\beta}_0 + \\hat{\\beta}_1 x_i$$

A **residual** is the difference between what we observed and what the model predicted:

$$e_i = y_i - \\hat{y}_i$$

If the residual is positive, the model predicted too low. If it is negative, the model predicted too high.

## The least-squares objective

How do we choose the best line? Ordinary least squares chooses the coefficients that minimize the **residual sum of squares**:

$$RSS = \\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2$$

The fitted line is the line with the smallest possible squared prediction error over the training data. We square the residuals so positive and negative errors do not cancel, and so larger errors are penalized more heavily.

## Closed-form formulas

In simple linear regression, the least-squares estimates have a closed form:

$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}$$

$$\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$$

The slope numerator measures how $x$ and $y$ move together; the denominator measures how much $x$ varies.

\`\`\`python
from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit(df[["hours_studied"]], df["exam_score"])
print("Intercept:", model.intercept_)
print("Slope:", model.coef_[0])
print("R^2:", model.score(df[["hours_studied"]], df["exam_score"]))
\`\`\`

## Interpreting the slope

If the estimated slope is about 4.5, then for each additional hour studied, the predicted exam score increases by about 4.5 points **on average**. This is an average linear relationship — it does not mean every individual point rises by exactly 4.5.

## R-squared

A common measure of explanatory power is

$$R^2 = 1 - \\frac{RSS}{TSS}, \\qquad TSS = \\sum_{i=1}^{n}(y_i - \\bar{y})^2$$

Here $TSS$ measures total variation in the response and $RSS$ measures unexplained variation after fitting the model. So $R^2$ is the proportion of variation explained by the model.

## When it works and when it fails

Linear regression is a great baseline when the relationship is roughly linear and interpretability matters. It can struggle when the relationship is strongly nonlinear, when there are influential outliers, or when predictors are highly collinear.
`,
      questions: [
        {
          q: "In the model ŷ = β₀ + β₁x, what does the slope β₁ represent?",
          choices: [
            "The predicted value of y when x = 0",
            "How much the prediction changes when x increases by one unit",
            "The total error of the model",
            "The proportion of variance explained",
          ],
          answer: 1,
          explain:
            "The slope is the per-unit change in the prediction. The intercept β₀ is the predicted value when x = 0.",
        },
        {
          q: "A residual e_i = y_i − ŷ_i is negative. This means:",
          choices: [
            "The model predicted too low",
            "The model predicted too high",
            "The prediction was exactly correct",
            "The slope is negative",
          ],
          answer: 1,
          explain:
            "If predicted ŷ exceeds the observed y, the residual is negative — the model over-predicted.",
        },
        {
          q: "Why does least squares square the residuals instead of just summing them?",
          choices: [
            "Squaring makes the math impossible to solve",
            "So that positive and negative errors don't cancel, and larger errors are penalized more",
            "To convert the target into a category",
            "Because residuals are always positive anyway",
          ],
          answer: 1,
          explain:
            "Summing raw residuals lets positives and negatives cancel. Squaring prevents cancellation and penalizes big misses more.",
        },
        {
          q: "An R² of 0.88 means:",
          choices: [
            "88% of predictions are exactly correct",
            "The model explains about 88% of the variation in the response",
            "The slope equals 0.88",
            "88% of the data are outliers",
          ],
          answer: 1,
          explain:
            "R² = 1 − RSS/TSS is the proportion of variation in y explained by the model, not the fraction of exactly-correct predictions.",
        },
        {
          q: "Which situation is linear regression LEAST suited for?",
          choices: [
            "A roughly linear relationship you want to interpret",
            "Establishing a simple baseline model",
            "A strongly nonlinear, curved relationship",
            "Predicting a numerical outcome",
          ],
          answer: 2,
          explain:
            "A straight line cannot capture strongly nonlinear structure, so a linear model will underfit such data.",
        },
      ],
    },
    {
      id: "multiple-regression",
      title: "Multiple Regression",
      summary:
        "Extend regression to several predictors. Interpret coefficients while holding other variables fixed, and watch out for multicollinearity.",
      minutes: 11,
      goals: [
        "Write the multiple regression model",
        "Interpret coefficients in the presence of other predictors",
        "Understand the least-squares objective with several predictors",
        "Recognize the matrix form of the solution",
        "Understand multicollinearity",
      ],
      content: `
## The multiple regression model

Simple linear regression uses one predictor. Multiple regression extends the idea to several predictors at once. With $p$ predictors:

$$y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\cdots + \\beta_p x_{ip} + \\varepsilon_i$$

The key difference from simple regression is that each coefficient is interpreted **while holding the other predictors fixed**.

## Interpreting coefficients

Suppose we predict exam score from hours studied and attendance. If the coefficient on \`hours_studied\` is about 4.0, the interpretation is: for a one-hour increase in study time, the predicted exam score increases by about 4 points, **holding attendance fixed**.

This "holding the other predictors fixed" language is what makes multiple regression different from simple pairwise association.

\`\`\`python
from sklearn.linear_model import LinearRegression
X = df[["hours_studied", "attendance_pct"]]
y = df["exam_score"]
model = LinearRegression().fit(X, y)
for name, coef in zip(X.columns, model.coef_):
    print(name, coef)
\`\`\`

## The least-squares objective

We still choose coefficients to minimize squared residuals. With two predictors:

$$RSS = \\sum_{i=1}^{n}(y_i - \\beta_0 - \\beta_1 x_{i1} - \\beta_2 x_{i2})^2$$

The goal is exactly the same as in simple regression: make the total squared prediction error as small as possible.

## Matrix form

Multiple regression becomes much cleaner in matrix notation:

$$\\mathbf{y} = X\\beta + \\varepsilon$$

The least-squares solution is

$$\\hat{\\beta} = (X^T X)^{-1} X^T \\mathbf{y}$$

when $X^T X$ is invertible. This is one reason linear algebra is so important in machine learning.

## Why coefficients change across models

A coefficient in multiple regression may differ from the slope in simple regression, because each coefficient measures a **partial relationship** after adjusting for other predictors. If predictors are related to each other, adding or removing one variable can change the coefficients on the others.

## Multicollinearity

Multicollinearity means predictors are strongly related to each other. This can make coefficient estimates unstable: coefficients become sensitive to small data changes, interpretation becomes harder, and standard errors may increase. It does not always destroy predictive performance, but it often complicates interpretation.
`,
      questions: [
        {
          q: "In multiple regression, how do you interpret the coefficient on a single predictor?",
          choices: [
            "As the effect of that predictor ignoring all others",
            "As the effect of that predictor while holding the other predictors fixed",
            "As the correlation between that predictor and the target",
            "As the proportion of variance explained",
          ],
          answer: 1,
          explain:
            "Each coefficient is a partial effect: the change in the prediction per unit of that predictor, with the other predictors held fixed.",
        },
        {
          q: "Why might a predictor's coefficient change when you add another predictor to the model?",
          choices: [
            "Because the data values are altered",
            "Because coefficients measure partial relationships after adjusting for other predictors",
            "Because R² is always 1",
            "Coefficients never change between models",
          ],
          answer: 1,
          explain:
            "When predictors are related, adjusting for a new variable changes the partial relationship captured by the others.",
        },
        {
          q: "The matrix-form least-squares solution β̂ = (XᵀX)⁻¹Xᵀy requires that:",
          choices: [
            "y is categorical",
            "XᵀX is invertible",
            "There is exactly one predictor",
            "All coefficients are positive",
          ],
          answer: 1,
          explain:
            "The closed-form solution needs XᵀX to be invertible; severe multicollinearity can make it nearly singular and unstable.",
        },
        {
          q: "What is multicollinearity?",
          choices: [
            "When the target has many categories",
            "When predictors are strongly related to each other",
            "When there are missing values",
            "When the model has high R²",
          ],
          answer: 1,
          explain:
            "Multicollinearity is strong correlation among predictors, which can make coefficient estimates unstable and hard to interpret.",
        },
        {
          q: "Multicollinearity primarily harms:",
          choices: [
            "The ability to load the data",
            "The interpretation and stability of coefficients",
            "The number of rows you can use",
            "Whether the target is numerical",
          ],
          answer: 1,
          explain:
            "It mainly complicates interpretation and makes coefficients unstable; predictive accuracy may still be acceptable.",
        },
      ],
    },
    {
      id: "logistic-regression",
      title: "Logistic Regression",
      summary:
        "Predict binary outcomes with probabilities. Learn the logistic function, log-odds, thresholds, and classification metrics.",
      minutes: 13,
      goals: [
        "Explain why linear regression is not ideal for binary outcomes",
        "Write the logistic regression model",
        "Understand probabilities, odds, and log-odds",
        "Generate class predictions from probabilities",
        "Evaluate a classifier with a confusion matrix and common metrics",
      ],
      content: `
## Why not linear regression for classification?

Many problems have categorical outcomes, especially binary outcomes (pass/fail, spam/not spam, approved/denied). If we code the target as 0 or 1, a linear model could produce predictions below 0 or above 1, which do not make sense as probabilities.

For classification we want a model that maps inputs to values between 0 and 1, can be interpreted as probabilities, and supports decision thresholds.

## The logistic function

The logistic function maps any real number into the interval $(0,1)$:

$$p(x) = \\frac{e^z}{1 + e^z}, \\qquad z = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_p x_p$$

This guarantees that predicted probabilities stay between 0 and 1.

## Log-odds form

An important equivalent form is the **logit**, or log-odds:

$$\\log\\left(\\frac{p(x)}{1-p(x)}\\right) = \\beta_0 + \\beta_1 x_1 + \\cdots + \\beta_p x_p$$

Here $p(x)$ is the probability of class 1, $\\frac{p(x)}{1-p(x)}$ is the **odds**, and the logarithm of the odds is modeled linearly. This is the key mathematical idea behind logistic regression.

## From probabilities to classes

Logistic regression naturally gives predicted probabilities. To get a class, we apply a threshold (commonly 0.5):

$$\\hat{y} = \\begin{cases} 1 & \\text{if } \\hat{p} \\ge 0.5 \\\\ 0 & \\text{if } \\hat{p} < 0.5 \\end{cases}$$

But the threshold is not mandatory — it can be moved depending on the costs of false positives and false negatives.

## Interpreting coefficients

Coefficients operate on the **log-odds** scale. A positive coefficient raises the log-odds (and usually the probability) of class 1; a negative coefficient lowers it. Exponentiating a coefficient gives an **odds ratio** $e^{\\beta_j}$: values above 1 increase the odds of class 1, values below 1 decrease them.

## The loss function

Logistic regression is fit by maximizing likelihood, equivalently minimizing **log loss**. For one observation:

$$-\\left[y_i \\log(\\hat{p}_i) + (1-y_i)\\log(1-\\hat{p}_i)\\right]$$

This penalizes confident wrong predictions heavily.

## Evaluating a classifier

The confusion matrix counts true positives (TP), true negatives (TN), false positives (FP), and false negatives (FN). Common metrics:

$$\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}$$

$$\\text{Precision} = \\frac{TP}{TP + FP}, \\qquad \\text{Recall} = \\frac{TP}{TP + FN}$$

$$F1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$$

Precision asks: when we predict positive, how often are we right? Recall asks: among actual positives, how many did we catch? The **ROC curve** and its area (**AUC**) measure ranking performance across thresholds — AUC near 1 means strong separation, near 0.5 means near-random.
`,
      questions: [
        {
          q: "Why is plain linear regression a poor fit for binary classification?",
          choices: [
            "It can predict probabilities below 0 or above 1, which are meaningless",
            "It cannot handle numerical features",
            "It always overfits",
            "It requires categorical targets only",
          ],
          answer: 0,
          explain:
            "A linear model is unbounded, so it can produce predictions outside [0,1], which can't be valid probabilities.",
        },
        {
          q: "The logistic regression model is linear in which quantity?",
          choices: ["The probability p(x)", "The odds", "The log-odds (logit)", "The accuracy"],
          answer: 2,
          explain:
            "log(p/(1−p)) = β₀ + β₁x₁ + … The model is linear in the log-odds, not in the probability itself.",
        },
        {
          q: "Exponentiating a logistic coefficient, e^βⱼ, gives:",
          choices: [
            "The probability of class 1",
            "An odds ratio",
            "The accuracy",
            "The residual sum of squares",
          ],
          answer: 1,
          explain:
            "e^βⱼ is the odds ratio: how the odds of class 1 multiply for a one-unit increase in xⱼ, holding others fixed.",
        },
        {
          q: "A medical test should catch as many true cases as possible, even at the cost of some false alarms. Which metric matters most?",
          choices: ["Precision", "Recall", "Accuracy", "AUC threshold"],
          answer: 1,
          explain:
            "Recall = TP/(TP+FN) measures how many actual positives are caught. Maximizing recall reduces missed cases (false negatives).",
        },
        {
          q: "Why might you choose a classification threshold other than 0.5?",
          choices: [
            "Because 0.5 is mathematically invalid",
            "To balance the different costs of false positives and false negatives",
            "Because logistic regression cannot use 0.5",
            "Thresholds never affect the result",
          ],
          answer: 1,
          explain:
            "The optimal threshold depends on the relative costs of FP vs FN; you can shift it to favor precision or recall.",
        },
      ],
    },
  ],
});
