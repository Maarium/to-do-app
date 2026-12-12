# Daylist Todo Workspace

A responsive React and Express todo application with a refined, accessible interface.

## Features

- Create, edit, complete, and delete todos
- Search todos by title or description
- Filter todos by all, active, or completed
- View completion progress and task totals
- Responsive layout for desktop and mobile
- Keyboard focus states and reduced-motion support
- REST API route reference

## Prerequisites

- Node.js 20 or newer
- npm

## Run the application

Start the Express API:

```bash
cd server
npm install
npm run dev
```

The API runs at `http://localhost:3000`.

In a second terminal, start the React frontend:

```bash
cd client
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5174`.

## Validation

Run a production build:

```bash
cd client
npm run build
```

Run the frontend linter:

```bash
cd client
npm run lint
```

## API

The frontend connects to the Express API through the Vite `/api` proxy.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/todos` | List todos |
| `GET` | `/api/todos/:id` | Read a todo |
| `POST` | `/api/todos` | Create a todo |
| `PUT` | `/api/todos/:id` | Replace a todo |
| `PATCH` | `/api/todos/:id` | Update todo fields |
| `DELETE` | `/api/todos/:id` | Delete a todo |

Todos are stored in memory and reset when the API server restarts.
