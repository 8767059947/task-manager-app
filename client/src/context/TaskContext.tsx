import { createContext, useContext, useState } from "react";
import api from "../api/axiosConfig";

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: string;
}

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  fetchTasks: () => Promise<void>;
  createTask: (task: Partial<Task>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  // GET TASKS
  const fetchTasks = async () => {
    setLoading(true);
    const res = await api.get("/tasks");
    setTasks(res.data);
    setLoading(false);
  };

  // CREATE TASK
  const createTask = async (task: Partial<Task>) => {
    const res = await api.post("/tasks", task);
    setTasks((prev) => [...prev, res.data]);
  };

  // UPDATE TASK
  const updateTask = async (id: string, updates: Partial<Task>) => {
    const res = await api.put(`/tasks/${id}`, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
  };

  // DELETE TASK
  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <TaskContext.Provider
      value={{ tasks, loading, fetchTasks, createTask, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be inside TaskProvider");
  return ctx;
};
