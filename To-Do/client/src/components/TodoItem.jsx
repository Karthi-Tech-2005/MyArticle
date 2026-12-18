import { Check, Pencil, Trash2, CalendarDays } from "lucide-react";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const due = todo.dueDate
    ? new Date(todo.dueDate).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <article className={`todo-card ${todo.completed ? "is-complete" : ""}`}>
      <button className={`check-button ${todo.completed ? "checked" : ""}`}
        aria-label={todo.completed ? "Mark active" : "Mark completed"}
        onClick={() => onToggle(todo)}>
        {todo.completed && <Check size={16} />}
      </button>
      <div className="todo-content">
        <div className="todo-heading">
          <h3>{todo.title}</h3>
          <span className={`priority ${todo.priority}`}>{todo.priority}</span>
        </div>
        {todo.description && <p>{todo.description}</p>}
        {due && <span className="due-date"><CalendarDays size={13} /> Due {due}</span>}
      </div>
      <div className="todo-actions">
        <button className="icon-button" aria-label="Edit todo" onClick={() => onEdit(todo)}><Pencil size={16} /></button>
        <button className="icon-button danger" aria-label="Delete todo" onClick={() => onDelete(todo._id)}><Trash2 size={16} /></button>
      </div>
    </article>
  );
}
