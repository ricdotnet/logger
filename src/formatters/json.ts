import type { Formatter, LogEntry } from '../types.js';

export class JsonFormatter implements Formatter {
  format(entry: LogEntry): string {
    return JSON.stringify(entry);
  }
}
