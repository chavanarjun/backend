import mongoose from "mongoose";

import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

const canManageTask = (user, task) =>
  user.role === "admin" || task.createdBy.toString() === user.userId;

export const getTasks = asyncHandler(async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { createdBy: req.user.userId };
  const tasks = await Task.find(filter)
    .populate("createdBy", "name email role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({
    ...req.body,
    createdBy: req.user.userId,
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task,
  });
});

export const getTaskSummary = asyncHandler(async (_req, res) => {
  const summary = await Task.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    data: summary,
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError("Invalid task id", 400);
  }

  const task = await Task.findById(req.params.id).populate("createdBy", "name email role");
  if (!task) {
    throw new AppError("Task not found", 404);
  }

  if (!canManageTask(req.user, task)) {
    throw new AppError("You are not allowed to access this task", 403);
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError("Invalid task id", 400);
  }

  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new AppError("Task not found", 404);
  }

  if (!canManageTask(req.user, task)) {
    throw new AppError("You are not allowed to update this task", 403);
  }

  Object.assign(task, req.body);
  await task.save();

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError("Invalid task id", 400);
  }

  const task = await Task.findById(req.params.id);
  if (!task) {
    throw new AppError("Task not found", 404);
  }

  if (!canManageTask(req.user, task)) {
    throw new AppError("You are not allowed to delete this task", 403);
  }

  await task.deleteOne();

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
});
