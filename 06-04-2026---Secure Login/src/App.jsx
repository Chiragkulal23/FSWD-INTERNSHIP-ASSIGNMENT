import { useState } from "react";

async function api(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

export default function App() {
  const [email, setEmail] = useState("user@example.com");
  const [password, setPassword] = useState("123456");
  const [token, setToken] = useState("");
  const [output, setOutput] = useState(null);

  async function run(title, fn) {
    setOutput({ title, loading: true });
    const result = await fn();
    setOutput({ title, loading: false, result });
  }

  return (
    <div className="container">
      <h1>Secure Login</h1>
      <p className="muted">Simple signup/login using bcrypt + JWT (in-memory).</p>

      <div className="card">
        <div className="row">
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Password
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </label>
        </div>

        <div className="row">
          <button
            onClick={() =>
              run("POST /auth/signup", async () => {
                const r = await api("/auth/signup", {
                  method: "POST",
                  body: JSON.stringify({ email, password }),
                });
                return r;
              })
            }
          >
            Signup
          </button>

          <button
            onClick={() =>
              run("POST /auth/login", async () => {
                const r = await api("/auth/login", {
                  method: "POST",
                  body: JSON.stringify({ email, password }),
                });
                if (r.ok && r.data?.token) setToken(r.data.token);
                return r;
              })
            }
          >
            Login
          </button>

          <button
            onClick={() =>
              run("GET /auth/me", () =>
                api("/auth/me", {
                  headers: { Authorization: `Bearer ${token}` },
                })
              )
            }
          >
            My profile (JWT)
          </button>
        </div>

        <p className="small">
          Current token (saved in state):{" "}
          <code>{token ? token.slice(0, 25) + "..." : "(none)"}</code>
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

