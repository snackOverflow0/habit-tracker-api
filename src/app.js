import express from "express";
import cors from "cors";

import authRoutes from "./routes/user.routes.js";
import habitRoutes from "./routes/habit.routes.js";
import logRoutes from "./routes/habitLog.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/habits", habitRoutes);
app.use("/logs", logRoutes);

export default app;