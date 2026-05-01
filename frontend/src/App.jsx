import React, { useEffect, useMemo, useState } from "react";

import { AuthForm } from "./components/AuthForm.jsx";
import { TaskForm } from "./components/TaskForm.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { apiClient } from "./services/api.js";

const emptyTask = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
};

function App() {
  const [mode, setMode] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  const showMessage = (type, text) => {
    setMessage({ type, text });
  };

  const persistSession = (sessionToken, sessionUser) => {
    setToken(sessionToken);
    setUser(sessionUser);
    localStorage.setItem("token", sessionToken);
    localStorage.setItem("user", JSON.stringify(sessionUser));
  };

  const clearSession = () => {
    setToken("");
    setUser(null);
    setTasks([]);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const loadProfile = async (authToken) => {
    const response = await apiClient.getProfile(authToken);
    setUser(response.data);
    localStorage.setItem("user", JSON.stringify(response.data));
  };

  const loadTasks = async (authToken = token) => {
    const response = await apiClient.getTasks(authToken);
    setTasks(response.data);
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    loadProfile(token).catch(() => {
      clearSession();
    });
    loadTasks(token).catch(() => {
      showMessage("error", "Unable to load tasks");
    });
  }, [token]);

  const handleAuth = async (payload) => {
    setLoading(true);

    try {
      const response =
        mode === "register"
          ? await apiClient.register(payload)
          : await apiClient.login(payload);

      persistSession(response.data.token, response.data.user);
      showMessage("success", response.message);
    } catch (error) {
      showMessage("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTask = async (payload) => {
    setLoading(true);

    try {
      if (editingTask) {
        await apiClient.updateTask(editingTask._id, payload, token);
        showMessage("success", "Task updated successfully");
      } else {
        await apiClient.createTask(payload, token);
        showMessage("success", "Task created successfully");
      }

      setEditingTask(null);
      await loadTasks();
    } catch (error) {
      showMessage("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setLoading(true);

    try {
      await apiClient.deleteTask(taskId, token);
      showMessage("success", "Task deleted successfully");
      await loadTasks();
    } catch (error) {
      showMessage("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearSession();
    setEditingTask(null);
    showMessage("success", "Logged out");
  };

  return (
    <div className="app-shell">
      <main className="app-layout">
        <section className="hero-panel">
          <p className="eyebrow">Backend Developer Intern Assignment</p>
          <h1>Secure Task API Demo</h1>
          <p className="supporting-copy">
            Register, sign in, and test protected CRUD APIs with JWT authentication and role-based access.
          </p>
          <div className="meta-list">
            <span>Versioned API</span>
            <span>JWT Auth</span>
            <span>MongoDB Schema</span>
            <span>Swagger Docs</span>
          </div>
        </section>

        <section className="workspace-panel">
          <div className="panel-header">
            <div>
              <h2>{isAuthenticated ? "Dashboard" : "Authentication"}</h2>
              <p>
                {isAuthenticated
                  ? `Signed in as ${user?.name || "user"} (${user?.role || "user"})`
                  : "Use the form below to register or log in."}
              </p>
            </div>
            {isAuthenticated ? (
              <button className="secondary-button" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <div className="segmented-control">
                <button
                  className={mode === "login" ? "active" : ""}
                  onClick={() => setMode("login")}
                >
                  Login
                </button>
                <button
                  className={mode === "register" ? "active" : ""}
                  onClick={() => setMode("register")}
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {message.text ? <div className={`banner ${message.type}`}>{message.text}</div> : null}

          {!isAuthenticated ? (
            <AuthForm mode={mode} onSubmit={handleAuth} loading={loading} />
          ) : (
            <div className="dashboard-grid">
              <TaskForm
                key={editingTask?._id || "new"}
                initialValues={editingTask || emptyTask}
                editingTask={editingTask}
                onCancel={() => setEditingTask(null)}
                onSubmit={handleSaveTask}
                loading={loading}
              />
              <TaskList
                tasks={tasks}
                user={user}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
              />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
