export interface UpdateSensorDto {
  name?: string;
  type?: "camera" | "gate" | "light" | "temperature";
  location?: string;
}
