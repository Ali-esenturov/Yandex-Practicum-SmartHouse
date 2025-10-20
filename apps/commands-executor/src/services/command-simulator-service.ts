import {
  GateCommandRequest,
  GateCommandResponse,
} from "../dtos/gate-command-dto.js";
import {
  LightCommandRequest,
  LightCommandResponse,
} from "../dtos/light-command-dto.js";
import {
  TemperatureCommandRequest,
  TemperatureCommandResponse,
} from "../dtos/temperature-command-dto.js";

export class CommandSimulatorService {
  async sendGateCommand(sensorId: string, dto: GateCommandRequest, endpointUrl: string, authToken: string): Promise<GateCommandResponse> {
    console.log(`[Simulator] Sending gate command to ${sensorId}`, dto);
    await this.delay();
    return { sensorId, state: dto.state };
  }

  async sendLightCommand(sensorId: string, dto: LightCommandRequest, endpointUrl: string, authToken: string): Promise<LightCommandResponse> {
    console.log(`[Simulator] Sending light command to ${sensorId}`, dto);
    await this.delay();
    return { sensorId, state: dto.state };
  }

  async sendTemperatureCommand(sensorId: string, dto: TemperatureCommandRequest, endpointUrl: string, authToken: string): Promise<TemperatureCommandResponse> {
    console.log(`[Simulator] Sending temperature command to ${sensorId}`, dto);
    await this.delay();
    return { sensorId, value: dto.value, state: dto.state };
  }

  private async delay(ms = 300) { return new Promise(resolve => setTimeout(resolve, ms)); }
}
