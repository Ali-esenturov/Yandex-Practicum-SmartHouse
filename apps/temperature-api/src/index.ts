import express from "express";

const app = express();
const port = 8081;

function getRandomTemperature(): number {
  return parseFloat((10 + Math.random() * 30).toFixed(2));
}

function getTimestamp(): string {
  return new Date().toISOString();
}

const sensorDescriptions: Record<string, string> = {
  "1": "Temperature sensor in Living Room",
  "2": "Temperature sensor in Bedroom",
  "3": "Temperature sensor in Kitchen",
  "0": "Unknown sensor",
};

const sensorTypes: Record<string, string> = {
  "1": "thermometer",
  "2": "thermometer",
  "3": "thermometer",
  "0": "unknown",
};

const sensorIdToLocation: Record<string, string> = {
  "1": "Living Room",
  "2": "Bedroom",
  "3": "Kitchen",
  "0": "Unknown",
};

const locationToSensorId: Record<string, string> = {
  "Living Room": "1",
  "Bedroom": "2",
  "Kitchen": "3",
  "Unknown": "0",
};


app.get("/temperature", (req, res) => {
  let location = (req.query.location as string) || "Unknown";

  const sensorId = locationToSensorId[location] || "0";

  const response = {
    value: getRandomTemperature(),
    unit: "C",
    timestamp: getTimestamp(),
    location,
    status: "ok",
    sensor_id: sensorId,
    sensor_type: sensorTypes[sensorId] || "unknown",
    description: sensorDescriptions[sensorId] || "Unknown sensor",
  };

  res.json(response);
});

app.get("/temperature/:sensorId", (req, res) => {
  const sensorId = req.params.sensorId || "0";

  const location = sensorIdToLocation[sensorId] || "Unknown";

  const response = {
    value: getRandomTemperature(),
    unit: "C",
    timestamp: getTimestamp(),
    location,
    status: "ok",
    sensor_id: sensorId,
    sensor_type: sensorTypes[sensorId] || "unknown",
    description: sensorDescriptions[sensorId] || "Unknown sensor",
  };

  res.json(response);
});

app.listen(port, () => {
  console.log(`Temperature API running at http://localhost:${port}`);
});
