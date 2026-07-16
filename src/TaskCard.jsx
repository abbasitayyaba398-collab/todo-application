import { useState } from "react";
import "./TaskCard.css";

function TaskCard({ task, onTaskChanged }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    Title: task.Title,
    Description: task.Description,
    Status: task.Status,
    DueDate: task.DueDate ? task.DueDate.split("T")[0] : "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const response = await fetch(
        `https://localhost:44339/api/Task/${task.Id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Title: formData.Title,
            Description: formData.Description,
            Status: formData.Status,
            DueDate: formData.DueDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      setIsEditing(false);
      onTaskChanged(); // refresh list
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      Title: task.Title,
      Description: task.Description,
      Status: task.Status,
      DueDate: task.DueDate ? task.DueDate.split("T")[0] : "",
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${task.Title}"?`)) return;

    try {
      const response = await fetch(
        `https://localhost:44339/api/Task/${task.Id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      onTaskChanged();
    } catch (err) {
      alert(err.message);
    }
  };

  if (isEditing) {
    return (
      <div className="task-card editing">
        <input
          type="text"
          name="Title"
          value={formData.Title}
          onChange={handleChange}
          placeholder="Title"
        />

        <textarea
          name="Description"
          value={formData.Description}
          onChange={handleChange}
          placeholder="Description"
        />

        <select name="Status" value={formData.Status} onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="date"
          name="DueDate"
          value={formData.DueDate}
          onChange={handleChange}
        />

        <div className="buttons">
          <button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </button>
          <button onClick={handleCancel} disabled={saving}>
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-card">
      <h3>{task.Title}</h3>
      <p>{task.Description}</p>
      <span>{task.Status}</span>
      <p>Due: {task.DueDate ? new Date(task.DueDate).toLocaleDateString() : "N/A"}</p>

      <div className="buttons">
        <button title="Edit" onClick={() => setIsEditing(true)}>✏️</button>
        <button title="Delete" onClick={handleDelete}>🗑️</button>
      </div>
    </div>
  );
}

export default TaskCard;