import { TelemetryRepository } from "../repositories/telemetry-repository.js";
import { SensorClient } from "../services/sensor-client-service.js";
import { SensorState } from "../dtos/sensor-state-dto.js";

export class TelemetryManager {
  constructor(
    private repo: TelemetryRepository,
    private client: SensorClient
  ) {}

  async getSensorState(sensorId: string): Promise<SensorState | null> {
    const sensor = await this.repo.findSensorById(sensorId);
    if (!sensor) return null;
    return this.client.fetchCurrentState(sensor);
  }

  async getSensorsStateByUser(userId: string): Promise<SensorState[]> {
    const sensors = await this.repo.findSensorsByUserId(userId);
    const states = await Promise.all(sensors.map((s) => this.client.fetchCurrentState(s)));
    return states;
  }

  async getSensorsStateByUserAndType(userId: string, type: string): Promise<SensorState[]> {
    const sensors = await this.repo.findSensorsByUserIdAndType(userId, type);
    const states = await Promise.all(sensors.map((s) => this.client.fetchCurrentState(s)));
    return states;
  }
}
