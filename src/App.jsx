import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (input === "") {
      alert("Enter text");
      return;
    }
    setTasks([...tasks, input]);
    setInput("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((task, i) => i !== index));
  }

  return (
    <>
      <div className="container">
        <div className="to-do-title">
          <h1>My To-Do List</h1>
        </div>

        <div className="input-task">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            className="input"
            type="text"
            placeholder="Enter a task.."
          />
          <button onClick={addTask} className="add-btn">
            Add
          </button>
        </div>

        {tasks.map((task, index) => (
          <div className="tasks-sec" key={index}>
            <p className="task">{task}</p>
            <button onClick={() => deleteTask(index)} className="del-btn">
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
