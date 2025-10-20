export interface SensorEntity {
  id: string;
  userId: string;
  name: string;
  type: "camera" | "gate" | "light" | "temperature";
  location?: string;
  createdAt: string;
  updatedAt?: string;
  _connection?: {
    endpointUrl: string;
    encryptedAuthToken: { iv: string; data: string };
  } | null;
}
