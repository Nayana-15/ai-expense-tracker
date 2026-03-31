"""
main.py
--------
FastAPI application entry point.

What happens here:
1. App is created with metadata (used in /docs)
2. CORS is configured so React frontend (port 5173) can call the API
3. Routes are registered from routes/expenses.py
4. A root health-check endpoint is added

To run: uvicorn main:app --reload
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.expenses import router as expense_router

# ── App Initialization ────────────────────────────────────────────────────────
app = FastAPI(
    title="AI Smart Expense Tracker",
    description="""
    A production-ready expense tracking API with AI-powered insights.

    ## Features
    - ✅ Add and retrieve expenses
    - 📊 Category-wise spending breakdown
    - 🤖 AI-generated spending insights
    - 📈 Weekly & monthly trend analysis
    - ⚠️ Anomaly detection for spending spikes
    """,
    version="1.0.0",
    contact={
        "name": "Your Name",
        "url": "https://github.com/yourusername/ai-expense-tracker",
    }
)

# ── CORS Middleware ───────────────────────────────────────────────────────────
# Allows your React app (running on port 5173) to call this API.
# In production, replace "*" with your actual frontend domain.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Register Routers ──────────────────────────────────────────────────────────
# All /api/* routes come from routes/expenses.py
app.include_router(expense_router)


# ── Root Health Check ─────────────────────────────────────────────────────────
@app.get("/", tags=["Health"])
def root():
    """Health check endpoint — useful for deployment/monitoring."""
    return {
        "status": "running",
        "message": "AI Smart Expense Tracker API",
        "docs": "/docs",
        "version": "1.0.0"
    }


# ── Run directly (for debugging only) ────────────────────────────────────────
# In production, use: uvicorn main:app --host 0.0.0.0 --port 8000
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
