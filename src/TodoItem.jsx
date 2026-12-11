
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span
        style={{
          textDecoration: todo.completed
            ? "line-through"
            : "none",
          color: todo.completed ? "gray" : "black"
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => onDelete(todo.id)}>
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;
