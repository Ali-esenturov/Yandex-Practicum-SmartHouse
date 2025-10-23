import { SensorEntity } from "../entities/sensor-entity.js";
import { SensorState, GateState, LightState, TemperatureState } from "../dtos/sensor-state-dto.js";

export class SensorClient {
  async fetchCurrentState(sensor: SensorEntity): Promise<SensorState> {
    const now = new Date().toISOString();

    const commonBody = {
      sensorId: sensor.id,
      type: sensor.type,
      name: sensor.name,
      location: sensor.location,
      timestamp: now,
    };

    switch (sensor.type) {
      case "gate":
        const gateState: GateState = {
          ...commonBody,
          state: Math.random() > 0.5 ? "open" : "closed",
        };
        return gateState;

      case "light":
        const lightState: LightState = {
          ...commonBody,
          state: Math.random() > 0.5 ? "on" : "off",
        };
        return lightState;

      case "temperature":
        const state = Math.random() > 0.3 ? "on" : "off";
        const value = state === 'on' ? Math.floor(Math.random() * 10) + 20 : 0;
        const temperatureState: TemperatureState = {
          ...commonBody,
          value,
          state,
        };
        return temperatureState;
    }
  }
}
