import crypto from "crypto";
const ALGO = "aes-256-gcm";
const KEY = crypto.createHash("sha256").update(process.env.SENSORS_KEY || "default").digest();

export function encryptText(text: string) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);
  const enc = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { iv: iv.toString("base64"), data: Buffer.concat([enc, tag]).toString("base64") };
}
