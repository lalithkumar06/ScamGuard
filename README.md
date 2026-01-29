# FraudFilter - Fake Product Detection System

A comprehensive web application that uses machine learning to detect fake product reviews and help users make informed purchasing decisions. The system supports multiple ML models (Random Forest, Naive Bayes, and SVM) and can analyze reviews from CSV files or directly scrape product reviews from Amazon.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Training the Models](#training-the-models)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Usage Guide](#usage-guide)
- [Model Information](#model-information)
- [Contributing](#contributing)

## Features

- **Multiple ML Models**: Support for Random Forest, Naive Bayes, and SVM classifiers
- **Dual Input Methods**:
  - Upload CSV files with product reviews
  - Scrape reviews directly from Amazon product URLs
- **Real-time Analysis**: Instant fake review detection with detailed statistics
- **Interactive Dashboard**: Modern React-based frontend with responsive design
- **Review Insights**: Get fake review percentages, predictions, and analyzed data
- **Model Comparison**: Choose between different ML models for analysis

## Tech Stack

### Backend

- **Python 3.x**
- **Flask** - Web framework
- **scikit-learn** - Machine learning models
- **NLTK** - Natural language processing
- **Pandas** - Data manipulation
- **Selenium** - Web scraping
- **Flask-CORS** - Cross-origin resource sharing

### Frontend

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Icons** - Icon library

## Project Structure

```
FraudFilter - Minor Project/
├── backend/
│   ├── app.py                      # Flask application entry point
│   ├── requirements.txt            # Python dependencies
│   ├── ml/
│   │   ├── model_loader.py         # Model loading utilities
│   │   ├── naive_bayes.py          # Naive Bayes implementation
│   │   ├── svm.py                  # SVM implementation
│   │   ├── review_processing.py    # Review detection logic
│   │   └── dataset/
│   │       └── TrainingDataset.csv # Training data
│   ├── model/
│   │   ├── train_model.py          # Model training script
│   │   ├── README.md               # Model download instructions
│   │   └── *.pkl                   # Trained models (after training)
│   ├── utils/
│   │   ├── file_handler.py         # File upload handling
│   │   └── web_scraper.py          # Amazon review scraper
│   ├── uploads/                    # Uploaded CSV files
│   ├── processed_files/            # Analyzed results
│   └── scraped_files/              # Scraped review data
│
└── frontend/
    ├── package.json                # Node dependencies
    ├── vite.config.js              # Vite configuration
    ├── tailwind.config.js          # Tailwind CSS config
    ├── index.html                  # HTML entry point
    └── src/
        ├── main.jsx                # React entry point
        ├── App.jsx                 # Main App component
        ├── components/             # React components
        │   ├── global/             # Global components (Header, Footer)
        │   └── pages/              # Page components
        └── config/
            └── api.js              # API configuration
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **Node.js 16+** and npm - [Download Node.js](https://nodejs.org/)
- **pip** - Python package installer (usually comes with Python)
- **Git** - [Download Git](https://git-scm.com/downloads)

## Installation & Setup

### 1. Clone the Repository

```powershell
git clone https://github.com/rohitkumarpadda/scamgaurd
cd "Fake-Product-Detection-System\ScamGuard"
```

### 2. Backend Setup

#### Navigate to Backend Directory

```powershell
cd backend
```

#### Create a Virtual Environment (Recommended)

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

#### Install Python Dependencies

```powershell
pip install -r requirements.txt
```

#### Download NLTK Data

```powershell
python -c "import nltk; nltk.download('stopwords')"
```

### 3. Frontend Setup

#### Navigate to Frontend Directory (from project root)

```powershell
cd ..\frontend
```

#### Install Node Dependencies

```powershell
npm install
```

## Training the Models

1. **Navigate to the model directory**:

   ```powershell
   cd ..\backend\model
   ```

2. **Ensure training dataset exists**:

   - The training dataset should be at `../ml/dataset/TrainingDataset.csv`
   - Dataset should have columns: `customer_review` and `Label`
   - Labels: `CG` (Computer Generated/Fake) and `OR` (Original/Real)

3. **Run the training script**:

   ```powershell
   python train_model.py
   ```

4. **Training process**:

   - The script will train three models: Random Forest, Naive Bayes, and SVM
   - It preprocesses text, converts to TF-IDF features, and trains models
   - Training takes approximately 5-15 minutes depending on your system
   - Models will be saved as `.pkl` files in the `model/` directory

5. **Generated files**:
   - `fake_review_model.pkl` - Random Forest model
   - `naive_bayes_model.pkl` - Naive Bayes model
   - `svm_model.pkl` - SVM model
   - `tfidf_vectorizer.pkl` - TF-IDF vectorizer (shared by all models)



### Verify Model Installation

```powershell
# Check if model files exist
ls ..\backend\model\*.pkl
```

You should see:

- `fake_review_model.pkl`
- `naive_bayes_model.pkl`
- `svm_model.pkl`
- `tfidf_vectorizer.pkl`

## Running the Application

### 1. Start the Backend Server

```powershell
# From backend directory
cd ..\backend
python app.py
```

The Flask server will start at `http://127.0.0.1:5000`

**Expected output**:

```
 * Running on http://127.0.0.1:5000
 * Debug mode: on
```

### 2. Start the Frontend Development Server

Open a **new terminal/PowerShell window**:

```powershell
# Navigate to frontend directory
cd "ScamGuard\frontend"
npm run dev
```

The Vite dev server will start at `http://localhost:5173`

**Expected output**:

```
VITE v6.0.5  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 3. Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

## API Endpoints

### Base URL: `http://127.0.0.1:5000`

#### 1. Check API Status

```http
GET /
```

**Response**: `{"message": "Fake Product Detection API is running!"}`

#### 2. Get Available Models

```http
GET /models
```

**Response**:

```json
{
	"models": [
		{
			"id": "random_forest",
			"name": "Random Forest",
			"description": "Ensemble learning method using multiple decision trees"
		},
		{
			"id": "naive_bayes",
			"name": "Naive Bayes",
			"description": "Probabilistic classifier based on Bayes theorem"
		},
		{
			"id": "svm",
			"name": "Support Vector Machine",
			"description": "Linear SVM using gradient descent optimization"
		}
	],
	"default": "random_forest"
}
```

#### 3. Upload CSV File

```http
POST /upload
Content-Type: multipart/form-data
```

**Parameters**:

- `file`: CSV file with `customer_review` column
- `model_type`: (optional) `random_forest`, `naive_bayes`, or `svm` (default: `random_forest`)

**Response**:

```json
{
  "message": "File processed successfully",
  "total_reviews": 100,
  "fake_reviews": 23,
  "real_reviews": 77,
  "fake_percentage": 23.0,
  "predictions": [0, 1, 0, ...],
  "model_used": "random_forest"
}
```

#### 4. Analyze Product URL

```http
POST /analyze
Content-Type: application/json
```

**Request Body**:

```json
{
	"url": "https://www.amazon.in/product-url",
	"model_type": "random_forest"
}
```

**Response**: Same as upload endpoint

## Usage Guide

### Method 1: Upload CSV File

1. **Prepare your CSV file**:

   - Must contain a column named `customer_review`
   - Each row should have one review text
   - Example format:
     ```csv
     customer_review
     "Great product! Highly recommended."
     "Amazing quality and fast delivery"
     "Best purchase ever!!!"
     ```

2. **Upload through the web interface**:
   - Navigate to the "Try It Out" page
   - Select your preferred ML model
   - Click "Upload CSV" and select your file
   - View analysis results instantly

### Method 2: Scrape Amazon Reviews

1. **Get an Amazon product URL**:

   - Example: `https://www.amazon.in/dp/B0XXXXXXXX`

2. **Analyze through the interface**:
   - Navigate to the "Try It Out" page
   - Select your preferred ML model
   - Paste the Amazon product URL
   - Click "Analyze"
   - Wait for scraping and analysis to complete

### Understanding Results

- **Total Reviews**: Number of reviews analyzed
- **Fake Reviews**: Number of reviews detected as fake
- **Real Reviews**: Number of reviews detected as genuine
- **Fake Percentage**: Percentage of fake reviews
- **Visual Charts**: Interactive visualization of results

## Model Information

### Random Forest Classifier

- **Type**: Ensemble learning
- **Best For**: Balanced accuracy and performance
- **Accuracy**: ~85-92% (dataset dependent)
- **Speed**: Medium

### Naive Bayes Classifier

- **Type**: Probabilistic classifier
- **Best For**: Fast predictions on large datasets
- **Accuracy**: ~78-85% (dataset dependent)
- **Speed**: Very Fast

### Support Vector Machine (SVM)

- **Type**: Linear classifier with gradient descent
- **Best For**: High-dimensional data
- **Accuracy**: ~82-88% (dataset dependent)
- **Speed**: Fast

### Feature Engineering

- **TF-IDF Vectorization**: Max 7,000 features
- **N-grams**: Unigrams and bigrams
- **Text Preprocessing**:
  - Lowercase conversion
  - URL and email removal
  - Special character removal
  - Stopword filtering (with exceptions)

## Troubleshooting

### Backend Issues

**Issue**: `ModuleNotFoundError`

```powershell
# Ensure virtual environment is activated and dependencies installed
pip install -r requirements.txt
```

**Issue**: `Model not found` error

```powershell
# Train models or download pre-trained models
cd backend\model
python train_model.py
```

**Issue**: Port 5000 already in use

```python
# Change port in app.py
app.run(debug=True, port=5001)
```

### Frontend Issues

**Issue**: `Cannot find module` error

```powershell
# Clean install dependencies
rm -r node_modules
npm install
```

**Issue**: CORS errors

- Ensure backend is running on `http://127.0.0.1:5000`
- Check CORS configuration in `backend/app.py`

### Web Scraping Issues

**Issue**: Selenium errors

```powershell
# Update webdriver-manager
pip install --upgrade webdriver-manager
```

**Issue**: Reviews not scraping

- Check if Amazon page structure has changed
- Ensure stable internet connection
- Some products may have reviews disabled

## Dataset Format

### Training Dataset (`TrainingDataset.csv`)

```csv
customer_review,Label
"Excellent product! Worth the money",OR
"Amazing! Best thing ever! Buy now!!!",CG
"Good quality and fast shipping",OR
```

- **customer_review**: Review text
- **Label**: `OR` (Original/Real) or `CG` (Computer Generated/Fake)
