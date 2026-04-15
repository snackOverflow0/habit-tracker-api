import express from "express";
import { auth } from "../middlewares/auth.js";
import {
  completeHabit,
  getLogs
} from "../controllers/habitLog.controller.js";

const router = express.Router();

router.post("/:id/complete", auth, completeHabit);
router.get("/:id", auth, getLogs);

export default router;