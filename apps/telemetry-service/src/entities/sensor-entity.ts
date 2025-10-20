export type SensorType = "gate" | "light" | "temperature";

export interface SensorEntity {
  id: string;
  userId: string;
  name: string;
  type: SensorType;
  location?: string;
}
