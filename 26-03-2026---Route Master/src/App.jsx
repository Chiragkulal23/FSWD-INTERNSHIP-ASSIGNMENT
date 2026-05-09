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
      <h1>Route Master</h1>
      <p className="muted">
        Simple Express routes for <b>books</b> and <b>authors</b> (in-memory).
      </p>

      <div className="grid">
        <div className="card">
          <h2>Books</h2>
          <div className="row">
            <button onClick={() => run("GET /books", () => api("/books"))}>
              GET all
            </button>
            <button
              onClick={() =>
                run("POST /books", () =>
                  api("/books", {
                    method: "POST",
                    body: JSON.stringify({ title: "New Book", year: 2026 }),
                  })
                )
              }
            >
              POST
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Authors</h2>
          <div className="row">
            <button onClick={() => run("GET /authors", () => api("/authors"))}>
              GET all
            </button>
            <button
              onClick={() =>
                run("POST /authors", () =>
                  api("/authors", {
                    method: "POST",
                    body: JSON.stringify({ name: "New Author" }),
                  })
                )
              }
            >
              POST
            </button>
          </div>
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

