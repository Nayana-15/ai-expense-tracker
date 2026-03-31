# 💰 AI Smart Expense Tracker

> A production-ready full-stack expense tracking application with AI-powered spending insights, trend analysis, and anomaly detection.

![Tech Stack](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi)
![Tech Stack](https://img.shields.io/badge/Frontend-React-61DAFB?style=flat-square&logo=react)
![Tech Stack](https://img.shields.io/badge/AI-Pandas-150458?style=flat-square&logo=pandas)
![Tech Stack](https://img.shields.io/badge/Database-CSV→MySQL-4479A1?style=flat-square&logo=mysql)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📝 **Expense Tracking** | Add expenses with date, category, amount, description |
| 📊 **Dashboard** | Real-time summary cards — total, monthly, per-transaction avg |
| 🥧 **Category Charts** | Pie & bar charts (switchable) via Recharts |
| 🤖 **AI Insights** | Detects top categories, month-over-month trends, spending spikes |
| ⚠️ **Anomaly Detection** | Flags categories that exceed monthly thresholds |
| 💡 **Suggestions** | Human-readable, actionable recommendations |
| 🔍 **Search & Filter** | Filter expense table by category or keyword |
| 🗄️ **CSV → MySQL** | Starts with CSV; includes MySQL migration guide |

---

## 🏗️ Tech Stack

```
Frontend   →  React 18 + Vite + Recharts + Axios
Backend    →  FastAPI + Pydantic + Uvicorn
AI Logic   →  Pandas (groupby, rolling, aggregation)
Storage    →  CSV (Phase 1) → MySQL/SQLAlchemy (Phase 2)
```

---

## 📁 Project Structure

```
ai-expense-tracker/
│
├── backend/
│   ├── main.py                  ← FastAPI app, CORS, router registration
│   ├── requirements.txt
│   ├── routes/
│   │   └── expenses.py          ← API endpoints (thin layer)
│   ├── services/
│   │   └── expense_service.py   ← All business & AI logic (Pandas)
│   ├── models/
│   │   └── expense.py           ← Pydantic schemas for validation
│   └── utils/
│       ├── csv_handler.py       ← CSV read/write (swap for MySQL here)
│       └── mysql_upgrade.py     ← Phase 2 MySQL migration guide
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx             ← React entry point
│       ├── App.jsx              ← Root component, page routing
│       ├── App.css              ← Global dark theme styles
│       ├── services/
│       │   └── api.js           ← Axios API layer
│       ├── hooks/
│       │   └── useExpenses.js   ← Custom hook: state + data fetching
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── SummaryCards.jsx
│       │   ├── CategoryChart.jsx
│       │   ├── InsightsPanel.jsx
│       │   └── ExpenseTable.jsx
│       └── pages/
│           ├── Dashboard.jsx
│           └── AddExpensePage.jsx
│
├── data/
│   └── expenses.csv             ← Auto-created on first run
│
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

---

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-expense-tracker.git
cd ai-expense-tracker
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # macOS/Linux
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Start backend server
uvicorn main:app --reload
```

✅ Backend running at: **http://localhost:8000**
📖 API Docs (auto-generated): **http://localhost:8000/docs**

---

### 3. Frontend Setup

```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

✅ Frontend running at: **http://localhost:5173**

---

## 📡 API Reference

### `POST /api/add-expense`
Add a new expense.

**Request Body:**
```json
{
  "date": "2025-03-30",
  "category": "Food",
  "amount": 450.0,
  "description": "Lunch at office cafeteria"
}
```

**Response (201):**
```json
{
  "id": 16,
  "date": "2025-03-30",
  "category": "Food",
  "amount": 450.0,
  "description": "Lunch at office cafeteria"
}
```

---

### `GET /api/expenses`
Get all expenses (newest first). Supports `?category=Food` filter.

**Response (200):**
```json
[
  {
    "id": 16,
    "date": "2025-03-30",
    "category": "Food",
    "amount": 450.0,
    "description": "Lunch at office cafeteria"
  }
]
```

---

### `GET /api/summary`
Get spending summary with category breakdown.

**Response (200):**
```json
{
  "total_spending": 14400.0,
  "category_breakdown": {
    "Food": 4050.0,
    "Shopping": 5300.0,
    "Transport": 950.0,
    "Entertainment": 1800.0,
    "Health": 800.0,
    "Utilities": 1500.0
  },
  "expense_count": 15,
  "average_expense": 960.0,
  "highest_expense": {
    "amount": 3200.0,
    "category": "Shopping",
    "date": "2025-03-10",
    "description": "New shoes"
  },
  "this_month": 14400.0,
  "last_month": 0.0
}
```

---

### `GET /api/insights`
Get AI-generated insights, suggestions, and anomalies.

**Response (200):**
```json
{
  "insights": [
    "💰 Your highest spending category is **Shopping** at ₹5,300 total.",
    "📊 Your average expense is ₹960 per transaction."
  ],
  "top_category": "Shopping",
  "top_category_amount": 5300.0,
  "weekly_trend": {
    "Week 9": 2050.0,
    "Week 10": 4500.0,
    "Week 11": 3200.0,
    "Week 12": 2650.0,
    "Week 13": 2000.0
  },
  "monthly_comparison": {
    "change_percent": 0,
    "direction": "neutral"
  },
  "suggestions": [
    "📉 Consider reducing Shopping expenses. You're ₹1,300 over budget this month."
  ],
  "anomalies": [
    "⚠️ Shopping spending (₹5,300) exceeded monthly threshold by ₹1,300."
  ]
}
```

---

## 🧠 How the AI Logic Works

```
Raw CSV Data
     │
     ▼
Pandas DataFrame
     │
     ├─ groupby("category").sum()     → Category totals
     ├─ dt.month / dt.year filtering  → Monthly comparison
     ├─ isocalendar().week groupby    → Weekly trend
     └─ Threshold comparison          → Anomaly detection
     │
     ▼
Human-readable insights + suggestions
```

The AI layer uses **statistical analysis**, not ML models (intentionally — keeps it fast, explainable, and interview-friendly to discuss).

**Phase 2 Option:** Add `scikit-learn` LinearRegression to predict next month's spending based on weekly trend data.

---

## 🗄️ Phase 2: MySQL Upgrade

See `backend/utils/mysql_upgrade.py` for the complete migration guide.

**Summary:**
1. Install: `pip install sqlalchemy pymysql`
2. Create `.env` with DB credentials
3. Replace `utils/csv_handler.py` functions with SQLAlchemy equivalents
4. Routes and services require **zero changes** (thanks to clean separation of concerns)

---

## 🚀 Phase 2 Improvements

- [ ] **JWT Authentication** — Multi-user support with login
- [ ] **MySQL / PostgreSQL** — Replace CSV with real database
- [ ] **ML Predictions** — Forecast next month's spend (scikit-learn LinearRegression)
- [ ] **Budget Goals** — Set per-category monthly budgets
- [ ] **Export** — Download expenses as CSV/PDF
- [ ] **Date Range Filter** — Filter by custom date ranges
- [ ] **Docker** — Containerize both services with docker-compose
- [ ] **Deployment** — Backend on Railway/Render, Frontend on Vercel

---

## 💼 Resume Bullet Points

> Copy-paste these directly into your resume:

- **Built a full-stack AI Expense Tracker** using FastAPI (Python) and React, featuring real-time spending analytics, category-wise breakdowns, and automated anomaly detection across 6+ expense categories
- **Engineered a modular AI insights engine** using Pandas (groupby, rolling averages, threshold comparisons) that detects spending spikes, generates month-over-month trend analysis, and produces human-readable financial recommendations
- **Designed a production-grade REST API** with FastAPI and Pydantic validation, implementing a clean separation of concerns (routes → services → data layer) with auto-generated OpenAPI documentation
- **Architected a scalable data layer** starting with CSV storage and a documented MySQL migration path using SQLAlchemy, demonstrating forward-thinking system design and knowledge of relational databases

---

## 🤝 Contributing

Pull requests welcome! Please open an issue first for major changes.

---

## 📄 License

MIT License — free to use, modify, and deploy.
