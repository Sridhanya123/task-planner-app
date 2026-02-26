import React from "react";
import "./App.css";

function TaskList({ tasks, message }) {
  return (
    <div>
      <h4>Task List</h4>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <p>{message}</p>
    </div>
  );
}

export default TaskList;