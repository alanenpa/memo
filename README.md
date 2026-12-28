# Memo

Memo is a full-stack notes app. Sign up to create, edit, and delete notes, see your most recently updated notes first, and reopen an individual note from its URL while signed in.

The project is still in active development. UI improvements and deployment are next.

## Architecture

- The [React frontend](frontend/src/) uses Vite and React Router. Vite proxies `/api` requests to Express during local development.
- The [Express API](backend/app.js) issues JWTs on sign-up and sign-in, hashes passwords with bcrypt, and scopes memo reads, updates, and deletes to the authenticated user.
- [Prisma and PostgreSQL](backend/prisma/) handle persistence and schema migrations. [Docker Compose](docker-compose.yml) runs PostgreSQL 17 and the backend. The [backend image](backend/Dockerfile) runs Node.js as a non-root user.
- API hardening includes Zod validation for authentication and memo payloads, rate limiting on sign-up and sign-in, Helmet headers, and generic responses for unexpected errors in production.

## Run locally

You’ll need Node.js 24, npm, and Docker with Compose. Run commands from the repository root unless shown otherwise.

1. Install dependencies.

   ```sh
   npm ci
   npm ci --prefix backend
   npm ci --prefix frontend
   ```

2. Create `.env` in the repository root for Docker Compose.

   ```dotenv
   POSTGRES_USER=memo
   POSTGRES_PASSWORD=memo_dev_password
   POSTGRES_DB=memo
   ```

   Create `backend/.env` for Prisma and Express. Match the database credentials above and replace the example `JWT_SECRET` with the output of `openssl rand -hex 32`. Prisma connects from your host via `localhost`, and Compose sets the backend container’s `DATABASE_URL` to use the `db` service.

   ```dotenv
   DATABASE_URL=postgresql://memo:memo_dev_password@localhost:5432/memo
   JWT_SECRET=replace-with-a-random-local-secret
   ```

3. Start PostgreSQL and check that it’s ready. Rerun `pg_isready` if the database is still starting.

   ```sh
   docker compose up -d db
   docker compose exec db pg_isready -h 127.0.0.1 -U memo -d memo
   ```

   Generate the Prisma client for local development and tests, then apply the committed migrations.

   ```sh
   (cd backend && npx prisma generate && npx prisma migrate deploy)
   ```

4. Build and start the backend, then run the frontend dev server.

   ```sh
   docker compose up -d --build backend
   npm run dev --prefix frontend
   ```

   Open [localhost:5173](http://localhost:5173), sign up, and create a memo. The API listens on port `3000`.

## Tests and CI

[GitHub Actions](.github/workflows/ci.yml) runs on pull requests targeting `main`. It checks formatting and lint, runs the three test suites below, and builds the frontend and backend Docker image. Database-backed jobs use PostgreSQL 17 service containers. The browser job uploads a Playwright report if it fails.

| Command                 | What it exercises                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run test:frontend` | Vitest, Testing Library, and MSW test auth and memo interactions with mocked API responses.            |
| `npm run test:backend`  | Vitest and Supertest exercise the API against PostgreSQL, including authentication and memo ownership. |
| `npm run e2e`           | Playwright drives Chromium through sign-up, memo persistence, editing, deletion, and invalid sessions. |

To run the backend and browser suites, create a dedicated test database once while the Compose database is running. Both suites apply migrations automatically and require a database name ending in `_test`. The backend suite clears users and memos between tests.

```sh
docker compose exec db createdb -U memo memo_test
```

If you haven’t created `backend/.env.test` yet, copy the [test environment template](backend/.env.test.example).

```sh
cp backend/.env.test.example backend/.env.test
```

Replace `USER` and `PASSWORD` in the copied `DATABASE_URL` with your Compose credentials (`memo` and `memo_dev_password` in the setup above).

For `npm test`, which runs all three suites, stop the development backend and leave PostgreSQL running. Playwright starts its own API on port `3000` against the test database and starts Vite on port `5173` if needed.

```sh
docker compose stop backend
npx playwright install chromium
npm test
```

## API

Register or sign in with a JSON body containing `email` and `password`. Send the returned token as `Authorization: Bearer <token>` on memo requests. The create and update endpoints accept `title` and `body` strings, and at least one must contain text.

| Method | Path                 | Action                          |
| ------ | -------------------- | ------------------------------- |
| POST   | `/api/auth/register` | Create an account               |
| POST   | `/api/auth/login`    | Sign in                         |
| GET    | `/api/memos`         | List the signed-in user’s memos |
| POST   | `/api/memos`         | Create a memo                   |
| PUT    | `/api/memos/:id`     | Update a memo                   |
| DELETE | `/api/memos/:id`     | Delete a memo                   |
