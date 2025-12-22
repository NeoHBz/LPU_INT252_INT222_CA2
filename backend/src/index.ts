import express, { type Express } from "express";
import cors from "cors";

import { config } from "./config/index.js";
import prisma from "./config/database.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import activityRoutes from "./routes/activity.routes.js";
import timetableRoutes from "./routes/timetable.routes.js";

const app: Express = express();

// Middleware
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.get("/", (_req, res) => {
  res.json({ message: "Smart Timetable Generator API" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/timetable", timetableRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = config.port;

const startServer = async () => {
  try {
    // Test database connection
    await prisma.$connect();
    console.info("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.info(`🚀 Server running on http://localhost:${PORT}`);
      console.info(`📝 Environment: ${config.nodeEnv}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.info("SIGTERM received, closing server gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.info("SIGINT received, closing server gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

startServer();

export default app;
