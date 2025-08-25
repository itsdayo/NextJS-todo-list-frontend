// taskService.js
import api from "../api/axiosInstance";

export const createTask = async (title, color) => {
  try {
    const response = await api.post("/task", { title, color });
    return response.data;
  } catch (error) {
    console.error("Error creating task", error);
    throw error;
  }
};

export const getTask = async (id) => {
  try {
    const response = await api.get(`/task/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching task", error);
    throw error;
  }
};

export const updateTask = async (id, updates) => {
  try {
    const response = await api.put(`/task/${id}`, updates);
    return response.data;
  } catch (error) {
    console.error("Error updating task", error);
    throw error;
  }
};

export const toggleCompleted = async (id, status) => {
  try {
    const response = await api.put(`/task/completed/${id}`, {
      completed: status,
    });
    return response.data;
  } catch (error) {
    console.error("Error updating task", error);
    throw error;
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/task/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting task", error);
    throw error;
  }
};

export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};
