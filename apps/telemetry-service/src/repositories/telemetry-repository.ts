import { pool } from "../database/pool.js";
import { SensorEntity } from "../entities/sensor-entity.js";

export class TelemetryRepository {
  async findSensorById(sensorId: string): Promise<SensorEntity | null> {
    const result = await pool.query("SELECT * FROM sensors WHERE id = $1", [sensorId]);
    const row = result.rows[0];
    if (!row) return null;
    return {
      id: row.id,
      userId: row.user_id,
      name: row.name,
      type: row.type,
      location: row.location,
    };
  }

  async findSensorsByUserId(userId: string): Promise<SensorEntity[]> {
  const result = await pool.query(
    "SELECT * FROM sensors WHERE user_id = $1 AND type = ANY($2::text[])",
    [userId, ['gate', 'light', 'temperature']]
  );
  return result.rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      name: row.name,
      type: row.type,
      location: row.location,
    }));
  }

  async findSensorsByUserIdAndType(userId: string, type: string): Promise<SensorEntity[]> {
    const result = await pool.query(
      "SELECT * FROM sensors WHERE user_id = $1 AND type = $2",
      [userId, type]
    );
    return result.rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      name: row.name,
      type: row.type,
      location: row.location,
    }));
  }
}
