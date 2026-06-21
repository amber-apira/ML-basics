window.ML_COURSE.units.push({
  id: "unsupervised-learning",
  number: 5,
  title: "Unsupervised Learning",
  icon: "cluster",
  color: "#db2777",
  description:
    "Find structure in unlabeled data: reduce dimensions with PCA and group points with k-means clustering.",
  lessons: [
    {
      id: "pca",
      title: "Principal Component Analysis (PCA)",
      summary:
        "Reduce dimensions by finding orthogonal directions of maximum variance, and interpret explained variance.",
      minutes: 11,
      goals: [
        "Explain what PCA is trying to do",
        "Understand principal components as directions of maximum variance",
        "Understand why scaling matters before PCA",
        "Interpret explained variance ratios",
        "Project data into a lower-dimensional space",
      ],
      content: `
## The main idea

Real datasets often have many variables, some redundant or correlated. PCA is a foundational unsupervised method for dimensionality reduction, visualization, and feature compression.

PCA finds new axes, called **principal components**, that are linear combinations of the original variables, chosen so that:

1. the first principal component captures as much variance as possible
2. the second captures as much remaining variance as possible
3. each new component is orthogonal to the previous ones

This gives a new coordinate system that can summarize the data with fewer dimensions.

## The math behind it

PCA is built from the covariance structure of the data. For a centered data matrix $X$, the covariance matrix is

$$\\Sigma = \\frac{1}{n-1} X^T X$$

The principal components come from the **eigenvectors** of this covariance matrix, and the corresponding **eigenvalues** measure how much variance each component explains. That is why PCA is deeply connected to linear algebra.

## Why scaling matters

Variables should usually be placed on comparable scales. If one variable has a much larger scale, it can dominate the principal components. So we often standardize first:

$$z = \\frac{x - \\bar{x}}{s}$$

\`\`\`python
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
X_scaled = StandardScaler().fit_transform(X)
pca = PCA()
X_pca = pca.fit_transform(X_scaled)
print(pca.explained_variance_ratio_)
\`\`\`

## Explained variance ratio

The explained variance ratio tells us how much of the total variance each principal component captures. If the first few components explain a large fraction of the variance, the dataset can be summarized in fewer dimensions — for example projecting to 2 components for visualization.

## Loadings and interpretation

The coefficients defining each component are called **loadings**; they show which original variables contribute strongly to each component. But components are mathematical directions of variation — they are not automatically causal or meaningful, and interpretation depends on domain knowledge.

## Limitations

PCA is linear, sensitive to scaling, can be hard to interpret, and focuses on variance rather than prediction. High-variance directions are not always the most meaningful directions for a task. PCA is powerful, but use it thoughtfully.
`,
      questions: [
        {
          q: "The first principal component is the direction that:",
          choices: [
            "Minimizes the number of features",
            "Captures as much variance in the data as possible",
            "Best predicts the target label",
            "Has the smallest eigenvalue",
          ],
          answer: 1,
          explain:
            "PC1 is the direction of maximum variance; each subsequent component captures the most remaining variance and is orthogonal to the previous ones.",
        },
        {
          q: "Principal components are derived from the data's:",
          choices: [
            "Target labels",
            "Covariance structure (eigenvectors of the covariance matrix)",
            "Number of rows only",
            "Missing values",
          ],
          answer: 1,
          explain:
            "PCA uses eigenvectors of the covariance matrix as components and eigenvalues as the variance explained.",
        },
        {
          q: "Why standardize variables before PCA?",
          choices: [
            "PCA cannot run on decimals",
            "So a single large-scale variable doesn't dominate the components",
            "To turn the problem into classification",
            "Standardization is unnecessary for PCA",
          ],
          answer: 1,
          explain:
            "Because PCA is variance-based, a variable with a much larger scale would otherwise dominate the components.",
        },
        {
          q: "The explained variance ratio of a component tells you:",
          choices: [
            "Whether the component causes the target",
            "What fraction of total variance that component captures",
            "The number of clusters in the data",
            "The model's accuracy",
          ],
          answer: 1,
          explain:
            "It is the share of total variance captured; summing the top components shows how well few dimensions summarize the data.",
        },
        {
          q: "A limitation of PCA is that:",
          choices: [
            "It can only be used on labeled data",
            "It is nonlinear and ignores variance",
            "High-variance directions are not always the most meaningful for a task",
            "It always improves prediction accuracy",
          ],
          answer: 2,
          explain:
            "PCA maximizes variance, which is not the same as relevance to a prediction task; it is also linear and scale-sensitive.",
        },
      ],
    },
    {
      id: "kmeans",
      title: "k-Means Clustering",
      summary:
        "Group unlabeled points around k centroids by minimizing within-cluster distance, and choose k with the elbow method.",
      minutes: 9,
      goals: [
        "Explain the main idea behind k-means",
        "Understand the k-means objective function",
        "Describe the assignment and update steps",
        "Interpret cluster centers",
        "Understand the elbow method and its limitations",
      ],
      content: `
## The main idea

k-means is one of the most widely used unsupervised algorithms. It groups points into clusters by assigning each point to the nearest centroid, with no labels required.

## The objective function

Given clusters $C_1, \\dots, C_k$ with centroids $\\mu_1, \\dots, \\mu_k$, k-means minimizes the **within-cluster sum of squares**:

$$\\sum_{j=1}^{k} \\sum_{x_i \\in C_j} \\lVert x_i - \\mu_j \\rVert^2$$

The centroid of a cluster is the mean of its points:

$$\\mu_j = \\frac{1}{|C_j|} \\sum_{x_i \\in C_j} x_i$$

## How it works

k-means alternates two steps until convergence:

1. **Assignment step**: assign each point to the nearest centroid.
2. **Update step**: recompute each centroid as the mean of its assigned points.

\`\`\`python
from sklearn.cluster import KMeans
kmeans = KMeans(n_clusters=4, n_init=20, random_state=42)
clusters = kmeans.fit_predict(X)
print(kmeans.inertia_)   # within-cluster sum of squares
\`\`\`

## Inertia and the elbow method

The fitted objective value is called **inertia**. To choose the number of clusters $k$, the **elbow method** fits k-means for several values of $k$ and looks for a bend where the decrease in inertia begins to level off. It is a heuristic, not a definitive rule.

## Why scaling matters

k-means depends on distances, so variable scale matters. A variable with a much larger range can dominate the distance calculation. A common fix is standardization:

$$z = \\frac{x - \\bar{x}}{s}$$

## Summary

k-means partitions data into $k$ clusters by alternating assignment and update steps, minimizing within-cluster sum of squares. Centroids are cluster means, the elbow method helps choose $k$, and scaling matters because the algorithm relies on distance.
`,
      questions: [
        {
          q: "What does k-means minimize?",
          choices: [
            "The number of clusters",
            "The within-cluster sum of squared distances to centroids",
            "The correlation between features",
            "The cross-entropy loss",
          ],
          answer: 1,
          explain:
            "k-means minimizes the total squared distance between points and their assigned cluster centroids.",
        },
        {
          q: "A cluster's centroid is computed as:",
          choices: [
            "The median of all points in the dataset",
            "The mean of the points assigned to that cluster",
            "A randomly chosen point",
            "The point farthest from the others",
          ],
          answer: 1,
          explain:
            "In the update step each centroid becomes the mean of the points currently assigned to it.",
        },
        {
          q: "The two alternating steps of k-means are:",
          choices: [
            "Split and prune",
            "Assignment (to nearest centroid) and update (recompute centroids)",
            "Encode and decode",
            "Forward and backward passes",
          ],
          answer: 1,
          explain:
            "k-means repeats: assign points to the nearest centroid, then move centroids to the mean of their points.",
        },
        {
          q: "The elbow method is used to:",
          choices: [
            "Remove outliers",
            "Choose the number of clusters k by finding where inertia stops dropping sharply",
            "Standardize the features",
            "Guarantee the globally optimal clustering",
          ],
          answer: 1,
          explain:
            "It plots inertia vs k and looks for the 'elbow' bend; it is a heuristic, not a guarantee.",
        },
        {
          q: "Why does feature scaling matter for k-means?",
          choices: [
            "Because k-means needs labels",
            "Because it relies on distances, so a large-scale feature can dominate",
            "Because it uses entropy",
            "Scaling does not matter for k-means",
          ],
          answer: 1,
          explain:
            "Distance-based clustering is sensitive to scale; standardizing puts features on comparable footing.",
        },
      ],
    },
  ],
});
