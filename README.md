# Visa Slot Alert Tracker

Internal tool to track visa slot alerts by country, city, and visa type. Built as a mini full-stack MERN-style project with Node.js/Express backend and React (Vite) frontend, using a JSON file for storage.

---

## Project Structure

- `server/` – Express API, JSON file persistence, business logic
- `client/` – React SPA (Vite), axios API client, UI components

---

## Setup

### Prerequisites

- Node.js 18+ and npm
- Recommended: `npm` as package manager

### 1. Backend (server)

```bash
cd server
cp .env.example .env   # or create your own .env
npm install
npm run dev
```

Default server runs on `http://localhost:5000`.

#### Environment variables (`server/.env`)

```env
PORT=5000
NODE_ENV=development
ALERTS_FILE_PATH=./alerts.json
```

- **PORT**: Port for Express server.
- **NODE_ENV**: `development` or `production`.
- **ALERTS_FILE_PATH**: Path to JSON storage file (relative to server root).

### 2. Frontend (client)

```bash
cd client
cp .env.example .env   # or create your own .env
npm install
npm run dev
```

Default Vite dev server runs on `http://localhost:5173`.

#### Environment variables (`client/.env`)

```env
VITE_API_BASE_URL=http://localhost:5000
```

- **VITE_API_BASE_URL**: Base URL of the backend API. The frontend will call:
  - `GET /alerts`
  - `POST /alerts`
  - `PUT /alerts/:id`
  - `DELETE /alerts/:id`

---

## Backend Design

### Stack and Libraries

- **Node.js + Express** for REST API
- **cors** for CORS
- **dotenv** for configuration
- **uuid** for `id` generation
- Native **fs/promises** for file storage

### Data Model: Alert

```ts
Alert {
  id: string        // uuid
  country: string
  city: string
  visaType: "Tourist" | "Business" | "Student"
  status: "Active" | "Booked" | "Expired"
  createdAt: string // ISO date
}
```

### Routes

- `GET /alerts`
  - Optional query params: `country`, `status`
  - Returns filtered list of alerts
- `POST /alerts`
  - Body: `{ country, city, visaType, status? }`
  - `status` defaults to `"Active"` if not provided
- `PUT /alerts/:id`
  - Body: any subset of `{ country, city, visaType, status }`
- `DELETE /alerts/:id`

### Middleware

- **Logger**: logs method, URL, and response time
- **CORS**: enabled globally
- **Not Found**: `404` JSON for unknown routes
- **Error Handler**: centralized error handling with proper HTTP status codes

### Storage

- `alerts.json` file at server root
- All read and write operations go through a small `fileStorage` utility
- Reads on each request; writes after create/update/delete for simple consistency
- For an internal tool with low volume, this is acceptable; for higher scale, a database would be used

---

## Frontend Design

### Stack

- **React** (Vite)
- **axios** for HTTP
- **CSS** (single main stylesheet with flexbox and responsive layout)

### Pages / UI

Single-page app with:

- **Form to create alert**
  - Fields: `country`, `city`, `visaType`, optional `status`
  - Basic validation (required fields, valid enums)
- **Filter bar**
  - Filter by `country` and `status`
- **Table of alerts**
  - Columns: Country, City, Visa Type, Status, Created At, Actions
  - **Update status**: dropdown in each row
  - **Delete**: delete button per row
- **Loading and error states**
  - Global loader while fetching
  - Error banner on failures

### State Management

- Local React state & a custom hook:
  - `useAlerts` handles fetching, filtering, create, update, delete
  - Ensures UI updates after each API call

### Reusable Components

- `Layout` – page shell
- `AlertForm` – create form
- `FilterBar` – filter controls
- `AlertsTable` – table view with actions
- `StatusBadge` – nicely styled status labels
- `Loader`, `ErrorMessage` – shared UI pieces

---

## Basic Input Validation

- Backend:
  - Validates required fields: `country`, `city`, `visaType`
  - Validates `visaType` and `status` against allowed enums
  - Responds with `400 Bad Request` for invalid input
- Frontend:
  - Required input attributes on fields
  - On-submit checks to display friendly messages

---

## Production Hardening Ideas

If taking this to full production:

- Replace JSON file with a database (e.g., MongoDB, Postgres)
- Add authentication/authorization (e.g., internal SSO, role-based access)
- Implement structured logging (JSON logs, correlation IDs)
- Add pagination and server-side filtering/sorting for large alert sets
- Add rate limiting and input sanitization
- Introduce proper validation library (e.g., Joi, Zod)
- Add E2E and integration tests (Jest, Playwright/Cypress)
- Containerize with Docker; add CI/CD pipeline

---

## Where AI Helped vs Manual Thinking

- **AI-assisted**:
  - Initial scaffolding of project structure
  - Boilerplate configuration for Express, Vite, and axios
  - Drafting of README and code comments
- **Manual-style design decisions encoded in prompts**:
  - File/module boundaries (controllers, services, middleware, utilities)
  - Choice of status/visa type enums and defaults
  - UX layout and component breakdown
  - Simplified, production-inspired patterns while keeping code approachable

---
