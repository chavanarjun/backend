import { Router } from "express";
import { body, param } from "express-validator";

import {
  createTask,
  deleteTask,
  getTaskById,
  getTaskSummary,
  getTasks,
  updateTask,
} from "../controllers/taskController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";

const taskRoutes = Router();

taskRoutes.use(authenticate);

/**
 * @swagger
 * /api/v1/tasks/admin/summary:
 *   get:
 *     summary: Get task status summary (admin only)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task summary
 */
taskRoutes.get("/admin/summary", authorize("admin"), getTaskSummary);

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get tasks
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Task list
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskRequest'
 *     responses:
 *       201:
 *         description: Task created
 */
taskRoutes
  .route("/")
  .get(getTasks)
  .post(
    [
      body("title").trim().isLength({ min: 1, max: 120 }),
      body("description").optional().trim().isLength({ max: 500 }),
      body("status").optional().isIn(["pending", "in_progress", "completed"]),
      body("priority").optional().isIn(["low", "medium", "high"]),
      validateRequest,
    ],
    createTask,
  );

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     summary: Get a task by id
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task found
 *   patch:
 *     summary: Update a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 */
taskRoutes
  .route("/:id")
  .get([param("id").trim().notEmpty(), validateRequest], getTaskById)
  .patch(
    [
      param("id").trim().notEmpty(),
      body("title").optional().trim().isLength({ min: 1, max: 120 }),
      body("description").optional().trim().isLength({ max: 500 }),
      body("status").optional().isIn(["pending", "in_progress", "completed"]),
      body("priority").optional().isIn(["low", "medium", "high"]),
      validateRequest,
    ],
    updateTask,
  )
  .delete([param("id").trim().notEmpty(), validateRequest], deleteTask);

export { taskRoutes };
