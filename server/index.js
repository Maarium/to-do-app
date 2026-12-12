
const express = require("express");

const app = express();
const todos = [];
let nextId = 1;

// Middleware
app.use(express.json());

// Error handler
function sendError(res, status, message) {
  return res.status(status).json({
    error: message
  });
}

// Validate Todo data
function validateTodo(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be an object." };
  }

  if (!partial || Object.hasOwn(body, "title")) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      return { error: "Title is required." };
    }
  }

  if (Object.hasOwn(body, "description")) {
    if (typeof body.description !== "string") {
      return { error: "Description must be a string." };
    }
  }

  if (Object.hasOwn(body, "completed")) {
    if (typeof body.completed !== "boolean") {
      return { error: "Completed must be true or false." };
    }
  }

  const value = {};

  if (Object.hasOwn(body, "title")) {
    value.title = body.title.trim();
  }

  if (Object.hasOwn(body, "description")) {
    value.description = body.description.trim();
  }

  if (Object.hasOwn(body, "completed")) {
    value.completed = body.completed;
  }

  if (!partial) {
    value.description ??= "";
    value.completed ??= false;
  }

  if (partial && Object.keys(value).length === 0) {
    return { error: "Provide at least one field to update." };
  }

  return { value };
}

// Find Todo by ID
function findTodo(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    sendError(res, 400, "Invalid Todo ID.");
    return null;
  }

  const index = todos.findIndex(todo => todo.id === id);

  if (index === -1) {
    sendError(res, 404, "Todo not found.");
    return null;
  }

  return {
    id,
    index,
    todo: todos[index]
  };
}

// GET: Get all todos
app.get("/api/todos", (req, res) => {
  res.json({ data: todos });
});

// POST: Create a new todo
app.post("/api/todos", (req, res) => {
  const result = validateTodo(req.body);

  if (result.error) {
    return sendError(res, 400, result.error);
  }

  const todo = {
    id: nextId++,
    ...result.value
  };

  todos.push(todo);

  res.status(201).json({ data: todo });
});

// GET: Get a single todo
app.get("/api/todos/:id", (req, res) => {
  const match = findTodo(req, res);

  if (!match) return;

  res.json({ data: match.todo });
});

// PUT: Replace a complete todo
app.put("/api/todos/:id", (req, res) => {
  const match = findTodo(req, res);

  if (!match) return;

  const result = validateTodo(req.body);

  if (result.error) {
    return sendError(res, 400, result.error);
  }

  todos[match.index] = {
    id: match.id,
    ...result.value
  };

  res.json({ data: todos[match.index] });
});

// PATCH: Update selected fields
app.patch("/api/todos/:id", (req, res) => {
  const match = findTodo(req, res);

  if (!match) return;

  const result = validateTodo(req.body, true);

  if (result.error) {
    return sendError(res, 400, result.error);
  }

  Object.assign(match.todo, result.value);

  res.json({ data: match.todo });
});

// DELETE: Delete a todo
app.delete("/api/todos/:id", (req, res) => {
  const match = findTodo(req, res);

  if (!match) return;

  todos.splice(match.index, 1);

  res.status(204).end();
});

// Handle unknown routes
app.use((req, res) => {
  sendError(res, 404, "Route not found.");
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
