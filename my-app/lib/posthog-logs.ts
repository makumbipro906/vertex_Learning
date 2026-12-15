import "server-only";
import { SeverityNumber, type AnyValueMap } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// Dedicated PostHog logger: it is never registered as the global provider, so the
// app's existing logging is left untouched and only lines emitted here are exported.
let loggerProvider: LoggerProvider | null = null;
let hasWarnedMissingToken = false;

function getLoggerProvider(): LoggerProvider | null {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    if (!hasWarnedMissingToken && process.env.NODE_ENV !== "production") {
      hasWarnedMissingToken = true;
      console.warn(
        "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
      );
    }
    return null;
  }

  if (!loggerProvider) {
    const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com").replace(/\/+$/, "");
    loggerProvider = new LoggerProvider({
      resource: resourceFromAttributes({ "service.name": "vertex-app" }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
        }),
      ],
    });
  }

  return loggerProvider;
}

export function emitPostHogLog(
  level: "info" | "error",
  body: string,
  attributes: AnyValueMap = {},
): void {
  try {
    getLoggerProvider()?.getLogger("vertex-bookmarks").emit({
      body,
      severityNumber: level === "error" ? SeverityNumber.ERROR : SeverityNumber.INFO,
      severityText: level.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never break the request.
  }
}

// Route handlers finish before the batch processor sends, so flush explicitly, bounded and never throwing.
export async function flushPostHogLogs(): Promise<void> {
  try {
    await loggerProvider?.forceFlush();
  } catch {
    // ignore
  }
}
