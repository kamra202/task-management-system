import express from "express";
import {
  createTask,
  getTasks,
  toggleTask,
  deleteTask,
} from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = express.Router();

router.get("/", authMiddleware, getTasks);
router.post("/", authMiddleware, createTask);
router.patch("/:id/toggle", authMiddleware, toggleTask);
router.delete("/:id", authMiddleware, deleteTask);

export default router;
