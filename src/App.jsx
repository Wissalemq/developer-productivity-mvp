import { useState } from "react";
import "./App.css";

import developers from "./data/developers.json";
import jiraIssues from "./data/jiraIssues.json";
import pullRequests from "./data/pullRequests.json";
import deployments from "./data/deployments.json";
import bugs from "./data/bugs.json";

import { calculateMetrics } from "./utils/metrics";

function App() {
  const [selectedDev, setSelectedDev] = useState("D1");
  const [selectedMonth, setSelectedMonth] = useState("Jan");

  const developer = developers.find(
    (dev) => dev.developer_id === selectedDev
  );

  const metrics = calculateMetrics(
    selectedDev,
    selectedMonth,
    jiraIssues,
    pullRequests,
    deployments,
    bugs
  );

  const getStatus = () => {
    if (metrics.bugRate > 0.3) return "Needs Attention";
    if (metrics.cycleTime > 5) return "Bottleneck Risk";
    return "Healthy";
  };

  const getInsight = () => {
    if (metrics.bugRate > 0.3) {
      return "Bug rate is high. This may mean more testing is needed before deployment.";
    }

    if (metrics.cycleTime > 5) {
      return "Cycle time is slightly high. This may mean tasks are taking too long after development starts.";
    }

    if (metrics.deploymentFrequency < 2) {
      return "Deployment frequency is low. The developer may be waiting too long before shipping changes.";
    }

    return "Overall productivity looks healthy. The developer is shipping regularly with manageable quality risk.";
  };

  const getNextSteps = () => {
    if (metrics.bugRate > 0.3) {
      return [
        "Add more testing before production deployment.",
        "Review recent bug root causes with the team."
      ];
    }

    if (metrics.cycleTime > 5) {
      return [
        "Break large issues into smaller tasks.",
        "Ask for earlier code review to avoid delays."
      ];
    }

    return [
      "Continue current workflow.",
      "Monitor quality and delivery trends next month."
    ];
  };
  
  const getTrend = () => {
  if (metrics.bugRate > 0.3 && metrics.cycleTime > 5) {
    return "Quality and speed are both under pressure. Likely overload or lack of testing.";
  }

  if (metrics.bugRate > 0.3) {
    return "Quality issue detected. Focus on testing and validation.";
  }

  if (metrics.cycleTime > 5) {
    return "Delivery is slowing down. Tasks may be too large or blocked.";
  }

  return "Stable performance across delivery and quality.";
};

  return (
    <div className="app">
      <h1>Developer Productivity Insights MVP</h1>
      <p className="subtitle">
        Helping developers move from raw metrics to better understanding and action.
      </p>

      <div className="filters">
        <div>
          <label>Developer</label>
          <select
            value={selectedDev}
            onChange={(e) => setSelectedDev(e.target.value)}
          >
            {developers.map((dev) => (
              <option key={dev.developer_id} value={dev.developer_id}>
                {dev.developer_name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Month</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="Jan">January</option>
          </select>
        </div>
      </div>

      <section className="profile-card">
        <h2>{developer.developer_name}</h2>
        <p>{developer.level} Developer • {developer.team_name} Team</p>
        <p>Manager: {developer.manager_name}</p>

        <span className={`status ${getStatus().replace(" ", "-").toLowerCase()}`}>
          {getStatus()}
        </span>
      </section>

      <section className="metrics-grid">
  <div className="metric-card">
    <h3>Lead Time</h3>
    <p>{metrics.leadTime.toFixed(1)} days</p>
    <span className="metric-insight">
      {metrics.leadTime > 5 ? "Slow delivery" : "Acceptable"}
    </span>
  </div>

  <div className="metric-card">
    <h3>Cycle Time</h3>
    <p>{metrics.cycleTime.toFixed(1)} days</p>
    <span className="metric-insight">
      {metrics.cycleTime > 5 ? "Bottleneck risk" : "Healthy"}
    </span>
  </div>

  <div className="metric-card">
    <h3>Bug Rate</h3>
    <p>{(metrics.bugRate * 100).toFixed(0)}%</p>
    <span className="metric-insight">
      {metrics.bugRate > 0.3 ? "High risk" : "Healthy"}
    </span>
  </div>

  <div className="metric-card">
    <h3>Deployment Frequency</h3>
    <p>{metrics.deploymentFrequency}</p>
    <span className="metric-insight">
      {metrics.deploymentFrequency < 2 ? "Low shipping" : "Good rhythm"}
    </span>
  </div>

  <div className="metric-card">
    <h3>PR Throughput</h3>
    <p>{metrics.prThroughput}</p>
    <span className="metric-insight">
      {metrics.prThroughput < 2 ? "Low activity" : "Active"}
    </span>
  </div>
</section>

      <section className="insight-box">
        <h2>What this means</h2>
        <p>{getInsight()}</p>
      </section>

      <section className="insight-box">
  <h2>Overall trend</h2>
  <p>{getTrend()}</p>
</section>

      <section className="next-steps">
        <h2>Recommended next steps</h2>
        <ul>
          {getNextSteps().map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;