import express from "express";
import { sensorsController } from "../controllers/sensors-controller.js";

const router = express.Router();

router.get("/", sensorsController.getSensorsByUserAndType.bind(sensorsController));
router.post("/", sensorsController.createSensor.bind(sensorsController));
router.get("/:sensorId", sensorsController.getSensor.bind(sensorsController));
router.put("/:sensorId", sensorsController.updateSensor.bind(sensorsController));
router.delete("/:sensorId", sensorsController.deleteSensor.bind(sensorsController));
router.put("/:sensorId/connection", sensorsController.setConnection.bind(sensorsController));

export default router;
