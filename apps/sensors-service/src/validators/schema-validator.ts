import { validate as uuidValidate } from "uuid";

import { CreateSensorDto } from "../dto/create-sensor-dto.js"
import { UpdateSensorDto } from "../dto/update-sensor-dto.js";

export class SchemaValidator {
  validateCreateSensor(dto: CreateSensorDto) {
    if (!uuidValidate(dto.userId)) throw new Error("Invalid userId");
    if (!dto.name) throw new Error("Name is required");
    if (!["camera", "gate", "light", "temperature"].includes(dto.type)) {
      throw new Error("Invalid type");
    }
  }

  validateUpdateSensor(dto: UpdateSensorDto) {
    if (dto.type && !["camera", "gate", "light", "temperature"].includes(dto.type)) {
      throw new Error("Invalid type");
    }
  }
}
