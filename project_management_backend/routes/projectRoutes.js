import express from "express";
import {
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
  getProjects,
} from "../controllers/projectController.js";
import { authenticateToken } from "../auth.middleware.js";

const router = express.Router();

router.use(authenticateToken);

router.post("/", createProject);
router.get("/", getProjects);
router.get("/:id", getProjectById);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

export default router;