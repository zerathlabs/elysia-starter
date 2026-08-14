import { log } from "evlog";

export const Logger = {
  info: (message: string, context?: Record<string, unknown>) => {
    log.info(message, context ? JSON.stringify(context) : "");
  },
  error: (message: string, context?: Record<string, unknown>) => {
    log.error(message, context ? JSON.stringify(context) : "");
  },
  warn: (message: string, context?: Record<string, unknown>) => {
    log.warn(message, context ? JSON.stringify(context) : "");
  },
};
