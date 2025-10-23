import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app.js";

const port = 4002;
const app = createApp();

app.listen(port, () => {
  console.log(`Telemetry Service running on http://localhost:${port}/telemetry`);
});
