import { useState } from "react";
import "./TaskForm.css";

function TaskForm() {
  const [task, setTask] = useState({
    Title: "",
    Description: "",
    Status: "Pending",
    DueDate: ""
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://localhost:44339/api/Task", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const result = await response.text();

      alert(result);

      setTask({
        Title: "",
        Description: "",
        Status: "Pending",
        DueDate: "",
      });

    } catch (error) {
      console.error(error);
      alert("Error adding task");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <label>Task Title</label>

      <input
        type="text"
        name="Title"
        placeholder="Enter task title"
        value={task.Title}
        onChange={handleChange}
        required
      />

      <label>Description</label>

      <textarea
        name="Description"
        placeholder="Enter description"
        value={task.Description}
        onChange={handleChange}
        required
      ></textarea>

      <label>Status</label>

      <select
        name="Status"
        value={task.Status}
        onChange={handleChange}
      >
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <label>Due Date</label>

      <input
        type="date"
        name="DueDate"
        value={task.DueDate}
        onChange={handleChange}
        required
      />

      <button type="submit">+</button>

    </form>
  );
}

export default TaskForm;