import express from "express";
import { SensorsRepository } from "../repositories/sensor-repository.js";
import { CommandSimulatorService } from "../services/command-simulator-service.js";

const mockedSensorEndpointUrl = 'mockedEndpointUrl';
const mockedAuthToken = 'mockedAuthToken';

const repo = new SensorsRepository();
const simulator = new CommandSimulatorService();

export const commandsRouter = express.Router();

commandsRouter.put("/gates/:sensorId/state", async (req, res) => {
  const { sensorId } = req.params;
  const dto = req.body;
  const conn = await repo.getConnectionData(sensorId);
  if (!conn) return res.status(404).send("Sensor not found");
  const result = await simulator.sendGateCommand(sensorId, dto, mockedSensorEndpointUrl, mockedAuthToken);
  res.json(result);
});

commandsRouter.put("/lights/:sensorId/state", async (req, res) => {
  const { sensorId } = req.params;
  const dto = req.body;
  const conn = await repo.getConnectionData(sensorId);
  if (!conn) return res.status(404).send("Sensor not found");
  const result = await simulator.sendLightCommand(sensorId, dto, mockedSensorEndpointUrl, mockedAuthToken);
  res.json(result);
});

commandsRouter.put("/temperature/:sensorId/state", async (req, res) => {
  const { sensorId } = req.params;
  const dto = req.body;
  const conn = await repo.getConnectionData(sensorId);
  if (!conn) return res.status(404).send("Sensor not found");
  const result = await simulator.sendTemperatureCommand(sensorId, dto, mockedSensorEndpointUrl, mockedAuthToken);
  res.json(result);
});
