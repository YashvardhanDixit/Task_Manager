/** @format */

import React, { useState } from "react";

function Task({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <div className="task-info">
        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <span onClick={() => toggleTask(task.id)}>{task.text}</span>
        )}
        <small>
          📅 {task.dueDate || "No deadline"} | ⚡ {task.priority}
        </small>
      </div>
      <div className="task-actions">
        {isEditing ? (
          <button onClick={handleSave}>💾</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>✏️</button>
        )}
        <button onClick={() => deleteTask(task.id)}>❌</button>
      </div>
    </div>
  );
}

export default Task;
