import express from "express";
import { auth } from "../middlewares/auth.js";
import {
  createHabit,
  getHabits,
  deleteHabit
} from "../controllers/habit.controller.js";

const router = express.Router();

router.post("/", auth, createHabit);
router.get("/", auth, getHabits);
router.delete("/:id", auth, deleteHabit);

export default router;