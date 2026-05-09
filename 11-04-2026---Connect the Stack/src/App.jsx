import { useEffect, useState } from "react";

async function api(path, options) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    const r = await api("/products");
    if (r.ok) setItems(r.data);
    else setMessage(r.data?.message || "Failed to load products");
  }

  useEffect(() => {
    load();
  }, []);

  async function addProduct(e) {
    e.preventDefault();
    setMessage("");

    const r = await api("/products", {
      method: "POST",
      body: JSON.stringify({ name, price: Number(price) }),
    });

    if (!r.ok) {
      setMessage(r.data?.message || "Failed to add");
      return;
    }

    setName("");
    setPrice("");
    await load();
  }

  return (
    <div className="container">
      <h1>Connect the Stack</h1>
      <p className="muted">
        React frontend connected to backend APIs (simple product list).
      </p>

      <div className="card">
        <h2>Add product</h2>
        <form onSubmit={addProduct} className="row">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            type="number"
          />
          <button type="submit">Add</button>
          <button type="button" onClick={load}>
            Refresh
          </button>
        </form>
        {message ? <p className="small">{message}</p> : null}
      </div>

      <div className="card">
        <h2>Products</h2>
        {items.length === 0 ? (
          <p className="small">No products yet. Add one above.</p>
        ) : (
          <ul>
            {items.map((p) => (
              <li key={p.id}>
                <b>{p.name}</b> — ₹{p.price}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

