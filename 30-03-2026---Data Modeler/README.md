## Data Modeler (30-03-2026)

Goal: create a simple MongoDB blog schema using Mongoose.

This project shows:

- A `BlogPost` Mongoose model (`backend/models/BlogPost.js`)
- A small API endpoint (`GET /api/schema`) that explains the fields

### Run

```bash
npm install
npm run dev
```

### Optional: connect MongoDB

Set `MONGODB_URI` in your terminal before running:

```bash
# PowerShell example
$env:MONGODB_URI="mongodb://127.0.0.1:27017/data_modeler"
npm run dev
```

