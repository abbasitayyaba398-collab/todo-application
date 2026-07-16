import { useState, useEffect } from "react";
import "./TaskList.css";
import TaskCard from "./TaskCard";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://localhost:44339/api/Task");

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter(
    (task) =>
      task.Title?.toLowerCase().includes(search.toLowerCase()) ||
      task.Description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="task-list">
      <div className="header">
        <h2 className="dashboard-title">Active Dashboard</h2>

        <input
          type="text"
          className="search-bar"
          placeholder="Search by Title or Description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading tasks...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && filteredTasks.length === 0 && (
        <p>No tasks found.</p>
      )}

      {!loading &&
        !error &&
        filteredTasks.map((task) => (
          <TaskCard key={task.Id} task={task} onTaskChanged={fetchTasks} />
        ))}
    </div>
  );
}

export default TaskList;