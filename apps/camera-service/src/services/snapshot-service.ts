import { CameraDeviceClient } from "../stubs/camera-mock-client.js";
import { S3ClientStub } from "../stubs/s3-mock-client.js";

export class SnapshotService {
  constructor(
    private readonly cameraDeviceClient = new CameraDeviceClient(),
    private readonly s3Client = new S3ClientStub()
  ) {}

  async captureAndStoreSnapshot(cameraId: string) {
    const imageBuffer = await this.cameraDeviceClient.captureSnapshot(cameraId);
    if (!imageBuffer) throw new Error(`Camera ${cameraId} not responding`);

    await this.s3Client.uploadSnapshot(cameraId, imageBuffer);
    
    return { cameraId, stored: true };
  }

  async getLiveSnapshot(cameraId: string): Promise<Buffer> {
    const imageBuffer = await this.cameraDeviceClient.captureSnapshot(cameraId);
    if (!imageBuffer) throw new Error("Camera not found or offline");

    return imageBuffer;
  }

  async getHistory(cameraId: string, from: Date, to: Date) {
    return this.s3Client.listSnapshots(cameraId, from, to);
  }
}
