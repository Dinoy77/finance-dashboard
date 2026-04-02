import { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatCurrency, formatDate, exportToCSV } from "../utils/helpers";

const CATEGORIES = [
  "All","Salary","Freelance","Investment","Housing",
  "Food","Entertainment","Utilities","Health","Transport","Shopping","Travel"
];

export default function Transactions() {
  const { transactions, role, darkMode, addTransaction, deleteTransaction } = useApp();

  const [search,      setSearch]      = useState("");
  const [filterType,  setFilterType]  = useState("all");
  const [filterCat,   setFilterCat]   = useState("All");
  const [sortBy,      setSortBy]      = useState("date-desc");
  const [showForm,    setShowForm]    = useState(false);

  const [form, setForm] = useState({
    date: "", desc: "", amount: "", category: "Food", type: "expense"
  });

  const axisColor  = darkMode ? "#94a3b8" : "#64748b";
  const gridColor  = darkMode ? "#2d2d44" : "#e2e8f0";
  const inputStyle = { width: "100%", marginTop: 4 };

  function handleAdd() {
    if (!form.date || !form.desc || !form.amount) {
      alert("Please fill all fields!");
      return;
    }
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({ date: "", desc: "", amount: "", category: "Food", type: "expense" });
    setShowForm(false);
  }

  const filtered = transactions
    .filter(t => {
      const matchSearch = t.desc.toLowerCase().includes(search.toLowerCase()) ||
                          t.category.toLowerCase().includes(search.toLowerCase());
      const matchType   = filterType === "all" || t.type === filterType;
      const matchCat    = filterCat  === "All" || t.category === filterCat;
      return matchSearch && matchType && matchCat;
    })
    .sort((a, b) => {
      if (sortBy === "date-desc")    return new Date(b.date) - new Date(a.date);
      if (sortBy === "date-asc")     return new Date(a.date) - new Date(b.date);
      if (sortBy === "amount-desc")  return b.amount - a.amount;
      if (sortBy === "amount-asc")   return a.amount - b.amount;
      return 0;
    });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <p style={{ fontWeight: 700, fontSize: 16 }}>
          {filtered.length} Transaction{filtered.length !== 1 ? "s" : ""}
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn"
            style={{ background: darkMode ? "#2d2d44" : "#f1f5f9",
              color: darkMode ? "#e2e8f0" : "#1a1a2e", border: "none" }}
            onClick={() => exportToCSV(filtered)}>
            ⬇ Export CSV
          </button>
          {role === "admin" && (
            <button className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}>
              {showForm ? "✕ Cancel" : "+ Add Transaction"}
            </button>
          )}
        </div>
      </div>

      {/* Add Form — Admin Only */}
      {role === "admin" && showForm && (
        <div className="card" style={{ display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14 }}>
          <div>
            <label style={{ fontSize: 12, color: axisColor }}>Date</label>
            <input type="date" style={inputStyle} value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: axisColor }}>Description</label>
            <input type="text" placeholder="e.g. Salary" style={inputStyle}
              value={form.desc}
              onChange={e => setForm({ ...form, desc: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: axisColor }}>Amount (₹)</label>
            <input type="number" placeholder="0" style={inputStyle}
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: axisColor }}>Category</label>
            <select style={inputStyle} value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}>
              {CATEGORIES.filter(c => c !== "All").map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: axisColor }}>Type</label>
            <select style={inputStyle} value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button className="btn btn-success" style={{ width: "100%" }}
              onClick={handleAdd}>
              ✓ Save
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <input type="text" placeholder="🔍 Search transactions..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 180 }} />

        <select value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      {/* Transactions Table */}
      <div className="card" style={{ overflowX: "auto" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0", color: axisColor }}>
            <p style={{ fontSize: 32, marginBottom: 8 }}>🔍</p>
            <p style={{ fontWeight: 600 }}>No transactions found</p>
            <p style={{ fontSize: 13, marginTop: 4 }}>Try changing your filters</p>
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${gridColor}` }}>
                {["Date","Description","Category","Type","Amount",
                  role === "admin" ? "Action" : ""].map(h => h && (
                  <th key={h} style={{ textAlign: "left", padding: "8px 12px",
                    color: axisColor, fontWeight: 600, fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}
                  style={{ borderBottom: `1px solid ${gridColor}`,
                    transition: "background 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.background = darkMode ? "#1e1e30" : "#f8faff"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "11px 12px", color: axisColor, fontSize: 13 }}>
                    {formatDate(t.date)}
                  </td>
                  <td style={{ padding: "11px 12px", fontWeight: 500 }}>{t.desc}</td>
                  <td style={{ padding: "11px 12px" }}>
                    <span style={{ background: darkMode ? "#2d2d44" : "#f1f5f9",
                      padding: "3px 10px", borderRadius: 20, fontSize: 12 }}>
                      {t.category}
                    </span>
                  </td>
                  <td style={{ padding: "11px 12px" }}>
                    <span className={`badge badge-${t.type}`}>{t.type}</span>
                  </td>
                  <td style={{ padding: "11px 12px", fontWeight: 700,
                    color: t.type === "income" ? "#22c55e" : "#ef4444" }}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {role === "admin" && (
                    <td style={{ padding: "11px 12px" }}>
                      <button className="btn btn-danger"
                        style={{ padding: "4px 12px", fontSize: 12 }}
                        onClick={() => deleteTransaction(t.id)}>
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}