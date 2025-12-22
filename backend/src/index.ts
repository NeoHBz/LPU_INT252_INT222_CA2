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

// Health check route with verbose diagnostics
app.get("/health", async (_req, res) => {
  const memory = process.memoryUsage();

  try {
    const dbPingStart = Date.now();
    await prisma.$runCommandRaw({ ping: 1 });
    const dbPingMs = Date.now() - dbPingStart;

    res.json({
      status: "ok",
      message: "Service healthy",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      environment: config.nodeEnv,
      port: config.port,
      database: {
        internalUrl: config.databaseUrl,
        type: "MongoDB",
        status: "connected",
        pingMs: dbPingMs
      },
      memory: {
        rssMb: Math.round((memory.rss / 1024 / 1024) * 100) / 100,
        heapUsedMb: Math.round((memory.heapUsed / 1024 / 1024) * 100) / 100,
        heapTotalMb: Math.round((memory.heapTotal / 1024 / 1024) * 100) / 100,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Health check failed:", message);

    res.status(500).json({
      status: "error",
      message,
      timestamp: new Date().toISOString(),
    });
  }
});

// Root route
app.get("/", (_req, res) => {
  res.send("Server is running");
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
