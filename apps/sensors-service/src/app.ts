import express from "express";
import sensorsRouter from "./routes/sensors.js";
import { errorHandler } from "./middleware/error-handler.js";

export default function createApp(basePath = "/sensors") {
  const app = express();
  app.use(express.json());
  app.use(basePath, sensorsRouter);
  app.use(errorHandler);
  return app;
}
