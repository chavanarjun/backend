const API_BASE_URL = "http://localhost:5000/api/v1";

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    ...options,
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }

  return payload;
};

export const apiClient = {
  register(body) {
    return request("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  login(body) {
    return request("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  getProfile(token) {
    return request("/auth/profile", {
      method: "GET",
      token,
    });
  },

  getTasks(token) {
    return request("/tasks", {
      method: "GET",
      token,
    });
  },

  createTask(body, token) {
    return request("/tasks", {
      method: "POST",
      body: JSON.stringify(body),
      token,
    });
  },

  updateTask(taskId, body, token) {
    return request(`/tasks/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify(body),
      token,
    });
  },

  deleteTask(taskId, token) {
    return request(`/tasks/${taskId}`, {
      method: "DELETE",
      token,
    });
  },
};

