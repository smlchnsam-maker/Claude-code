#!/usr/bin/env python3
"""
Search Google for a company name, screenshot the first N result pages
(default 4), detect the company's likely official website among the
first-page results, and screenshot that page too. All screenshots are
saved into one output folder.

Requirements:
    pip install -r requirements.txt
    playwright install chromium   # skip if a Chromium build is already provisioned

Usage:
    python company_search_screenshots.py "Company Name"
    python company_search_screenshots.py "Company Name" -o out/dir --pages 4 --headed

Notes:
    Google may show a CAPTCHA or block automated traffic if this is run
    too frequently or from a flagged IP. Running with --headed and adding
    delays between runs reduces the odds of that happening.
"""

import argparse
import glob
import re
import time
from datetime import datetime
from pathlib import Path
from urllib.parse import urlparse, quote_plus

from playwright.sync_api import sync_playwright, Page, TimeoutError as PlaywrightTimeoutError

RESULTS_PER_PAGE = 10
PAGES_TO_CAPTURE = 4


def _find_preinstalled_chromium():
    """Locate a pre-provisioned Chromium binary (e.g. /opt/pw-browsers) so
    launch() doesn't fail on a pip/browser version mismatch."""
    for pattern in ("/opt/pw-browsers/chromium-*/chrome-linux/chrome",):
        matches = sorted(glob.glob(pattern))
        if matches:
            return matches[-1]
    return None

# Domains that routinely show up in Google results but are essentially
# never the company's own website - skipped when guessing the official site.
NON_OFFICIAL_DOMAINS = {
    "google.com", "wikipedia.org", "linkedin.com", "facebook.com",
    "twitter.com", "x.com", "youtube.com", "instagram.com", "crunchbase.com",
    "bloomberg.com", "indeed.com", "glassdoor.com", "yelp.com",
    "reddit.com", "github.com", "amazon.com", "apple.com", "play.google.com",
    "tiktok.com", "pinterest.com", "yellowpages.com", "bbb.org", "trustpilot.com",
}


def slugify(name: str) -> str:
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", name.strip().lower()).strip("-")
    return slug or "company"


def accept_google_consent(page: Page) -> None:
    """Dismiss the cookie-consent dialog Google shows on first visit, if present."""
    for text in ["Accept all", "I agree", "Accept"]:
        try:
            button = page.get_by_role("button", name=text, exact=False)
            if button.count() > 0:
                button.first.click(timeout=3000)
                page.wait_for_timeout(500)
                return
        except Exception:
            pass


def extract_organic_links(page: Page) -> list:
    """Return external result links in the order they appear on the SERP."""
    hrefs = page.eval_on_selector_all("a:has(h3)", "els => els.map(e => e.href)")
    links = []
    seen = set()
    for href in hrefs:
        if not href.startswith("http"):
            continue
        if "google.com" in urlparse(href).netloc:
            continue
        if href not in seen:
            seen.add(href)
            links.append(href)
    return links


def guess_official_site(links: list):
    for href in links:
        domain = urlparse(href).netloc.lower()
        if domain.startswith("www."):
            domain = domain[4:]
        if any(domain == d or domain.endswith("." + d) for d in NON_OFFICIAL_DOMAINS):
            continue
        return href
    return None


def run(company: str, output_dir: Path, headless: bool, pages: int) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    query = quote_plus(company)

    with sync_playwright() as p:
        launch_kwargs = {"headless": headless}
        preinstalled = _find_preinstalled_chromium()
        if preinstalled:
            launch_kwargs["executable_path"] = preinstalled
        browser = p.chromium.launch(**launch_kwargs)
        context = browser.new_context(
            viewport={"width": 1366, "height": 900},
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
            ),
        )
        page = context.new_page()
        first_page_links = []

        for page_num in range(1, pages + 1):
            start = (page_num - 1) * RESULTS_PER_PAGE
            url = f"https://www.google.com/search?q={query}&num=10&start={start}&hl=en"
            print(f"Fetching Google results page {page_num}: {url}")
            page.goto(url, wait_until="domcontentloaded", timeout=30000)

            if page_num == 1:
                accept_google_consent(page)

            try:
                page.wait_for_selector("#search", timeout=10000)
            except PlaywrightTimeoutError:
                print(f"  Warning: results not detected on page {page_num} "
                      f"(possible CAPTCHA or block).")

            if page_num == 1:
                first_page_links = extract_organic_links(page)

            screenshot_path = output_dir / f"{page_num:02d}_google_page{page_num}.png"
            page.screenshot(path=str(screenshot_path), full_page=True)
            print(f"  Saved {screenshot_path}")

            time.sleep(1.5)  # be polite between requests

        official_site = guess_official_site(first_page_links)
        if official_site:
            print(f"Detected likely official website: {official_site}")
            try:
                page.goto(official_site, wait_until="load", timeout=30000)
                page.wait_for_timeout(1500)
                site_screenshot = output_dir / f"{pages + 1:02d}_company_website.png"
                page.screenshot(path=str(site_screenshot), full_page=True)
                print(f"  Saved {site_screenshot}")
            except PlaywrightTimeoutError:
                print(f"  Warning: timed out loading {official_site}; skipping screenshot.")
            except Exception as exc:
                print(f"  Warning: could not screenshot {official_site}: {exc}")
        else:
            print("No confident company website match found on page 1 of results; skipping.")

        browser.close()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("company", help="Company name to search for")
    parser.add_argument(
        "-o", "--output-dir",
        help="Directory to save screenshots into (default: screenshots/<company>_<timestamp>)",
    )
    parser.add_argument(
        "--pages", type=int, default=PAGES_TO_CAPTURE,
        help=f"Number of Google result pages to capture (default: {PAGES_TO_CAPTURE})",
    )
    parser.add_argument(
        "--headed", action="store_true",
        help="Run the browser with a visible window instead of headless "
             "(can help avoid Google bot-detection).",
    )
    args = parser.parse_args()

    if args.output_dir:
        output_dir = Path(args.output_dir)
    else:
        timestamp = datetime.now().strftime("%Y%m%d-%H%M%S")
        output_dir = Path("screenshots") / f"{slugify(args.company)}_{timestamp}"

    run(args.company, output_dir, headless=not args.headed, pages=args.pages)
    print(f"\nDone. Screenshots saved to: {output_dir.resolve()}")


if __name__ == "__main__":
    main()
