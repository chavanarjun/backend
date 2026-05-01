import React, { useState } from "react";

export function TaskForm({ initialValues, editingTask, onCancel, onSubmit, loading }) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <section className="tool-panel">
      <div className="panel-title-row">
        <h3>{editingTask ? "Edit Task" : "Create Task"}</h3>
        {editingTask ? (
          <button className="secondary-button" onClick={onCancel} type="button">
            Cancel
          </button>
        ) : null}
      </div>

      <form className="stacked-form" onSubmit={handleSubmit}>
        <label>
          <span>Title</span>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Add task title"
            required
          />
        </label>

        <label>
          <span>Description</span>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the task"
          />
        </label>

        <div className="inline-grid">
          <label>
            <span>Status</span>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </label>

          <label>
            <span>Priority</span>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "Saving..." : editingTask ? "Update task" : "Create task"}
        </button>
      </form>
    </section>
  );
}
