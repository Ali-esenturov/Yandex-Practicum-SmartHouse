import { Request, Response } from "express";
import { SensorsManager } from "../managers/sensors-manager.js";
import { SensorsRepository } from "../repositories/sensors-repository.js";
import { SchemaValidator } from "../validators/schema-validator.js";

const repo = new SensorsRepository();
const manager = new SensorsManager(repo);
const validator = new SchemaValidator();

function sanitize(sensor: any) {
  const copy = { ...sensor };
  delete copy._connection;
  return copy;
}

export class SensorsController {
  async createSensor(req: Request, res: Response) {
    try {
      const dto = req.body;
      validator.validateCreateSensor(dto);
      const sensor = await manager.createSensor(dto);
      res.status(201).json(sanitize(sensor));
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  async updateSensor(req: Request, res: Response) {
    const { sensorId } = req.params;
    const dto = req.body;
    try {
      validator.validateUpdateSensor(dto);
      const updated = await manager.updateSensor(sensorId, dto);
      if (!updated) return res.status(404).json({ message: "Sensor not found" });
      res.json(sanitize(updated));
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  async deleteSensor(req: Request, res: Response) {
    const ok = await manager.deleteSensor(req.params.sensorId);
    if (!ok) return res.status(404).json({ message: "Sensor not found" });
    res.status(204).send();
  }

  async getSensor(req: Request, res: Response) {
    const s = await manager.getSensor(req.params.sensorId);
    if (!s) return res.status(404).json({ message: "Sensor not found" });
    res.json(sanitize(s));
  }

  async getSensorsByUserAndType(req: Request, res: Response) {
    const userId = req.query.userId as string;
    const sensorType = req.query.sensorType as string;

    if (!userId) return res.status(400).json({ message: "userId required" });

    let sensors = [];

    if (!sensorType) {
      sensors = await manager.getSensorsByUser(userId);
    } else {
      sensors = await manager.getSensorsByUserAndType(userId, sensorType);
    }

    if (sensors.length === 0) return res.status(404).json({ message: "User not found or has no sensors" });
    res.json(sensors.map(sanitize)); 
  }

  async setConnection(req: Request, res: Response) {
    const { sensorId } = req.params;
    const { endpointUrl, authToken } = req.body;
    if (!endpointUrl || !authToken)
      return res.status(400).json({ message: "endpointUrl and authToken required" });
    const ok = await manager.setConnection(sensorId, endpointUrl, authToken);
    if (!ok) return res.status(404).json({ message: "Sensor not found" });
    res.json({ message: "Connection updated" });
  }
}

export const sensorsController = new SensorsController();
