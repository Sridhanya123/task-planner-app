import React, { useState } from "react";
import TaskList from "./TaskList";


function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("Add a task to get started!");
  const [bgColor, setBgColor] = useState("white");

  const handleAddTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setMessage(`Task added: ${task}!`);
    setTask("");
    setBgColor("lightblue");
  };

  return (
    <div style={{ backgroundColor: bgColor, minHeight: "100vh", padding: "20px" }}>
      <div className="card p-4 mb-4">
        <h2>Task Planner</h2>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Enter task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="btn btn-primary" onClick={handleAddTask}>
          Add Task
        </button>
      </div>

      <TaskList tasks={tasks} message={message} />
    </div>
  );
}

export default App;
