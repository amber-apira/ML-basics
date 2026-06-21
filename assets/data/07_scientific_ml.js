window.ML_COURSE.units.push({
  id: "scientific-ml",
  number: 7,
  title: "Scientific Machine Learning",
  icon: "atom",
  color: "#0d9488",
  description:
    "Combine data with physical laws: scientific ML, physics-informed neural networks, inverse problems, and symbolic regression.",
  lessons: [
    {
      id: "scientific-ml-intro",
      title: "Scientific ML: Introduction",
      summary:
        "The intersection of machine learning and physical modeling: combining data with governing equations and constraints.",
      minutes: 10,
      goals: [
        "Explain what scientific machine learning is",
        "Distinguish data-driven from physics-informed modeling",
        "Understand the role of governing equations, constraints, and data",
        "Understand why neural networks are useful in scientific settings",
        "Recognize where PINNs fit in",
      ],
      content: `
## What is scientific machine learning?

Scientific machine learning sits at the intersection of machine learning, scientific computing, mathematical modeling, and domain knowledge. The main idea is to combine **data** with **structure**. That structure may come from conservation laws, differential equations, symmetry, boundary conditions, initial conditions, or physical constraints.

## A spectrum of modeling approaches

There is a useful continuum:

1. **Purely mechanistic modeling** — start from known governing equations and parameters.
2. **Purely data-driven modeling** — learn patterns from data without explicitly using governing equations.
3. **Scientific machine learning** — combine both data and structure.

Scientific ML is especially useful when data are limited, noise is present, the system obeys known principles, or first-principles models are incomplete or expensive.

## Why not only black-box ML?

Purely flexible ML models can fit data very well, but in scientific settings we often care about more than prediction: interpretability, physical consistency, extrapolation, constraint satisfaction, parameter estimation, and inverse problems. A model that predicts well but violates known physics may not be trustworthy.

## Neural networks in scientific ML

Neural networks can approximate complicated nonlinear functions. In science they can serve as a surrogate model, a reduced-order model, a parameterized solution to a differential equation, a component in an inverse problem, or a representation learner for high-dimensional data. They do not replace mathematics — they become one component inside a larger scientific workflow.

## A generic scientific-ML loss

A simplified combined loss may include several terms:

$$\\mathcal{L} = \\lambda_{\\text{data}} \\mathcal{L}_{\\text{data}} + \\lambda_{\\text{physics}} \\mathcal{L}_{\\text{physics}} + \\lambda_{\\text{BC}} \\mathcal{L}_{\\text{BC}} + \\lambda_{\\text{IC}} \\mathcal{L}_{\\text{IC}}$$

This structure — penalizing both data mismatch and physics violations — is what makes scientific ML different from standard supervised learning. **Physics-informed neural networks (PINNs)** are a major example.

## Challenges

Scientific ML is powerful but not easy: optimization can be difficult, multiple loss terms must be balanced, data may be scarce or noisy, and physics can be stiff or multiscale.
`,
      questions: [
        {
          q: "Scientific machine learning is best described as:",
          choices: [
            "Purely data-driven modeling with no physics",
            "Purely mechanistic modeling with no data",
            "Combining data with known structure such as governing equations and constraints",
            "A way to avoid mathematics entirely",
          ],
          answer: 2,
          explain:
            "Scientific ML blends data-driven learning with physical structure (equations, conservation laws, boundary/initial conditions).",
        },
        {
          q: "Scientific ML is especially valuable when:",
          choices: [
            "Data are abundant and physics is unknown",
            "Data are limited but governing laws are known",
            "You only care about training speed",
            "There is no underlying structure at all",
          ],
          answer: 1,
          explain:
            "Known physics can compensate for scarce data, improving consistency and data efficiency.",
        },
        {
          q: "A risk of a purely black-box model in a scientific setting is that it may:",
          choices: [
            "Be too interpretable",
            "Predict well yet violate known physical laws, making it untrustworthy",
            "Never fit the data",
            "Require governing equations",
          ],
          answer: 1,
          explain:
            "Good predictive fit does not guarantee physical consistency; violating known laws undermines trust.",
        },
        {
          q: "In scientific ML, a neural network commonly acts as:",
          choices: [
            "A replacement for all mathematics",
            "A surrogate model or a parameterized solution within a larger workflow",
            "Only a data-cleaning tool",
            "A random number generator",
          ],
          answer: 1,
          explain:
            "Networks serve as surrogates, reduced-order models, or solution representations — components in a broader scientific workflow.",
        },
        {
          q: "What distinguishes a scientific-ML loss from a standard supervised loss?",
          choices: [
            "It uses only a data-fitting term",
            "It adds physics, boundary, and initial-condition terms alongside data fitting",
            "It has no loss function",
            "It cannot be optimized",
          ],
          answer: 1,
          explain:
            "Scientific-ML losses penalize physics/boundary/initial-condition violations in addition to (or instead of) data mismatch.",
        },
      ],
    },
    {
      id: "pinn-intro",
      title: "Physics-Informed Neural Networks (PINNs)",
      summary:
        "Train a network to satisfy a differential equation using residual, boundary, and initial-condition losses at collocation points.",
      minutes: 12,
      goals: [
        "Explain what a PINN is",
        "Understand PDE/ODE residual losses",
        "Understand boundary- and initial-condition losses",
        "Explain collocation points",
        "Distinguish soft and hard constraints",
      ],
      content: `
## What is a PINN?

A physics-informed neural network uses a neural network to represent an unknown function and trains it not only on data, but also on known governing equations. A PINN is trained so its predictions fit any available data, satisfy the differential equation as closely as possible, and satisfy boundary and initial conditions.

## Neural network as a solution ansatz

To approximate a function $u(t,x)$, a PINN uses a network $u_\\theta(t,x)$ with parameters $\\theta$ as a flexible candidate solution. Suppose the governing equation is $\\mathcal{N}[u](t,x) = 0$ for a differential operator $\\mathcal{N}$. Plugging in the network gives a **residual**:

$$r_\\theta(t,x) = \\mathcal{N}[u_\\theta](t,x)$$

If the residual is small across the domain, the network behaves like a valid solution.

## A simple ODE example

Consider $\\frac{du}{dt} + u = 0$ with $u(0) = 1$. The exact solution is $u(t) = e^{-t}$. A PINN learns $u_\\theta(t)$ whose residual $r_\\theta(t) = \\frac{du_\\theta}{dt} + u_\\theta$ is small, while also satisfying the initial condition.

## Loss decomposition

A typical PINN loss combines several pieces:

$$\\mathcal{L}_{\\text{physics}} = \\frac{1}{N_r}\\sum_{i=1}^{N_r} r_\\theta(t_i, x_i)^2$$

plus an initial-condition loss $\\mathcal{L}_{\\text{IC}}$, a boundary-condition loss $\\mathcal{L}_{\\text{BC}}$, and optionally a data loss. The combined objective is

$$\\mathcal{L} = \\lambda_r \\mathcal{L}_{\\text{physics}} + \\lambda_{\\text{IC}} \\mathcal{L}_{\\text{IC}} + \\lambda_{\\text{BC}} \\mathcal{L}_{\\text{BC}} + \\lambda_d \\mathcal{L}_{\\text{data}}$$

Balancing these weights is one reason PINNs can be difficult to optimize.

## Collocation points and automatic differentiation

**Collocation points** are points in the domain where we evaluate the residual; they do not need labeled target values. Interior points enforce the equation, boundary points enforce boundary conditions, and initial-condition points enforce the starting state. PINNs rely on **automatic differentiation** to compute the derivatives (such as $\\frac{\\partial u_\\theta}{\\partial t}$ or $\\frac{\\partial^2 u_\\theta}{\\partial x^2}$) needed in the residual.

## Soft vs hard constraints

**Soft constraints** are enforced by penalty terms in the loss — easy and flexible, but the constraints may not be satisfied exactly. **Hard constraints** reparameterize the solution so a condition is satisfied by construction — exact, but can be less flexible and harder to design.
`,
      questions: [
        {
          q: "What makes a PINN different from a standard neural network?",
          choices: [
            "It uses no data at all",
            "It is trained to satisfy a governing equation, not only to fit data",
            "It cannot use gradient descent",
            "It has no parameters",
          ],
          answer: 1,
          explain:
            "A PINN adds physics-based losses (equation residual, boundary/initial conditions) to any data-fitting term.",
        },
        {
          q: "In a PINN, the residual r_θ measures:",
          choices: [
            "The difference between predicted and true labels only",
            "How much the network's output violates the governing equation",
            "The number of collocation points",
            "The learning rate",
          ],
          answer: 1,
          explain:
            "The residual is the governing operator applied to the network output; small residuals mean the equation is nearly satisfied.",
        },
        {
          q: "Collocation points are:",
          choices: [
            "Labeled training examples with known targets",
            "Points in the domain where the equation residual is evaluated (no labels needed)",
            "The weights of the network",
            "Only the boundary points",
          ],
          answer: 1,
          explain:
            "Collocation points are where the PDE/ODE residual is enforced; they generally need no labeled output values.",
        },
        {
          q: "PINNs compute the derivatives needed for the residual using:",
          choices: [
            "Finite-difference meshes only",
            "Automatic differentiation",
            "Manual algebra by the user",
            "Random sampling",
          ],
          answer: 1,
          explain:
            "Deep-learning frameworks provide automatic differentiation, which gives exact derivatives of the network output.",
        },
        {
          q: "A 'hard constraint' in a PINN means:",
          choices: [
            "A penalty term added to the loss",
            "The solution is reparameterized so the condition holds exactly by construction",
            "A constraint that is ignored",
            "A very large learning rate",
          ],
          answer: 1,
          explain:
            "Hard constraints build the condition into the solution form so it is satisfied exactly; soft constraints use loss penalties.",
        },
      ],
    },
    {
      id: "inverse-problems",
      title: "Inverse Problems with PINNs",
      summary:
        "Infer unknown physical parameters from observations while respecting governing equations, and grapple with identifiability.",
      minutes: 11,
      goals: [
        "Explain what an inverse problem is",
        "Distinguish forward and inverse problems",
        "Understand how PINNs learn unknown parameters",
        "Understand the role of data loss and physics loss together",
        "Understand identifiability",
      ],
      content: `
## Forward vs inverse problems

In a **forward problem**, the governing equation, parameters, and initial/boundary conditions are known, and we solve for the solution. In an **inverse problem**, the equation structure and some observations are known, but one or more parameters, coefficients, or hidden quantities are unknown.

Inverse problems are often harder because multiple parameter choices may explain the data similarly, especially when data are sparse or noisy.

## Why PINNs help

A PINN can treat unknown physical parameters as **trainable** quantities alongside the network weights. So instead of learning only a function $u_\\theta$, we learn both the solution parameters $\\theta$ and physical parameters $\\lambda$. For example, given

$$\\frac{du}{dt} + \\lambda u = 0$$

a PINN can learn both $u_\\theta(t)$ and the unknown coefficient $\\lambda$ from measurements of $u(t)$.

## Loss decomposition

A simple objective combines data fitting, physics residual, and the initial condition:

$$\\mathcal{L} = \\lambda_d \\mathcal{L}_{\\text{data}} + \\lambda_r \\mathcal{L}_{\\text{physics}} + \\lambda_{\\text{IC}} \\mathcal{L}_{\\text{IC}}$$

\`\`\`python
import numpy as np
# Estimate lambda from the analytical family u(t; lam) = exp(-lam t)
t = np.linspace(0, 4, 30)
best = min(np.linspace(0.1, 3.0, 300),
           key=lambda lam: np.mean((u_obs - np.exp(-lam*t))**2))
\`\`\`

## Why the physics term matters

If we fit only observed data, we may get a parameter that works on observed points but generalizes poorly or becomes unstable under noise. The physics residual restricts the space of allowable solutions, so PINNs act like a **structured regularizer**: data narrow the possibilities, and physics rules out inconsistent explanations.

## Identifiability

A parameter is easier to identify when the observations contain enough information, the parameter strongly affects the measured outputs, the measurements cover informative regions, and the noise is not too high. If different parameter values produce very similar outputs, the inverse problem becomes much harder.
`,
      questions: [
        {
          q: "Which best describes an inverse problem?",
          choices: [
            "Known equation and parameters; solve for the solution",
            "Known equation structure and some data; infer unknown parameters",
            "No equation and no data",
            "Only forward simulation with no unknowns",
          ],
          answer: 1,
          explain:
            "Inverse problems infer unknown parameters/quantities from observations, given the equation's structure.",
        },
        {
          q: "How does a PINN handle an unknown physical coefficient λ?",
          choices: [
            "It ignores λ entirely",
            "It treats λ as a trainable parameter learned alongside the network weights",
            "It requires λ to be specified in advance",
            "It sets λ to zero",
          ],
          answer: 1,
          explain:
            "In inverse PINNs, unknown coefficients are optimized jointly with the network parameters.",
        },
        {
          q: "Why include a physics residual term when estimating parameters from data?",
          choices: [
            "It makes optimization trivial",
            "It acts as a structured regularizer, ruling out solutions inconsistent with the physics",
            "It removes the need for any data",
            "It guarantees a unique answer always",
          ],
          answer: 1,
          explain:
            "Physics constrains the solution space so the estimate is more robust to noise and generalizes better.",
        },
        {
          q: "A parameter is hard to identify when:",
          choices: [
            "It strongly affects the measured outputs",
            "Different parameter values produce very similar outputs",
            "Measurements are dense and low-noise",
            "Observations contain a lot of information about it",
          ],
          answer: 1,
          explain:
            "Weak identifiability occurs when distinct parameter values look nearly the same in the data, especially with sparse/noisy measurements.",
        },
        {
          q: "Compared with a forward problem, an inverse problem is generally:",
          choices: [
            "Always easier",
            "Often harder, since multiple parameters may explain the data similarly",
            "Identical in difficulty",
            "Impossible to solve",
          ],
          answer: 1,
          explain:
            "Non-uniqueness and noise make inverse problems more challenging than forward simulation.",
        },
      ],
    },
    {
      id: "symbolic-regression",
      title: "Symbolic Regression",
      summary:
        "Discover interpretable equations from data by searching over both equation structure and parameters, balancing fit and simplicity.",
      minutes: 10,
      goals: [
        "Explain what symbolic regression is",
        "Distinguish it from standard regression",
        "Understand the tradeoff between fit and interpretability",
        "See how candidate functional forms are compared",
        "Understand why it matters in scientific ML",
      ],
      content: `
## What is symbolic regression?

In ordinary regression we usually choose a model form in advance, such as $y = \\beta_0 + \\beta_1 x$ or $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2$, and then estimate the coefficients. In **symbolic regression**, the goal is broader: search for both the **structure** of the equation and the **parameters** inside it. Instead of only fitting coefficients, we try to discover the mathematical expression itself.

## Why it matters

Symbolic regression is appealing in scientific contexts because it can produce interpretable equations, compact models, candidate governing laws, and human-readable relationships. This makes it different from many black-box ML models.

## Comparing candidate model families

Suppose the true relationship is approximately $y = 1.5 \\sin(x) + 0.3x$, but we do not know that in advance. We can compare candidate equation families — linear, quadratic, cubic, and a sinusoidal-plus-linear form — and balance fit against simplicity.

\`\`\`python
import numpy as np
from sklearn.linear_model import LinearRegression
# Sinusoidal + linear basis recovers a sin(x) + b x + c
design = np.column_stack([np.sin(x), x])
model = LinearRegression().fit(design, y_obs)
a, b = model.coef_; c = model.intercept_
\`\`\`

The fitted sinusoidal+linear form $\\hat{y} = a\\sin(x) + b x + c$ should recover coefficients close to the true hidden structure.

## Accuracy vs simplicity

A black-box model may predict well but tell us little about the governing relationship. Symbolic regression seeks both strong predictive performance and interpretable structure, so it balances two competing goals: **accuracy** and **simplicity**. If we allow arbitrarily complicated expressions, we may overfit, so symbolic-regression methods often include a **complexity penalty** — preferring a slightly less accurate but much simpler equation over a tiny improvement at the cost of a far more complicated one. This is the same spirit as model selection elsewhere in ML.

## Limitations

The search space of equations can be huge, noise can make the wrong structure look plausible, many equations can fit limited data similarly well, and simplicity and accuracy can conflict.
`,
      questions: [
        {
          q: "How does symbolic regression differ from ordinary regression?",
          choices: [
            "It only estimates coefficients for a fixed equation form",
            "It searches for both the equation's structure and its parameters",
            "It cannot use any data",
            "It always uses neural networks",
          ],
          answer: 1,
          explain:
            "Ordinary regression assumes the form is fixed; symbolic regression discovers the form itself as well as the parameters.",
        },
        {
          q: "Why is symbolic regression attractive in scientific settings?",
          choices: [
            "It produces interpretable, human-readable equations",
            "It is always the fastest method",
            "It never overfits",
            "It avoids needing any model selection",
          ],
          answer: 0,
          explain:
            "It can yield compact, interpretable candidate laws — unlike opaque black-box models.",
        },
        {
          q: "Symbolic regression typically balances which two competing goals?",
          choices: [
            "Speed and memory",
            "Accuracy and simplicity (interpretability)",
            "Bias and the learning rate",
            "Batch size and epochs",
          ],
          answer: 1,
          explain:
            "It trades off predictive accuracy against the simplicity/interpretability of the discovered expression.",
        },
        {
          q: "Why do symbolic-regression methods often include a complexity penalty?",
          choices: [
            "To make expressions as long as possible",
            "To discourage overly complicated expressions that overfit",
            "To remove the data term",
            "To force a linear model",
          ],
          answer: 1,
          explain:
            "Without a complexity penalty, arbitrarily complex expressions can fit noise; the penalty favors simpler equations.",
        },
        {
          q: "A core difficulty of symbolic regression is that:",
          choices: [
            "There is only one possible equation to try",
            "The space of candidate equations is huge and many can fit limited data similarly",
            "It cannot represent nonlinear functions",
            "It requires labeled images",
          ],
          answer: 1,
          explain:
            "The enormous search space plus noise and non-uniqueness make finding the true structure hard.",
        },
      ],
    },
  ],
});
