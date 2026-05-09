import { useState } from "react";

async function api(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

export default function App() {
  const [output, setOutput] = useState(null);

  async function run(title, fn) {
    setOutput({ title, loading: true });
    const result = await fn();
    setOutput({ title, loading: false, result });
  }

  return (
    <div className="container">
      <h1>CRUD Lab</h1>
      <p className="muted">Basic Mongoose CRUD operations (Notes collection).</p>

      <div className="card">
        <div className="row">
          <button onClick={() => run("GET /notes", () => api("/notes"))}>
            GET all
          </button>
          <button
            onClick={() =>
              run("POST /notes", () =>
                api("/notes", {
                  method: "POST",
                  body: JSON.stringify({ text: "Hello from CRUD Lab" }),
                })
              )
            }
          >
            POST
          </button>
        </div>
        <p className="small">
          Tip: set <code>MONGODB_URI</code> to use the database.
        </p>
      </div>

      <div className="card">
        <h2>Output</h2>
        <pre className="pre">
          {output?.loading
            ? "Loading..."
            : JSON.stringify(output?.result ?? null, null, 2)}
        </pre>
      </div>
    </div>
  );
}

