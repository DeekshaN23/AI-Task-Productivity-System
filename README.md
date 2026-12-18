# TaskFlow — AI-Powered Task & Productivity Management System

A responsive full-stack task manager built for the SyncSaS Technologies practical assignment. It includes account registration/login, private task management, task statistics, search/filter/sort, and a documented mock AI assistant that creates task descriptions and actionable steps without requiring an external API key.

> **Implementation note:** This repository is a starter implementation. Run it locally, test every flow, understand the code, make your own changes, and commit your own work before submission. Do not claim deployment or testing you have not completed.

## Technology
- Frontend: React 18, Vite, JavaScript, CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT and bcryptjs
- Validation/security: express-validator, Helmet, CORS, express-rate-limit
- API reference: `docs/API_DOCUMENTATION.md`
- AI feature: deterministic mock service in `backend/src/services/mockAiService.js`

## Features
- Register and log in with hashed passwords and JWT authentication.
- Create, read, update and delete personal tasks.
- Set priority, status, category and due date.
- Search by title/description; filter by status and priority; sort by creation date, due date, title or priority.
- Dashboard totals, completion percentage, overdue count and high-priority count.
- Mock AI description generation and task breakdown into five actionable steps.
- User-specific data isolation on every task endpoint.
- Responsive layout, loading, empty, success and error states.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set a strong `JWT_SECRET` (at least 32 random characters) and your MongoDB URI.

```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env` (default API URL is already configured), then:
```bash
npm run dev
```
Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

### 3. Verify the main flow
1. Register a new account.
2. Create a task with a title, category, priority, status and due date.
3. Edit the task and change its status; observe dashboard statistics.
4. Search, filter and sort the task list.
5. Use the Productivity Assistant to generate a description and a step breakdown.
6. Delete a task and sign out. Register a second account and verify that the first account's tasks are not visible.

## Environment variables

### Backend (`backend/.env`)
| Variable | Purpose | Example |
|---|---|---|
| `PORT` | API port | `5000` |
| `MONGODB_URI` | MongoDB connection | `mongodb://127.0.0.1:27017/task_productivity` |
| `JWT_SECRET` | Secret used to sign tokens | Use a unique random value; never commit it |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |
| `CLIENT_URL` | Allowed frontend origin | `http://localhost:5173` |

### Frontend (`frontend/.env`)
| Variable | Purpose | Example |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

Never commit `.env` files or real credentials. The `.env.example` files contain placeholders only.

## Architecture and technical decisions
- React owns presentation and client-side authentication state. Axios attaches the JWT to protected API requests.
- Express routes map HTTP endpoints to controllers. Controllers coordinate Mongoose models and the mock AI service.
- Mongoose stores users and tasks. Each task has a required `user` ObjectId reference. Task queries always include the authenticated user's ID, preventing cross-account reads/updates/deletes.
- Passwords are hashed with bcrypt before storage. JWT middleware verifies tokens before protected routes execute.
- Validation is performed at the API boundary; a centralized error handler returns consistent JSON errors.
- The AI service is deliberately a clearly labelled deterministic mock. It is useful for demonstrating the integration contract and UI states; it is not a real generative model. A real provider can later replace the service while keeping the same API endpoints.
- MongoDB was selected to keep task documents flexible; the user-to-task relationship is represented by an ObjectId reference.

## AI tools / external services
- AI feature: local mock service; no third-party AI provider is called and no AI API key is required.
- Database: MongoDB local or MongoDB Atlas, configured by the developer.
- Fonts: Google Fonts stylesheet (optional; system fallbacks are available).
- Development assistance: disclose any AI tools actually used while developing, in accordance with the application form's instructions.

## Documentation
- API endpoints and example payloads: [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md)
- Architecture and data model: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- Screenshots: add your own real application screenshots to `screenshots/` after running the app.

## GitHub organization reference
SyncSaS Technologies' GitHub profile: https://github.com/syncsas

## Submission checklist
- [ ] Run backend and frontend locally and verify all flows.
- [ ] Replace any placeholder values and review all code yourself.
- [ ] Add genuine screenshots or a short screen recording to `screenshots/`.
- [ ] Add your GitHub repository URL and live demo URL (if deployed) to the application form.
- [ ] Make meaningful commits as you implement and test features.
- [ ] Explain the mock AI trade-off honestly and confirm independent implementation only if accurate.
