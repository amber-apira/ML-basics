# Machine Learning Academy

An interactive, beginner-friendly machine learning course presented as a clean,
Khan-Academy–style website. It takes a new learner from the fundamentals
(data, regression, classification) all the way to scientific machine learning
and physics-informed neural networks (PINNs).

Every lesson includes worked explanations, real math (rendered beautifully),
Python examples, and **multiple-choice checks for understanding**. The correct
answer stays hidden until you've actually attempted the question.

## Open the site

The site is fully self-contained and needs **no build step and no internet**.

- **Easiest:** double-click `index.html` to open it in your browser.
- Or, if you prefer a local server (some browsers are stricter about loading
  fonts over `file://`), serve the folder with any static server and visit the
  printed URL.

Your progress (completed lessons and quiz results) is saved automatically in
your browser via `localStorage`.

## What's inside

Seven units, 22 lessons, and 110 multiple-choice questions:

1. **Foundations** — what ML is, data visualization, data wrangling
2. **Supervised Learning** — linear regression, multiple regression, logistic regression
3. **Model Selection & Regularization** — train/test & cross-validation, bias-variance, ridge & lasso
4. **Tree-Based Models** — decision trees, random forests
5. **Unsupervised Learning** — PCA, k-means clustering
6. **Deep Learning** — neural network basics, MLPs in Python, training principles, CNNs, autoencoders
7. **Scientific Machine Learning** — scientific ML intro, PINNs, inverse problems, symbolic regression

## How the quizzes work

- Pick an answer and press **Check answer**.
- If you're right, the choice turns green and the explanation appears.
- If you're wrong, you're told to try again — the correct answer is **not**
  revealed. After an attempt you can also choose **Reveal answer**.
- A lesson is marked complete once every question is answered correctly.

## Project structure

```text
ML-basics/
├── index.html                 # entry point — open this
├── assets/
│   ├── styles.css             # UI styling
│   ├── app.js                 # router, rendering, quiz logic, progress tracking
│   └── data/                  # course content (one file per unit)
│       ├── 00_init.js
│       ├── 01_foundations.js
│       ├── ... 07_scientific_ml.js
├── vendor/                    # offline copies of KaTeX (math) and highlight.js (code)
│   ├── katex/
│   └── highlight/
└── 01_foundations/ … 07_scientific_ml/   # original source Jupyter notebooks
```

The lesson content was adapted from the original course notebooks, which are kept
in the numbered folders as the source material.

## Editing or adding content

All course content lives in `assets/data/`. Each unit file pushes a unit object
into `window.ML_COURSE.units`. A lesson looks like:

```js
{
  id: "linear-regression",
  title: "Linear Regression",
  summary: "Short one-line description.",
  minutes: 12,
  goals: ["...", "..."],
  content: `Markdown-ish text with $math$, $$display math$$, and code fences.`,
  questions: [
    {
      q: "Question text (supports $math$).",
      choices: ["A", "B", "C", "D"],
      answer: 1,            // index of the correct choice
      explain: "Shown after the learner attempts the question."
    }
  ]
}
```

To add a lesson, edit the relevant unit file; to add a unit, create a new file
and include it with a `<script>` tag in `index.html`.

## The original notebooks

The numbered folders still contain the original Jupyter notebooks. To run them:

```bash
pip install -r requirements.txt
jupyter lab
```
