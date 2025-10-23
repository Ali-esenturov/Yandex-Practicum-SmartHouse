import express from "express";
import { TelemetryManager } from "../managers/telemetry-manager.js";
import { TelemetryRepository } from "../repositories/telemetry-repository.js";
import { SensorClient } from "../services/sensor-client-service.js";

const repo = new TelemetryRepository();
const client = new SensorClient();
const manager = new TelemetryManager(repo, client);

export const telemetryRouter = express.Router();

telemetryRouter.get("/sensors/:sensorId/state", async (req, res) => {
  const state = await manager.getSensorState(req.params.sensorId);
  if (!state) return res.status(404).send("Sensor not found");
  res.json(state);
});

telemetryRouter.get("/sensors", async (req, res) => {
  const { userId, sensorType } = req.query;
  if (!userId || typeof userId !== "string") return res.status(400).send("Missing userId");

  if (!sensorType) {
    const states = await manager.getSensorsStateByUser(userId);
    return res.json(states);
  }

  const states = await manager.getSensorsStateByUserAndType(userId, sensorType as string);
  return res.json(states);
});
