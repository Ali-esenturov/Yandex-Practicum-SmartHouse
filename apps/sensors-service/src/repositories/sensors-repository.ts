import { db } from "../database/knex.js";
import { CreateSensorDto } from "../dto/create-sensor-dto.js";
import { SensorEntity } from "../entities/sensor-entity.js";

export class SensorsRepository {
  private readonly tableName = "sensors";

  async insert(sensor: CreateSensorDto): Promise<SensorEntity> {
    const { userId, ...data } = sensor;

    const [created] = await db(this.tableName)
      .insert({ ...data, user_id: userId })
      .returning("*");
    return created;
  }

  async update(id: string, sensor: Partial<SensorEntity>): Promise<SensorEntity | null> {
    const [updated] = await db(this.tableName)
      .where({ id })
      .update(sensor)
      .returning("*");
    return updated ?? null;
  }

  async setConnectionCreds(id: string, creds: { endpointUrl: string, authToken: string }): Promise<SensorEntity | null> {
    const [updated] = await db(this.tableName)
      .where({ id })
      .update({ endpoint_url: creds.endpointUrl, auth_token: creds.authToken })
      .returning("*");
    return updated ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const deleted = await db(this.tableName).where({ id }).delete();
    return deleted > 0;
  }

  async findById(id: string): Promise<SensorEntity | null> {
    const sensor = await db(this.tableName).where({ id }).first();
    return sensor ?? null;
  }

  async findByUserId(userId: string): Promise<SensorEntity[]> {
    return await db(this.tableName).where({ user_id: userId }).select();
  }

  async findByUserIdAndSensorType(userId: string, sensorType: string): Promise<SensorEntity[]> {
    return await db(this.tableName).where({
      user_id: userId,
      type: sensorType
    }).select();
  }
}
