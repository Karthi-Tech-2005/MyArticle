# MERN Todo Application

A full-stack Todo app built with MongoDB, Express, React (Vite), and Node.js.

## Features
- Create, list, edit, complete, and delete tasks
- Filter tasks by All / Active / Completed
- Search tasks
- Priority and due date fields
- Responsive UI
- REST API with validation and centralized error handling
- MongoDB persistence through Mongoose

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas connection string

## 1. Backend setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGODB_URI` in `server/.env`. The API runs at `http://localhost:5000`.

## 2. Frontend setup
Open another terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/todos` | List todos; supports `?status=active|completed` and `?search=term` |
| POST | `/api/todos` | Create a todo |
| GET | `/api/todos/:id` | Get one todo |
| PATCH | `/api/todos/:id` | Update title, description, priority, dueDate, completed |
| DELETE | `/api/todos/:id` | Delete a todo |
| GET | `/api/health` | Health check |

Example create body:
```json
{
  "title": "Learn Express",
  "description": "Build my first REST API",
  "priority": "high",
  "dueDate": "2026-12-20"
}
```

## Project structure
```text
mern-todo-app/
  client/
    src/
      components/
      App.jsx
      api.js
      main.jsx
      styles.css
  server/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      app.js
      server.js
```

## Notes
- This starter intentionally does not include user accounts. Add authentication before using it for multiple users.
- Never commit `.env` files or secrets.
