"""
models/expense.py
-----------------
Pydantic models for request/response validation.
FastAPI uses these to auto-validate incoming JSON and generate OpenAPI docs.
"""

from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import date


class ExpenseCreate(BaseModel):
    """
    Schema for creating a new expense.
    Used in POST /add-expense request body.
    """
    date: date = Field(..., description="Date of expense (YYYY-MM-DD)")
    category: str = Field(..., min_length=1, max_length=50, description="Category like Food, Transport, etc.")
    amount: float = Field(..., gt=0, description="Amount in INR (must be positive)")
    description: Optional[str] = Field("", max_length=200, description="Optional note about the expense")

    @validator("category")
    def capitalize_category(cls, v):
        return v.strip().title()  # Normalize "food" -> "Food"

    class Config:
        schema_extra = {
            "example": {
                "date": "2025-03-30",
                "category": "Food",
                "amount": 450.0,
                "description": "Lunch at office cafeteria"
            }
        }


class ExpenseResponse(BaseModel):
    """
    Schema for returning an expense record.
    """
    id: int
    date: str
    category: str
    amount: float
    description: Optional[str] = ""

    class Config:
        schema_extra = {
            "example": {
                "id": 1,
                "date": "2025-03-30",
                "category": "Food",
                "amount": 450.0,
                "description": "Lunch at office cafeteria"
            }
        }


class SummaryResponse(BaseModel):
    """
    Schema for the /summary endpoint response.
    """
    total_spending: float
    category_breakdown: dict  # {"Food": 3050.0, "Transport": 950.0, ...}
    expense_count: int
    average_expense: float
    highest_expense: dict    # {"amount": 3200.0, "category": "Shopping", "date": "..."}
    this_month: float
    last_month: float


class InsightResponse(BaseModel):
    """
    Schema for the /insights endpoint response.
    """
    insights: list[str]          # Human-readable insight strings
    top_category: str
    top_category_amount: float
    weekly_trend: dict           # {"week1": 1200, "week2": 3400, ...}
    monthly_comparison: dict     # {"change_percent": 12.5, "direction": "up"}
    suggestions: list[str]       # Actionable suggestions
    anomalies: list[str]         # Detected spending spikes
