import os
import time
import pandas as pd
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from datetime import datetime
from urllib.parse import urlparse

# Ensure 'scraped_files' folder exists
SCRAPED_FILES_FOLDER = "scraped_files"
os.makedirs(SCRAPED_FILES_FOLDER, exist_ok=True)


def extract_product_info(url):
    """Extracts product ID and product name from the URL."""
    parsed_url = urlparse(url)

    # Example for Flipkart: https://www.flipkart.com/product-name/p/ITEMID
    path_parts = parsed_url.path.strip("/").split("/")

    # Extract product ID and name
    prod_id = path_parts[-1] if len(path_parts) > 1 else "UnknownID"
    prod_name = (
        path_parts[-3].replace("-", " ").upper()
        if len(path_parts) > 2
        else "Unknown Product"
    )

    return prod_id, prod_name


def scrape_reviews(url, max_pages=5):
    """
    Scrapes reviews and ratings from a given product URL and saves them to a CSV file.

    Args:
        url (str): Product URL.
        max_pages (int): Maximum number of review pages to scrape (default: 5).

    Returns:
        tuple: (Product ID, Product Name, CSV File Path, DataFrame with reviews & ratings)
    """
    chrome_options = Options()
    chrome_options.add_argument("--headless")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(
        service=Service(ChromeDriverManager().install()), options=chrome_options
    )

    try:
        driver.get(url)
        time.sleep(5)  # Wait for page to load

        reviews, ratings = [], []
        prod_id, prod_name = extract_product_info(url)

        # Track unique reviews to avoid duplicates
        seen_reviews = set()

        # Try to click "Read All Reviews" button to expand reviews section
        try:
            read_all_button = driver.find_element(By.CSS_SELECTOR, "div._23J90q.RcXBOT")
            driver.execute_script("arguments[0].click();", read_all_button)
            time.sleep(3)  # Wait for reviews to load
            print("Clicked 'Read All Reviews' button")
        except Exception as e:
            print(f"Could not find 'Read All Reviews' button: {e}")

        page_count = 0

        while page_count < max_pages:
            page_count += 1

            print(f"Scraping page {page_count}...")

            # Wait for page to be fully loaded
            time.sleep(2)

            # Scrape ratings - use the correct selector for individual review ratings
            rating_elements = driver.find_elements(By.CSS_SELECTOR, "div.XQDdHH.Ga3i8K")
            new_ratings = []
            for rating in rating_elements:
                try:
                    rating_text = rating.text.strip()
                    if rating_text.replace(".", "").isdigit():
                        new_ratings.append(float(rating_text))
                except:
                    continue

            # Scrape reviews - use the specific selector for review text only
            review_elements = driver.find_elements(By.CSS_SELECTOR, "div.ZmyHeo")
            new_reviews = []

            print(f"  Found {len(review_elements)} review elements on page")

            for review_elem in review_elements:
                try:
                    review_text = review_elem.text.strip()
                    # Only filter out obviously non-review content
                    if (
                        review_text
                        and len(review_text) > 2  # Allow shorter reviews
                        and not review_text.startswith("Page")
                        and not review_text.startswith("NEXT")
                        and not review_text.startswith("READ MORE")
                    ):
                        new_reviews.append(review_text)
                except:
                    continue

            print(
                f"  Extracted {len(new_reviews)} valid reviews, {len(new_ratings)} ratings"
            )

            # Count unique reviews before adding
            unique_count = 0
            added_reviews = []
            added_ratings = []

            # Add new reviews and ratings, ensuring they match and avoiding duplicates
            for i, review in enumerate(new_reviews):
                # Check if review is not a duplicate
                if review not in seen_reviews:
                    seen_reviews.add(review)
                    added_reviews.append(review)
                    unique_count += 1
                    # Match rating to review by index
                    if i < len(new_ratings):
                        added_ratings.append(new_ratings[i])
                    else:
                        added_ratings.append(0.0)  # Default rating if not available

            # Add all unique reviews and ratings from this page
            reviews.extend(added_reviews)
            ratings.extend(added_ratings)

            print(
                f"Page {page_count}: Found {len(new_reviews)} reviews, added {unique_count} new unique reviews"
            )

            # If no new unique reviews found, likely at the end or looping
            if len(new_reviews) > 0 and unique_count == 0:
                print("No new unique reviews found, stopping pagination")
                break

            # Try to click "Next" button for pagination (only if not last page)
            if page_count < max_pages:
                try:
                    # Wait a bit before looking for next button
                    time.sleep(1)

                    # Find all navigation buttons
                    next_buttons = driver.find_elements(By.CSS_SELECTOR, "a._9QVEpD")

                    # The last button is usually "Next"
                    next_button = next_buttons[-1] if next_buttons else None

                    if next_button and next_button.is_displayed():
                        # Scroll to the button
                        driver.execute_script(
                            "arguments[0].scrollIntoView({block: 'center'});",
                            next_button,
                        )
                        time.sleep(1)

                        # Click the button
                        driver.execute_script("arguments[0].click();", next_button)
                        print(
                            f"  Clicked Next button, loading page {page_count + 1}..."
                        )

                        # Wait for page to load
                        time.sleep(6)
                    else:
                        print("  No more Next button found")
                        break
                except Exception as e:
                    print(f"  Could not find Next button: {e}")
                    break

        # Ensure equal length of reviews and ratings
        if len(reviews) > len(ratings):
            ratings.extend([0] * (len(reviews) - len(ratings)))
        elif len(ratings) > len(reviews):
            ratings = ratings[: len(reviews)]  # Trim excess ratings

        print(f"Total reviews scraped: {len(reviews)}")
        print(f"Total ratings scraped: {len(ratings)}")

        df = pd.DataFrame(
            {
                "prod_id": [prod_id] * len(reviews),
                "prod_name": [prod_name] * len(reviews),
                "customer_review": reviews,
                "customer_rating": ratings,
            }
        )

        # Save DataFrame to CSV file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{prod_name.replace(' ', '_')}_{timestamp}.csv"
        file_path = os.path.join(SCRAPED_FILES_FOLDER, filename)
        df.to_csv(file_path, index=False)

        return prod_id, prod_name, file_path, df

    except Exception as e:
        return None, None, None, str(e)  # Return error message if scraping fails

    finally:
        driver.quit()
