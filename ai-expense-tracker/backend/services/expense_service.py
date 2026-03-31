"""
services/expense_service.py
-----------------------------
All business logic lives here — pure Python functions that:
  1. Read/write data via csv_handler
  2. Compute summaries and analytics using Pandas
  3. Are easy to unit-test (no FastAPI dependencies)

Rule of thumb: Routes should be thin wrappers. Services are where logic lives.
"""

import pandas as pd
from datetime import datetime, date
from utils.csv_handler import read_all_expenses, append_expense


# ─────────────────────────────────────────────
# CRUD Operations
# ─────────────────────────────────────────────

def add_expense(date_val: date, category: str, amount: float, description: str) -> dict:
    """Add a new expense and return the created record."""
    return append_expense(
        date=str(date_val),
        category=category,
        amount=round(amount, 2),
        description=description
    )


def get_all_expenses() -> list[dict]:
    """Return all expenses as a list of dicts, newest first."""
    df = read_all_expenses()
    if df.empty:
        return []
    # Sort by date descending
    df = df.sort_values("date", ascending=False)
    df["date"] = df["date"].dt.strftime("%Y-%m-%d")
    df["description"] = df["description"].fillna("")
    return df.to_dict(orient="records")


# ─────────────────────────────────────────────
# Summary Calculations
# ─────────────────────────────────────────────

def get_summary() -> dict:
    """
    Compute high-level spending summary.
    Uses Pandas groupby and aggregation.
    """
    df = read_all_expenses()
    if df.empty:
        return {
            "total_spending": 0,
            "category_breakdown": {},
            "expense_count": 0,
            "average_expense": 0,
            "highest_expense": {},
            "this_month": 0,
            "last_month": 0
        }

    now = datetime.now()
    this_month_mask = (df["date"].dt.year == now.year) & (df["date"].dt.month == now.month)

    # Last month (handle January edge case)
    last_month_num = now.month - 1 if now.month > 1 else 12
    last_month_year = now.year if now.month > 1 else now.year - 1
    last_month_mask = (df["date"].dt.year == last_month_year) & (df["date"].dt.month == last_month_num)

    # Category breakdown: {"Food": 3050.0, ...}
    category_breakdown = (
        df.groupby("category")["amount"]
        .sum()
        .round(2)
        .to_dict()
    )

    # Highest single expense
    max_row = df.loc[df["amount"].idxmax()]
    highest_expense = {
        "amount": float(max_row["amount"]),
        "category": str(max_row["category"]),
        "date": max_row["date"].strftime("%Y-%m-%d"),
        "description": str(max_row.get("description", ""))
    }

    return {
        "total_spending": round(float(df["amount"].sum()), 2),
        "category_breakdown": category_breakdown,
        "expense_count": len(df),
        "average_expense": round(float(df["amount"].mean()), 2),
        "highest_expense": highest_expense,
        "this_month": round(float(df[this_month_mask]["amount"].sum()), 2),
        "last_month": round(float(df[last_month_mask]["amount"].sum()), 2),
    }


# ─────────────────────────────────────────────
# AI Insights Engine
# ─────────────────────────────────────────────

# Category-specific thresholds (monthly, in INR)
CATEGORY_THRESHOLDS = {
    "Food": 5000,
    "Transport": 3000,
    "Entertainment": 2000,
    "Shopping": 4000,
    "Health": 2000,
    "Utilities": 3000,
}

DEFAULT_THRESHOLD = 3000  # fallback for unknown categories


def get_insights() -> dict:
    """
    AI-powered insights using Pandas analytics.

    Logic:
    - Find top spending category
    - Compare this month vs last month
    - Detect weekly spending spikes
    - Generate human-readable suggestions
    """
    df = read_all_expenses()
    if df.empty:
        return {
            "insights": ["No expense data found. Start adding expenses to see insights!"],
            "top_category": "N/A",
            "top_category_amount": 0,
            "weekly_trend": {},
            "monthly_comparison": {"change_percent": 0, "direction": "neutral"},
            "suggestions": ["Add your first expense to get started."],
            "anomalies": []
        }

    insights = []
    suggestions = []
    anomalies = []

    # ── 1. Top spending category ──────────────────
    category_totals = df.groupby("category")["amount"].sum()
    top_category = category_totals.idxmax()
    top_amount = round(float(category_totals.max()), 2)

    insights.append(
        f"💰 Your highest spending category is **{top_category}** at ₹{top_amount:,.0f} total."
    )

    # ── 2. Over-threshold categories ──────────────
    now = datetime.now()
    this_month_df = df[
        (df["date"].dt.year == now.year) & (df["date"].dt.month == now.month)
    ]
    monthly_by_category = this_month_df.groupby("category")["amount"].sum()

    for cat, spent in monthly_by_category.items():
        threshold = CATEGORY_THRESHOLDS.get(cat, DEFAULT_THRESHOLD)
        if spent > threshold:
            over_by = round(float(spent) - threshold, 2)
            anomalies.append(
                f"⚠️ {cat} spending (₹{spent:,.0f}) exceeded monthly threshold by ₹{over_by:,.0f}."
            )
            suggestions.append(
                f"📉 Consider reducing {cat} expenses. You're ₹{over_by:,.0f} over budget this month."
            )

    # ── 3. Monthly comparison ─────────────────────
    last_month_num = now.month - 1 if now.month > 1 else 12
    last_month_year = now.year if now.month > 1 else now.year - 1
    last_month_df = df[
        (df["date"].dt.year == last_month_year) & (df["date"].dt.month == last_month_num)
    ]

    this_total = float(this_month_df["amount"].sum())
    last_total = float(last_month_df["amount"].sum())

    if last_total > 0:
        change_pct = round(((this_total - last_total) / last_total) * 100, 1)
        direction = "up" if change_pct > 0 else "down" if change_pct < 0 else "neutral"

        if direction == "up":
            insights.append(
                f"📈 Spending is up **{abs(change_pct)}%** compared to last month (₹{last_total:,.0f} → ₹{this_total:,.0f})."
            )
            if change_pct > 20:
                suggestions.append(
                    "⚡ Significant spending increase detected. Review your recent purchases."
                )
        elif direction == "down":
            insights.append(
                f"📉 Great job! Spending is down **{abs(change_pct)}%** compared to last month."
            )

        monthly_comparison = {"change_percent": change_pct, "direction": direction}
    else:
        monthly_comparison = {"change_percent": 0, "direction": "neutral"}
        insights.append("📅 Not enough data to compare months yet. Keep adding expenses!")

    # ── 4. Weekly trend analysis ───────────────────
    df["week"] = df["date"].dt.isocalendar().week
    df["year"] = df["date"].dt.year
    weekly = df.groupby(["year", "week"])["amount"].sum().reset_index()
    weekly["label"] = "Week " + weekly["week"].astype(str)
    weekly_trend = dict(zip(weekly["label"], weekly["amount"].round(2)))

    # Detect week-over-week spike (>50% jump)
    if len(weekly) >= 2:
        weekly_amounts = weekly["amount"].values
        for i in range(1, len(weekly_amounts)):
            if weekly_amounts[i - 1] > 0:
                week_change = ((weekly_amounts[i] - weekly_amounts[i - 1]) / weekly_amounts[i - 1]) * 100
                if week_change > 50:
                    anomalies.append(
                        f"🔴 Week-over-week spending spike detected: +{round(week_change, 1)}% jump!"
                    )

    # ── 5. Default suggestions if none triggered ──
    if not suggestions:
        suggestions.append("✅ Your spending looks balanced! Keep tracking to maintain this trend.")

    # ── 6. General positive insight ───────────────
    avg_expense = round(float(df["amount"].mean()), 2)
    insights.append(f"📊 Your average expense is ₹{avg_expense:,.0f} per transaction.")

    return {
        "insights": insights,
        "top_category": top_category,
        "top_category_amount": top_amount,
        "weekly_trend": weekly_trend,
        "monthly_comparison": monthly_comparison,
        "suggestions": suggestions,
        "anomalies": anomalies
    }
