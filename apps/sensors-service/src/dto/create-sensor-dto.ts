export interface CreateSensorDto {
  userId: string;
  name: string;
  type: "camera" | "gate" | "light" | "temperature";
  location?: string;
}