import { useEffect, useState } from "react";
import api from "../api";

export default function Audit() {
  const [logs, setLogs] = useState([]);
  const [recordId, setRecordId] = useState(localStorage.getItem("selectedRecordId"));

  
  useEffect(() => {
    const handleStorageChange = () => {
      const id = localStorage.getItem("selectedRecordId");
      setRecordId(id);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);
  

  useEffect(() => {
    if (!recordId) {
      setLogs([]); 
      return;
    }

    api.get(`/audit/${recordId}`)
      .then(res => setLogs(res.data))
      .catch(err => console.error(err));
  }, [recordId]);

  if (!recordId) return <div className="card">No record selected</div>;

  return (
    <>
      <h2>Audit Logs</h2>
      <div className="card">
        {logs.length === 0 ? (
          <p>No audit history</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Field</th>
                <th>Old Value</th>
                <th>New Value</th>
                <th>Changed By</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(log => (
                <tr key={log._id}>
                  <td>{log.field}</td>
                  <td>{log.oldValue}</td>
                  <td>{log.newValue}</td>
                  <td>{log.changedBy?.name}</td>
                  <td>{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}