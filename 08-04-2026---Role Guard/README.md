## Role Guard (08-04-2026)

Goal: basic role-based route protection:

- Users can signup/login
- JWT contains `{ id, email, role }`
- Admin-only route checks `role === "admin"`

Storage: in-memory (no DB).

### Run

```bash
npm install
npm run dev
```

### Endpoints

- `POST /api/auth/signup` → creates a `user`
- `POST /api/auth/login` → returns `{ token }`
- `GET /api/user/hello` (JWT required)
- `GET /api/admin/secret` (JWT + admin role required)

### Admin test account

- Email: `admin@example.com`
- Password: `admin123`

