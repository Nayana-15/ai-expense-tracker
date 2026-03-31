"""
utils/csv_handler.py
---------------------
Handles all CSV read/write operations.
This acts as a lightweight "database" layer.
When you upgrade to MySQL, you only need to replace these functions.
"""

import pandas as pd
import os
from datetime import datetime

# Path to CSV file - relative to project root
CSV_PATH = os.path.join(os.path.dirname(__file__), "../../data/expenses.csv")

# Columns definition - single source of truth
COLUMNS = ["id", "date", "category", "amount", "description"]


def _ensure_csv_exists():
    """Create CSV with headers if it doesn't exist yet."""
    os.makedirs(os.path.dirname(CSV_PATH), exist_ok=True)
    if not os.path.exists(CSV_PATH):
        df = pd.DataFrame(columns=COLUMNS)
        df.to_csv(CSV_PATH, index=False)


def read_all_expenses() -> pd.DataFrame:
    """
    Load all expenses from CSV into a DataFrame.
    Returns an empty DataFrame (with correct columns) if file is empty.
    """
    _ensure_csv_exists()
    try:
        df = pd.read_csv(CSV_PATH)
        if df.empty:
            return pd.DataFrame(columns=COLUMNS)
        # Ensure proper types
        df["amount"] = pd.to_numeric(df["amount"], errors="coerce").fillna(0)
        df["date"] = pd.to_datetime(df["date"], errors="coerce")
        df["description"] = df["description"].fillna("")
        return df
    except pd.errors.EmptyDataError:
        return pd.DataFrame(columns=COLUMNS)


def append_expense(date: str, category: str, amount: float, description: str) -> dict:
    """
    Append a new expense row to the CSV.
    Auto-increments ID based on max existing ID.
    Returns the newly created expense as a dict.
    """
    _ensure_csv_exists()
    df = read_all_expenses()

    # Generate new ID
    new_id = int(df["id"].max()) + 1 if not df.empty and "id" in df.columns else 1

    new_row = {
        "id": new_id,
        "date": date,
        "category": category,
        "amount": amount,
        "description": description
    }

    # Append using concat (safer than deprecated df.append)
    new_df = pd.DataFrame([new_row])
    updated_df = pd.concat([df, new_df], ignore_index=True)
    updated_df.to_csv(CSV_PATH, index=False)

    return new_row
