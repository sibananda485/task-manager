import { Request, Response } from "express";
import { prisma } from "..";
import { TaskSchema } from "../schemas/task";

export const handleGetTask = async (req: Request, res: Response) => {
  const pageIndex = +req.query.pageIndex!;
  const pageSize = +req.query.pageSize!;
  const user = req.user;
  const entity = await prisma.task.findMany({
    where: { user_id: user?.id },
    take: pageSize,
    skip: pageIndex * pageSize,
  });
  const rowCount = await prisma.task.count({
    where: { user_id: user?.id },
  });
  res.json({ entity, rowCount });
};

export const handleGetTaskById = async (req: Request, res: Response) => {
  try {
    const task = await prisma.task.findFirstOrThrow({
      where: {
        id: +req.params.id,
        user_id: req.user?.id,
      },
    });
    if (!task) {
      res.status(404).json({
        message: "Task not found",
      });
      return;
    }
    res.json(task);
  } catch (error) {
    res.json(error).status(404);
  }
};

export const handleCreateTask = async (req: Request, res: Response) => {
  try {
    TaskSchema.parse(req.body);
  } catch (error) {
    res.status(400).json({ message: "Schema validation error", error });
    return;
  }
  const taskWithSameTitle = await prisma.task.findFirst({
    where: {
      user_id: req.user?.id,
      title: req.body.title,
    },
  });
  if (taskWithSameTitle) {
    res.status(409).json({ message: "Task with same title already exists" });
    return;
  }
  const user = req.user;
  const task = await prisma.task.create({
    data: { ...req.body, user_id: user?.id },
  });
  res.status(201).json(task);
};

export const handleUpdateTask = async (req: Request, res: Response) => {
  const user = req.user;
  const task = await prisma.task.findFirst({
    where: {
      id: +req.params.id,
      user_id: user?.id,
    },
  });
  if (!task) {
    res.status(404).json({
      message: "Task not found",
    });
    return;
  }
  if (req.body.title) {
    const taskWithSameTitle = await prisma.task.findFirst({
      where: {
        id: { not: +req.params.id },
        user_id: req.user?.id,
        title: req.body.title,
      },
    });
    if (taskWithSameTitle) {
      res.status(409).json({ message: "Task with same title already exists" });
      return;
    }
  }
  const updatedTask = await prisma.task.update({
    where: {
      id: +req.params.id,
    },
    data: req.body,
  });
  res.status(201).json(updatedTask);
};

export const handleDeleteTask = async (req: Request, res: Response) => {
  const user = req.user;
  const task = await prisma.task.findFirst({
    where: {
      id: +req.params.id,
      user_id: user?.id,
    },
  });
  if (!task) {
    res.status(404).json({
      message: "Task not found",
    });
    return;
  }
  const deletedTask = await prisma.task.delete({
    where: {
      id: +req.params.id,
    },
  });
  res.status(200).json(deletedTask);
};
