import React, { useState } from "react";

function Todo() {
  const [task, setTask] = useState([
    "Working out",
    "Reading",
    "Cooking"
  ]);

  const [newTask, setNewTask] = useState("");

  // Add task
  const handleAddTask = () => {
    if (newTask.trim() !== "") {
      setTask(prevTask => [...prevTask, newTask]);
      setNewTask("");
    }
  };

  // Delete task
  const handleDeleteTask = (index) => {
    setTask(prevTask =>
      prevTask.filter((_, i) => i !== index)
    );
  };

  // Move task up
  const moveTaskUp = (index) => {
    if (index > 0) {
      const updatedTasks = [...task];

      [updatedTasks[index], updatedTasks[index - 1]] =
        [updatedTasks[index - 1], updatedTasks[index]];

      setTask(updatedTasks);
    }
  };

  // Move task down
  const moveTaskDown = (index) => {
    if (index < task.length - 1) {
      const updatedTasks = [...task];

      [updatedTasks[index], updatedTasks[index + 1]] =
        [updatedTasks[index + 1], updatedTasks[index]];

      setTask(updatedTasks);
    }
  };

  return (
    <div>
      <h1>Todo List</h1>

      {/* Input + Add button */}
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter a new task"
      />

      <button onClick={handleAddTask}>
        Add Task
      </button>

      {/* Todo list */}
      <ul>
        {task.map((t, index) => (
          <li key={index}>
            {t}

            <button onClick={() => handleDeleteTask(index)}>
              Delete
            </button>

            <button onClick={() => moveTaskUp(index)}>
              👆
            </button>

            <button onClick={() => moveTaskDown(index)}>
              👇
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;