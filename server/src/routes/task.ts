import { Router } from "express";
import {
  handleCreateTask,
  handleDeleteTask,
  handleGetTask,
  handleUpdateTask,
  handleGetTaskById,
} from "../controllers/task";
import { userMiddleWare } from "../middleware/userMiddleware";

export const taskRouter = Router();

taskRouter.get("/", [userMiddleWare], handleGetTask);
taskRouter.get("/:id", [userMiddleWare], handleGetTaskById);
taskRouter.post("/", [userMiddleWare], handleCreateTask);
taskRouter.patch("/:id", [userMiddleWare], handleUpdateTask);
taskRouter.delete("/:id", [userMiddleWare], handleDeleteTask);
