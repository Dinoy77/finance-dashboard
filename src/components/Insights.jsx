import { useApp } from "../context/AppContext";
import { formatCurrency } from "../utils/helpers";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell
} from "recharts";

export default function Insights() {
  const { transactions, darkMode } = useApp();

  const axisColor = darkMode ? "#94a3b8" : "#64748b";
  const gridColor = darkMode ? "#2d2d44" : "#e2e8f0";

  // --- Calculations ---
  const expenses = transactions.filter(t => t.type === "expense");
  const incomes  = transactions.filter(t => t.type === "income");

  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome  = incomes.reduce((s, t) => s + t.amount, 0);

  // Category breakdown
  const categoryMap = {};
  expenses.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });
  const categoryData = Object.entries(categoryMap)
    .map(([name, value]) => ({ name, value, pct: Math.round((value / totalExpense) * 100) }))
    .sort((a, b) => b.value - a.value);

  const topCategory = categoryData[0];

  // Monthly comparison
  const months = ["Jan", "Feb", "Mar"];
  const monthlyData = months.map((month, i) => {
    const m = i + 1;
    const inc = transactions
      .filter(t => t.type === "income" && new Date(t.date).getMonth() + 1 === m)
      .reduce((s, t) => s + t.amount, 0);
    const exp = transactions
      .filter(t => t.type === "expense" && new Date(t.date).getMonth() + 1 === m)
      .reduce((s, t) => s + t.amount, 0);
    return { month, income: inc, expense: exp, savings: inc - exp };
  });

  const bestMonth  = [...monthlyData].sort((a, b) => b.savings - a.savings)[0];
  const worstMonth = [...monthlyData].sort((a, b) => a.savings - b.savings)[0];

  // Avg daily spend
  const avgDaily = Math.round(totalExpense / 90);

  // Savings rate
  const savingsRate = totalIncome ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  const insightCardStyle = (bg) => ({
    background: bg,
    borderRadius: 14,
    padding: "18px 22px",
    flex: 1,
    minWidth: 200,
    color: "white",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Insight Summary Cards */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>

        <div style={insightCardStyle("#6366f1")}>
          <p style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>
            Top Spending Category
          </p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>
            {topCategory?.name || "N/A"}
          </p>
          <p style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
            {formatCurrency(topCategory?.value || 0)} — {topCategory?.pct || 0}% of expenses
          </p>
        </div>

        <div style={insightCardStyle("#22c55e")}>
          <p style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>
            Best Savings Month
          </p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{bestMonth?.month}</p>
          <p style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
            Saved {formatCurrency(bestMonth?.savings || 0)}
          </p>
        </div>

        <div style={insightCardStyle("#f59e0b")}>
          <p style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>
            Avg Daily Spend
          </p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{formatCurrency(avgDaily)}</p>
          <p style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
            Over last 90 days
          </p>
        </div>

        <div style={insightCardStyle(savingsRate >= 20 ? "#14b8a6" : "#ef4444")}>
          <p style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>
            Savings Rate
          </p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{savingsRate}%</p>
          <p style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>
            {savingsRate >= 20 ? "Great job! Keep it up 🎉" : "Try to save more 💡"}
          </p>
        </div>

      </div>

      {/* Monthly Comparison Bar Chart */}
      <div className="card">
        <p style={{ fontWeight: 700, marginBottom: 16 }}>Monthly Comparison</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthlyData} barGap={6}>
            <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 13 }} />
            <YAxis tick={{ fill: axisColor, fontSize: 11 }}
              tickFormatter={v => "₹" + (v / 1000) + "k"} />
            <Tooltip
              formatter={(v) => formatCurrency(v)}
              contentStyle={{
                background: darkMode ? "#1a1a2e" : "white",
                border: "1px solid #6366f1",
                borderRadius: 8,
                color: darkMode ? "#e2e8f0" : "#1a1a2e"
              }} />
            <Bar dataKey="income"  fill="#22c55e" radius={[6,6,0,0]} name="Income" />
            <Bar dataKey="expense" fill="#ef4444" radius={[6,6,0,0]} name="Expense" />
            <Bar dataKey="savings" fill="#6366f1" radius={[6,6,0,0]} name="Savings" />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 20, marginTop: 12, fontSize: 12, color: axisColor }}>
          <span>🟢 Income</span>
          <span>🔴 Expense</span>
          <span>🟣 Savings</span>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <p style={{ fontWeight: 700, marginBottom: 16 }}>Spending Breakdown by Category</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {categoryData.map((cat, i) => (
            <div key={cat.name}>
              <div style={{ display: "flex", justifyContent: "space-between",
                marginBottom: 5, fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>{cat.name}</span>
                <span style={{ color: axisColor }}>
                  {formatCurrency(cat.value)} ({cat.pct}%)
                </span>
              </div>
              <div style={{ background: gridColor, borderRadius: 99, height: 8, overflow: "hidden" }}>
                <div style={{
                  width: `${cat.pct}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: ["#6366f1","#22c55e","#ef4444","#f59e0b",
                    "#14b8a6","#f43f5e","#8b5cf6","#06b6d4"][i % 8],
                  transition: "width 0.8s ease",
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smart Observations */}
      <div className="card">
        <p style={{ fontWeight: 700, marginBottom: 16 }}>Smart Observations 💡</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-start",
            padding: "14px 16px", borderRadius: 10,
            background: darkMode ? "#1e1e30" : "#f0f4ff" }}>
            <span style={{ fontSize: 20 }}>📊</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: 14 }}>Highest spending in {topCategory?.name}</p>
              <p style={{ fontSize: 13, color: axisColor, marginTop: 3 }}>
                You spent {formatCurrency(topCategory?.value || 0)} on {topCategory?.name},
                which is {topCategory?.pct}% of your total expenses.
                {topCategory?.pct > 30 ? " Consider reducing this." : " This looks reasonable."}
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-start",
            padding: "14px 16px", borderRadius: 10,
            background: darkMode ? "#1e1e30" : "#f0fff4" }}>
            <span style={{ fontSize: 20 }}>📅</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: 14 }}>Best month was {bestMonth?.month}</p>
              <p style={{ fontSize: 13, color: axisColor, marginTop: 3 }}>
                You saved the most in {bestMonth?.month} with {formatCurrency(bestMonth?.savings || 0)}.
                Your worst month was {worstMonth?.month} with only {formatCurrency(worstMonth?.savings || 0)} saved.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-start",
            padding: "14px 16px", borderRadius: 10,
            background: darkMode ? "#1e1e30" : savingsRate >= 20 ? "#f0fff4" : "#fff5f5" }}>
            <span style={{ fontSize: 20 }}>{savingsRate >= 20 ? "✅" : "⚠️"}</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: 14 }}>
                Your savings rate is {savingsRate}%
              </p>
              <p style={{ fontSize: 13, color: axisColor, marginTop: 3 }}>
                {savingsRate >= 30
                  ? "Excellent! You are saving more than 30% of your income."
                  : savingsRate >= 20
                  ? "Good savings rate! Financial experts recommend at least 20%."
                  : "Your savings rate is below 20%. Try cutting down on discretionary spending."}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}