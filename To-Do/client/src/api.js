const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || "Something went wrong");
  return payload;
}

export const todoApi = {
  list: (params = "") => request(`/todos${params}`),
  create: (data) => request("/todos", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => request(`/todos/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (id) => request(`/todos/${id}`, { method: "DELETE" })
};
