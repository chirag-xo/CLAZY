/**
 * Structured logger for the Clazy application.
 * Uses JSON formatting for production, readable format for development.
 * Never logs sensitive data (tokens, payment credentials, PII).
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  correlationId?: string;
  module?: string;
  [key: string]: unknown;
}

const SENSITIVE_KEYS = new Set([
  "password",
  "secret",
  "token",
  "key",
  "authorization",
  "cookie",
  "cvv",
  "pin",
  "card_number",
  "access_token",
  "refresh_token",
  "service_role_key",
  "webhook_secret",
]);

/**
 * Redact sensitive fields from log data.
 */
function redactSensitive(data: Record<string, unknown>): Record<string, unknown> {
  const redacted: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    const lowerKey = key.toLowerCase();
    if (SENSITIVE_KEYS.has(lowerKey) || Array.from(SENSITIVE_KEYS).some((s) => lowerKey.includes(s))) {
      redacted[key] = "[REDACTED]";
    } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      redacted[key] = redactSensitive(value as Record<string, unknown>);
    } else {
      redacted[key] = value;
    }
  }
  return redacted;
}

function formatEntry(entry: LogEntry): string {
  if (process.env.NODE_ENV === "production") {
    return JSON.stringify(redactSensitive(entry as unknown as Record<string, unknown>));
  }
  const { level, message, timestamp, module, correlationId, ...rest } = entry;
  const prefix = module ? `[${module}]` : "";
  const cid = correlationId ? `(${correlationId})` : "";
  const extra = Object.keys(rest).length > 0 ? ` ${JSON.stringify(redactSensitive(rest))}` : "";
  return `${timestamp} ${level.toUpperCase()} ${prefix}${cid} ${message}${extra}`;
}

function createLogFn(level: LogLevel) {
  return (message: string, data?: Record<string, unknown>) => {
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      ...data,
    };

    const formatted = formatEntry(entry);

    switch (level) {
      case "error":
        console.error(formatted);
        break;
      case "warn":
        console.warn(formatted);
        break;
      case "debug":
        if (process.env.NODE_ENV !== "production") {
          console.debug(formatted);
        }
        break;
      default:
        console.log(formatted);
    }
  };
}

export const logger = {
  debug: createLogFn("debug"),
  info: createLogFn("info"),
  warn: createLogFn("warn"),
  error: createLogFn("error"),
};
