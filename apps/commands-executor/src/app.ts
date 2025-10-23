import express from "express";
import { commandsRouter } from "./controllers/command-controller.js";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/commands", commandsRouter);
  return app;
}
