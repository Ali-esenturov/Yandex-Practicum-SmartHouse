import dotenv from "dotenv";
import { app } from "./app.js";
import { Scheduler } from "./services/scheduler.js";

dotenv.config();

const port = process.env.PORT || 4004;
app.listen(port, () => {
  console.log(`📷 Camera Service running on port ${port}`);
});

new Scheduler({ intervalMs: Number(process.env.SCHEDULER_INTERVAL_MS) }).start();
