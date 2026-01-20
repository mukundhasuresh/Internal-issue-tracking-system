import { useEffect, useState } from "react";
import api from "../api/axios";

export default function EmployeeDashboard() {
  const [issues, setIssues] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadIssues = async () => {
    const res = await api.get("/issues/my");
    setIssues(res.data);
  };

  const createIssue = async () => {
    await api.post("/issues", { title, description });
    setTitle(""); setDescription("");
    loadIssues();
  };

  useEffect(() => { loadIssues(); }, []);

  return (
    <div className="container">
      <h2>Employee Dashboard</h2>

      <input placeholder="Issue title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={createIssue}>Raise Issue</button>

      {issues.map(i => (
        <div className="card" key={i._id}>
          <b>{i.title}</b>
          <p>Status: {i.status}</p>
        </div>
      ))}
    </div>
  );
}
