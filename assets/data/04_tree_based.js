window.ML_COURSE.units.push({
  id: "tree-based-models",
  number: 4,
  title: "Tree-Based Models",
  icon: "tree",
  color: "#16a34a",
  description:
    "Split the feature space with decision trees, then combine many trees into powerful, lower-variance random forests.",
  lessons: [
    {
      id: "decision-trees",
      title: "Decision Trees",
      summary:
        "Partition the feature space with recursive binary splits. Understand split criteria, interpretability, and overfitting.",
      minutes: 11,
      goals: [
        "Explain how decision trees partition the feature space",
        "Understand recursive binary splitting",
        "Understand split criteria for regression and classification",
        "Explain the tradeoff between interpretability and overfitting",
        "Know how to control tree complexity",
      ],
      content: `
## The basic idea

Linear models describe relationships with equations. A decision tree instead splits the feature space into regions and assigns a prediction to each region. Trees are intuitive, easy to visualize, capable of modeling nonlinear relationships, and work for both regression and classification.

A tree repeatedly asks yes/no questions like "Is study time less than 4.5 hours?" Each split divides the data into two groups. Predictions are made using the average target in a region (regression) or the majority class (classification).

## Recursive binary splitting

Trees are usually built using recursive binary splitting:

1. search over candidate features and split points
2. choose the split that improves prediction the most
3. repeat the process inside each resulting region
4. stop when a stopping rule is reached

The word *recursive* matters: each region is split again using the same logic.

## Regression tree criterion

For regression, the prediction in region $R_m$ is the average of the responses there:

$$\\hat{y}_{R_m} = \\frac{1}{|R_m|}\\sum_{i: x_i \\in R_m} y_i$$

The tree chooses splits that reduce the total squared error across regions:

$$\\sum_{m=1}^{M} \\sum_{i: x_i \\in R_m} (y_i - \\hat{y}_{R_m})^2$$

## Classification tree criteria

For classification, trees use impurity measures. The **Gini index** for class proportions $p_1, \\dots, p_K$ is

$$G = \\sum_{k=1}^{K} p_k (1 - p_k)$$

Another common measure is **entropy**:

$$H = -\\sum_{k=1}^{K} p_k \\log(p_k)$$

Lower impurity means the node is more pure (more of one class).

\`\`\`python
from sklearn.tree import DecisionTreeClassifier
clf = DecisionTreeClassifier(max_depth=3, random_state=42)
clf.fit(X_train, y_train)
\`\`\`

## Why trees are attractive — and why they overfit

Trees are easy to explain, handle nonlinear relationships and interactions naturally, and don't require feature scaling. But a tree can keep splitting until it memorizes the training data, giving very low training error and worse test performance.

To reduce overfitting, we limit complexity with parameters such as \`max_depth\`, \`min_samples_split\`, and \`min_samples_leaf\`, or we prune low-value branches. The goal is enough flexibility to capture structure, but not so much that the tree memorizes noise.
`,
      questions: [
        {
          q: "How does a decision tree make predictions?",
          choices: [
            "By fitting a single global equation",
            "By splitting the feature space into regions and assigning a prediction to each region",
            "By averaging all features into one number",
            "By computing correlations only",
          ],
          answer: 1,
          explain:
            "Trees partition the feature space and predict a constant (region average or majority class) within each region.",
        },
        {
          q: "What prediction does a regression tree make inside a leaf region?",
          choices: [
            "The majority class",
            "The average of the target values in that region",
            "The maximum target value",
            "A fitted straight line",
          ],
          answer: 1,
          explain:
            "Regression trees predict the mean of the responses that fall in the region.",
        },
        {
          q: "Gini index and entropy are used to measure:",
          choices: [
            "Node impurity for classification splits",
            "The depth of the tree",
            "The number of features",
            "Residual sum of squares for regression",
          ],
          answer: 0,
          explain:
            "Both are impurity measures; classification trees choose splits that reduce impurity (more pure nodes).",
        },
        {
          q: "Why can a deep, unconstrained tree overfit?",
          choices: [
            "It cannot model nonlinear relationships",
            "It keeps splitting until it memorizes the training data, including noise",
            "It always underfits",
            "It requires feature scaling",
          ],
          answer: 1,
          explain:
            "Without limits, a tree can isolate individual points, achieving near-zero training error but poor generalization.",
        },
        {
          q: "Which parameter most directly limits how complex a single tree can become?",
          choices: ["learning_rate", "max_depth", "alpha (L2)", "n_estimators"],
          answer: 1,
          explain:
            "max_depth caps how many times the tree can split, directly controlling complexity (along with min_samples_leaf/split).",
        },
      ],
    },
    {
      id: "random-forests",
      title: "Random Forests",
      summary:
        "Combine many decorrelated trees with bagging and feature randomness to reduce variance and improve accuracy.",
      minutes: 10,
      goals: [
        "Explain the intuition behind random forests",
        "Understand bagging and feature randomness",
        "Compare a single tree to a random forest",
        "Interpret feature importance carefully",
        "Explain why ensembles reduce variance",
      ],
      content: `
## From one tree to many

A single decision tree can have high variance — it may change a lot if the training data change slightly. A random forest reduces this instability by combining many trees. The result is more stable, less prone to overfitting than a single deep tree, and often much more accurate.

The two key ingredients:

1. **Bootstrap sampling** — each tree is trained on a bootstrap (resampled) version of the training data.
2. **Feature randomness** — at each split, the tree only considers a random subset of features.

These two sources of randomness make the trees less correlated with each other, which improves the ensemble.

## Bagging intuition

Bagging stands for **bootstrap aggregation**. We build many predictors $\\hat{f}_1, \\dots, \\hat{f}_B$ and combine them. For regression, bagging averages them:

$$\\hat{f}_{\\text{bag}}(x) = \\frac{1}{B}\\sum_{b=1}^{B} \\hat{f}_b(x)$$

For classification, bagging uses a majority vote. Averaging many noisy high-variance predictors can reduce overall variance.

## Why forests improve on plain bagging

If all trees were identical, averaging would not help much. Random forests add **feature subsampling** so different trees do not all make the same splits. That extra randomness reduces correlation between trees, making averaging more effective.

\`\`\`python
from sklearn.ensemble import RandomForestClassifier
forest = RandomForestClassifier(
    n_estimators=200, max_depth=4, max_features="sqrt", random_state=42
)
forest.fit(X_train, y_train)
\`\`\`

## Feature importance — interpret with care

Random forests can report feature importance scores indicating which variables most reduced impurity across the forest. But these should be interpreted carefully: they are **not** causal effects, correlated predictors can share importance, and importance is model-dependent.

## Limits of random forests

Forests are powerful but not perfect: they are less interpretable than a single tree, can be slower to train, and may need tuning. The tradeoff is clear — a single tree is more interpretable, while a random forest is often more accurate.
`,
      questions: [
        {
          q: "What problem with single decision trees do random forests primarily address?",
          choices: ["High bias", "High variance / instability", "Inability to handle numerical features", "Slow prediction"],
          answer: 1,
          explain:
            "Single trees are high-variance; averaging many trees reduces that variance and stabilizes predictions.",
        },
        {
          q: "What does 'bagging' stand for?",
          choices: ["Backward gradient grouping", "Bootstrap aggregation", "Balanced grid generation", "Batch gradient ascent"],
          answer: 1,
          explain:
            "Bagging = bootstrap aggregation: train models on bootstrap samples and aggregate (average or vote).",
        },
        {
          q: "Beyond bootstrap sampling, what extra randomness do random forests add?",
          choices: [
            "Random labels",
            "A random subset of features considered at each split",
            "Random learning rates",
            "Randomly deleting rows permanently",
          ],
          answer: 1,
          explain:
            "Feature subsampling at each split decorrelates the trees, which makes averaging more effective.",
        },
        {
          q: "Why does averaging many trees help on test data?",
          choices: [
            "It increases each tree's bias",
            "Averaging less-correlated high-variance learners reduces overall variance",
            "It memorizes the training set better",
            "It removes the need for any data",
          ],
          answer: 1,
          explain:
            "Combining many decorrelated, high-variance trees lowers variance, typically improving generalization.",
        },
        {
          q: "How should random forest feature importance be interpreted?",
          choices: [
            "As proof of causation",
            "As model-dependent signals, not causal effects, with caution for correlated features",
            "As the exact regression coefficients",
            "As irrelevant noise",
          ],
          answer: 1,
          explain:
            "Importances indicate usefulness for the model's splits, not causality; correlated predictors can split the importance.",
        },
      ],
    },
  ],
});
