window.ML_COURSE.units.push({
  id: "deep-learning",
  number: 6,
  title: "Deep Learning",
  icon: "network",
  color: "#ea580c",
  description:
    "From the perceptron and nonlinear activations to training principles, convolutional networks, and autoencoders.",
  lessons: [
    {
      id: "neural-network-basics",
      title: "Neural Network Basics",
      summary:
        "Why nonlinear activations are essential, why a single perceptron can't solve XOR, and how the forward pass works.",
      minutes: 12,
      goals: [
        "Explain why nonlinear activation functions are necessary",
        "Understand why a single perceptron fails on XOR",
        "Describe the forward pass of a neural network",
        "Connect weights, biases, activations, and predictions",
        "Understand epochs, batch size, and validation data",
      ],
      content: `
## From linear models to neural networks

A single linear model can be written as

$$\\hat{y} = \\mathbf{w}^T \\mathbf{x} + b$$

A neural network stacks these transformations, but the key idea is that **nonlinear activation functions** are inserted between layers.

## Why nonlinearity matters

Suppose we apply two linear layers with no nonlinearity:

$$\\mathbf{h} = W_1 \\mathbf{x} + \\mathbf{b}_1, \\qquad \\hat{\\mathbf{y}} = W_2 \\mathbf{h} + \\mathbf{b}_2$$

Then

$$\\hat{\\mathbf{y}} = (W_2 W_1)\\mathbf{x} + (W_2 \\mathbf{b}_1 + \\mathbf{b}_2)$$

So multiple stacked linear layers collapse into a single linear transformation. Without nonlinear activations, depth buys you nothing.

## Activation functions

Common choices:

- **Sigmoid**: $\\sigma(z) = \\frac{1}{1 + e^{-z}}$
- **Tanh**: $\\tanh(z)$
- **ReLU**: $\\mathrm{ReLU}(z) = \\max(0, z)$

## The perceptron and XOR

A **single perceptron cannot solve XOR**, because XOR is not linearly separable — no single straight line separates the classes. A network with a hidden layer and nonlinear activations can.

## The forward pass

For one hidden layer:

$$\\mathbf{z}^{(1)} = W^{(1)} \\mathbf{x} + \\mathbf{b}^{(1)}, \\qquad \\mathbf{a}^{(1)} = g(\\mathbf{z}^{(1)})$$

$$z^{(2)} = W^{(2)} \\mathbf{a}^{(1)} + b^{(2)}, \\qquad \\hat{y} = \\sigma(z^{(2)})$$

For binary classification a common loss is binary cross-entropy:

$$\\mathcal{L} = - \\frac{1}{n}\\sum_{i=1}^n \\left[y_i \\log(\\hat{y}_i) + (1-y_i)\\log(1-\\hat{y}_i)\\right]$$

## Training vocabulary

- **Epoch**: one full pass through the training data.
- **Batch size**: number of samples processed before a gradient update.
- **Validation data**: a held-out set used to monitor generalization.

A common sign of overfitting is that training loss keeps decreasing while validation loss starts increasing. Tools like batch normalization, dropout, weight decay, and early stopping help stabilize and regularize training.
`,
      questions: [
        {
          q: "Why are nonlinear activation functions essential in neural networks?",
          choices: [
            "They make training faster",
            "Without them, stacking layers collapses into a single linear transformation",
            "They reduce the number of parameters",
            "They convert regression into classification",
          ],
          answer: 1,
          explain:
            "Two stacked linear layers equal one linear layer (W₂W₁)x + …; nonlinearities let depth add real expressive power.",
        },
        {
          q: "Why can't a single perceptron solve the XOR problem?",
          choices: [
            "XOR has too many features",
            "XOR is not linearly separable",
            "XOR requires regression",
            "Perceptrons cannot use weights",
          ],
          answer: 1,
          explain:
            "No single straight line separates XOR's classes; a hidden layer with nonlinearity is needed.",
        },
        {
          q: "In a neural network, one 'epoch' refers to:",
          choices: [
            "One gradient update",
            "One full pass through the entire training dataset",
            "One hidden layer",
            "One activation function",
          ],
          answer: 1,
          explain:
            "An epoch is a complete pass over the training data; it usually contains many batch updates.",
        },
        {
          q: "Which pattern is a classic sign of overfitting?",
          choices: [
            "Both training and validation loss decrease together",
            "Training loss keeps decreasing while validation loss starts increasing",
            "Validation loss decreases while training loss increases",
            "Both losses stay constant",
          ],
          answer: 1,
          explain:
            "When the model keeps improving on training data but gets worse on validation data, it is overfitting.",
        },
        {
          q: "ReLU is defined as:",
          choices: ["1/(1+e^(−z))", "tanh(z)", "max(0, z)", "z²"],
          answer: 2,
          explain:
            "ReLU(z) = max(0, z) passes positive values unchanged and zeros out negatives.",
        },
      ],
    },
    {
      id: "nn-in-python",
      title: "Working with Neural Networks in Python",
      summary:
        "A practical workflow: split, scale, train an MLP, and evaluate predictions and a nonlinear decision boundary.",
      minutes: 10,
      goals: [
        "Prepare a dataset for a neural network",
        "Understand train/test splitting and feature scaling",
        "Fit a simple multilayer perceptron in Python",
        "Inspect predictions and predicted probabilities",
        "Interpret accuracy and a confusion matrix",
      ],
      content: `
## A practical workflow

A common supervised learning workflow is:

1. load data
2. inspect shapes and labels
3. split into training and test sets
4. scale the features
5. define the network
6. fit the model
7. evaluate predictions on held-out data

## Why scaling matters

Neural networks often train more smoothly when input features are standardized:

$$z = \\frac{x - \\bar{x}}{s}$$

Importantly, fit the scaler on the **training** data and apply it to the test data, so test information does not leak into training.

\`\`\`python
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)
\`\`\`

## Defining and fitting an MLP

A simple multilayer perceptron classifier with one hidden layer:

\`\`\`python
from sklearn.neural_network import MLPClassifier
mlp = MLPClassifier(hidden_layer_sizes=(16,), activation="relu",
                    max_iter=2000, random_state=42)
mlp.fit(X_train_scaled, y_train)
\`\`\`

Here \`hidden_layer_sizes=(16,)\` means one hidden layer with 16 neurons, and \`max_iter\` gives the optimizer enough steps to converge.

## Predictions and probabilities

For binary classification there are two useful outputs: \`predict(...)\` gives the predicted class label, and \`predict_proba(...)\` gives the estimated class probabilities.

## Evaluation

Accuracy is the fraction of correct predictions:

$$\\text{Accuracy} = \\frac{\\text{number of correct predictions}}{\\text{total number of predictions}}$$

The confusion matrix breaks results into TP, TN, FP, and FN. A big advantage of a neural network on data like the two-moons dataset is that it can learn a **nonlinear decision boundary**, which a linear model cannot. The output layer should match the task: probability for binary classification, one score per class for multiclass, a continuous value for regression.
`,
      questions: [
        {
          q: "When should the feature scaler be fit, to avoid leaking information?",
          choices: [
            "On the full dataset before splitting",
            "On the training set only, then applied to the test set",
            "On the test set only",
            "Scaling order does not matter",
          ],
          answer: 1,
          explain:
            "Fit the scaler on training data and transform the test data with it; fitting on all data leaks test info into training.",
        },
        {
          q: "In MLPClassifier, hidden_layer_sizes=(16,) means:",
          choices: [
            "16 hidden layers",
            "One hidden layer with 16 neurons",
            "16 output classes",
            "A batch size of 16",
          ],
          answer: 1,
          explain:
            "The tuple lists neurons per hidden layer; (16,) is a single hidden layer containing 16 units.",
        },
        {
          q: "Which method returns estimated class probabilities rather than hard labels?",
          choices: ["predict()", "predict_proba()", "fit()", "score()"],
          answer: 1,
          explain:
            "predict_proba() returns probabilities; predict() returns the chosen class label.",
        },
        {
          q: "Why is a neural network useful on the two-moons dataset?",
          choices: [
            "The data are linearly separable",
            "It can learn a nonlinear decision boundary",
            "It requires no training",
            "It only works on images",
          ],
          answer: 1,
          explain:
            "Two-moons is not linearly separable; an MLP can carve out the curved boundary a linear model cannot.",
        },
        {
          q: "For a regression task, the network's output layer should produce:",
          choices: [
            "A probability between 0 and 1",
            "One score per class",
            "A continuous numerical value",
            "A confusion matrix",
          ],
          answer: 2,
          explain:
            "The output must match the task and loss: continuous output for regression, probabilities/scores for classification.",
        },
      ],
    },
    {
      id: "deep-learning-principles",
      title: "Deep Learning Principles",
      summary:
        "What makes deep networks train well: epochs and batches, initialization, vanishing gradients, batch norm, and regularization.",
      minutes: 12,
      goals: [
        "Explain the roles of epochs, batch size, and validation data",
        "Recognize overfitting from training/validation curves",
        "Understand why initialization matters",
        "Explain vanishing gradients at a high level",
        "Describe batch norm, dropout, weight decay, and early stopping",
      ],
      content: `
## Epochs and batch size

An **epoch** is one full pass through the training data. A **batch** is the number of samples processed before the optimizer updates the parameters. With 1000 training samples and batch size 100, one epoch contains

$$\\frac{1000}{100} = 10$$

parameter updates. Smaller batches give noisier gradient estimates (sometimes helping generalization); larger batches give smoother estimates and can be more efficient on some hardware.

## Validation data, overfitting, and early stopping

A model can fit the training data increasingly well while getting worse at generalizing. The sign: training loss continues to decrease while validation loss starts increasing. **Early stopping** halts training once validation performance stops improving — for example, stop if validation loss has not improved for 5 consecutive epochs.

## Why initialization matters

A network starts with initial weights and biases. If initialization is poor, activations may explode or collapse and gradients may become too large or too small, making optimization slow or unstable.

## Vanishing gradients

Deep networks are trained with backpropagation. With saturating activations such as sigmoid, repeated multiplication through many layers can make gradients extremely small. A simple intuition: if many derivatives lie below 1, multiplying them shrinks rapidly:

$$0.5^{10} = 0.0009765625$$

so the backward signal becomes tiny.

## Batch normalization

Batch normalization normalizes activations between layers:

$$\\hat{x} = \\frac{x - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}}, \\qquad y = \\gamma \\hat{x} + \\beta$$

where $\\mu_B, \\sigma_B^2$ are batch mean and variance and $\\gamma, \\beta$ are learnable. It tends to stabilize training, improve gradient flow, and allow higher learning rates.

## Regularization and architecture

**Weight decay** penalizes large weights via $\\mathcal{L}_{\\text{total}} = \\mathcal{L}_{\\text{data}} + \\lambda \\sum_j w_j^2$. **Dropout** randomly zeros activations during training to discourage over-reliance on any one unit. A **wider** network has more units per layer; a **deeper** one has more layers. Depth can capture hierarchical structure but can be harder to optimize. There is no single best architecture.
`,
      questions: [
        {
          q: "With 1000 training samples and a batch size of 250, how many parameter updates happen per epoch?",
          choices: ["1", "4", "250", "1000"],
          answer: 1,
          explain:
            "Updates per epoch = samples / batch size = 1000 / 250 = 4.",
        },
        {
          q: "Early stopping works by:",
          choices: [
            "Stopping after a fixed 5 epochs always",
            "Halting training once validation performance stops improving",
            "Removing the validation set",
            "Increasing the learning rate over time",
          ],
          answer: 1,
          explain:
            "Early stopping monitors validation performance and stops when it plateaus, preventing fitting to noise.",
        },
        {
          q: "The vanishing gradient problem is most associated with:",
          choices: [
            "Shallow networks with ReLU",
            "Deep networks using saturating activations like sigmoid",
            "Linear regression",
            "Networks with no hidden layers",
          ],
          answer: 1,
          explain:
            "Repeatedly multiplying small derivatives (e.g., from sigmoid) across many layers makes gradients vanish.",
        },
        {
          q: "Batch normalization primarily helps by:",
          choices: [
            "Removing the need for data",
            "Normalizing activations to stabilize training and improve gradient flow",
            "Guaranteeing zero training error",
            "Replacing the loss function",
          ],
          answer: 1,
          explain:
            "It normalizes layer activations (with learnable scale/shift), stabilizing optimization and often allowing higher learning rates.",
        },
        {
          q: "Dropout reduces overfitting by:",
          choices: [
            "Adding more layers",
            "Randomly zeroing some activations during training so the network can't over-rely on any single unit",
            "Increasing the batch size",
            "Penalizing the bias terms only",
          ],
          answer: 1,
          explain:
            "Dropout randomly removes units during training, reducing co-adaptation and improving robustness.",
        },
      ],
    },
    {
      id: "cnns",
      title: "Convolutional Neural Networks (CNNs)",
      summary:
        "Convolution, kernels, and feature maps for image-like data; stride, padding, pooling, and why CNNs are parameter-efficient.",
      minutes: 11,
      goals: [
        "Explain convolution, kernels, and feature maps",
        "Understand stride and padding",
        "Understand max pooling and flattening",
        "Use the output-size formula",
        "Explain why CNNs are parameter-efficient",
      ],
      content: `
## Convolution

CNNs are designed for image-like data. A simplified 2D convolution slides a small **kernel** $K$ over the input image $X$ to produce a **feature map** $S$:

$$S(i,j) = \\sum_m \\sum_n X(i+m, j+n)\\,K(m,n)$$

Different kernels detect different local patterns, such as vertical or horizontal edges. Each kernel produces one feature map; multiple kernels produce multiple feature maps.

## Output size, stride, and padding

The output size of a convolution is

$$\\text{output size} = \\left\\lfloor \\frac{W - F + 2P}{S} \\right\\rfloor + 1$$

where $W$ is input width, $F$ is filter size, $P$ is padding, and $S$ is stride. **Stride** controls how far the kernel moves at each step (larger stride shrinks the output). **Padding** adds a border (often zeros) around the image so the output can stay larger.

\`\`\`python
import numpy as np
kernel = np.array([[1, 0, -1],
                   [1, 0, -1],
                   [1, 0, -1]])   # a vertical-edge detector
\`\`\`

## Pooling and flattening

**Max pooling** reduces spatial resolution while keeping the strongest responses in each region. **Flattening** converts the resulting feature maps into a vector before dense layers.

## Why CNNs are parameter-efficient

Consider an 8×8 grayscale image. A dense layer from 64 inputs to 16 hidden units uses $64 \\times 16 = 1024$ weights. A single 3×3 convolution kernel uses only $3 \\times 3 = 9$ weights, **reused across the whole image**. This local connectivity and weight sharing is why CNNs use far fewer parameters than fully connected layers for images.
`,
      questions: [
        {
          q: "In a CNN, a kernel (filter) is used to:",
          choices: [
            "Store the labels",
            "Slide over the input and produce a feature map highlighting local patterns",
            "Flatten the image into a vector",
            "Normalize the activations",
          ],
          answer: 1,
          explain:
            "A kernel convolves across the image, producing a feature map that responds to a particular local pattern (e.g., an edge).",
        },
        {
          q: "For input width W=8, filter F=3, padding P=0, stride S=1, the output width is:",
          choices: ["5", "6", "8", "3"],
          answer: 1,
          explain:
            "(W − F + 2P)/S + 1 = (8 − 3 + 0)/1 + 1 = 6.",
        },
        {
          q: "Increasing the stride of a convolution generally:",
          choices: [
            "Increases the output size",
            "Decreases the output size",
            "Has no effect on output size",
            "Adds padding automatically",
          ],
          answer: 1,
          explain:
            "A larger stride moves the kernel in bigger steps, producing a smaller feature map.",
        },
        {
          q: "Max pooling is used to:",
          choices: [
            "Add learnable weights",
            "Reduce spatial resolution while keeping the strongest responses",
            "Increase the number of channels",
            "Normalize pixel values",
          ],
          answer: 1,
          explain:
            "Max pooling downsamples each region to its maximum value, shrinking spatial dimensions while preserving strong activations.",
        },
        {
          q: "Why are CNNs more parameter-efficient than dense layers for images?",
          choices: [
            "They use no weights at all",
            "Local connectivity and weight sharing reuse small kernels across the whole image",
            "They flatten the image first",
            "They require larger images",
          ],
          answer: 1,
          explain:
            "A small kernel's few weights are shared across all positions, vastly reducing parameters compared to fully connected layers.",
        },
      ],
    },
    {
      id: "autoencoders",
      title: "Autoencoders",
      summary:
        "Encoder-decoder networks that learn compressed representations by reconstructing their input, including denoising variants.",
      minutes: 10,
      goals: [
        "Explain the encoder-decoder structure",
        "Define latent codes and reconstruction loss",
        "Understand why autoencoders do nonlinear compression",
        "Distinguish standard and denoising autoencoders",
        "Contrast autoencoders with PCA",
      ],
      content: `
## The basic idea

An autoencoder has two parts:

- **Encoder**: maps input $x$ to a latent code $z$, i.e. $z = f_{\\text{enc}}(x)$
- **Decoder**: maps the latent code back to a reconstruction, i.e. $\\hat{x} = f_{\\text{dec}}(z)$

The training goal is to make the reconstruction $\\hat{x}$ close to the original input $x$.

## Reconstruction loss

A common choice is mean squared error:

$$\\mathcal{L}_{\\text{recon}} = \\frac{1}{n}\\sum_{i=1}^n \\|x_i - \\hat{x}_i\\|^2$$

The network is **not** given class labels. Instead it is trained to reconstruct the input itself, which makes autoencoders useful for nonlinear dimensionality reduction, feature learning, denoising, and anomaly detection.

\`\`\`python
from sklearn.neural_network import MLPRegressor
# 64 -> 16 (bottleneck) -> 64
autoencoder = MLPRegressor(hidden_layer_sizes=(16,), activation="relu",
                           max_iter=2000, random_state=42)
autoencoder.fit(X_train, X_train)   # input == target
\`\`\`

## Compression intuition

If the input has 64 dimensions but the hidden **bottleneck** has only 16 units, the network must learn a compact internal representation that still preserves enough information to reconstruct the input. This is why autoencoders are described as a **nonlinear compression** method.

## Denoising autoencoders

A denoising autoencoder corrupts the input and trains the model to reconstruct the clean version: it learns $\\tilde{x} \\mapsto x$, where $\\tilde{x}$ is a noisy version of the original. This encourages the network to learn robust structure instead of memorizing raw pixels.

## Autoencoders vs PCA

Both can produce compressed representations. PCA is a **linear** dimensionality reduction; autoencoders can learn **nonlinear** representations. That makes autoencoders a natural bridge between unsupervised learning and deep learning.
`,
      questions: [
        {
          q: "What are the two main components of an autoencoder?",
          choices: [
            "Generator and discriminator",
            "Encoder and decoder",
            "Convolution and pooling",
            "Training set and test set",
          ],
          answer: 1,
          explain:
            "The encoder maps input to a latent code; the decoder reconstructs the input from that code.",
        },
        {
          q: "What is the target an autoencoder is trained to produce?",
          choices: [
            "Class labels",
            "A reconstruction of its own input",
            "The next item in a sequence",
            "A probability distribution over classes",
          ],
          answer: 1,
          explain:
            "Autoencoders minimize reconstruction loss between the output and the original input — no labels required.",
        },
        {
          q: "The bottleneck (latent) layer of an autoencoder:",
          choices: [
            "Has more units than the input",
            "Has fewer units, forcing a compact representation",
            "Contains the class labels",
            "Is the same as the output layer",
          ],
          answer: 1,
          explain:
            "A smaller bottleneck forces the network to compress the input into a lower-dimensional latent code.",
        },
        {
          q: "A denoising autoencoder is trained to map:",
          choices: [
            "Clean input to noisy output",
            "A noisy/corrupted input to the clean original",
            "Labels to inputs",
            "Inputs to class probabilities",
          ],
          answer: 1,
          explain:
            "It reconstructs the clean version from a corrupted input, encouraging robust feature learning.",
        },
        {
          q: "A key advantage of autoencoders over PCA is that they:",
          choices: [
            "Are always faster",
            "Can learn nonlinear representations, whereas PCA is linear",
            "Require labeled data",
            "Cannot overfit",
          ],
          answer: 1,
          explain:
            "PCA is a linear method; autoencoders can capture nonlinear structure in the compressed representation.",
        },
      ],
    },
  ],
});
