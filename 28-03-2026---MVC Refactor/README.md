## MVC Refactor (28-03-2026)

Goal: same CRUD as "Task API", but organized using a very simple MVC structure.

Backend folders:

- `backend/routes/` → URL paths
- `backend/controllers/` → request/response logic
- `backend/models/` → data access (here it's just an in-memory array)

### Run

```bash
npm install
npm run dev
```

### Endpoints

- `GET /api/tasks`
- `POST /api/tasks` body: `{ "title": "X", "done": false }`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

