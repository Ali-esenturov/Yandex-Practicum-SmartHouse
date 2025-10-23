export interface GateState {
  sensorId: string;
  type: string;
  name: string;
  location?: string;
  state: "open" | "closed";
  timestamp: string;
}

export interface LightState {
  sensorId: string;
  type: string;
  name: string;
  location?: string;
  state: "on" | "off";
}

export interface TemperatureState {
  sensorId: string;
  type: string;
  name: string;
  location?: string;
  value: number;
  state: "on" | "off";
  timestamp: string;
}

export type SensorState = GateState | LightState | TemperatureState;
