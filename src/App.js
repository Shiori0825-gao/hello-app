import React, { useState } from "react";


const initialTodos = [
  { id: 1, task: "install Node JS", taskStatus: true },
  { id: 2, task: "install VS Code", taskStatus: true },
  { id: 3, task: "create React Application", taskStatus: false },
  { id: 4, task: "run React Application", taskStatus: true },
  { id: 5, task: "review the project structure", taskStatus: false },
  { id: 6, task: "rendering JSON list", taskStatus: true },
  { id: 7, task: "using UseState", taskStatus: false },
  { id: 8, task: "adding Hooks", taskStatus: false },
];

export default function App() {
  
  const [todos, setTodos] = useState(initialTodos);
  const [text, setText] = useState("");

  
  function addTodo(e) {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;

    setTodos((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((t) => t.id)) + 1 : 1;
      return [...prev, { id: nextId, task: title, taskStatus: false }];
    });
    setText("");
  }

  
  function toggleStatus(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, taskStatus: !t.taskStatus } : t))
    );
  }

  
  function removeCompleted() {
    setTodos((prev) => prev.filter((t) => !t.taskStatus));
  }

  const remaining = todos.filter((t) => !t.taskStatus).length;

  return (
    <div style={{ maxWidth: 560, margin: "2rem auto", fontFamily: "system-ui" }}>
      <h1>React To-Do</h1>

      {}
      <form onSubmit={addTodo} style={{ display: "flex", gap: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      {}
      <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
        {todos.map((t) => (
          <li key={t.id} style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}>
            <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="checkbox"
                checked={t.taskStatus}
                onChange={() => toggleStatus(t.id)}
              />
              <span style={{ textDecoration: t.taskStatus ? "line-through" : "none" }}>
                {t.task}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
        <button onClick={removeCompleted}>Remove completed</button>
        <span>{remaining} remaining</span>
      </div>
    </div>
  );
}


