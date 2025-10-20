export class S3ClientStub {
  async uploadSnapshot(cameraId: string, buffer: Buffer) {
    await new Promise((res) => setTimeout(res, 300));
    return {
      url: `https://mock-s3.local/${cameraId}/${Date.now()}.jpg`,
      message: "Snapshot uploaded (simulated)",
    };
  }

  async listSnapshots(cameraId: string, from: Date, to: Date) {
    await new Promise((res) => setTimeout(res, 200));
    const now = Date.now();

    return [
      {
        url: `https://mock-s3.local/${cameraId}/${now - 60000}.jpg`,
        timestamp: new Date(now - 60000).toISOString(),
      },
      {
        url: `https://mock-s3.local/${cameraId}/${now - 120000}.jpg`,
        timestamp: new Date(now - 120000).toISOString(),
      },
    ];
  }
}
