import express from "express";
import { scheduleController } from "./controllers/schedule-controller.js";
import { snapshotController } from "./controllers/snapshot-controller.js";

export const app = express();

app.use(express.json());
app.use("/cameras/schedules", scheduleController);
app.use("/cameras/snapshots", snapshotController);
