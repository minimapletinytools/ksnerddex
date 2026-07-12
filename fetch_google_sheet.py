import urllib.request
import csv
import sys

sheet_url = "https://docs.google.com/spreadsheets/d/1XfPCLfOGI0YCg7N0zeq1rRlmYmdy6A6m2Fy008IW5XU/export?format=csv"
output_csv = "ksn_sheet.csv"

try:
    print("Downloading Google Sheet...")
    urllib.request.urlretrieve(sheet_url, output_csv)
    print("Downloaded successfully.")
    
    with open(output_csv, "r", encoding="utf-8") as f:
        reader = csv.reader(f)
        rows = list(reader)
        print(f"Total rows in CSV: {len(rows)}")
        print("\nFirst 10 rows:")
        for i, row in enumerate(rows[:15]):
            print(f"Row {i}: {row}")
except Exception as e:
    print("Error:", e)
