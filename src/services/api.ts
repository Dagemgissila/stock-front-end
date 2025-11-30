import axios from "axios";
import { Labour, StockItem } from "@/types";
import { User } from "@/context/UserContext";

const api = axios.create({
  baseURL: "http://localhost:3000/api/v1",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response, // Success → just pass through

  (error) => {
    // Only react to 401 Unauthorized
    if (error.response?.status === 401) {
      // Optional: trigger your logout logic from AuthContext if you want toast
      // But simplest & safest: just redirect
      localStorage.removeItem("user");
      window.location.href = "/login";
      return Promise.reject(error); // don't continue
    }

    // For all other errors (400, 403, 404, 500, network error, etc.)
    // Just reject normally so your components can catch and show toast/message
    return Promise.reject(error);
  }
);




// Labour API calls
export const labourApi = {
  getAll: async (): Promise<Labour[]> => {
    const response = await api.get("/labours");
    return response.data.data;
  },

  getById: async (id: string): Promise<Labour> => {
    const response = await api.get(`/labours/${id}`);
    return response.data;
  },

  create: async (labour: Omit<Labour, "id">): Promise<Labour> => {
    const response = await api.post("/labours", labour, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    return response.data;
  },

  update: async (id: string, labour: Partial<Labour>): Promise<Labour> => {
    const response = await api.put(`/labours/${id}`, labour, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/labours/${id}`);
  },
};

// Stock Item API calls
export const itemApi = {
  getAll: async (): Promise<StockItem[]> => {
    const response = await api.get("/items");
    return response.data;
  },

  getById: async (id: string): Promise<StockItem> => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  },

  create: async (item: Omit<StockItem, "id">): Promise<StockItem> => {
    const response = await api.post("/items", item);
    return response.data;
  },

  update: async (id: string, item: Partial<StockItem>): Promise<StockItem> => {
    const response = await api.put(`/items/${id}`, item);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/items/${id}`);
  },
};

// User API calls
export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get("/users");
    return response.data;
  },

  getById: async (id: string): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  create: async (user: Omit<User, "id">): Promise<User> => {
    const response = await api.post("/users", user);
    return response.data;
  },

  update: async (id: string, user: Partial<User>): Promise<User> => {
    const response = await api.put(`/users/${id}`, user);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};

export default api;
