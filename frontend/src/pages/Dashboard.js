import { useEffect, useState } from "react";
import api from "../api";
import DonutChart from "../components/DonutChart";

export default function Dashboard() {

  const [stats, setStats] = useState({});
  
  const jobId = localStorage.getItem("jobId");

  useEffect(() => {
    if (!jobId) return;
    api.get(`/dashboard/${jobId}`)
      .then(res => setStats(res.data));
  }, [jobId]);

  if (!jobId) {
    return <div className="card">Upload a file to see dashboard.</div>;
  }

  return (
    <>
      <h2>Dashboard</h2>

      <div className="dashboard-grid">
        <div className="dashboard-card"><h4>Total</h4><p>{stats.total}</p></div>
        <div className="dashboard-card"><h4>Matched</h4><p>{stats.matched}</p></div>
        <div className="dashboard-card"><h4>Partial</h4><p>{stats.partial}</p></div>
        <div className="dashboard-card"><h4>Duplicate</h4><p>{stats.duplicate}</p></div>
        <div className="dashboard-card"><h4>Unmatched</h4><p>{stats.unmatched}</p></div>
        <div className="dashboard-card"><h4>Accuracy</h4><p>{stats.accuracy}%</p></div>
      </div>

      

      <div className="card">
        <h3>Reconciliation Summary</h3>
        <DonutChart stats={stats} />
      </div>
    </>
  );
}
