"""
routes/expenses.py
-------------------
FastAPI route definitions.
These are thin — they validate input, call services, and return responses.
No business logic here.
"""

from fastapi import APIRouter, HTTPException, Query
from models.expense import ExpenseCreate, ExpenseResponse, SummaryResponse, InsightResponse
from services import expense_service

# Create a router — this gets mounted in main.py with prefix "/api"
router = APIRouter(prefix="/api", tags=["Expenses"])


@router.post("/add-expense", response_model=ExpenseResponse, status_code=201)
def add_expense(expense: ExpenseCreate):
    """
    Add a new expense entry.

    - **date**: Date of expense (YYYY-MM-DD)
    - **category**: Category name (Food, Transport, etc.)
    - **amount**: Amount in INR (must be > 0)
    - **description**: Optional note

    Returns the created expense with its auto-generated ID.
    """
    try:
        created = expense_service.add_expense(
            date_val=expense.date,
            category=expense.category,
            amount=expense.amount,
            description=expense.description or ""
        )
        return created
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to add expense: {str(e)}")


@router.get("/expenses", response_model=list[ExpenseResponse])
def get_expenses(
    limit: int = Query(default=100, ge=1, le=500, description="Max records to return"),
    category: str = Query(default=None, description="Filter by category")
):
    """
    Retrieve all expenses, newest first.

    Optional query params:
    - **limit**: Number of records (default 100, max 500)
    - **category**: Filter by category name (case-insensitive)
    """
    try:
        expenses = expense_service.get_all_expenses()

        # Optional category filter
        if category:
            expenses = [e for e in expenses if e["category"].lower() == category.lower()]

        return expenses[:limit]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch expenses: {str(e)}")


@router.get("/summary", response_model=SummaryResponse)
def get_summary():
    """
    Get spending summary:
    - Total spending across all time
    - Category-wise breakdown
    - Average expense
    - Current month vs last month comparison
    """
    try:
        return expense_service.get_summary()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to compute summary: {str(e)}")


@router.get("/insights", response_model=InsightResponse)
def get_insights():
    """
    AI-powered spending insights:
    - Highest spending category
    - Month-over-month trend
    - Weekly trend analysis
    - Anomaly detection (spending spikes)
    - Actionable suggestions
    """
    try:
        return expense_service.get_insights()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate insights: {str(e)}")


@router.get("/categories")
def get_categories():
    """Return list of unique categories present in the data."""
    try:
        expenses = expense_service.get_all_expenses()
        categories = sorted(set(e["category"] for e in expenses))
        # Also include default suggestions
        defaults = ["Food", "Transport", "Entertainment", "Shopping", "Health", "Utilities", "Other"]
        merged = sorted(set(categories + defaults))
        return {"categories": merged}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
