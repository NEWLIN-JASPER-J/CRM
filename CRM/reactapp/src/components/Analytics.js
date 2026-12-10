import React, { useEffect, useState } from "react";
import { apiGet } from "../utils/api";
import "./Analytics.css"; 

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    apiGet("/api/analytics/kpis")
      .then((res) => setData(res))
      .catch((err) => {
        console.error(err);

        setData({
          totalCustomers: 42,
          interactionCount: 135,
          customersPerMonth: {
            Jan: 5,
            Feb: 12,
            Mar: 25,
          },
          interactionsByType: {
            Call: 50,
            Email: 60,
            Meeting: 25,
          },
        });
      });
  }, []);

  if (!data) return <p className="loading">Loading analytics...</p>;

  return (
    <div className="analytics-container">
      <h2 className="dashboard-title">📊 Analytics Dashboard</h2>
      <div className="kpi-section">
        <div className="kpi-card">
          <h3>Total Customers</h3>
          <p>{data.totalCustomers}</p>
        </div>
        <div className="kpi-card">
          <h3>Total Interactions</h3>
          <p>{data.interactionCount}</p>
        </div>
      </div>

      <div className="data-section">
        <h3>Customers Per Month</h3>
        <ul className="data-list">
          {Object.entries(data.customersPerMonth).map(([month, count]) => (
            <li key={month}>
              <span>{month}</span> <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="data-section">
        <h3>Interactions By Type</h3>
        <ul className="data-list">
          {Object.entries(data.interactionsByType).map(([type, count]) => (
            <li key={type}>
              <span>{type}</span> <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


