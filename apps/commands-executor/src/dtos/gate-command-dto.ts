export interface GateCommandRequest { state: "open" | "closed"; }
export interface GateCommandResponse { sensorId: string; state: "open" | "closed"; }
