# Backend (Express)
### Scripts
- `npm run dev` – start dev server with nodemon
- `npm start` – start production server

### Endpoints
- `GET /api/health`
- `GET /api/tasks?status=open|done&q=term`
- `POST /api/tasks` `{ title, notes? }`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id` `{ title?, notes?, status? }`
- `DELETE /api/tasks/:id`
