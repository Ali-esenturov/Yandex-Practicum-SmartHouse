import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app.js";

const port = process.env.PORT || 4003;
const app = createApp();

app.listen(port, () => {
  console.log(`Commands-Executor Service running on http://localhost:${port}/commands`);
});
