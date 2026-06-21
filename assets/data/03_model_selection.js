window.ML_COURSE.units.push({
  id: "model-selection",
  number: 3,
  title: "Model Selection & Regularization",
  icon: "scale",
  color: "#7c3aed",
  description:
    "Evaluate models honestly with train/test splits and cross-validation, understand the bias-variance tradeoff, and control complexity with ridge and lasso.",
  lessons: [
    {
      id: "train-test-cv",
      title: "Train/Test Splits & Cross-Validation",
      summary:
        "Why training error is misleading, how to estimate generalization with held-out data, and how k-fold cross-validation works.",
      minutes: 11,
      goals: [
        "Explain why training error is not enough",
        "Distinguish train, validation, and test sets",
        "Compute mean squared error for prediction problems",
        "Understand k-fold cross-validation",
        "Compare models using validation estimates, not training fit",
      ],
      content: `
## Why training error is not enough

A model can fit training data very well and still perform poorly on new data. As model flexibility increases, training error usually decreases, but test error may first decrease and then increase. This is the classic **overfitting** pattern: a model that memorizes training data may not generalize.

## Mean squared error

A common regression evaluation metric is mean squared error:

$$MSE = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2$$

Lower MSE means better predictive accuracy on that dataset.

## Train/test split

A train/test split separates the data into a **training set** used to fit the model and a **test set** used only for evaluation. This gives a better estimate of performance on unseen data than training error alone.

\`\`\`python
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)
\`\`\`

## Validation and model selection

If we compare many models repeatedly on the test set, the test set stops being a truly independent check. A better strategy is: use training data to fit models, use validation or cross-validation to compare them, and keep the test set for the **final** evaluation only.

## k-fold cross-validation

In k-fold cross-validation:

1. split the data into $k$ folds
2. train on $k-1$ folds
3. validate on the remaining fold
4. repeat until each fold has served as validation once
5. average the validation scores

This gives a more stable estimate than a single train/validation split. If the fold errors are $E_1, \\dots, E_k$:

$$CV_k = \\frac{1}{k}\\sum_{j=1}^{k} E_j$$

\`\`\`python
from sklearn.model_selection import KFold, cross_val_score
kf = KFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(model, X, y, scoring="neg_mean_squared_error", cv=kf)
cv_mse = -scores.mean()
\`\`\`

## A safe workflow

1. split off a test set
2. use training data plus cross-validation for model selection
3. evaluate the chosen model on the test set once

This protects the test set from becoming part of the tuning process.
`,
      questions: [
        {
          q: "As a model becomes more flexible, training error and test error usually:",
          choices: [
            "Both keep decreasing forever",
            "Training error decreases while test error may decrease then increase",
            "Both increase",
            "Stay exactly equal",
          ],
          answer: 1,
          explain:
            "Training error tends to keep dropping, but test error often forms a U-shape — the signature of overfitting.",
        },
        {
          q: "What is the main purpose of a test set?",
          choices: [
            "To fit the model's coefficients",
            "To estimate performance on data the model has not seen",
            "To increase the amount of training data",
            "To remove outliers",
          ],
          answer: 1,
          explain:
            "The test set is held out to give an honest estimate of generalization to new data.",
        },
        {
          q: "In 5-fold cross-validation, each fold is used as the validation set:",
          choices: ["Never", "Exactly once", "Five times", "Only if it is the largest fold"],
          answer: 1,
          explain:
            "Each of the k folds serves as validation exactly once while the rest are used for training; the scores are then averaged.",
        },
        {
          q: "Why prefer cross-validation over a single train/validation split for model selection?",
          choices: [
            "It uses less data",
            "It gives a more stable estimate by averaging over multiple folds",
            "It guarantees zero error",
            "It avoids the need for any test set",
          ],
          answer: 1,
          explain:
            "Averaging across folds reduces the variance of the performance estimate compared to one arbitrary split.",
        },
        {
          q: "Why should the test set usually be used only once, at the very end?",
          choices: [
            "Test sets are expensive to store",
            "Repeatedly tuning on it makes it part of the selection process and no longer an independent check",
            "Test sets can only be read once by the computer",
            "Because cross-validation is forbidden",
          ],
          answer: 1,
          explain:
            "If you repeatedly evaluate and adjust based on the test set, you implicitly fit to it and lose an unbiased final estimate.",
        },
      ],
    },
    {
      id: "bias-variance",
      title: "The Bias-Variance Tradeoff",
      summary:
        "Why better training fit isn't better prediction. Understand bias, variance, irreducible error, underfitting, and overfitting.",
      minutes: 11,
      goals: [
        "Define bias and variance in intuitive terms",
        "Explain why flexible models reduce bias but raise variance",
        "Understand the decomposition of test error",
        "Recognize underfitting and overfitting",
        "Connect these ideas to model selection",
      ],
      content: `
## The core idea

Better fit on training data does not automatically mean better prediction on new data. As flexibility increases, a very rigid model may miss the true pattern, a moderately flexible model may capture it well, and a very flexible model may start fitting noise. Training error usually decreases with complexity, while test error often decreases first, then increases. That turning point is the heart of the tradeoff.

## The decomposition

A common conceptual decomposition of expected test error is

$$\\mathbb{E}[(Y - \\hat{f}(X))^2] = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Error}$$

- **Bias** measures error from overly simple or systematically wrong assumptions.
- **Variance** measures how sensitive the fitted model is to changes in the training data.
- **Irreducible error** is the noise in the data-generating process that no model can eliminate.

## What bias and variance mean

A model has **high bias** when it is too rigid to capture the true structure — for example, fitting a straight line to a strongly curved relationship. High bias is associated with **underfitting**.

A model has **high variance** when small changes in the training data produce large changes in the fitted model — for example, very deep decision trees or high-degree polynomials. High variance is associated with **overfitting**.

## Seeing it with polynomial degree

A polynomial of degree $d$ has the form

$$\\hat{y} = \\beta_0 + \\beta_1 x + \\beta_2 x^2 + \\cdots + \\beta_d x^d$$

As degree increases, flexibility increases. Typical pattern: training MSE keeps decreasing, test MSE decreases then rises. Low degree means high bias (underfitting); middle degree gives a good balance; high degree means high variance (overfitting).

\`\`\`python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
model = Pipeline([
    ("poly", PolynomialFeatures(degree=d, include_bias=False)),
    ("linreg", LinearRegression())
])
\`\`\`

## Why variance grows with flexibility

Flexible models have more ways to respond to random noise. If we slightly changed the training data, a low-flexibility model would look similar, but a high-flexibility model might change a lot. That sensitivity is variance.

## Why irreducible error remains

Even if we knew the true relationship exactly, real data contain noise: measurement error, omitted variables, random variation. No model choice can reduce this part to zero.

## Practical lessons

Do not choose models by training fit alone. Use validation or cross-validation, and prefer the complexity that generalizes best. This is also the foundation for regularization, which penalizes complexity directly.
`,
      questions: [
        {
          q: "Fitting a straight line to a strongly curved relationship is an example of:",
          choices: ["High variance / overfitting", "High bias / underfitting", "Irreducible error", "Low bias and low variance"],
          answer: 1,
          explain:
            "A too-rigid model that misses real structure has high bias and underfits.",
        },
        {
          q: "Which describes high variance?",
          choices: [
            "The model ignores structure in the data",
            "Small changes in the training data cause large changes in the fitted model",
            "The model can never fit the training data",
            "The error caused by random noise no model can remove",
          ],
          answer: 1,
          explain:
            "High variance means sensitivity to the particular training sample — the hallmark of overfitting.",
        },
        {
          q: "In the decomposition Bias² + Variance + Irreducible Error, the irreducible error:",
          choices: [
            "Can be removed with a flexible enough model",
            "Comes from noise and cannot be eliminated by any model",
            "Is always zero",
            "Equals the variance",
          ],
          answer: 1,
          explain:
            "Irreducible error reflects inherent noise in the data-generating process; no model can drive it to zero.",
        },
        {
          q: "As polynomial degree increases on a fixed dataset, you typically expect:",
          choices: [
            "Training MSE to rise and test MSE to fall",
            "Training MSE to fall continuously while test MSE falls then rises",
            "Both to stay constant",
            "Test MSE to always equal training MSE",
          ],
          answer: 1,
          explain:
            "More flexibility keeps reducing training error but eventually overfits, so test error turns back up.",
        },
        {
          q: "Increasing model flexibility generally:",
          choices: [
            "Increases bias and decreases variance",
            "Decreases bias and increases variance",
            "Decreases both bias and variance",
            "Has no effect on either",
          ],
          answer: 1,
          explain:
            "More flexible models fit structure better (lower bias) but become more sensitive to the training sample (higher variance).",
        },
      ],
    },
    {
      id: "ridge-lasso",
      title: "Ridge & Lasso Regression",
      summary:
        "Control overfitting by penalizing coefficient size. Compare L2 (ridge) and L1 (lasso) penalties and their effects.",
      minutes: 11,
      goals: [
        "Explain why regularization is useful",
        "Write the ridge and lasso objectives",
        "Understand the difference between L2 and L1 penalties",
        "See how penalty strength changes coefficients",
        "Know when to prefer ridge vs lasso",
      ],
      content: `
## Why regularization?

When a model becomes too flexible, it can overfit. One way to control complexity is **regularization**. Ridge and lasso modify ordinary least squares by adding a penalty on coefficient size. They reduce overfitting, stabilize estimates, handle correlated predictors better, and trade a little bias for lower variance.

Ordinary least squares minimizes the residual sum of squares:

$$RSS = \\sum_{i=1}^{n}(y_i - \\beta_0 - \\beta_1 x_{i1} - \\cdots - \\beta_p x_{ip})^2$$

This can become unstable when predictors are correlated, when there are many predictors, or when the model starts fitting noise.

## Ridge regression (L2)

Ridge adds an L2 penalty:

$$\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2 + \\lambda \\sum_{j=1}^{p} \\beta_j^2$$

As $\\lambda \\ge 0$ increases, coefficients are shrunk more strongly toward zero. Ridge usually does **not** set coefficients exactly to zero.

## Lasso regression (L1)

Lasso adds an L1 penalty:

$$\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2 + \\lambda \\sum_{j=1}^{p} |\\beta_j|$$

Because the penalty uses absolute values, lasso can shrink some coefficients **exactly to zero**. That means lasso performs a kind of variable selection as well as shrinkage. This exact-zero behavior is the major conceptual difference between ridge and lasso.

## Why scaling matters

Ridge and lasso penalties depend on coefficient size, so if predictors are on very different scales the penalty affects them unevenly. We usually standardize predictors first:

$$z = \\frac{x - \\bar{x}}{s}$$

\`\`\`python
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge, Lasso
ridge = Pipeline([("scaler", StandardScaler()), ("model", Ridge(alpha=1.0))])
lasso = Pipeline([("scaler", StandardScaler()), ("model", Lasso(alpha=0.1))])
\`\`\`

## Bias-variance interpretation

Regularization intentionally adds some bias in order to reduce variance — a slightly biased model that generalizes better. As penalty strength grows, coefficients shrink, variance decreases, and bias increases.

## Ridge vs lasso

Ridge is often preferred when many predictors each contribute a little, when predictors are correlated, and when you want smooth shrinkage. Lasso is often preferred when only a subset of predictors matters, when interpretability is important, and when you want a sparse model. Note: textbooks call the penalty strength $\\lambda$; in scikit-learn it is \`alpha\`.
`,
      questions: [
        {
          q: "What is the key difference between the ridge and lasso penalties?",
          choices: [
            "Ridge uses |β| (L1); lasso uses β² (L2)",
            "Ridge uses β² (L2); lasso uses |β| (L1)",
            "They are mathematically identical",
            "Lasso has no penalty term",
          ],
          answer: 1,
          explain:
            "Ridge penalizes the sum of squared coefficients (L2); lasso penalizes the sum of absolute coefficients (L1).",
        },
        {
          q: "Which method can set some coefficients exactly to zero, effectively selecting variables?",
          choices: ["Ridge", "Lasso", "Ordinary least squares", "Neither"],
          answer: 1,
          explain:
            "The L1 penalty in lasso can drive coefficients to exactly zero, performing variable selection. Ridge usually only shrinks toward zero.",
        },
        {
          q: "Why standardize predictors before applying ridge or lasso?",
          choices: [
            "To remove the target variable",
            "Because the penalty depends on coefficient size, so unequal scales penalize features unevenly",
            "Because regularization only works on integers",
            "Standardization is not needed for these methods",
          ],
          answer: 1,
          explain:
            "Penalties act on coefficient magnitudes; without comparable scales, features measured in larger units get unfairly penalized.",
        },
        {
          q: "As the regularization strength (alpha/λ) increases, you generally get:",
          choices: [
            "Larger coefficients and higher variance",
            "Smaller coefficients, lower variance, and higher bias",
            "Exactly the OLS solution",
            "No change in the coefficients",
          ],
          answer: 1,
          explain:
            "Stronger penalties shrink coefficients more, reducing variance at the cost of added bias.",
        },
        {
          q: "You believe only a few of many predictors truly matter and you want a simple, interpretable model. Which is the better default?",
          choices: ["Ridge", "Lasso", "Plain OLS with all features", "Drop the target"],
          answer: 1,
          explain:
            "Lasso's ability to zero out coefficients yields a sparse, interpretable model that highlights the few important predictors.",
        },
      ],
    },
  ],
});
