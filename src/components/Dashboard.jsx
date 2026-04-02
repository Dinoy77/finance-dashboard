import { useApp } from "../context/AppContext";
import { formatCurrency } from "../utils/helpers";
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from "recharts";

const PIE_COLORS = ["#6366f1", "#22c55e", "#ef4444", "#f59e0b", "#14b8a6", "#f43f5e", "#8b5cf6", "#06b6d4"];

export default function Dashboard() {
    const { transactions, darkMode } = useApp();

    const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const balance = totalIncome - totalExpense;

    const monthlyData = ["Jan", "Feb", "Mar"].map((month, i) => {
        const m = i + 1;
        const inc = transactions.filter(t => t.type === "income" && new Date(t.date).getMonth() + 1 === m).reduce((s, t) => s + t.amount, 0);
        const exp = transactions.filter(t => t.type === "expense" && new Date(t.date).getMonth() + 1 === m).reduce((s, t) => s + t.amount, 0);
        return { month, income: inc, expense: exp, balance: inc - exp };
    });

    const categoryMap = {};
    transactions.filter(t => t.type === "expense").forEach(t => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });
    const pieData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

    const cardStyle = (color) => ({
        background: color,
        borderRadius: 16,
        padding: "20px 24px",
        color: "white",
        flex: 1,
        minWidth: 180,
    });

    const labelStyle = { fontSize: 13, opacity: 0.85, marginBottom: 6 };
    const valueStyle = { fontSize: 26, fontWeight: 700 };

    const axisColor = darkMode ? "#94a3b8" : "#64748b";
    const gridColor = darkMode ? "#2d2d44" : "#e2e8f0";

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Summary Cards */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={cardStyle("#6366f1")}>
                    <p style={labelStyle}>Total Balance</p>
                    <p style={valueStyle}>{formatCurrency(balance)}</p>
                </div>
                <div style={cardStyle("#22c55e")}>
                    <p style={labelStyle}>Total Income</p>
                    <p style={valueStyle}>{formatCurrency(totalIncome)}</p>
                </div>
                <div style={cardStyle("#ef4444")}>
                    <p style={labelStyle}>Total Expenses</p>
                    <p style={valueStyle}>{formatCurrency(totalExpense)}</p>
                </div>
                <div style={cardStyle("#f59e0b")}>
                    <p style={labelStyle}>Savings Rate</p>
                    <p style={valueStyle}>{totalIncome ? Math.round((balance / totalIncome) * 100) : 0}%</p>
                </div>
            </div>

            {/* Charts Row */}
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>

                {/* Line Chart */}
                <div className="card" style={{ flex: 2, minWidth: 280 }}>
                    <p style={{ fontWeight: 600, marginBottom: 16 }}>Monthly Overview</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={monthlyData}>
                            <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 12 }} />
                            <YAxis tick={{ fill: axisColor, fontSize: 11 }}
                                tickFormatter={v => "₹" + (v / 1000) + "k"} />
                            <Tooltip formatter={(v) => formatCurrency(v)}
                                contentStyle={{
                                    background: darkMode ? "#1a1a2e" : "white",
                                    border: "1px solid #6366f1",
                                    borderRadius: 8,
                                    color: darkMode ? "#e2e8f0" : "#1a1a2e"
                                }} />
                            <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 4 }} />
                            <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2.5} dot={{ r: 4 }} />
                            <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4 }} strokeDasharray="5 5" />
                        </LineChart>
                    </ResponsiveContainer>
                    <div style={{ display: "flex", gap: 20, marginTop: 12, fontSize: 12, color: axisColor }}>
                        <span>🟢 Income</span>
                        <span>🔴 Expense</span>
                        <span>🟣 Balance</span>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="card" style={{ flex: 1, minWidth: 260 }}>
                    <p style={{ fontWeight: 600, marginBottom: 8 }}>Spending by Category</p>
                    <ResponsiveContainer width="100%" height={240}>
                        <PieChart>
                            <Pie data={pieData} dataKey="value" nameKey="name"
                                cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                                {pieData.map((_, i) => (
                                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(v) => formatCurrency(v)}
                                contentStyle={{
                                    background: darkMode ? "#1a1a2e" : "white",
                                    border: "1px solid #6366f1",
                                    borderRadius: 8,
                                    color: darkMode ? "#e2e8f0" : "#1a1a2e"
                                }} />
                            <Legend iconType="circle" iconSize={8}
                                formatter={(v) => <span style={{ fontSize: 11, color: axisColor }}>{v}</span>} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

            </div>

            {/* Recent Transactions */}
            <div className="card">
                <p style={{ fontWeight: 600, marginBottom: 16 }}>Recent Transactions</p>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 480 }}>
                        <thead>
                            <tr style={{ borderBottom: `2px solid ${gridColor}` }}>
                                {["Date", "Description", "Category", "Type", "Amount"].map(h => (
                                    <th key={h} style={{
                                        textAlign: "left", padding: "8px 12px",
                                        color: axisColor, fontWeight: 600, fontSize: 12, whiteSpace: "nowrap"
                                    }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.slice(0, 6).map(t => (
                                <tr key={t.id} style={{ borderBottom: `1px solid ${gridColor}` }}>
                                    <td style={{ padding: "10px 12px", color: axisColor, fontSize: 12, whiteSpace: "nowrap" }}>{t.date}</td>
                                    <td style={{
                                        padding: "10px 12px", fontWeight: 500, whiteSpace: "nowrap",
                                        maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis"
                                    }}>{t.desc}</td>
                                    <td style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>
                                        <span style={{
                                            background: darkMode ? "#2d2d44" : "#f1f5f9",
                                            padding: "3px 10px", borderRadius: 20, fontSize: 12
                                        }}>{t.category}</span>
                                    </td>
                                    <td style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>
                                        <span className={`badge badge-${t.type}`}>{t.type}</span>
                                    </td>
                                    <td style={{
                                        padding: "10px 12px", fontWeight: 600, whiteSpace: "nowrap",
                                        color: t.type === "income" ? "#22c55e" : "#ef4444"
                                    }}>
                                        {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}