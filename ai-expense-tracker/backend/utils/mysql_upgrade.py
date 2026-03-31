"""
utils/mysql_upgrade.py
-----------------------
Phase 2 Upgrade: Replace CSV storage with MySQL.

STEP 1 — Install dependencies:
    pip install sqlalchemy pymysql

STEP 2 — Set up MySQL connection:
    Create a .env file with:
        DB_HOST=localhost
        DB_PORT=3306
        DB_NAME=expense_tracker
        DB_USER=root
        DB_PASSWORD=yourpassword

STEP 3 — Replace csv_handler.py imports with these functions.
          Your routes/ and services/ don't need to change at all.

This file shows what the MySQL layer would look like.
"""

# ── MySQL Schema (run once in MySQL) ─────────────────────────────────────────
MYSQL_SCHEMA = """
CREATE DATABASE IF NOT EXISTS expense_tracker;
USE expense_tracker;

CREATE TABLE IF NOT EXISTS expenses (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    date        DATE NOT NULL,
    category    VARCHAR(50) NOT NULL,
    amount      DECIMAL(10, 2) NOT NULL,
    description VARCHAR(200) DEFAULT '',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (date),
    INDEX idx_category (category)
);
"""

# ── SQLAlchemy Setup (when upgrading) ────────────────────────────────────────
"""
from sqlalchemy import create_engine, text
import os

DATABASE_URL = (
    f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}"
    f"@{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
)

engine = create_engine(DATABASE_URL, pool_pre_ping=True)


def read_all_expenses():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM expenses ORDER BY date DESC"))
        rows = result.fetchall()
        return pd.DataFrame(rows, columns=result.keys())


def append_expense(date, category, amount, description):
    with engine.connect() as conn:
        result = conn.execute(
            text("INSERT INTO expenses (date, category, amount, description) VALUES (:d, :c, :a, :desc)"),
            {"d": date, "c": category, "a": amount, "desc": description}
        )
        conn.commit()
        new_id = result.lastrowid
    return {"id": new_id, "date": date, "category": category, "amount": amount, "description": description}
"""

print("MySQL upgrade guide loaded. See docstrings for migration steps.")
