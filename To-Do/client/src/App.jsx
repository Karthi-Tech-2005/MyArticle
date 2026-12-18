import { useEffect, useMemo, useState } from "react";
import { Plus, Search, ListTodo, CheckCircle2, Circle, X, LoaderCircle } from "lucide-react";
import { todoApi } from "./api";
import TodoItem from "./components/TodoItem";

const emptyForm = { title: "", description: "", priority: "medium", dueDate: "" };

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTodos() {
    setLoading(true);
    setError("");
    try {
      const result = await todoApi.list();
      setTodos(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTodos(); }, []);

  const visibleTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !todo.completed) ||
        (filter === "completed" && todo.completed);
      const query = search.trim().toLowerCase();
      const matchesSearch = !query ||
        todo.title.toLowerCase().includes(query) ||
        todo.description.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [todos, filter, search]);

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.length - activeCount;

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(todo) {
    setEditingId(todo._id);
    setForm({
      title: todo.title,
      description: todo.description || "",
      priority: todo.priority,
      dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().slice(0, 10) : ""
    });
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, title: form.title.trim(), dueDate: form.dueDate || null };
      if (editingId) {
        const result = await todoApi.update(editingId, payload);
        setTodos(current => current.map(todo => todo._id === editingId ? result.data : todo));
      } else {
        const result = await todoApi.create(payload);
        setTodos(current => [result.data, ...current]);
      }
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleTodo(todo) {
    try {
      const result = await todoApi.update(todo._id, { completed: !todo.completed });
      setTodos(current => current.map(item => item._id === todo._id ? result.data : item));
    } catch (err) { setError(err.message); }
  }

  async function deleteTodo(id) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await todoApi.remove(id);
      setTodos(current => current.filter(todo => todo._id !== id));
    } catch (err) { setError(err.message); }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><ListTodo size={21} /></span> taskflow</a>
        <span className="topbar-label">PERSONAL WORKSPACE</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">YOUR DAY, ORGANIZED</p>
          <h1>Make space for<br /><span>what matters.</span></h1>
          <p className="hero-copy">A little progress each day adds up to big results.</p>
        </div>
        <div className="hero-stats">
          <div><strong>{activeCount}</strong><span>Active</span></div>
          <div><strong>{completedCount}</strong><span>Completed</span></div>
        </div>
      </section>

      <section className="workspace">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR TASKS</p><h2>Task overview</h2></div>
          <button className="primary-button" onClick={openCreate}><Plus size={17} /> Add task</button>
        </div>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter tasks">
            {["all", "active", "completed"].map(item =>
              <button key={item} className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}>
                {item === "all" ? <ListTodo size={15} /> : item === "active" ? <Circle size={15} /> : <CheckCircle2 size={15} />}
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            )}
          </div>
          <label className="search-box"><Search size={16} /><input value={search}
            onChange={event => setSearch(event.target.value)} placeholder="Search tasks..." /></label>
        </div>

        {error && <div className="error-banner" role="alert">{error}<button onClick={() => setError("")}><X size={15} /></button></div>}

        {showForm && (
          <form className="todo-form" onSubmit={handleSubmit}>
            <div className="form-title"><h3>{editingId ? "Edit task" : "Create a task"}</h3>
              <button type="button" className="icon-button" onClick={() => setShowForm(false)}><X size={17} /></button>
            </div>
            <input className="field" autoFocus maxLength={120} required placeholder="What needs to get done?"
              value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} />
            <textarea className="field" rows="2" maxLength={1000} placeholder="Add a description (optional)"
              value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} />
            <div className="form-row">
              <label>Priority<select className="field" value={form.priority}
                onChange={event => setForm({ ...form, priority: event.target.value })}>
                <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
              </select></label>
              <label>Due date<input className="field" type="date" value={form.dueDate}
                onChange={event => setForm({ ...form, dueDate: event.target.value })} /></label>
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="primary-button" disabled={saving}>
                {saving ? <LoaderCircle className="spin" size={16} /> : <Plus size={16} />}
                {editingId ? "Save changes" : "Create task"}
              </button>
            </div>
          </form>
        )}

        <div className="list-meta"><span>{visibleTodos.length} {visibleTodos.length === 1 ? "task" : "tasks"}</span><span>Newest first</span></div>
        {loading ? <div className="empty-state"><LoaderCircle className="spin" /> Loading your tasks...</div> :
          visibleTodos.length ? <div className="todo-list">{visibleTodos.map(todo =>
            <TodoItem key={todo._id} todo={todo} onToggle={toggleTodo} onEdit={openEdit} onDelete={deleteTodo} />
          )}</div> :
          <div className="empty-state"><div className="empty-icon"><ListTodo size={25} /></div>
            <h3>{search ? "No matching tasks" : "Nothing here yet"}</h3>
            <p>{search ? "Try another search term." : "Add your first task and get the momentum going."}</p>
            {!search && <button className="secondary-button" onClick={openCreate}><Plus size={16} /> Create your first task</button>}
          </div>
        }
      </section>
      <footer>Built with MongoDB · Express · React · Node.js</footer>
    </main>
  );
}
