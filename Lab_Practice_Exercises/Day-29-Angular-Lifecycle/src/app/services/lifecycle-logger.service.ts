import { Injectable } from '@angular/core';

export interface LifecycleLogEntry {
  seq: number;
  hook: string;
  detail: string;
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class LifecycleLoggerService {
  private counter = 0;
  public logs: LifecycleLogEntry[] = [];

  record(hook: string, detail: string): void {
    const seq = ++this.counter;
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[#${seq}] [${timestamp}] ${hook}: ${detail}`);

    // Defer UI list mutation by one microtask to prevent NG0100 inside check/view hooks
    const entry: LifecycleLogEntry = { seq, hook, detail, timestamp };
    queueMicrotask(() => {
      this.logs = [entry, ...this.logs].slice(0, 60);
    });
  }

  clear(): void {
    this.logs = [];
    this.counter = 0;
  }
}
