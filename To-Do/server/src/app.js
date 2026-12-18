import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todoRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to MERN Todo API!",
    status: "Server is running"
  });
});
app.use("/api/todos", todoRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
