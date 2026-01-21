import pandas as pd
import re
import nltk
import joblib
import sys
import os
import numpy as np
from textblob import TextBlob

# Add parent directory to path for custom imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.preprocessing import StandardScaler
from scipy.sparse import hstack
from ml.naive_bayes import MultinomialNaiveBayes
from ml.svm import LinearSVM

# Download NLTK stopwords
nltk.download("stopwords")
from nltk.corpus import stopwords

STOPWORDS = set(stopwords.words("english"))


def clean_text(text):
    """Enhanced text cleaning with better preprocessing."""
    text = str(text).lower()  

    # Remove URLs
    text = re.sub(r"http\S+|www\S+|https\S+", "", text, flags=re.MULTILINE)

    # Remove email addresses
    text = re.sub(r"\S+@\S+", "", text)

    # Remove special characters but keep important punctuation
    text = re.sub(r"[^a-zA-Z\s!?.]", " ", text)

    # Remove extra whitespace
    text = re.sub(r"\s+", " ", text).strip()

    # Remove stopwords but keep some important ones that might indicate fake reviews
    important_words = {"not", "no", "never", "very", "too", "but", "however"}
    text = " ".join(
        [
            word
            for word in text.split()
            if word not in STOPWORDS or word in important_words
        ]
    )

    return text


def extract_additional_features(text):
    """
    Extract advanced linguistic and statistical features from review text.
    These features help distinguish fake reviews from genuine ones.
    """
    features = {}
    
    # Length features
    features['review_length'] = len(str(text))
    features['word_count'] = len(str(text).split())
    features['avg_word_length'] = np.mean([len(word) for word in str(text).split()]) if len(str(text).split()) > 0 else 0
    
    # Capital letter ratio (fake reviews often overuse caps)
    features['capital_ratio'] = sum(1 for c in str(text) if c.isupper()) / len(str(text)) if len(str(text)) > 0 else 0
    
    # Punctuation features (fake reviews often overuse exclamation marks)
    features['exclamation_count'] = str(text).count('!')
    features['question_count'] = str(text).count('?')
    features['punctuation_ratio'] = sum(1 for c in str(text) if c in '!?.,:;') / len(str(text)) if len(str(text)) > 0 else 0
    
    # Sentiment features using TextBlob
    try:
        blob = TextBlob(str(text))
        features['sentiment_polarity'] = blob.sentiment.polarity
        features['sentiment_subjectivity'] = blob.sentiment.subjectivity
    except:
        features['sentiment_polarity'] = 0
        features['sentiment_subjectivity'] = 0
    
    # Repetition features (fake reviews often repeat words)
    words = str(text).lower().split()
    unique_words = set(words)
    features['unique_word_ratio'] = len(unique_words) / len(words) if len(words) > 0 else 0
    
    # Extreme words count (very, amazing, worst, terrible, etc.)
    extreme_words = ['amazing', 'terrible', 'worst', 'best', 'horrible', 'excellent', 'awful', 'perfect']
    features['extreme_words_count'] = sum(1 for word in words if word in extreme_words)
    
    return features


def train_all_models():

    print("Training Fake Review Detection Models")

    # Load dataset
    df = pd.read_csv("../ml/dataset/TrainingDataset.csv")

    # Ensure required columns exist
    required_columns = {"customer_review", "Label"}
    if not required_columns.issubset(df.columns):
        raise ValueError("Dataset must contain 'customer_review' and 'Label' columns")

    # Preprocess text
    print("\n[1/5] Preprocessing text data...")
    df["cleaned_review"] = df["customer_review"].apply(clean_text)

    # Extract additional features
    print("   Extracting advanced linguistic features...")
    additional_features_list = df["customer_review"].apply(extract_additional_features)
    additional_features_df = pd.DataFrame(additional_features_list.tolist())

    # Convert labels to binary (1 = Fake, 0 = Real)
    df["Label"] = df["Label"].map({"CG": 1, "OR": 0})

    # Split data
    print("[2/5] Splitting data into train/test sets...")
    X_train, X_test, y_train, y_test = train_test_split(
        df["cleaned_review"], df["Label"], test_size=0.2, random_state=42, stratify=df["Label"]
    )
    
    # Split additional features
    additional_train, additional_test = train_test_split(
        additional_features_df, test_size=0.2, random_state=42, stratify=df["Label"]
    )

    # Convert text to TF-IDF features
    print("[3/5] Converting text to TF-IDF features...")
    # Enhanced vectorizer with n-grams and more features
    vectorizer = TfidfVectorizer(
        max_features=15000,  # Increased for better representation
        ngram_range=(1, 3),  # Unigrams, bigrams, and trigrams
        min_df=2,  # Minimum document frequency
        max_df=0.85,  # Maximum document frequency (reduced to filter common words)
        sublinear_tf=True,  # Apply sublinear tf scaling
        use_idf=True,  # Enable inverse-document-frequency reweighting
        smooth_idf=True,  # Smooth idf weights
        norm="l2",  # L2 normalization
        analyzer='word',  # Word-level analysis
        token_pattern=r'\b\w+\b',  # Better token pattern
    )
    X_train_tfidf = vectorizer.fit_transform(X_train)
    X_test_tfidf = vectorizer.transform(X_test)
    
    # Normalize additional features
    scaler = StandardScaler()
    additional_train_scaled = scaler.fit_transform(additional_train)
    additional_test_scaled = scaler.transform(additional_test)
    
    # Combine TF-IDF features with additional features
    print("   Combining TF-IDF features with linguistic features...")
    X_train_combined = hstack([X_train_tfidf, additional_train_scaled])
    X_test_combined = hstack([X_test_tfidf, additional_test_scaled])

    # Save vectorizer and scaler (shared by all models)
    joblib.dump(vectorizer, "tfidf_vectorizer.pkl")
    joblib.dump(scaler, "feature_scaler.pkl")
    print("    Vectorizer saved as 'tfidf_vectorizer.pkl'")
    print("    Feature scaler saved as 'feature_scaler.pkl'")

    print("\n[4/5] Training models...")

    # ===== 1. RANDOM FOREST =====
    print("\n[Model 1/3] Training Random Forest Classifier...")
    print("   Using optimized hyperparameters...")
    rf_model = RandomForestClassifier(
        n_estimators=500,  # Increased from 400
        max_depth=None,  # No limit on depth for complex patterns
        min_samples_split=2,  # More aggressive splitting
        min_samples_leaf=1,  # Allow smaller leaves
        max_features="sqrt",  # Number of features for best split
        bootstrap=True,  # Use bootstrap samples
        class_weight="balanced",  # Handle class imbalance
        criterion="gini",  # Splitting criterion
        max_samples=0.8,  # Use 80% of samples for each tree
        random_state=42,
        n_jobs=-1,  # Use all CPU cores
        verbose=0,
    )
    rf_model.fit(X_train_combined, y_train)

    rf_pred = rf_model.predict(X_test_combined)
    rf_accuracy = accuracy_score(y_test, rf_pred)

    print(f"   Random Forest Accuracy: {rf_accuracy:.4f}")
    print("\n   Classification Report:")
    print(classification_report(y_test, rf_pred, target_names=["Real", "Fake"]))

    joblib.dump(rf_model, "fake_review_model.pkl")
    print("    Model saved as 'fake_review_model.pkl'")

    # ===== 2. NAIVE BAYES =====
    print("\n[Model 2/3] Training Naive Bayes Classifier...")
    print("   Using optimized alpha parameter...")
    print("   Note: Using only TF-IDF features (Naive Bayes requires non-negative values)")
    nb_model = MultinomialNaiveBayes(alpha=0.2)  # Lower alpha for better fit

    # Convert sparse matrix to dense array (only TF-IDF features)
    X_train_nb = X_train_tfidf.toarray()
    X_test_nb = X_test_tfidf.toarray()

    nb_model.fit(X_train_nb, y_train.values)

    nb_pred = nb_model.predict(X_test_nb)
    nb_accuracy = accuracy_score(y_test, nb_pred)

    print(f"   Naive Bayes Accuracy: {nb_accuracy:.4f}")
    print("\n   Classification Report:")
    print(classification_report(y_test, nb_pred, target_names=["Real", "Fake"]))

    nb_model.save("naive_bayes_model.pkl")
    print("    Model saved as 'naive_bayes_model.pkl'")

    # ===== 3. LINEAR SVM =====
    print("\n[Model 3/3] Training Linear SVM Classifier...")
    print("   Using optimized hyperparameters for speed and accuracy...")
    svm_model = LinearSVM(
        C=10.0,  # Higher regularization strength for better generalization
        learning_rate=0.2,  # Higher learning rate for faster convergence
        n_iterations=500,  # Reduced iterations with early stopping
        batch_size=512,  # Larger batch for faster training
        random_state=42,
        tol=1e-5,  # Tighter convergence tolerance
        early_stopping=True,  # Enable early stopping
        validation_fraction=0.15,  # Use 15% for validation
    )

    # Convert sparse matrix to dense array for SVM
    X_train_dense = X_train_combined.toarray()
    X_test_dense = X_test_combined.toarray()

    svm_model.fit(X_train_dense, y_train.values)

    svm_pred = svm_model.predict(X_test_dense)
    svm_accuracy = accuracy_score(y_test, svm_pred)

    print(f"   Linear SVM Accuracy: {svm_accuracy:.4f}")
    print("\n   Classification Report:")
    print(classification_report(y_test, svm_pred, target_names=["Real", "Fake"]))

    svm_model.save("svm_model.pkl")
    print("   ✓ Model saved as 'svm_model.pkl'")

    # ===== SUMMARY =====
    print("[5/5] Training Complete! Model Comparison:")
    print(f"Random Forest Accuracy: {rf_accuracy:.4f}")
    print(f"Naive Bayes Accuracy:   {nb_accuracy:.4f}")
    print(f"Linear SVM Accuracy:    {svm_accuracy:.4f}")
    print("\n✓ All models trained and saved successfully!")
    print("  You can now use any of these models in the application.\n")


if __name__ == "__main__":
    train_all_models()
