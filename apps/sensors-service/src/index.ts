import dotenv from "dotenv";
dotenv.config();
import createApp from "./app.js";

const PORT = 4001;
const BASE_PATH = "/sensors";

const app = createApp(BASE_PATH);
app.listen(PORT, () => console.log(`Sensors Service running at http://localhost:${PORT}${BASE_PATH}`));
