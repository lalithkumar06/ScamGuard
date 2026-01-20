import re
import pandas as pd
import nltk
from nltk.corpus import stopwords
import os
import numpy as np
from scipy.sparse import issparse, hstack
from textblob import TextBlob

nltk.download("stopwords")
STOPWORDS = set(stopwords.words("english"))


def clean_text(text):
    """Cleans text by removing special characters and stopwords."""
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
    """
    features = {}
    
    # Length features
    features['review_length'] = len(str(text))
    features['word_count'] = len(str(text).split())
    features['avg_word_length'] = np.mean([len(word) for word in str(text).split()]) if len(str(text).split()) > 0 else 0
    
    # Capital letter ratio
    features['capital_ratio'] = sum(1 for c in str(text) if c.isupper()) / len(str(text)) if len(str(text)) > 0 else 0
    
    # Punctuation features
    features['exclamation_count'] = str(text).count('!')
    features['question_count'] = str(text).count('?')
    features['punctuation_ratio'] = sum(1 for c in str(text) if c in '!?.,:;') / len(str(text)) if len(str(text)) > 0 else 0
    
    # Sentiment features
    try:
        blob = TextBlob(str(text))
        features['sentiment_polarity'] = blob.sentiment.polarity
        features['sentiment_subjectivity'] = blob.sentiment.subjectivity
    except:
        features['sentiment_polarity'] = 0
        features['sentiment_subjectivity'] = 0
    
    # Repetition features
    words = str(text).lower().split()
    unique_words = set(words)
    features['unique_word_ratio'] = len(unique_words) / len(words) if len(words) > 0 else 0
    
    # Extreme words count
    extreme_words = ['amazing', 'terrible', 'worst', 'best', 'horrible', 'excellent', 'awful', 'perfect']
    features['extreme_words_count'] = sum(1 for word in words if word in extreme_words)
    
    return features


def detect_fake_reviews(df, model, vectorizer, scaler=None):
    """Predicts fake reviews using the trained ML model."""
    total_reviews = len(df)

    # Clean and transform text data
    df["cleaned_review"] = df["customer_review"].apply(clean_text)
    X_tfidf = vectorizer.transform(df["cleaned_review"])
    
    # Check if this is Naive Bayes model (doesn't use additional features)
    is_naive_bayes = hasattr(model, "__class__") and model.__class__.__name__ == "MultinomialNaiveBayes"
    
    # Extract additional features if scaler is provided and not Naive Bayes
    if scaler is not None and not is_naive_bayes:
        additional_features_list = df["customer_review"].apply(extract_additional_features)
        additional_features_df = pd.DataFrame(additional_features_list.tolist())
        additional_features_scaled = scaler.transform(additional_features_df)
        
        # Combine TF-IDF features with additional features
        X_combined = hstack([X_tfidf, additional_features_scaled])
    else:
        X_combined = X_tfidf

    # Check if model needs dense array
    if hasattr(model, "__module__") and "ml." in str(model.__module__):
        #(Naive Bayes or SVM) - needs dense array
        if issparse(X_combined):
            X_combined = X_combined.toarray()

    # Predict using ML model (1 = Fake, 0 = Real)
    predictions = model.predict(X_combined)

    fake_reviews_count = int(sum(predictions))
    fake_percentage = (
        (fake_reviews_count / total_reviews) * 100 if total_reviews > 0 else 0
    )

    # Determine product authenticity
    if fake_percentage >= 50:
        product_status = "Fake"
    elif 25 <= fake_percentage < 50:
        product_status = "Likely Fake"
    else:
        product_status = "Genuine"

    # Get unique product ID & name
    prod_id = df["prod_id"].iloc[0] if "prod_id" in df.columns else "Unknown"
    prod_name = df["prod_name"].iloc[0] if "prod_name" in df.columns else "Unknown"

    # CHANGED: Ensure processed_files directory exists
    processed_folder = "processed_files"
    os.makedirs(processed_folder, exist_ok=True)

    # CHANGED: Add predictions to DataFrame
    df["is_fake"] = predictions  # 1 = Fake, 0 = Real

    # CHANGED: Save processed file with marked fake reviews
    processed_file_path = os.path.join(processed_folder, f"{prod_name}_processed.csv")
    df.to_csv(processed_file_path, index=False)

    return {
        "prod_id": prod_id,
        "prod_name": prod_name,
        "total_reviews": int(total_reviews),
        "fake_reviews_count": fake_reviews_count,
        "fake_percentage": round(fake_percentage, 2),
        "product_status": product_status,
        "processed_file_path": processed_file_path,  # CHANGED: Return processed file path
    }
