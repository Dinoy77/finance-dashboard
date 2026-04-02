import { useApp } from "../context/AppContext";

export default function Navbar({ activePage, setActivePage }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  const pages = ["Dashboard", "Transactions", "Insights"];

  return (
    <nav style={{
      background: darkMode ? "#1a1a2e" : "#ffffff",
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      flexWrap: "wrap",
      gap: 10,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: "#6366f1" }}>₹</span>
        <span style={{ fontWeight: 700, fontSize: 18 }}>FinTrack</span>
      </div>

      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        {pages.map(page => (
          <button key={page} onClick={() => setActivePage(page)}
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontWeight: 500,
              fontSize: 13,
              background: activePage === page ? "#6366f1" : "transparent",
              color: activePage === page ? "white" : darkMode ? "#e2e8f0" : "#64748b",
              transition: "all 0.2s",
            }}>
            {page}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <select value={role} onChange={e => setRole(e.target.value)}
          style={{ fontSize: 12, padding: "5px 8px" }}>
          <option value="viewer">👁 Viewer</option>
          <option value="admin">🛠 Admin</option>
        </select>

        <button onClick={() => setDarkMode(!darkMode)}
          style={{
            background: darkMode ? "#6366f1" : "#f1f5f9",
            border: "none", borderRadius: 8,
            padding: "6px 12px", cursor: "pointer",
            fontSize: 15,
          }}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}