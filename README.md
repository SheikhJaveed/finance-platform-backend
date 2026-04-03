# Finance Platform Backend

A backend API for managing users, financial records, and displaying dashboard summaries, built using Node.js, Express, and Prisma (with PostgreSQL).

## Features

- **Authentication**: JWT-based auth (Register, Login).
- **Authorization**: Role-Based Access Control (RBAC). Roles include `VIEWER`, `ANALYST`, `ADMIN`.
- **User Management**: Full CRUD on users (Admin only) and Profile retrieval.
- **Financial Records**: Create, Read, Update, Delete for financial entries with support for pagination and filtering. 
- **Dashboard Analytics**: Summations, category breakdowns, monthly trends, and recent records.
- **Validation**: Strict schema validation using Zod for all incoming requests.
- **Security**: Basic rate-limiting, CORS, and Helmet integration.
- **API Documentation**: Interactive Swagger UI.

## Project Screenshots

![Swagger Documentation](assets/image.png)
*Swagger UI showing all available API endpoints.*

![Authentication and Flow](assets/image1.png)
*JWT Authentication and flow demonstration.*

![Database Verification](assets/image2.png)
*PostgreSQL verification of data persistence and soft deletes.*

![Record Management](assets/image3.png)
*Financial record management and filtering in action.*

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL installed locally or a valid Postgres connection string

### Setup

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Configure Environment Variables**
   The project has an automated `.env` file created. Please update `.env` with your actual Postgres database connection string in `DATABASE_URL`.
   For example:
   \`\`\`
   DATABASE_URL="postgresql://user:password@localhost:5432/finance_db?schema=public"
   \`\`\`

3. **Initialize Database**
   Push the Prisma schema to your database to generate tables, and then run the included seed script to populate mock users and data.
   \`\`\`bash
   npx prisma db push
   node prisma/seed.js
   \`\`\`

4. **Start the Server**
   \`\`\`bash
   npm run dev
   \`\`\`

### Testing the API

- The server starts on port `3000` by default.
- You can access Swagger API documentation at: `http://localhost:3000/api-docs`

### Seeded Users

By default, the following user configurations are seeded with password `***123` (where `***` is the role):
- **Admin**: `admin@example.com` (pw: admin123)
- **Analyst**: `analyst@example.com` (pw: analyst123)
- **Viewer**: `viewer@example.com` (pw: viewer123)

## Technical Assumptions

1. "Trends" api is calculated using standard JS `Date` manipulations matching simple standard cases. In a heavy production system, we would offload trend generation or time-series groupings strictly to complex raw SQL aggregations or a specialized analytics datastore.
2. Deleted entities are "soft deleted" using a `deletedAt` timestamp instead of physically removing records to ensure auditing fidelity.
