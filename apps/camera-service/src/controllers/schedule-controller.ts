import express from "express";
import { CameraRepository } from "../repositories/camera-repository.js";

export const scheduleController = express.Router();
const repo = new CameraRepository();

scheduleController.get("/", async (req, res) => {
  try {
    const userId = req.query.userId as string;
    const schedules = await repo.findSchedulesByUser(userId);
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

scheduleController.post("/", async (req, res) => {
  try {
    const body = req.body;
    const schedule = await repo.createSchedule({
      userId: body.userId,
      cameraId: body.cameraId,
      intervalSeconds: body.intervalSeconds,
      isActive: body.isActive,
    });
    res.status(201).json(schedule);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

scheduleController.patch("/:scheduleId", async (req, res) => {
  try {
    const updated = await repo.updateSchedule(req.params.scheduleId, req.body);
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

scheduleController.delete("/:scheduleId", async (req, res) => {
  try {
    await repo.deleteSchedule(req.params.scheduleId);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});
