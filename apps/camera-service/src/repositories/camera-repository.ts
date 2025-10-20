import { db } from "../db/knex.js";

export class CameraRepository {
  async findSchedulesByUser(userId: string) {
    return db("camera_schedules").where({ user_id: userId }).select("*");
  }

  async createSchedule(data: {
    userId: string;
    cameraId: string;
    intervalSeconds: number;
    isActive?: boolean;
  }) {
    const [row] = await db("camera_schedules")
      .insert({
        user_id: data.userId,
        camera_id: data.cameraId,
        interval_seconds: data.intervalSeconds,
        is_active: data.isActive ?? true,
      })
      .returning("*");

    return row;
  }

  async findDueSchedules() {
    const rows = await db("camera_schedules")
      .select("*")
      .where("is_active", true)
      .andWhere((qb) => {
        qb.whereNull("last_snapshot_at").orWhereRaw(
          `EXTRACT(EPOCH FROM (NOW() - last_snapshot_at)) >= interval_seconds`
        );
      });

    return rows;
  }

  async updateSchedule(scheduleId: string, updates: Partial<{ intervalSeconds: number; isActive: boolean }>) {
    const [row] = await db("camera_schedules")
      .where({ id: scheduleId })
      .update({
        interval_seconds: updates.intervalSeconds,
        is_active: updates.isActive,
      })
      .returning("*");
    return row;
  }

  async deleteSchedule(scheduleId: string) {
    await db("camera_schedules").where({ id: scheduleId }).del();
  }

  async updateLastSnapshotAt(scheduleId: string, timestamp: Date) {
    await db("camera_schedules").where({ id: scheduleId }).update({ last_snapshot_at: timestamp });
  }
}
