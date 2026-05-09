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
      <h1>Task API</h1>
      <p className="muted">Basic CRUD APIs for tasks (in-memory).</p>

      <div className="card">
        <div className="row">
          <button onClick={() => run("GET /tasks", () => api("/tasks"))}>
            GET all
          </button>
          <button
            onClick={() =>
              run("POST /tasks", () =>
                api("/tasks", {
                  method: "POST",
                  body: JSON.stringify({ title: "Learn React", done: false }),
                })
              )
            }
          >
            POST
          </button>
          <button
            onClick={() =>
              run("PUT /tasks/1", () =>
                api("/tasks/1", {
                  method: "PUT",
                  body: JSON.stringify({ done: true }),
                })
              )
            }
          >
            PUT id=1
          </button>
          <button
            onClick={() =>
              run("DELETE /tasks/1", () => api("/tasks/1", { method: "DELETE" }))
            }
          >
            DELETE id=1
          </button>
        </div>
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

