# Deeptimaan Node API

Standalone Node.js API for contact inquiries, consultation bookings, career applications, MySQL/MariaDB storage, and SMTP email delivery.

## Database ORM

The project uses **Prisma ORM** with the MySQL provider. All three form tables are modeled in `prisma/schema.prisma`, and application writes use Prisma typed operations rather than raw SQL.

Relevant commands:

```bash
npm install
npm run prisma:generate
npx prisma db push
npm run prisma:migrate
npm run prisma:studio
```

Use `prisma db push` for an initial local schema setup or `prisma migrate deploy` for versioned GoDaddy/production migrations.

## Architecture

Each request follows this responsibility boundary:

```text
HTTP route -> controller -> service -> DAO/Prisma -> database
                         \-> mail service -> SMTP
```

- **Routes** register public URLs and middleware.
- **Controllers** handle HTTP status and response shaping.
- **Services** implement validation and business workflows.
- **DAOs** isolate Prisma database operations.
- **Mail service** isolates failure-safe SMTP delivery.

## Files created

| File | Reason |
|---|---|
| `package.json` | Defines Node 20+, start/dev/test scripts, and pinned runtime dependencies. |
| `.env.example` | Documents database, SMTP, CORS, host, port, and upload settings without containing real secrets. |
| `.gitignore` | Prevents `.env`, dependencies, logs, coverage, and uploaded resumes from entering source control. |
| `src/server.js` | Process entry point; prepares upload storage and starts the HTTP server with graceful shutdown. |
| `src/app.js` | Express app; security middleware, CORS, rate limiting, health routes, form routes, uploads, and error handling. |
| `src/routes/` | HTTP route registrations and public URL compatibility mappings. |
| `src/controllers/` | HTTP request/response adapters for route modules. |
| `src/services/` | Business workflows for contacts, consultations, and career applications. |
| `src/dao/` | Prisma data-access repositories that isolate database operations. |
| `src/mail/` | Failure-safe application mail orchestration. |
| `src/middleware/` | Rate limiting, multipart upload, and centralized error handling. |
| `src/config.js` | Loads and validates environment settings used across the application. |
| `src/db.js` | Creates the Prisma/MariaDB client and readiness query. |
| `prisma/schema.prisma` | Defines Prisma models for all database tables. |
| `prisma.config.ts` | Provides Prisma CLI connection configuration. |
| `src/mailer.js` | Isolated Nodemailer SMTP transport for all outbound email. |
| `src/validation.js` | Zod schemas that validate existing Angular payload shapes before database or file operations. |
| `src/emailTemplates.js` | Escaped HTML email templates for admin and customer notifications. |
| `test/validation.test.js` | Contract and health tests that do not require database or SMTP credentials. |
| `sql/migration.sql` | Creates or preserves the three MariaDB/MySQL tables used by the existing PHP flows. |
| `Dockerfile` | Builds a production container using Node 20 and a non-root runtime user. |

Each JavaScript file contains a top-level comment explaining its responsibility and focused comments for middleware, routes, or operational behavior.

## Run locally

```bash
cd node-api
cp .env.example .env
npm install
npm run dev
```

The API starts on `http://localhost:3000` by default.

```bash
curl http://localhost:3000/health
curl http://localhost:3000/ready
```

## Configuration

Copy `.env.example` to `.env`. Keep database and SMTP credentials only in environment variables or the GoDaddy hosting secret configuration. Never commit `.env`.

Required database values:

- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`

Required SMTP values:

- `SMTP_HOST`
- `SMTP_USER`
- `SMTP_PASSWORD`

Set `CORS_ORIGINS` to the Angular domain(s). Comma-separate multiple origins.

## Database

Run `sql/migration.sql` once in the existing GoDaddy MySQL/MariaDB database.

The API uses a connection pool and parameterized statements. It does not execute dynamic SQL.

## Endpoints

| Purpose | Modern route | PHP-compatible route |
|---|---|---|
| Contact | `POST /api/contact` | `POST /backend/api/save-contact.php` |
| Consultation | `POST /api/consultations` | `POST /backend/api/book-consultation.php` |
| Career | `POST /api/careers` | `POST /backend/api/career.php` |
| Health | `GET /health` | - |
| Readiness | `GET /ready` | - |

The compatibility routes preserve the existing Angular request shapes and response fields, so the Angular app can switch one endpoint at a time.

## Angular cutover

During cutover, replace the three URLs in `src/app/components/common/constants/app-constants.const.ts` with the deployed Node API URL. For example:

```text
https://api.deeptimaan.com/api/contact
https://api.deeptimaan.com/api/consultations
https://api.deeptimaan.com/api/careers
```

Keep the PHP endpoints active until successful production verification, then decommission them.

## GoDaddy deployment

For a Node-enabled GoDaddy environment:

1. Upload this `node-api` directory as a separate application.
2. Configure Node 20 or newer.
3. Set all environment variables from `.env.example`.
4. Set the start command to `npm start`.
5. Run `sql/migration.sql` against the GoDaddy MariaDB database.
6. Map the application to `api.deeptimaan.com` or a dedicated API subdomain.
7. Configure TLS and restrict CORS to the Angular domains.
8. Mount or persist `UPLOAD_DIR` if career resumes must survive restarts.

For container hosting, build with `docker build -t dis-node-api .` and run it with production environment variables.
