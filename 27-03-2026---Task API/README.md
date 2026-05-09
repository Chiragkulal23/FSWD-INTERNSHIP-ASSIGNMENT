## Task API (27-03-2026)

Beginner CRUD API project:

- Frontend: React + Vite (buttons to test API)
- Backend: Express CRUD for tasks
- Storage: in-memory array (no database)

### Run

```bash
npm install
npm run dev
```

### Endpoints

- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks` body: `{ "title": "X", "done": false }`
- `PUT /api/tasks/:id` body: `{ "title": "X", "done": true }`
- `DELETE /api/tasks/:id`

