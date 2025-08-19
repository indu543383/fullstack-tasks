# Fullstack Tasks App (Express + JSON DB + React/Vite)

A complete, production-ready starter demonstrating a simple Tasks CRUD app:

- **Backend:** Node.js + Express. File-backed JSON "database" (no external DB required).
- **Frontend:** React + Vite + fetch API hooks.
- **Features:** Create, read, update, delete tasks; filter by status; basic form validation; modular code.

## Quick Start

### 1) Backend
```bash
cd server
npm install
npm run dev    # runs on http://localhost:4000 (nodemon)
```
ENV (optional) in `server/.env`:
```
PORT=4000
CORS_ORIGIN=http://localhost:5173
```
> Data is persisted to `server/db.json` (checked into repo).

### 2) Frontend
```bash
cd client
npm install
npm run dev    # runs on http://localhost:5173
```

### 3) Try it
Open http://localhost:5173 and add tasks. Backend API lives at `http://localhost:4000/api/tasks`.

## Project Structure
```
fullstack-tasks/
├─ server/         # Node/Express backend
│  ├─ controllers/ # Route handlers
│  ├─ routes/      # Express routers
│  ├─ utils/       # Helpers
│  ├─ db.json      # File-based "database"
│  └─ ...
└─ client/         # React + Vite frontend
   └─ src/         # Components & API
```
# Author

Indraja K H
