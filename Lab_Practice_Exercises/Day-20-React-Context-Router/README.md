# Day 20 — Context API and React Router

Demonstrates global state management via React **Context API** (`ThemeContext`, `StudentContext`, `AuthContext`) combined with **React Router v6** navigation and a **`ProtectedRoute`** auth guard.

## Exercises Covered

1. **React Router v6 Pages** — `Home` (`/`), `Student` (`/student`), `Courses` (`/courses`), `About` (`/about`), `Login` (`/login`), `Dashboard` (`/dashboard`), plus a 404 fallback route.
2. **`ThemeContext`** (`src/context/ThemeContext.jsx`) — Global light/dark mode switch applying `data-theme` to `<html>`.
3. **`StudentContext`** (`src/context/StudentContext.jsx`) — Shared student list accessible from Home, Student (with Add form), and Dashboard.
4. **`AuthContext`** (`src/context/AuthContext.jsx`) — In-memory authentication state providing `user`, `isAuthenticated`, `login()`, and `logout()`.
5. **`ProtectedRoute`** (`src/components/ProtectedRoute.jsx`) — Guards `/dashboard`, redirecting guests to `/login` and restoring the destination after login.

## How to Run

```bash
cd Day-20-React-Context-Router
npm install
npm run dev
```

Open `http://localhost:5179` in your browser.
