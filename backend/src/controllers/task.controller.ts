import { Response } from "express";
import prisma from "../prisma";
import { AuthRequest } from "../middlewares/auth.middleware";

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title } = req.body;

  const task = await prisma.task.create({
    data: { title, userId: req.userId! },
  });

  res.status(201).json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const { page = "1", search = "" } = req.query;
  const pageNumber = parseInt(page as string);

  const tasks = await prisma.task.findMany({
    where: {
      userId: req.userId,
      title: { contains: search as string },
    },
    skip: (pageNumber - 1) * 5,
    take: 5,
  });

  res.json(tasks);
};

export const toggleTask = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return res.status(404).json({ message: "Task not found" });

  const updated = await prisma.task.update({
    where: { id },
    data: { completed: !task.completed },
  });

  res.json(updated);
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  await prisma.task.delete({ where: { id } });
  res.json({ message: "Task deleted" });
};
