# School Canteen — Frontend Prototype

This repository is a small React + Vite prototype for a school canteen ordering system used for a frontend screening task.
Key features:

- View snacks and prices
- Create students (simple form with auto-generated referral code)
- Place orders (modal form: choose student, quantity 1–5)
- View student details and past orders (orders persisted to `localStorage` for demo)

## Minimal Setup

1. Install dependencies:

```bash
npm install
```

2. Start mock API (json-server uses `db.json` provided):

```bash
json-server --watch db.json --port 5000
```

3. Start dev server:

```bash
npm run dev
```

Open http://localhost:5173 to view the app (json-server runs by default on http://localhost:5000).

## Libraries Used

- React + Vite
- Redux Toolkit
- @tanstack/react-query
- react-hook-form
- axios
- json-server (mock backend)

## Mock Data Approach

This project includes `db.json` (root) that json-server watches. Use the provided `npm run mock:server` script to serve the mock API. Endpoints available:

- `GET /snacks`
- `GET /students`
- `GET /students/:id`
- `POST /students`
- `POST /orders`
  Orders are additionally mirrored to `localStorage` by the UI so newly created orders appear immediately in the student detail page for demo purposes.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Setup (Edzy - School Canteen)

1. Install dependencies:

```bash
npm install
```

2. Start mock API (json-server uses `db.json` provided):

```bash
npm run mock:server
```

3. Start dev server:

```bash
npm run dev
```

Notes:

- The app uses `src/index.css` for custom styles (Tailwind removed).
- Mock API endpoints: `GET /snacks`, `GET /students`, `GET /students/:id`, `POST /students`, `POST /orders`.
- Recent orders are persisted to `localStorage` for demo persistence.

Libraries used:

- React, Vite
- React Query for data fetching
- Redux Toolkit for global state (orders/students slices)
- React Hook Form for forms
- axios for API calls
- json-server for the mock backend

---
