# Architecture and Data Model

## Request flow
1. React page calls the Axios API client.
2. Axios adds the JWT from browser local storage when present.
3. Express route applies authentication middleware to private resources.
4. Controller validates input and queries Mongoose.
5. Mongoose reads/writes MongoDB; controller returns JSON.
6. React updates the view and presents loading, empty, success or error feedback.

## Collections
### users
- `_id`: MongoDB ObjectId
- `name`: string, required, max 60
- `email`: string, unique, lowercase
- `password`: bcrypt hash, excluded from normal queries
- timestamps

### tasks
- `_id`: MongoDB ObjectId
- `user`: required ObjectId reference to users; indexed
- `title`: required string, max 120
- `description`: string, max 2000
- `priority`: Low | Medium | High
- `status`: Todo | In Progress | Completed
- `category`: string, max 40
- `dueDate`: date or null
- `steps`: array of strings
- timestamps

Relationship: one user can own many tasks. Every task query includes the current user's ID.

## Security decisions
- bcrypt password hashing with 12 salt rounds.
- JWT verification on protected routes.
- User ownership checks for task reads, edits and deletes.
- express-validator and Mongoose schema validation.
- Helmet security headers, CORS origin restriction, JSON body size limit and API rate limit.
- Secrets are read from environment variables and excluded from Git.

## AI decision
The mock assistant is isolated in `backend/src/services/mockAiService.js`. This keeps the route contract stable and makes it easy to replace the mock with a real provider. The current implementation is deterministic and must not be described as a real LLM integration.
