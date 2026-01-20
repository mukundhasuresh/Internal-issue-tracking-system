import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminDashboard() {
  const [issues, setIssues] = useState([]);

  const loadIssues = async () => {
    const res = await api.get("/issues");
    setIssues(res.data);
  };

  const updateStatus = async (id, status) => {
    await api.patch(`/issues/${id}/status`, { status });
    loadIssues();
  };

  useEffect(() => { loadIssues(); }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      {issues.map(i => (
        <div className="card" key={i._id}>
          <b>{i.title}</b>
          <p>By: {i.createdBy?.email}</p>
          <p>Status: {i.status}</p>

          {i.status === "OPEN" && (
            <button onClick={() => updateStatus(i._id, "IN_PROGRESS")}>
              Move to In Progress
            </button>
          )}

          {i.status === "IN_PROGRESS" && (
            <button onClick={() => updateStatus(i._id, "RESOLVED")}>
              Resolve
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
