# Assignment 1 — Contacts REST API (Pure Node.js)

- **Student:** Kamza Asset
- **Group:** se2532
- **Barcode:** 251968 (Last digit: 8)
- **Variant:** Contacts (`/api/contacts`)

## Installation and Running

Requires Node.js LTS v22+. No external runtime dependencies are used.

    npm install
    npm start

For development with auto-reload:

    npm run dev

By default, the server listens on `http://localhost:3000` (or `process.env.PORT`).

## Endpoints

| Method | Path | Description | curl Example |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API info | `curl http://localhost:3000/` |
| `GET` | `/api/contacts` | List all contacts (optional `?group=work`) | `curl "http://localhost:3000/api/contacts?group=work"` |
| `GET` | `/api/contacts/:id` | Get one contact by ID | `curl http://localhost:3000/api/contacts/11111111-1111-4111-8111-111111111111` |
| `POST` | `/api/contacts` | Create a new contact | `curl -X POST http://localhost:3000/api/contacts -H "Content-Type: application/json" -d "{\"name\":\"Nurlan\",\"email\":\"nurlan@example.com\",\"phone\":\"+77010001122\",\"group\":\"work\"}"` |
| `PUT` | `/api/contacts/:id` | Replace an existing contact | `curl -X PUT http://localhost:3000/api/contacts/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d "{\"name\":\"Aibek Updated\",\"email\":\"aibek2@example.com\",\"phone\":\"+77019998877\",\"group\":\"friends\"}"` |
| `PATCH` | `/api/contacts/:id` | Partially update a contact | `curl -X PATCH http://localhost:3000/api/contacts/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d "{\"group\":\"family\"}"` |
| `DELETE` | `/api/contacts/:id` | Delete a contact | `curl -X DELETE http://localhost:3000/api/contacts/55555555-5555-4555-8555-555555555555` |

## AI Usage Statement

Gemini was used to assist with project structure planning, boilerplate generation, validation logic review, and Postman collection formatting. All code was reviewed and tested locally.
