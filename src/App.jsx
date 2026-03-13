import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  function addTask() {
    if (!input.trim()) return;

    if (editId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, text: input } : task
        )
      );
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: input,
      };

      setTasks([...tasks, newTask]);
    }

    setInput("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function editTask(task) {
    setInput(task.text);
    setEditId(task.id);
  }

  return (
    <div className="container">
      <h1>Gerenciador de Atividades</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite uma atividade..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTask}>
          {editId ? "Salvar" : "Adicionar"}
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>

            <div className="actions">
              <button onClick={() => editTask(task)}>Editar</button>
              <button onClick={() => deleteTask(task.id)}>Excluir</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;