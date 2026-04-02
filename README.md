# FinTrack — Finance Dashboard UI

A clean and interactive finance dashboard built with React + Vite.
Submitted as part of the Zorvyn Frontend Developer Intern assignment.

---

## 🚀 Tech Stack

- React 18 + Vite
- Recharts (charts)
- React Router DOM
- CSS (custom, no framework)
- LocalStorage (data persistence)

---

## ⚙️ Setup Instructions

1. Clone or download this project
2. Open terminal in the project folder
3. Run the following commands:

npm install
npm run dev

4. Open your browser and go to: http://localhost:5173

---

## 📁 Project Structure

src/
├── components/
│   ├── Navbar.jsx         → Top navigation bar
│   ├── Dashboard.jsx      → Overview with charts and summary
│   ├── Transactions.jsx   → Transaction list with filters
│   └── Insights.jsx       → Spending insights and observations
├── context/
│   └── AppContext.jsx     → Global state management (Context API)
├── data/
│   └── mockData.js        → Mock transaction data
├── utils/
│   └── helpers.js         → Formatting and CSV export utility

---

## ✨ Features

### Dashboard Overview
- Total Balance, Income, Expenses, Savings Rate cards
- Monthly trend line chart (Income vs Expense vs Balance)
- Spending breakdown pie chart
- Recent transactions table

### Transactions Page
- Full transaction list with date, description, category, type, amount
- Search by description or category
- Filter by type (income/expense) and category
- Sort by date or amount
- Export filtered transactions to CSV

### Role Based UI
- Viewer role: read only access
- Admin role: can add new transactions and delete existing ones
- Switch roles using the dropdown in the navbar

### Insights Page
- Top spending category with percentage
- Best savings month
- Average daily spending
- Savings rate with health indicator
- Monthly comparison bar chart
- Category breakdown with progress bars
- Smart observations based on real data

### Additional Features
- Dark and light mode toggle
- LocalStorage persistence (data saved across page refreshes)
- Responsive layout for all screen sizes
- Empty state handling when no transactions match filters

---

## 🎭 Role Simulation

Use the dropdown in the top navbar to switch between:

| Role   | Permissions                        |
|--------|------------------------------------|
| Viewer | View all data, export CSV          |
| Admin  | View + Add + Delete transactions   |

---

## 📊 Mock Data

The app includes 35 pre-loaded transactions across:
- January, February, March 2026
- Categories: Salary, Freelance, Investment, Housing, Food,
  Entertainment, Utilities, Health, Transport, Shopping, Travel

---

## 💡 Assumptions Made

- Roles are simulated on the frontend only (no backend/auth)
- Mock API is simulated via localStorage persistence
- Currency is in Indian Rupees (₹)
- Date range covers Q1 2026 (Jan–Mar)

---

## 👨‍💻 Author

Name: Dinoy ML
Email: dinoyml77@gmail.com
Role Applied: Frontend Developer Intern
Company: Zorvyn FinTech Pvt. Ltd.