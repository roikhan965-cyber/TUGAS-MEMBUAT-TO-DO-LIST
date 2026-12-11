
import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(task.trim());
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan tugas baru..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button type="submit">
        Tambah
      </button>
    </form>
  );
}

export default TodoForm;
