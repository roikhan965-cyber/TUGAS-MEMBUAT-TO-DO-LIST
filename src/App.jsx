import "./App.css";
import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  // Menambahkan tugas baru
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  // Mengubah status tugas
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus tugas
  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  // Menghitung jumlah tugas selesai
  const completedTodos = todos.filter(
    (todo) => todo.completed
  ).length;

  return (
    <div className="app">
      <h1>My To-Do List</h1>

      <p>Kelola tugas harianmu dengan mudah.</p>

      <TodoForm onAddTodo={addTodo} />

      <div className="todo-summary">
        <p>Total Tugas: {todos.length}</p>
        <p>Tugas Selesai: {completedTodos}</p>
      </div>

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  );
}

export default App;
