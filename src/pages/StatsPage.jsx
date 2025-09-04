import { useEffect, useState } from "react";

export default function StatsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("app_logs")) || [];
    setLogs(saved);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Application Logs</h2>
      {logs.length === 0 ? (
        <p>No logs yet.</p>
      ) : (
        <ul>
          {logs.map((log, i) => (
            <li key={i}>
              <strong>{log.level}</strong> - {log.message} (
              {new Date(log.timestamp).toLocaleString()})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
