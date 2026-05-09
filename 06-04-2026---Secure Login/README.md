## Secure Login (06-04-2026)

Goal: simple signup/login using:

- bcrypt (hash password)
- JWT (token after login)

Storage: in-memory users (no database) so it runs instantly.

### Run

```bash
npm install
npm run dev
```

### Endpoints

- `POST /api/auth/signup` body: `{ "email": "x", "password": "y" }`
- `POST /api/auth/login` body: `{ "email": "x", "password": "y" }` → returns `{ token }`
- `GET /api/auth/me` header: `Authorization: Bearer <token>`

### Optional

Set your own secret:

```bash
$env:JWT_SECRET="my-secret"
npm run dev
```

