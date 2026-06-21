window.ML_COURSE.units.push({
  id: "foundations",
  number: 1,
  title: "Foundations",
  icon: "compass",
  color: "#2563eb",
  description:
    "Build intuition for what machine learning is, then learn to visualize and clean data before modeling.",
  lessons: [
    {
      id: "intro-to-ml",
      title: "Introduction to Machine Learning",
      summary:
        "What machine learning really is: learning patterns from data to make predictions and decisions.",
      minutes: 8,
      goals: [
        "Explain what machine learning is in plain language",
        "Distinguish features from targets",
        "Describe the difference between regression and classification",
        "Understand the rough workflow of an ML project",
        "See why data quality matters as much as model choice",
      ],
      content: `
## What is machine learning?

Machine learning is a set of methods for learning patterns from data in order to make predictions, classifications, or decisions.

A useful way to think about it is:

- we start with data
- we define a task
- we choose inputs and outputs
- we train a model to connect them
- we evaluate how well it works on new data

Machine learning is not magic. A model cannot recover information that is not present in the data, and it cannot fix a badly defined problem.

## A simple example

Suppose we want to predict house price. Some possible input **features** are square footage, number of bedrooms, neighborhood, and year built. The **target** is the sale price.

In this case the features are the inputs, the target is the output, and the task is supervised learning. Because the target is numerical, this is a **regression** problem.

\`\`\`python
import pandas as pd

example = pd.DataFrame({
    "square_feet": [900, 1200, 1500, 1800, 2200],
    "bedrooms": [2, 3, 3, 4, 4],
    "price_k": [220, 275, 315, 390, 470]
})

X = example[["square_feet", "bedrooms"]]  # features
y = example["price_k"]                      # target
\`\`\`

## Features and targets

A machine learning problem usually begins by separating variables into:

- **features**: the information given to the model
- **target**: the quantity the model tries to predict

This sounds simple, but choosing the right target is one of the most important decisions in the whole workflow. A model trained on the wrong target may still perform well mathematically while answering the wrong question.

## Two common task types

**Regression** is used when the target is numerical: house price, temperature, salary, energy demand.

**Classification** is used when the target is categorical: spam vs not spam, diseased vs healthy, approved vs denied, cat vs dog.

## A practical ML workflow

A typical machine learning workflow looks like this:

1. define the problem clearly
2. gather and inspect data
3. clean and organize the dataset
4. choose features and target
5. split the data into training and testing sets
6. train a model
7. evaluate performance
8. revise the model or the data pipeline

The important point is that model training is only one step in a larger process.

## Why data matters so much

A strong model cannot rescue weak data. Common data problems include missing values, inconsistent categories, mislabeled rows, duplicated records, irrelevant variables, and small or biased samples.

In many real projects, more time is spent preparing data than training models.

## Machine learning is about patterns, not certainty

A model does not prove truth. It learns patterns that are useful for prediction under a specific setup. That means predictions can be wrong, useful models can still be imperfect, and a model that works on one dataset may fail on another. This is one reason evaluation matters so much.
`,
      questions: [
        {
          q: "In a dataset used to predict house prices, the sale price column is the:",
          choices: ["Feature", "Target", "Residual", "Hyperparameter"],
          answer: 1,
          explain:
            "The target is the quantity the model tries to predict. The features are the inputs (square footage, bedrooms, etc.).",
        },
        {
          q: "Which of these is a regression problem?",
          choices: [
            "Deciding whether an email is spam or not",
            "Classifying an image as a cat or a dog",
            "Predicting tomorrow's temperature in degrees",
            "Predicting whether a loan is approved or denied",
          ],
          answer: 2,
          explain:
            "Regression predicts a numerical value. Temperature is a number, so it is regression. The others predict categories, which is classification.",
        },
        {
          q: "Why is choosing the right target so important?",
          choices: [
            "A model trained on the wrong target can perform well mathematically while answering the wrong question",
            "The target determines the programming language you must use",
            "Targets are the only thing that affects training speed",
            "The target has no effect once the model is trained",
          ],
          answer: 0,
          explain:
            "If the target is poorly chosen, the model may optimize something that does not actually match the real goal.",
        },
        {
          q: "Which statement about machine learning is most accurate?",
          choices: [
            "A model can recover information that is not present in the data",
            "Model training is the only step that matters",
            "A model that works on one dataset will always work on another",
            "A model learns patterns that are useful under a specific setup and can still be wrong",
          ],
          answer: 3,
          explain:
            "Models learn patterns, not certainty. Performance depends on the data distribution, and predictions can be wrong.",
        },
        {
          q: "In a typical ML workflow, when should you split data into training and testing sets?",
          choices: [
            "Before cleaning or inspecting any data",
            "After choosing features and target, before training the model",
            "Only after the model is fully deployed",
            "Never — you should train on all available data",
          ],
          answer: 1,
          explain:
            "You inspect and clean data and choose features/target first, then split into train/test so you can evaluate on unseen data.",
        },
      ],
    },
    {
      id: "data-visualization",
      title: "Data Visualization",
      summary:
        "Use histograms, boxplots, and scatterplots to understand data before modeling — and learn why correlation is not causation.",
      minutes: 10,
      goals: [
        "Explain why visualization matters before modeling",
        "Interpret histograms, boxplots, and scatterplots",
        "Describe what correlation measures",
        "Understand why correlation does not imply causation",
        "Recognize how outliers can distort summaries and models",
      ],
      content: `
## Why visualize before modeling?

Before fitting a model, we need to understand what the data look like. Visualization helps us detect trends, clusters, skewed distributions, missing values, outliers, and possible relationships between variables. A plot often reveals problems that a summary table hides.

Two datasets can have the **same mean and standard deviation** while having very different shapes. That means summary statistics alone are not enough.

## Histograms: one variable at a time

A histogram shows the distribution of a numerical variable. It helps us see where values are concentrated, how spread out they are, whether the distribution is symmetric, and whether there may be multiple modes or outliers.

The sample mean gives the center of the data:

$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$$

but it does not tell us the full shape of the distribution.

\`\`\`python
import matplotlib.pyplot as plt
plt.hist(df["study_hours"], bins=12)
plt.xlabel("Study hours"); plt.ylabel("Count")
plt.show()
\`\`\`

## Standard deviation: a measure of spread

The sample standard deviation measures how spread out values are around the mean:

$$s = \\sqrt{\\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}$$

A larger standard deviation means the values are more spread out. But again, two datasets can share the same mean and standard deviation yet look completely different.

## Boxplots: center, spread, and unusual values

A boxplot summarizes a distribution using the median, the lower quartile, the upper quartile, and possible outliers. The interquartile range is

$$IQR = Q_3 - Q_1$$

A common rule flags values below $Q_1 - 1.5 \\times IQR$ or above $Q_3 + 1.5 \\times IQR$ as possible outliers.

## Scatterplots and correlation

A scatterplot shows the relationship between two numerical variables: whether they move together, whether a linear relationship is plausible, and whether there are clusters or outliers.

The sample Pearson correlation measures the strength and direction of a **linear** relationship:

$$r = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}\\sqrt{\\sum_{i=1}^{n}(y_i - \\bar{y})^2}}$$

Interpretation:

- $r > 0$: positive linear relationship
- $r < 0$: negative linear relationship
- $|r|$ close to 1: stronger linear relationship
- $r$ close to 0: weak linear relationship

## Correlation does not imply causation

Even if two variables are strongly correlated, that does not prove one causes the other. A third variable may influence both, the relationship may be coincidental, or the sample may be biased.

For example, ice cream sales and sunburn both rise in summer. Ice cream does not cause sunburn — a third variable, temperature, affects both.

## Outliers and why they matter

Outliers are observations that lie far from the rest of the data. They can pull the mean, inflate the standard deviation, distort correlations, and change regression lines. A single unusual point can substantially change a summary statistic or a model.
`,
      questions: [
        {
          q: "Two datasets have identical means and standard deviations. What can you conclude?",
          choices: [
            "They must have the same shape",
            "They could still have very different distributions",
            "They must have the same correlation",
            "One must contain an outlier",
          ],
          answer: 1,
          explain:
            "Summary statistics are incomplete. Datasets with matching mean and standard deviation can still look completely different, which is why we visualize.",
        },
        {
          q: "A correlation of r ≈ -0.9 between two variables indicates:",
          choices: [
            "A weak relationship",
            "A strong positive linear relationship",
            "A strong negative linear relationship",
            "That one variable causes the other to decrease",
          ],
          answer: 2,
          explain:
            "|r| near 1 means a strong linear relationship, and the negative sign means as one variable increases the other tends to decrease. Correlation still does not imply causation.",
        },
        {
          q: "Ice cream sales and sunburn cases are strongly correlated. The best explanation is:",
          choices: [
            "Eating ice cream causes sunburn",
            "Sunburn causes people to buy ice cream",
            "A third variable (hot weather) influences both",
            "The correlation must be a calculation error",
          ],
          answer: 2,
          explain:
            "This is the classic confounding example: temperature/season drives both variables. Correlation does not imply causation.",
        },
        {
          q: "Which plot is best for spotting potential outliers and the spread of a single numerical variable?",
          choices: ["Scatterplot", "Boxplot", "Bar chart of categories", "Pie chart"],
          answer: 1,
          explain:
            "A boxplot shows the median, quartiles, and flags points beyond 1.5×IQR as possible outliers.",
        },
        {
          q: "Why can a single outlier be a problem?",
          choices: [
            "It always means the data are wrong",
            "It can pull the mean, inflate the standard deviation, and distort correlations and regression lines",
            "It only affects classification, never regression",
            "Outliers never affect summary statistics",
          ],
          answer: 1,
          explain:
            "Outliers can strongly influence means, spreads, correlations, and fitted models — though they may also be genuine rare events worth investigating.",
        },
      ],
    },
    {
      id: "data-wrangling",
      title: "Data Wrangling",
      summary:
        "Turn messy raw data into something usable: handle missing values, standardize categories, remove duplicates, and encode features.",
      minutes: 11,
      goals: [
        "Explain what data wrangling means in machine learning",
        "Detect common data-quality issues",
        "Handle missing values in simple ways",
        "Identify duplicate rows and inconsistent categories",
        "Create basic derived features and encode categories",
      ],
      content: `
## What is data wrangling?

Data wrangling means transforming raw or messy data into a form that is easier to analyze and model. Before training a model, we usually need to inspect columns, fix inconsistent categories, handle missing values, remove duplicates, create useful features, and separate numerical and categorical variables.

Data wrangling is the bridge between raw data and modeling.

## First inspection

A good first step is to check the shape, data types, and missing values.

\`\`\`python
print(raw.shape)
print(raw.dtypes)
print(raw.isnull().sum())
\`\`\`

## Handling missing values

A simple strategy for numerical columns is to fill missing values with the sample mean:

$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$$

For categorical columns, a common choice is the most frequent value (the mode).

\`\`\`python
df["hours_studied"] = df["hours_studied"].fillna(df["hours_studied"].mean())
df["major"] = df["major"].fillna(df["major"].mode()[0])
\`\`\`

## Standardizing categories

Categories are often inconsistent — for example "Biology", "biology ", and "BIOLOGY" should all be the same group. We can strip whitespace, lowercase, and replace abbreviations.

\`\`\`python
df["major"] = df["major"].str.strip().str.lower()
df["major"] = df["major"].replace({"chem": "chemistry"})
\`\`\`

## Duplicate rows

Duplicate rows can bias a model by over-weighting repeated observations. We can detect and drop them.

\`\`\`python
print(df.duplicated().sum())
df = df.drop_duplicates()
\`\`\`

## Derived features and scaling

We can create new features from existing ones, such as a study-efficiency ratio. A common transformation is **standardization**, which puts variables on a comparable scale:

$$z = \\frac{x - \\bar{x}}{s}$$

This matters for models that are sensitive to the scale of features.

## Encoding categories

Many models require numerical inputs, so categorical variables are often **one-hot encoded** into 0/1 indicator columns.

\`\`\`python
encoded = pd.get_dummies(df, columns=["major"], drop_first=False)
\`\`\`

## Summary

Raw data are often inconsistent. Missing values need deliberate handling, categories should be standardized, duplicates should be checked, new features can be created, and many models require numerical, encoded inputs.
`,
      questions: [
        {
          q: "A common simple way to fill missing numerical values is to use the:",
          choices: ["Mode of the column", "Sample mean of the column", "Largest value", "First value"],
          answer: 1,
          explain:
            "Mean imputation is a simple default for numerical columns. The mode is more appropriate for categorical columns.",
        },
        {
          q: "For a categorical column with missing values, a common imputation choice is the:",
          choices: ["Mean", "Median", "Mode (most frequent value)", "Standard deviation"],
          answer: 2,
          explain:
            "You can't average categories, so the mode (most frequent category) is a natural simple fill value.",
        },
        {
          q: "Why standardize categories like 'Biology', 'biology ', and 'BIOLOGY'?",
          choices: [
            "To make the file smaller",
            "So they are treated as one consistent category instead of several",
            "Because models cannot read uppercase letters",
            "Standardizing categories is never necessary",
          ],
          answer: 1,
          explain:
            "Inconsistent spelling/casing/whitespace splits one real category into several, which confuses analysis and models.",
        },
        {
          q: "What does the standardization formula z = (x − x̄) / s accomplish?",
          choices: [
            "It removes all outliers",
            "It converts categories into numbers",
            "It rescales a variable to have mean near 0 and standard deviation near 1",
            "It fills in missing values",
          ],
          answer: 2,
          explain:
            "Standardization centers and scales a variable so different features are on a comparable scale.",
        },
        {
          q: "Why are duplicate rows worth removing before modeling?",
          choices: [
            "They make the dataset look untidy only",
            "They can over-weight repeated observations and bias the model",
            "Duplicates always indicate corrupted data",
            "Models cannot run if any duplicates exist",
          ],
          answer: 1,
          explain:
            "Repeated rows give some observations extra influence during training, which can bias results.",
        },
      ],
    },
  ],
});
