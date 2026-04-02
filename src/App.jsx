import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import { useApp } from "./context/AppContext";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main style={{ padding: "28px 32px", maxWidth: 1200, margin: "0 auto" }}>
        {activePage === "Dashboard"    && <Dashboard />}
        {activePage === "Transactions" && <Transactions />}
        {activePage === "Insights"     && <Insights />}
      </main>
    </div>
  );
}