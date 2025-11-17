import express from "express";
import { protect } from "../middleware/authMiddleware";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../controllers/taskController";

const router = express.Router();

router.get("/", protect, getTasks);
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
