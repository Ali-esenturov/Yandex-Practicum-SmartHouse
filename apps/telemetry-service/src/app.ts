import express from "express";
import { telemetryRouter } from "./controllers/telemetry-controller.js";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/telemetry", telemetryRouter);
  return app;
}
