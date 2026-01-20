import joblib
import os
from .naive_bayes import MultinomialNaiveBayes
from .svm import LinearSVM


def load_model(model_type="random_forest"):
    """
    Loads the ML model, vectorizer, and feature scaler based on the model type.

    Args:
        model_type (str): Type of model to load. Options: "random_forest", "naive_bayes", "svm"

    Returns:
        tuple: (model, vectorizer, scaler) or (None, None, None) if loading fails
    """
    try:
        # Always load the same vectorizer (TF-IDF) and feature scaler
        vectorizer = joblib.load("./model/tfidf_vectorizer.pkl")
        
        # Try to load the feature scaler (might not exist for older models)
        scaler_path = "./model/feature_scaler.pkl"
        scaler = None
        if os.path.exists(scaler_path):
            scaler = joblib.load(scaler_path)
        else:
            print(f"Warning: Feature scaler not found at {scaler_path}. Using model without additional features.")

        # Load the appropriate model based on type
        if model_type == "random_forest":
            model = joblib.load("./model/fake_review_model.pkl")
        elif model_type == "naive_bayes":
            model_path = "./model/naive_bayes_model.pkl"
            if os.path.exists(model_path):
                model = MultinomialNaiveBayes.load(model_path)
            else:
                print(f"Naive Bayes model not found at {model_path}. Train it first.")
                return None, None, None
        elif model_type == "svm":
            model_path = "./model/svm_model.pkl"
            if os.path.exists(model_path):
                model = LinearSVM.load(model_path)
            else:
                print(f"SVM model not found at {model_path}. Train it first.")
                return None, None, None
        else:
            print(f"Unknown model type: {model_type}. Using default Random Forest.")
            model = joblib.load("./model/fake_review_model.pkl")

        return model, vectorizer, scaler
    except Exception as e:
        print(f"Error loading model/vectorizer/scaler: {e}")
        return None, None, None
