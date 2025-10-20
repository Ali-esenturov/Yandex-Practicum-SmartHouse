export interface LightCommandRequest { state: "on" | "off"; }
export interface LightCommandResponse { sensorId: string; state: "on" | "off"; }
