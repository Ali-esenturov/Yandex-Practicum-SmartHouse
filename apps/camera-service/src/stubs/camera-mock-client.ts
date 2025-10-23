import fs from "fs";
import path from "path";

export class CameraDeviceClient {
  // Имитирует запрос к реальной IP-камере
  async captureSnapshot(cameraId: string): Promise<Buffer | null> {
    // Для упрощения — читаем фиксированный JPEG-файл-заглушку
    const dummyImagePath = path.resolve("src/stubs/sample-image.jpeg");

    if (!fs.existsSync(dummyImagePath)) {
      console.warn("Stub image not found, generating fake binary...");
      return Buffer.from("FFD8FFE0", "hex"); // Минимальный JPEG-заголовок
    }

    return fs.promises.readFile(dummyImagePath);
  }
}
