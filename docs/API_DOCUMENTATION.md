# REST API Documentation

Base URL: `http://localhost:5000/api`

Protected endpoints require `Authorization: Bearer <JWT>`.

## Health
- `GET /health` — API status.

## Authentication
### `POST /auth/register`
```json
{ "name": "Asha", "email": "asha@example.com", "password": "example-password" }
```
Returns `{ "token": "...", "user": { "id": "...", "name": "Asha", "email": "..." } }`.

### `POST /auth/login`
```json
{ "email": "asha@example.com", "password": "example-password" }
```
Returns the same token/user shape.

### `GET /auth/me`
Returns the authenticated user. Requires JWT.

## Tasks (all require JWT)
### `GET /tasks`
Optional query parameters: `search`, `status` (`Todo`, `In Progress`, `Completed`), `priority` (`Low`, `Medium`, `High`), `category`, `sort` (`createdAt`, `dueDate`, `priority`, `title`, `updatedAt`), `order` (`asc`, `desc`).

### `POST /tasks`
```json
{
  "title": "Prepare project demo",
  "description": "Review main user flows",
  "priority": "High",
  "status": "Todo",
  "category": "Work",
  "dueDate": "2026-12-20T00:00:00.000Z",
  "steps": ["Review login", "Test task creation"]
}
```
Required: `title`. Other fields are optional and have schema defaults.

### `PATCH /tasks/:id`
Send only the fields to change. Supported fields: `title`, `description`, `priority`, `status`, `category`, `dueDate`, `steps`.

### `DELETE /tasks/:id`
Deletes only a task owned by the authenticated user.

### `GET /tasks/stats`
Returns `total`, `completed`, `inProgress`, `todo`, `overdue`, `highPriority`, and `completionRate`.

## AI assistant (requires JWT)
### `POST /ai/description`
```json
{ "title": "Prepare project demo", "category": "Work" }
```
Returns `{ "description": "...", "provider": "mock" }`.

### `POST /ai/breakdown`
```json
{ "title": "Prepare project demo" }
```
Returns `{ "steps": ["..."], "provider": "mock" }`.

## Error response
```json
{ "message": "Human-readable error message" }
```
Common status codes: `400` validation error, `401` missing/invalid token, `404` route/task not found, `409` duplicate email, `500` unexpected server error.
