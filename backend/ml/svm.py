import numpy as np
import pickle


class LinearSVM:
    """
    Linear Support Vector Machine classifier.
    Uses hinge loss with gradient descent optimization.
    """

    def __init__(
        self,
        C=1.0,
        learning_rate=0.001,
        n_iterations=5000,
        batch_size=64,
        random_state=42,
        tol=1e-4,
        early_stopping=True,
        validation_fraction=0.1,
    ):
        """
        Initialize the Linear SVM classifier.

        Args:
            C (float): Regularization parameter. Higher values mean less regularization.
            learning_rate (float): Learning rate for gradient descent.
            n_iterations (int): Number of training iterations.
            batch_size (int): Batch size for mini-batch gradient descent.
            random_state (int): Random seed for reproducibility.
            tol (float): Tolerance for early stopping convergence.
            early_stopping (bool): Whether to use early stopping.
            validation_fraction (float): Fraction of training data to use for validation.
        """
        self.C = C
        self.learning_rate = learning_rate
        self.initial_learning_rate = learning_rate  # Store initial LR
        self.n_iterations = n_iterations
        self.batch_size = batch_size
        self.random_state = random_state
        self.tol = tol
        self.early_stopping = early_stopping
        self.validation_fraction = validation_fraction
        self.weights = None
        self.bias = None
        self.classes = None
        self.mean_ = None
        self.std_ = None

    def fit(self, X, y):
        """
        Fit the SVM classifier using gradient descent.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)
            y (numpy.ndarray): Target labels (n_samples,)
        """
        # Convert to numpy arrays if needed
        if not isinstance(X, np.ndarray):
            X = np.array(X)
        if not isinstance(y, np.ndarray):
            y = np.array(y)

        # Store unique classes
        self.classes = np.unique(y)

        # Convert labels to {-1, 1} for binary classification
        y_transformed = np.where(y == self.classes[0], -1, 1)

        n_samples, n_features = X.shape

        # Standardize features (mean=0, std=1) - critical for SVM
        self.mean_ = np.mean(X, axis=0)
        self.std_ = np.std(X, axis=0)
        self.std_[self.std_ == 0] = 1  # Avoid division by zero
        X_scaled = (X - self.mean_) / self.std_

        # Compute class weights for balanced training
        n_class0 = np.sum(y == self.classes[0])
        n_class1 = np.sum(y == self.classes[1])
        weight_class0 = n_samples / (2 * n_class0)
        weight_class1 = n_samples / (2 * n_class1)
        sample_weights = np.where(y == self.classes[0], weight_class0, weight_class1)

        # Split data for early stopping if enabled
        if self.early_stopping and len(X_scaled) > 100:
            val_size = int(len(X_scaled) * self.validation_fraction)
            train_indices = np.arange(len(X_scaled) - val_size)
            val_indices = np.arange(len(X_scaled) - val_size, len(X_scaled))
            
            X_train = X_scaled[train_indices]
            X_val = X_scaled[val_indices]
            y_train = y_transformed[train_indices]
            y_val = y_transformed[val_indices]
            w_train = sample_weights[train_indices]
            
            n_train_samples = len(X_train)
        else:
            X_train = X_scaled
            y_train = y_transformed
            w_train = sample_weights
            n_train_samples = n_samples
            X_val = None
            y_val = None

        # Initialize weights to zero (standard for SVM)
        np.random.seed(self.random_state)
        self.weights = np.zeros(n_features)
        self.bias = 0

        # Track best model
        best_weights = self.weights.copy()
        best_bias = self.bias
        best_accuracy = 0
        patience = 10
        patience_counter = 0
        prev_val_accuracy = 0

        # Gradient descent optimization
        for iteration in range(self.n_iterations):
            # Shuffle data
            indices = np.random.permutation(n_train_samples)

            # Mini-batch gradient descent
            for start_idx in range(0, n_train_samples, self.batch_size):
                end_idx = min(start_idx + self.batch_size, n_train_samples)
                batch_indices = indices[start_idx:end_idx]
                X_batch = X_train[batch_indices]
                y_batch = y_train[batch_indices]
                w_batch = w_train[batch_indices]

                # Calculate predictions and margins
                scores = np.dot(X_batch, self.weights) + self.bias
                margins = y_batch * scores

                # Subgradient for hinge loss
                condition = margins < 1

                # Regularization gradient
                dw = self.weights / (self.C * n_train_samples)

                # Hinge loss gradient with sample weights
                if np.sum(condition) > 0:
                    weighted_gradient = y_batch[condition] * w_batch[condition]
                    dw -= np.dot(X_batch[condition].T, weighted_gradient) / len(X_batch)

                # Bias gradient
                db = 0
                if np.sum(condition) > 0:
                    db = -np.sum(y_batch[condition] * w_batch[condition]) / len(X_batch)

                # Apply updates
                self.weights -= self.learning_rate * dw
                self.bias -= self.learning_rate * db

            # Evaluate every 50 iterations (reduced from 100 for faster checks)
            if (iteration + 1) % 50 == 0:
                # Use validation set if available, otherwise training set
                if X_val is not None:
                    val_predictions = np.dot(X_val, self.weights) + self.bias
                    val_preds = np.where(val_predictions >= 0, 1, -1)
                    val_accuracy = np.mean(val_preds == y_val)
                    eval_accuracy = val_accuracy
                else:
                    train_predictions = np.dot(X_train, self.weights) + self.bias
                    train_preds = np.where(train_predictions >= 0, 1, -1)
                    train_accuracy = np.mean(train_preds == y_train)
                    eval_accuracy = train_accuracy

                # Print progress less frequently
                if (iteration + 1) % 200 == 0:
                    print(
                        f"      Iteration {iteration + 1}/{self.n_iterations}, Accuracy: {eval_accuracy:.4f}"
                    )

                # Save best model
                if eval_accuracy > best_accuracy:
                    best_accuracy = eval_accuracy
                    best_weights = self.weights.copy()
                    best_bias = self.bias

                # Early stopping check
                if self.early_stopping and X_val is not None:
                    if eval_accuracy <= prev_val_accuracy + self.tol:
                        patience_counter += 1
                        if patience_counter >= patience:
                            print(f"      Early stopping at iteration {iteration + 1}")
                            break
                    else:
                        patience_counter = 0
                    prev_val_accuracy = eval_accuracy

                # Adaptive learning rate decay
                self.learning_rate = self.initial_learning_rate / (1 + 0.005 * iteration)

        # Use best weights
        self.weights = best_weights
        self.bias = best_bias

        return self

    def predict(self, X):
        """
        Predict class labels.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Predicted class labels (n_samples,)
        """
        if not isinstance(X, np.ndarray):
            X = np.array(X)

        # Standardize features using training statistics
        X_scaled = (X - self.mean_) / self.std_

        # Calculate decision function
        decision = np.dot(X_scaled, self.weights) + self.bias

        # Convert {-1, 1} back to original class labels
        predictions = np.where(decision >= 0, self.classes[1], self.classes[0])

        return predictions

    def decision_function(self, X):
        """
        Calculate the decision function (distance from hyperplane).

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Decision values (n_samples,)
        """
        if not isinstance(X, np.ndarray):
            X = np.array(X)

        # Standardize features using training statistics
        X_scaled = (X - self.mean_) / self.std_

        return np.dot(X_scaled, self.weights) + self.bias

    def predict_proba(self, X):
        """
        Estimate probabilities using Platt scaling approximation.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Probabilities (n_samples, n_classes)
        """
        decision = self.decision_function(X)

        # Simple sigmoid transformation for probability estimation
        # This is a rough approximation; true Platt scaling requires calibration
        proba_class1 = 1 / (1 + np.exp(-decision))
        proba_class0 = 1 - proba_class1

        return np.column_stack([proba_class0, proba_class1])

    def save(self, filepath):
        """Save the model to a file."""
        model_data = {
            "C": self.C,
            "learning_rate": self.learning_rate,
            "n_iterations": self.n_iterations,
            "batch_size": self.batch_size,
            "random_state": self.random_state,
            "weights": self.weights,
            "bias": self.bias,
            "classes": self.classes,
            "mean_": self.mean_,
            "std_": self.std_,
        }
        with open(filepath, "wb") as f:
            pickle.dump(model_data, f)

    @classmethod
    def load(cls, filepath):
        """Load the model from a file."""
        with open(filepath, "rb") as f:
            model_data = pickle.load(f)

        model = cls(
            C=model_data["C"],
            learning_rate=model_data["learning_rate"],
            n_iterations=model_data["n_iterations"],
            batch_size=model_data["batch_size"],
            random_state=model_data.get(
                "random_state", 42
            ),  # Default for backward compatibility
        )
        model.weights = model_data["weights"]
        model.bias = model_data["bias"]
        model.classes = model_data["classes"]
        model.mean_ = model_data.get("mean_", None)
        model.std_ = model_data.get("std_", None)

        return model


class MultiClassSVM:
    """
    Multi-class SVM using One-vs-Rest strategy.
    Trains multiple binary SVM classifiers.
    """

    def __init__(self, C=1.0, learning_rate=0.01, n_iterations=3000, batch_size=128):
        """Initialize multi-class SVM."""
        self.C = C
        self.learning_rate = learning_rate
        self.n_iterations = n_iterations
        self.batch_size = batch_size
        self.classifiers = {}
        self.classes = None

    def fit(self, X, y):
        """
        Fit multiple binary SVM classifiers.

        Args:
            X (numpy.ndarray): Feature matrix
            y (numpy.ndarray): Target labels
        """
        self.classes = np.unique(y)

        # Train one classifier per class
        for cls in self.classes:
            # Create binary labels: current class vs rest
            binary_y = np.where(y == cls, 1, 0)

            # Train binary SVM
            classifier = LinearSVM(
                C=self.C,
                learning_rate=self.learning_rate,
                n_iterations=self.n_iterations,
                batch_size=self.batch_size,
            )
            classifier.fit(X, binary_y)
            self.classifiers[cls] = classifier

        return self

    def predict(self, X):
        """Predict using the classifier with highest decision value."""
        decision_values = np.zeros((X.shape[0], len(self.classes)))

        for idx, cls in enumerate(self.classes):
            decision_values[:, idx] = self.classifiers[cls].decision_function(X)

        predictions = self.classes[np.argmax(decision_values, axis=1)]
        return predictions

    def save(self, filepath):
        """Save all binary classifiers."""
        model_data = {
            "C": self.C,
            "learning_rate": self.learning_rate,
            "n_iterations": self.n_iterations,
            "batch_size": self.batch_size,
            "classes": self.classes,
            "classifiers": self.classifiers,
        }
        with open(filepath, "wb") as f:
            pickle.dump(model_data, f)

    @classmethod
    def load(cls, filepath):
        """Load all binary classifiers."""
        with open(filepath, "rb") as f:
            model_data = pickle.load(f)

        model = cls(
            C=model_data["C"],
            learning_rate=model_data["learning_rate"],
            n_iterations=model_data["n_iterations"],
            batch_size=model_data["batch_size"],
        )
        model.classes = model_data["classes"]
        model.classifiers = model_data["classifiers"]

        return model
