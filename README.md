# Claude-code

## company_search_screenshots.py

Searches Google for a company name, screenshots the first 4 pages of
search results, detects the company's likely official website among the
results, and screenshots that page too — saving everything into one
output folder.

### Setup

```bash
pip install -r requirements.txt
playwright install chromium   # skip if Chromium is already provisioned
```

### Usage

```bash
python company_search_screenshots.py "Company Name"
python company_search_screenshots.py "Company Name" -o out/dir --pages 4 --headed
```

Screenshots are saved by default to `screenshots/<company-name>_<timestamp>/`.
