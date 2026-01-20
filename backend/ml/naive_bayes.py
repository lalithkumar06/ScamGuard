import numpy as np
import pickle


class MultinomialNaiveBayes:
    """
    Multinomial Naive Bayes classifier for text classification.
    Uses Laplace smoothing to handle zero probabilities.
    """

    def __init__(self, alpha=1.0):
        """
        Initialize the Naive Bayes classifier.

        Args:
            alpha (float): Smoothing parameter (Laplace smoothing). Default is 1.0.
        """
        self.alpha = alpha
        self.class_log_prior = None
        self.feature_log_prob = None
        self.classes = None
        self.n_features = None

    def fit(self, X, y):
        """
        Fit the Naive Bayes classifier.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)
            y (numpy.ndarray): Target labels (n_samples,)
        """
        # Convert to numpy arrays if needed
        if not isinstance(X, np.ndarray):
            X = np.array(X)
        if not isinstance(y, np.ndarray):
            y = np.array(y)

        self.classes = np.unique(y)
        n_classes = len(self.classes)
        n_samples, self.n_features = X.shape

        # Initialize arrays
        self.class_log_prior = np.zeros(n_classes)
        self.feature_log_prob = np.zeros((n_classes, self.n_features))

        # Calculate prior probabilities and feature probabilities for each class
        for idx, c in enumerate(self.classes):
            # Get samples belonging to class c
            X_c = X[y == c]

            # Calculate log prior: log(P(class))
            self.class_log_prior[idx] = np.log(X_c.shape[0] / n_samples)

            # Calculate feature counts with smoothing
            feature_count = X_c.sum(axis=0) + self.alpha
            total_count = feature_count.sum()

            # Calculate log probability: log(P(feature|class))
            self.feature_log_prob[idx, :] = np.log(feature_count / total_count)

        return self

    def predict_log_proba(self, X):
        """
        Calculate log probabilities for each class.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Log probabilities (n_samples, n_classes)
        """
        if not isinstance(X, np.ndarray):
            X = np.array(X)

        # Calculate log probabilities: log(P(class)) + sum(log(P(feature|class)))
        log_proba = X @ self.feature_log_prob.T + self.class_log_prior
        return log_proba

    def predict_proba(self, X):
        """
        Calculate probabilities for each class.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Probabilities (n_samples, n_classes)
        """
        log_proba = self.predict_log_proba(X)

        # Convert log probabilities to probabilities using softmax
        # Subtract max for numerical stability
        log_proba_normalized = log_proba - log_proba.max(axis=1, keepdims=True)
        proba = np.exp(log_proba_normalized)
        proba /= proba.sum(axis=1, keepdims=True)

        return proba

    def predict(self, X):
        """
        Predict class labels.

        Args:
            X (numpy.ndarray): Feature matrix (n_samples, n_features)

        Returns:
            numpy.ndarray: Predicted class labels (n_samples,)
        """
        log_proba = self.predict_log_proba(X)
        predicted_indices = np.argmax(log_proba, axis=1)
        return self.classes[predicted_indices]

    def save(self, filepath):
        """Save the model to a file."""
        model_data = {
            "alpha": self.alpha,
            "class_log_prior": self.class_log_prior,
            "feature_log_prob": self.feature_log_prob,
            "classes": self.classes,
            "n_features": self.n_features,
        }
        with open(filepath, "wb") as f:
            pickle.dump(model_data, f)

    @classmethod
    def load(cls, filepath):
        """Load the model from a file."""
        with open(filepath, "rb") as f:
            model_data = pickle.load(f)

        model = cls(alpha=model_data["alpha"])
        model.class_log_prior = model_data["class_log_prior"]
        model.feature_log_prob = model_data["feature_log_prob"]
        model.classes = model_data["classes"]
        model.n_features = model_data["n_features"]

        return model
