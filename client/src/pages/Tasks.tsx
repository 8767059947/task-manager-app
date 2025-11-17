import { useEffect, useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function Tasks() {
  const { tasks, fetchTasks, createTask, deleteTask, updateTask } = useTasks();

  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-6 text-white">Your Tasks</h2>

      {/* Create Task */}
      <div className="flex gap-3 mb-6">
        <input
          className="flex-1 p-3 rounded-lg bg-gray-900 border border-gray-700 
                     text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-indigo-500"
          placeholder="New Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={() => {
            if (title.trim()) createTask({ title });
            setTitle("");
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t._id}
            className="bg-gray-900 border border-gray-700 p-4 rounded-lg 
                       flex justify-between items-center shadow-sm"
          >
            {editId === t._id ? (
              // Edit Mode
              <input
                className="flex-1 p-2 mr-3 bg-gray-800 border border-gray-600 rounded text-gray-200
                           focus:ring-2 focus:ring-indigo-500"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            ) : (
              // Normal View
              <p className="text-gray-200">{t.title}</p>
            )}

            <div className="flex gap-3">
              {editId === t._id ? (
                <>
                  {/* Save */}
                  <button
                    className="text-green-400 hover:text-green-500 transition font-medium"
                    onClick={() => {
                      updateTask(t._id, { title: editTitle });
                      setEditId(null);
                      setEditTitle("");
                    }}
                  >
                    Save
                  </button>

                  {/* Cancel */}
                  <button
                    className="text-gray-400 hover:text-gray-300 transition font-medium"
                    onClick={() => {
                      setEditId(null);
                      setEditTitle("");
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  {/* Edit */}
                  <button
                    className="text-yellow-400 hover:text-yellow-300 transition font-medium"
                    onClick={() => {
                      setEditId(t._id);
                      setEditTitle(t.title);
                    }}
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    className="text-red-400 hover:text-red-500 transition font-medium"
                    onClick={() => deleteTask(t._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
