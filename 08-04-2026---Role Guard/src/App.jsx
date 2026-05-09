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
      <h1>Role Guard</h1>
      <p className="muted">Basic admin/user role protection using JWT.</p>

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
              run("POST /auth/signup", () =>
                api("/auth/signup", {
                  method: "POST",
                  body: JSON.stringify({ email, password }),
                })
              )
            }
          >
            Signup (user)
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
              run("GET /user/hello", () =>
                api("/user/hello", {
                  headers: { Authorization: `Bearer ${token}` },
                })
              )
            }
          >
            User route
          </button>

          <button
            onClick={() =>
              run("GET /admin/secret", () =>
                api("/admin/secret", {
                  headers: { Authorization: `Bearer ${token}` },
                })
              )
            }
          >
            Admin route
          </button>
        </div>

        <p className="small">
          Admin test account: <code>admin@example.com</code> /{" "}
          <code>admin123</code>
        </p>
        <p className="small">
          Current token: <code>{token ? token.slice(0, 25) + "..." : "(none)"}</code>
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

