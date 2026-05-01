import React from "react";

export function TaskList({ tasks, user, onEdit, onDelete }) {
  return (
    <section className="tool-panel">
      <div className="panel-title-row">
        <h3>Task List</h3>
        <span className="counter-pill">{tasks.length} items</span>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks yet. Create your first one.</div>
        ) : (
          tasks.map((task) => {
            const owner = task.createdBy?.name || user?.name || "You";

            return (
              <article className="task-item" key={task._id}>
                <div className="task-top-row">
                  <h4>{task.title}</h4>
                  <div className="tag-row">
                    <span className={`tag status ${task.status}`}>{task.status}</span>
                    <span className={`tag priority ${task.priority}`}>{task.priority}</span>
                  </div>
                </div>
                <p>{task.description || "No description provided."}</p>
                <div className="task-bottom-row">
                  <span>Owner: {owner}</span>
                  <div className="action-row">
                    <button className="secondary-button" onClick={() => onEdit(task)}>
                      Edit
                    </button>
                    <button className="danger-button" onClick={() => onDelete(task._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
