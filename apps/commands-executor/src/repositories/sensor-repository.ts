import { pool } from "../database/pool.js";

export class SensorsRepository {
  async getConnectionData(sensorId: string): Promise<{ endpointUrl: string; authToken: string } | null> {
    const result = await pool.query(
      "SELECT endpoint_url, auth_token FROM sensors WHERE id = $1",
      [sensorId]
    );
    if (!result.rows[0]) return null;
    return {
      endpointUrl: result.rows[0].endpoint_url,
      authToken: result.rows[0].auth_token
    };
  }
}
