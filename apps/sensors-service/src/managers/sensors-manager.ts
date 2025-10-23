import { CreateSensorDto } from "../dto/create-sensor-dto.js";
import { UpdateSensorDto } from "../dto/update-sensor-dto.js";
import { SensorsRepository } from "../repositories/sensors-repository.js";
import { SensorEntity } from "../entities/sensor-entity.js";
import { encryptText } from "../utils/crypto.js";

export class SensorsManager {
  constructor(private repo: SensorsRepository) {}

  async createSensor(dto: CreateSensorDto): Promise<SensorEntity> {
    return this.repo.insert(dto);
  }

  async updateSensor(id: string, dto: UpdateSensorDto): Promise<SensorEntity | null> {
    return this.repo.update(id, dto);
  }

  async deleteSensor(id: string): Promise<boolean> {
    return this.repo.delete(id);
  }

  async getSensor(id: string): Promise<SensorEntity | null> {
    return this.repo.findById(id);
  }

  async getSensorsByUser(userId: string): Promise<SensorEntity[]> {
    return this.repo.findByUserId(userId);
  }

  async getSensorsByUserAndType(userId: string, sensorType: string): Promise<SensorEntity[]> {
    return this.repo.findByUserIdAndSensorType(userId, sensorType);
  }

  async setConnection(id: string, endpointUrl: string, authToken: string): Promise<boolean> {
    const encrypted = encryptText(authToken);
    const sensor = await this.repo.findById(id);
    if (!sensor) return false;
    await this.repo.setConnectionCreds(id, { endpointUrl, authToken: encrypted.data });
    return true;
  }
}
