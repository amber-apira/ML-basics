# ML from Regression to PINNs

A beginner-friendly machine learning repository built from course notebooks, homework, and review notes. This repo is organized as a learning path rather than a raw class dump, so a new learner can move from basic data analysis and regression through model selection, tree-based methods, unsupervised learning, deep learning, and physics-informed neural networks.

## What this repo covers

- data visualization and wrangling
- regression and statistical modeling basics
- model evaluation, bias-variance, and cross-validation
- regularization with ridge and lasso
- logistic regression and classification metrics
- decision trees and random forests
- PCA, clustering, and nonlinear embeddings
- neural networks, CNNs, and autoencoders
- physics-informed neural networks (PINNs)

## Who this repo is for

This repo is meant for:
- beginners who want a guided introduction to ML
- students reviewing a university ML course
- learners who prefer notebooks plus short concept summaries
- anyone curious about how classical ML connects to modern deep learning

## Suggested learning order

1. **Foundations**  
   Start with getting comfortable with datasets, visualization, tidy data, and regression basics.

2. **Supervised Learning**  
   Learn linear regression, multiple regression, and logistic regression.

3. **Model Selection and Regularization**  
   Study validation, cross-validation, bias-variance tradeoff, ridge, and lasso.

4. **Tree-Based Models**  
   Learn decision trees and random forests.

5. **Unsupervised Learning**  
   Explore PCA, clustering, and embeddings.

6. **Deep Learning**  
   Move into neural networks, CNNs, and autoencoders.

7. **Scientific ML**  
   Finish with PINNs as an example of modern applied ML in scientific settings.

## Repo structure

```text
ml-from-regression-to-pinns/
├── README.md
├── LICENSE
├── requirements.txt
├── .gitignore
├── 00_course_guide/
├── 01_foundations/
├── 02_supervised_learning/
├── 03_model_selection_and_regularization/
├── 04_tree_based_models/
├── 05_unsupervised_learning/
├── 06_deep_learning/
├── 07_scientific_ml/
├── 08_practice/
├── 09_assets/
└── 10_reference_notes/
```

## How to use this repo

A good way to work through this material is:

- read the short notes first
- open the corresponding notebook
- run the code and change parameters
- use the practice section to reinforce concepts
- revisit the reference notes for quick review

## Setup

Create a Python environment and install the dependencies:

```bash
pip install -r requirements.txt
jupyter lab
```

## Notes on organization

This repository was reorganized from course materials into a public-facing teaching resource. File names were standardized, folders were grouped by topic, and notes were rewritten into cleaner summaries where appropriate.

Before publishing, make sure you remove anything that should not be redistributed, including course-specific solutions or instructor-owned materials that are not yours to share.

## Publishing suggestions

To make this repo more useful to others:
- add short introductions at the top of each notebook
- include a few example datasets
- add screenshots or diagrams in `09_assets/figures/`
- pin the most important notebooks in the README
- add a license before making the repo public

## Future additions

You could later expand this repo with:
- a glossary of ML terms
- short quizzes for each section
- a capstone notebook comparing several models
- links to your related scientific ML or reinforcement learning work
