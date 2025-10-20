export interface TemperatureCommandRequest {
  value: number;
  state: "on" | "off";
}
export interface TemperatureCommandResponse {
  sensorId: string;
  value: number;
  state: "on" | "off";
}
