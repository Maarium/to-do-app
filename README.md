# to-do-app# Daylist — Full-Stack Task Management Application

A modern, responsive task management application designed to help
users organize daily tasks, track progress, and manage productivity
through a clean and intuitive interface.

Built with React, Vite, Node.js, and Express.js, Daylist demonstrates
full-stack application development, RESTful API design, frontend-backend
integration, and user-centered interface development.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5-black?logo=express)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

---

## Table of Contents

- Project Overview
- Project Objectives
- Key Features
- Technology Stack
- System Architecture
- Project Structure
- Installation and Setup
- REST API Documentation
- Data Model
- Validation and Error Handling
- Testing and Code Quality
- Current Limitations
- Future Enhancements
- Contributing
- Author

---

## Project Overview

Daylist is a full-stack productivity application that allows users
to create, manage, update, and organize their daily tasks efficiently.

The application combines a responsive React interface with a
structured Express.js REST API. It provides a practical demonstration
of CRUD operations, component-based frontend development, asynchronous
API communication, state management, and backend validation.

The project is structured into separate client and server directories
to maintain a clear separation of responsibilities and support future
development.

## Project Objectives

- Develop a functional full-stack web application.
- Implement complete CRUD operations.
- Design a structured RESTful API.
- Integrate React with an Express.js backend.
- Build a responsive and accessible user interface.
- Apply input validation and error-handling practices.
- Maintain an organized, extensible project structure.

---

## Key Features

### Task Management

- Create tasks with titles and optional descriptions.
- View all existing tasks.
- Edit task titles and descriptions.
- Mark tasks as completed or incomplete.
- Delete unwanted tasks.

### Search and Filtering

- Real-time, case-insensitive task search.
- Search by task title or description.
- Filter tasks by status:
  - All tasks
  - Active tasks
  - Completed tasks

### Productivity Dashboard

- Total task count.
- Completed task count.
- Remaining task count.
- Dynamic task completion percentage.
- Visual circular progress indicator.

### User Experience

- Clean, modern interface.
- Responsive desktop and mobile layouts.
- Loading and empty states.
- Character counters for task inputs.
- Error feedback.
- Keyboard focus indicators.
- Reduced-motion support.
- Built-in REST API reference.

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend user interface |
| Vite 8 | Development server and build tooling |
| JavaScript | Application programming language |
| CSS3 | Styling and responsive layouts |
| Node.js | Backend runtime environment |
| Express.js 5 | REST API development |
| Fetch API | Frontend-backend communication |
| ESLint | Frontend code quality |
| Git & GitHub | Version control |

---

## System Architecture

Daylist follows a client-server architecture.

```text
+--------------------------+
|   React User Interface   |
|   Components and State   |
+------------+-------------+
             |
             | HTTP Requests
             | JSON Responses
             |
+------------v-------------+
|     Vite /api Proxy      |
+------------+-------------+
             |
+------------v-------------+
|     Express REST API     |
|  Validation & CRUD Logic |
+------------+-------------+
             |
+------------v-------------+
|     In-Memory Storage    |
+--------------------------+
```

### Frontend Layer

Responsible for rendering the interface, managing application state,
handling user interactions, and communicating with the backend.

### Backend Layer

Responsible for processing HTTP requests, validating task data,
performing CRUD operations, and returning appropriate responses.

### Storage Layer

Task data is currently stored in an in-memory JavaScript array.

---

## Project Structure

```text
to-do-app/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── server/
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
├── package.json
└── package-lock.json
```

Installed dependency directories are omitted from this diagram
for clarity.

---

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js 22.13+ or Node.js 24 LTS (recommended)
- npm
- Git
- A code editor such as Visual Studio Code

### 1. Clone the Repository

The application source code is available on the `master` branch.

```bash
git clone -b master https://github.com/Maarium/to-do-app.git
cd to-do-app
```

### 2. Start the Backend

Open a terminal and execute:

```bash
cd server
npm install
npm run dev
```

The Express server runs at:

```text
http://localhost:3000
```

### 3. Start the Frontend

Open a separate terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal, normally:

```text
http://localhost:5173
```

Both the frontend and backend servers must remain running during
development.

---

## REST API Documentation

Base URL:

```text
http://localhost:3000/api
```

### Available Endpoints

| Method | Endpoint | Description | Success |
|--------|----------|-------------|---------|
| GET | `/todos` | Retrieve all tasks | 200 |
| GET | `/todos/:id` | Retrieve a specific task | 200 |
| POST | `/todos` | Create a new task | 201 |
| PUT | `/todos/:id` | Replace an existing task | 200 |
| PATCH | `/todos/:id` | Partially update a task | 200 |
| DELETE | `/todos/:id` | Delete a task | 204 |

### Create a Task

```http
POST /api/todos
Content-Type: application/json
```

Request body:

```json
{
  "title": "Complete project documentation",
  "description": "Prepare a professional README",
  "completed": false
}
```

Example response:

```json
{
  "data": {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Prepare a professional README",
    "completed": false
  }
}
```

### Retrieve All Tasks

```http
GET /api/todos
```

### Mark a Task as Completed

```http
PATCH /api/todos/1
Content-Type: application/json
```

```json
{
  "completed": true
}
```

### Delete a Task

```http
DELETE /api/todos/1
```

Successful deletion returns `204 No Content`.

---

## Data Model

Each task follows this structure:

| Field | Type | Description |
|-------|------|-------------|
| id | Integer | Automatically generated unique task ID |
| title | String | Required task title |
| description | String | Optional additional information |
| completed | Boolean | Task completion status |

Example:

```json
{
  "id": 1,
  "title": "Learn React",
  "description": "Practice component-based development",
  "completed": false
}
```

New tasks default to an empty description and an incomplete status
when these fields are omitted.

---

## Validation and Error Handling

The backend validates incoming task data before processing requests.

Implemented validation includes:

- Required, non-empty task titles.
- String-based titles and descriptions.
- Boolean completion status.
- Positive integer task IDs.
- Validation of partial update requests.
- Handling of non-existent tasks.
- Handling of unknown API routes.

The frontend also limits task titles to 120 characters and
descriptions to 500 characters.

### HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Request successful |
| 201 | Resource created successfully |
| 204 | Resource deleted successfully |
| 400 | Invalid request data |
| 404 | Resource or route not found |

Example validation error:

```json
{
  "error": "Title is required."
}
```

---

## Testing and Code Quality

### Frontend Linting

```bash
cd client
npm run lint
```

### Production Build

```bash
cd client
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The frontend preview displays the production build. A working API
connection must also be configured when running the application
outside the Vite development environment.

### Manual API Testing

The REST API can be tested using Postman, curl, or Thunder Client.

```bash
curl http://localhost:3000/api/todos
```

A dedicated automated test suite is planned for a future release.

---

## Current Limitations

- Tasks are stored in memory and reset when the server restarts.
- User authentication is not currently implemented.
- A persistent database has not yet been integrated.
- Automated test coverage is not currently available.
- The application is configured primarily for local development.

---

## Future Enhancements

- Persistent database integration.
- User registration and authentication.
- Task priority levels.
- Due dates and reminders.
- Task categories and labels.
- Dark mode.
- Drag-and-drop task organization.
- Advanced productivity analytics.
- Automated unit and integration testing.
- CI/CD pipeline integration.
- Cloud deployment.

---

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "feat: add new functionality"
```

5. Push your branch.
6. Open a pull request.

---

## Author

**Maarium**

GitHub: https://github.com/Maarium

---

## Conclusion

Daylist demonstrates the integration of modern frontend technologies
with a structured backend REST API to deliver a functional,
responsive, and user-friendly task management application.

Its separation of frontend, backend, and data-management
responsibilities provides a strong foundation for future development
and additional functionality.

---

If you find this project useful, consider giving the repository a star.
