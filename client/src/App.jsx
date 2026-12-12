
import { useEffect, useState } from 'react'
import './App.css'

async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const result = response.status === 204 ? null : await response.json()

  if (!response.ok) {
    const message =
      typeof result?.error === 'string'
        ? result.error
        : result?.error?.message ?? `Request failed (${response.status})`

    throw new Error(message)
  }

  return result?.data
}

function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editingTodo, setEditingTodo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  // Load todos from REST API
  useEffect(() => {
    let active = true

    request('/api/todos')
      .then((data) => {
        if (active) setTodos(data)
      })
      .catch((cause) => {
        if (active) setError(cause.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  // Reset form
  function resetForm() {
    setTitle('')
    setDescription('')
    setEditingTodo(null)
  }

  // Create or update todo
  async function submitTodo(event) {
    event.preventDefault()
    setBusy(true)
    setError('')

    try {
      const body = JSON.stringify({
        title,
        description,
        ...(editingTodo ? { completed: editingTodo.completed } : {}),
      })

      if (editingTodo) {
        const updated = await request(`/api/todos/${editingTodo.id}`, {
          method: 'PUT',
          body,
        })

        setTodos((current) =>
          current.map((todo) =>
            todo.id === updated.id ? updated : todo
          )
        )
      } else {
        const created = await request('/api/todos', {
          method: 'POST',
          body,
        })

        setTodos((current) => [...current, created])
      }

      resetForm()
    } catch (cause) {
      setError(cause.message)
    } finally {
      setBusy(false)
    }
  }

  // Mark todo as completed or incomplete
  async function toggleTodo(todo) {
    setBusy(true)
    setError('')

    try {
      const updated = await request(`/api/todos/${todo.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          completed: !todo.completed,
        }),
      })

      setTodos((current) =>
        current.map((item) =>
          item.id === updated.id ? updated : item
        )
      )
    } catch (cause) {
      setError(cause.message)
    } finally {
      setBusy(false)
    }
  }

  // Edit todo
  function startEditing(todo) {
    setEditingTodo(todo)
    setTitle(todo.title)
    setDescription(todo.description)
  }

  // Delete todo
  async function deleteTodo(todo) {
    setBusy(true)
    setError('')

    try {
      await request(`/api/todos/${todo.id}`, {
        method: 'DELETE',
      })

      setTodos((current) =>
        current.filter((item) => item.id !== todo.id)
      )

      if (editingTodo?.id === todo.id) {
        resetForm()
      }
    } catch (cause) {
      setError(cause.message)
    } finally {
      setBusy(false)
    }
  }

  // Calculate todo statistics
  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length

  const remainingCount = todos.length - completedCount

  const progress = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0

  // Search and filter todos
  const visibleTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed)

    const query = search.trim().toLowerCase()

    const matchesSearch =
      !query ||
      todo.title.toLowerCase().includes(query) ||
      todo.description?.toLowerCase().includes(query)

    return matchesFilter && matchesSearch
  })

  return (
    <main className="app-shell">

      {/* Navigation */}
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="Daylist home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Daylist</span>
        </a>

        <div className="topbar-status">
          <span className="status-dot" aria-hidden="true" />
          Live workspace
        </div>
      </nav>

      <div className="page">

        {/* Page header */}
        <header className="page-header">
          <div>
            <p className="eyebrow">My workspace</p>
            <h1>Good to-do list</h1>
            <p className="subtitle">
              Shape the day, finish what matters, and keep moving.
            </p>
          </div>

          <div
            className="progress-ring"
            style={{ '--progress': `${progress * 3.6}deg` }}
            aria-label={`${progress}% complete`}
          >
            <div>
              <strong>{progress}%</strong>
              <span>done</span>
            </div>
          </div>
        </header>

        {/* Todo statistics */}
        <section className="stats" aria-label="Todo summary">
          <article>
            <div className="stat-icon stat-icon-total" aria-hidden="true">
              ◎
            </div>
            <div>
              <strong>{todos.length}</strong>
              <span>Total tasks</span>
            </div>
          </article>

          <article>
            <div className="stat-icon stat-icon-complete" aria-hidden="true">
              ✓
            </div>
            <div>
              <strong>{completedCount}</strong>
              <span>Completed</span>
            </div>
          </article>

          <article>
            <div className="stat-icon stat-icon-active" aria-hidden="true">
              ◷
            </div>
            <div>
              <strong>{remainingCount}</strong>
              <span>Remaining</span>
            </div>
          </article>
        </section>

        <div className="workspace">

          {/* Add and edit form */}
          <section className="panel form-panel" aria-labelledby="form-heading">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {editingTodo ? 'Update task' : 'New task'}
                </p>

                <h2 id="form-heading">
                  {editingTodo ? 'Edit your todo' : 'What needs doing?'}
                </h2>
              </div>

              <span className="method-chip">
                {editingTodo ? 'PUT' : 'POST'}
              </span>
            </div>

            <form onSubmit={submitTodo} className="todo-form">
              <label htmlFor="title">
                Title <span aria-hidden="true">*</span>
              </label>

              <input
                id="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={120}
                required
                placeholder="Give this task a clear name"
              />

              <div className="field-meta">
                <span>Keep it short and specific</span>
                <span>{title.length}/120</span>
              </div>

              <label htmlFor="description">
                Description <span className="optional">Optional</span>
              </label>

              <textarea
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={500}
                rows={4}
                placeholder="Add notes or context..."
              />

              <div className="field-meta">
                <span>Helpful details</span>
                <span>{description.length}/500</span>
              </div>

              <div className="form-actions">
                <button className="primary-button" disabled={busy}>
                  <span aria-hidden="true">
                    {editingTodo ? '✓' : '+'}
                  </span>

                  {busy
                    ? 'Saving…'
                    : editingTodo
                      ? 'Save changes'
                      : 'Create todo'}
                </button>

                {editingTodo && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={resetForm}
                    disabled={busy}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}
          </section>

          {/* Todo list */}
          <section className="panel list-panel" aria-labelledby="list-heading">
            <div className="section-heading list-heading">
              <div>
                <p className="eyebrow">Today</p>
                <h2 id="list-heading">Your todos</h2>
              </div>

              <span className="count-badge">{todos.length}</span>
            </div>

            {/* Search and filters */}
            <div className="list-tools">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>

                <span className="sr-only">Search todos</span>

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search tasks"
                />
              </label>

              <div className="filters" aria-label="Filter todos">
                {['all', 'active', 'completed'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={filter === option ? 'active' : ''}
                    aria-pressed={filter === option}
                    onClick={() => setFilter(option)}
                  >
                    {option[0].toUpperCase() + option.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading state */}
            {loading ? (
              <div className="loading-state" role="status">
                <span />
                <span />
                <span />
              </div>

            ) : visibleTodos.length === 0 ? (
              /* Empty state */
              <div className="empty-state">
                <div aria-hidden="true">
                  {search ? '⌕' : '✓'}
                </div>

                <strong>
                  {search
                    ? 'No matching tasks'
                    : filter === 'all'
                      ? 'Your list is clear'
                      : `No ${filter} tasks`}
                </strong>

                <p>
                  {search
                    ? 'Try another search term.'
                    : 'Create a todo to get started.'}
                </p>
              </div>

            ) : (
              /* Display todos */
              <ul className="todo-list">
                {visibleTodos.map((todo, index) => (
                  <li
                    className={`todo-item${todo.completed ? ' is-complete' : ''}`}
                    key={todo.id}
                  >
                    <button
                      className="check-button"
                      type="button"
                      onClick={() => toggleTodo(todo)}
                      disabled={busy}
                      aria-label={
                        todo.completed
                          ? 'Mark as incomplete'
                          : 'Mark as complete'
                      }
                      aria-pressed={todo.completed}
                    >
                      {todo.completed ? '✓' : ''}
                    </button>

                    <div className="todo-copy">
                      <h3>{todo.title}</h3>

                      {todo.description && (
                        <p>{todo.description}</p>
                      )}

                      {/* Dynamic task numbering */}
                      <span className="todo-id">
                        TASK {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="todo-actions">
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => startEditing(todo)}
                        disabled={busy}
                        aria-label={`Edit ${todo.title}`}
                        title="Edit"
                      >
                        <span aria-hidden="true">✎</span>
                      </button>

                      <button
                        className="icon-button delete-button"
                        type="button"
                        onClick={() => deleteTodo(todo)}
                        disabled={busy}
                        aria-label={`Delete ${todo.title}`}
                        title="Delete"
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* REST API reference */}
        <details className="api-guide">
          <summary>
            <span>
              <span className="eyebrow">Developer tools</span>
              <strong>REST API reference</strong>
            </span>

            <span className="summary-action">
              View routes <span aria-hidden="true">⌄</span>
            </span>
          </summary>

          <div className="route-list">
            <p>
              <b className="method get">GET</b>
              <code>/api/todos</code>
              <span>List all todos</span>
            </p>

            <p>
              <b className="method get">GET</b>
              <code>/api/todos/:id</code>
              <span>Read one</span>
            </p>

            <p>
              <b className="method post">POST</b>
              <code>/api/todos</code>
              <span>Create a todo</span>
            </p>

            <p>
              <b className="method put">PUT</b>
              <code>/api/todos/:id</code>
              <span>Replace a todo</span>
            </p>

            <p>
              <b className="method patch">PATCH</b>
              <code>/api/todos/:id</code>
              <span>Update a field</span>
            </p>

            <p>
              <b className="method delete">DELETE</b>
              <code>/api/todos/:id</code>
              <span>Delete a todo</span>
            </p>
          </div>
        </details>
      </div>
    </main>
  )
}

export default App
