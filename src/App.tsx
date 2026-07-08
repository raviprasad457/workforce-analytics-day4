import { useState } from "react";
import "./App.css";

import AnalyticsCard from "./components/Analytics/AnalyticsCard";
import ChartContainer from "./components/charts/ChartContainer";
import BarChart from "./components/charts/BarChart";
import LineChart from "./components/charts/LineChart";
import Piechart from "./components/charts/Piechart"; 
import DonutChart from "./components/charts/DonutChart";
import SkillAnalytics from "./components/Analytics/SkillAnalytics";

function App() {
  // Track which tab is currently selected
  const [activeTab, setActiveTab] = useState("Dashboard");

  // Style helper for the sidebar links
  const getNavLinkStyle = (tabName: string) => ({
    padding: "10px 15px",
    cursor: "pointer",
    backgroundColor: activeTab === tabName ? "#4f46e5" : "transparent",
    color: activeTab === tabName ? "#ffffff" : "#333",
    borderRadius: "8px",
    marginBottom: "5px",
    transition: "all 0.2s ease",
    fontWeight: activeTab === tabName ? "bold" : "normal",
    listStyleType: "none"
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Workforce OS</h2>

        <ul style={{ padding: 0, margin: 0 }}>
          <li style={getNavLinkStyle("Dashboard")} onClick={() => setActiveTab("Dashboard")}>
            Dashboard
          </li>
          <li style={getNavLinkStyle("Analytics")} onClick={() => setActiveTab("Analytics")}>
            Analytics
          </li>
          <li style={getNavLinkStyle("Team Directory")} onClick={() => setActiveTab("Team Directory")}>
            Team Directory
          </li>
          <li style={getNavLinkStyle("Settings")} onClick={() => setActiveTab("Settings")}>
            Settings
          </li>
        </ul>
      </aside>

      <main className="main">
        {/* VIEW 1: DASHBOARD */}
        {activeTab === "Dashboard" && (
          <>
            <h1>Dashboard</h1>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              Real-time metrics, filtered insights, and team trends.
            </p>

            <div className="cards">
              <AnalyticsCard title="Total Headcount" value="5" change="+4.2%" />
              <AnalyticsCard title="Active Count" value="5" change="+12.5%" />
              <AnalyticsCard title="New Hires (90 Days)" value="0" change="+3.1%" />
              <AnalyticsCard title="Attrition Rate" value="0%" change="0%" />
            </div>

            <div className="chart-grid">
              <ChartContainer title="Employees by Department">
                <BarChart />
              </ChartContainer>

              <ChartContainer title="Employee Summary">
                <Piechart /> 
              </ChartContainer>

              <ChartContainer title="Monthly Growth">
                <LineChart />
              </ChartContainer>

              <ChartContainer title="Employees by Role">
                <DonutChart />
              </ChartContainer>

              <ChartContainer title="Skill Analytics">
                <SkillAnalytics />
              </ChartContainer>
            </div>
          </>
        )}

        {/* VIEW 2: ANALYTICS */}
        {activeTab === "Analytics" && (
          <>
            <h1>Analytics Deep Dive</h1>
            <p style={{ color: "#666", marginBottom: "20px" }}>Comprehensive structural break-down of skills and historical data pipelines.</p>
            <div className="chart-grid" style={{ gridTemplateColumns: "1fr" }}>
              <ChartContainer title="Skill Analytics Matrix">
                <SkillAnalytics />
              </ChartContainer>
            </div>
          </>
        )}

        {/* VIEW 3: TEAM DIRECTORY */}
        {activeTab === "Team Directory" && (
          <>
            <h1>Team Directory</h1>
            <p style={{ color: "#666", marginBottom: "20px" }}>Manage and view profiles for your current active counts.</p>
            <div style={{ background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 3px 12px rgba(0,0,0,0.05)" }}>
              <p>👥 Directory interface content and employee grids display here.</p>
            </div>
          </>
        )}

        {/* VIEW 4: SETTINGS */}
        {activeTab === "Settings" && (
          <>
            <h1>Settings</h1>
            <p style={{ color: "#666", marginBottom: "20px" }}>Configure database configurations, strict layouts, and profile defaults.</p>
            <div style={{ background: "#fff", padding: "20px", borderRadius: "16px", boxShadow: "0 3px 12px rgba(0,0,0,0.05)" }}>
              <p>⚙️ System configuration fields display here.</p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;