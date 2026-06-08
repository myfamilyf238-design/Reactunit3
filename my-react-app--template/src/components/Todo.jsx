import { useState } from "react";

function Todo() {
  // State for task list
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Complete Assignment 5",
      completed: false,
    },
  ]);

  // State for input field
  const [newTask, setNewTask] = useState("");

  // Handle input change
  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  // Add new task
  const handleAdd = () => {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Delete task
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  };

  // Toggle completed
  const handleCheck = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            completed: !task.completed,
          }
        : task
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h1>To Do List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task"
          value={newTask}
          onChange={handleChange}
        />

        <button onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() =>
                handleCheck(task.id)
              }
            />

            <span
              className={
                task.completed ? "check" : ""
              }
            >
              {task.text}
            </span>

            <button
              onClick={() =>
                handleDelete(task.id)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;