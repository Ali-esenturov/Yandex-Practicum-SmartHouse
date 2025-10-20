import express, { Request, Response } from "express";
import { SnapshotService } from "../services/snapshot-service.js";

export const snapshotController = express.Router();
const snapshotService = new SnapshotService();

snapshotController.get("/live/:cameraId", async (req: Request, res: Response) => {
  try {
    const { cameraId } = req.params;
    const buffer = await snapshotService.getLiveSnapshot(cameraId);
    res.setHeader("Content-Type", "image/jpeg");
    res.send(buffer);
  } catch (err: any) {
    console.error(err);
    res.status(404).json({ error: err.message });
  }
});

snapshotController.get("/history/:cameraId", async (req: Request, res: Response) => {
  try {
    const { cameraId } = req.params;
    const { from, to } = req.query;
    const history = await snapshotService.getHistory(
      cameraId,
      new Date(from as string),
      new Date(to as string)
    );
    res.json(history);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
