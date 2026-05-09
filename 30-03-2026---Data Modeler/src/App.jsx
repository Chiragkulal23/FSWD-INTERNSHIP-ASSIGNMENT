import { useEffect, useState } from "react";

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/schema")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({ message: "Failed to load /api/schema" }));
  }, []);

  return (
    <div className="container">
      <h1>Data Modeler</h1>
      <p className="muted">Simple MongoDB (Mongoose) blog schema.</p>

      <div className="card">
        <h2>Schema info</h2>
        <pre className="pre">{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  );
}

