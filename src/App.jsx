import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState(() => {
    // ✅ Load from localStorage on first render
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [deletedTodos, setDeletedTodos] = useState([]);

  // ✅ Save todos in localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (!task || !date) return alert("⚠️ Please enter both task and date");
    const newTodo = { task, date, id: Date.now(), completed: false };
    setTodos([...todos, newTodo]);
    setTask("");
    setDate("");
  };

  const handleDelete = (id) => {
    const todoToDelete = todos.find((t) => t.id === id);
    const today = new Date().toLocaleDateString();

    setDeletedTodos([...deletedTodos, { ...todoToDelete, deletedOn: today }]);
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div id="root">
      <div className="card">
        <h1
  style={{
    fontFamily: "Poppins, sans-serif",
    color: "#4CAF50",
    fontSize: "2.5rem",
    fontWeight: "bold",
    textShadow: "2px 2px 5px rgba(0,0,0,0.3)",
    letterSpacing: "2px",
    marginBottom: "20px"
  }}
>
  📝TO-DO-APP
</h1>


        {/* Input form */}
        <div
          className="row mb-3"
          style={{ display: "flex", gap: "10px", justifyContent: "center" }}
        >
          <input
            type="text"
            placeholder="Enter task here..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="form-control"
            style={{ maxWidth: "250px" }}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="form-control"
            style={{ maxWidth: "180px" }}
          />
          <button
            type="button"
            className="btn btn-success"
            onClick={handleAddTodo}
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {todos.length === 0 ? (
            <p style={{ color: "#666" }}>No Todos yet...</p>
          ) : (
            <ul className="list-group">
              {todos.map((todo) => (
                <li key={todo.id} className="todo-item">
                  <span
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "#888" : "inherit",
                    }}
                  >
                    {todo.task} — <b>{todo.date}</b>
                  </span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => toggleComplete(todo.id)}
                    >
                      {todo.completed ? "Undo" : "Complete"}
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Deleted Todos Section */}
      {deletedTodos.length > 0 && (
        <div className="deleted-todos">
          <h3>🗑 Deleted Todos (Today)</h3>
          {deletedTodos.map((d) => (
            <p key={d.id}>
              {d.task} — <b>{d.deletedOn}</b>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
