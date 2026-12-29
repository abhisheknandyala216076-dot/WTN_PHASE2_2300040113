# Day 21 — Routing Transitions and Node.js

Contains two companion hands-on modules:
1. **`src/react-routing/`** — React Router v6 app demonstrating nested routes (`<Outlet />`), dynamic routes (`/students/:id`), and smooth CSS page transitions.
2. **`src/nodejs-server/`** — Core Node.js exercises covering `http`, built-in modules (`os`, `path`), Buffers, Streams, File System (`fs`), and a JSON REST server with CORS and 404 handling.

## Part 1: React Nested & Dynamic Routing

```bash
cd Day-21-React-Routing-NodeJS/src/react-routing
npm install
npm run dev
```

Open `http://localhost:5180` and navigate across:
- `/` — Home overview
- `/students` — Nested layout with sidebar + `<Outlet />` index message
- `/students/101` .. `/students/104` — Dynamic student profiles with smooth transitions
- `/students/999` — Dynamic not-found state

## Part 2: Node.js Exercises

No `npm install` is required for the Node.js scripts — they use only built-in Node.js modules!

```bash
cd Day-21-React-Routing-NodeJS/src/nodejs-server

# 1. Core concepts: modules, Buffers, fs, and Streams
node node-core-concepts.js

# 2. Basic HTTP server (http://localhost:3000)
node basic-http-server.js

# 3. Student JSON API server (http://localhost:3001)
node student-json-server.js
```

### Student JSON Server Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Returns server health JSON |
| `GET` | `/api/students` | Returns all 5 students from `sample-students.json` (CORS enabled) |
| `GET` | `/api/students/:id` | Returns matching student JSON or `404` JSON error |
