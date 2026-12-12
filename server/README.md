# Todo REST API

This Express API runs locally at `http://localhost:3000`. Start it from the project root:

```bash
cd server
npm run dev
```

Keep that terminal open while using the API. The examples below use `curl`; `-i` includes the HTTP status in the output.

## Routes and status codes

| Method | Route | Success | Common errors |
| --- | --- | --- | --- |
| `GET` | `/api` | `200 OK` | — |
| `GET` | `/api/todos` | `200 OK` | — |
| `GET` | `/api/todos/:id` | `200 OK` | `400 Bad Request`, `404 Not Found` |
| `POST` | `/api/todos` | `201 Created` | `400 Bad Request` |
| `PUT` | `/api/todos/:id` | `200 OK` | `400 Bad Request`, `404 Not Found` |
| `PATCH` | `/api/todos/:id` | `200 OK` | `400 Bad Request`, `404 Not Found` |
| `DELETE` | `/api/todos/:id` | `204 No Content` | `400 Bad Request`, `404 Not Found` |

Successful responses containing a todo use a `data` property. Error responses use an `error` property with a message and, for invalid todo data, validation details.

## Try the CRUD operations

### 1. List todos

```bash
curl -i http://localhost:3000/api/todos
```

Expected: `200 OK`. An empty list is returned as `{"data":[]}`.

### 2. Create a todo

```bash
curl -i -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test REST","description":"Created with POST"}'
```

Expected: `201 Created`, with the created todo in `data`. Note its `id` and use it in the following examples in place of `ID`.

### 3. Read one todo

```bash
curl -i http://localhost:3000/api/todos/ID
```

Expected: `200 OK`.

### 4. Replace a todo with PUT

`PUT` replaces the todo fields. `title` is required; `description` defaults to an empty string and `completed` defaults to `false` when omitted.

```bash
curl -i -X PUT http://localhost:3000/api/todos/ID \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated todo","description":"Replaced with PUT","completed":false}'
```

Expected: `200 OK`.

### 5. Partially update a todo with PATCH

`PATCH` changes only the fields supplied. This example marks the todo complete.

```bash
curl -i -X PATCH http://localhost:3000/api/todos/ID \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

Expected: `200 OK`.

### 6. Delete a todo

```bash
curl -i -X DELETE http://localhost:3000/api/todos/ID
```

Expected: `204 No Content`, with no response body.

## Check validation and errors

An empty title is invalid and returns `400 Bad Request`:

```bash
curl -i -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":" "}'
```

An invalid ID format returns `400 Bad Request`:

```bash
curl -i http://localhost:3000/api/todos/0
```

A valid ID that does not exist returns `404 Not Found`:

```bash
curl -i http://localhost:3000/api/todos/999999
```

Titles must be non-empty strings of at most 120 characters. Descriptions must be strings of at most 500 characters, and `completed` must be a boolean. Unknown fields are rejected. Malformed JSON returns `400`; request bodies larger than 10 KB return `413`.

## Storage note

Todos are currently stored in memory. They are cleared whenever the API server restarts.
