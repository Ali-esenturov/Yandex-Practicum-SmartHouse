import { CameraRepository } from "../repositories/camera-repository.js";
import { SnapshotService } from "./snapshot-service.js";

interface SchedulerOptions {
  intervalMs?: number;
}

export class Scheduler {
  private repo: CameraRepository;
  private snapshotService: SnapshotService;
  private intervalMs: number;
  private timer?: NodeJS.Timeout;

  constructor(options: SchedulerOptions = {}) {
    this.repo = new CameraRepository();
    this.snapshotService = new SnapshotService();
    this.intervalMs = options.intervalMs ?? 10 * 1000;
  }

  start() {
    console.log(`[Scheduler] Started with interval ${this.intervalMs} ms`);

    this.timer = setInterval(async () => {
      const dueSchedules = await this.repo.findDueSchedules();

      if (!dueSchedules.length) {
        console.log('[Scheduler] There is no active schedules to take regular snapshot');
      }

      for (const s of dueSchedules) {
        console.log(`[Scheduler] Triggering snapshot for camera ${s.camera_id}`);
        await this.snapshotService.captureAndStoreSnapshot(s.camera_id);
        await this.repo.updateLastSnapshotAt(s.id, new Date());
      }
    }, this.intervalMs);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
  }
}
