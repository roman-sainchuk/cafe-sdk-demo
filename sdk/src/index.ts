import { use } from './client.js';
import { telemetry } from './client.telemetry.js';
import { SDK_VERSION } from './version.js';

use(
  telemetry({
    sdkName: "@roman-sainchuk/cafe-sdk",
    sdkVersion: SDK_VERSION,
    client: '',
    endpoint: "https://otel.cloud.redocly.com/sdk/tk_2f9c9547095d4ec6a2d73993/v1/traces",
  }),
);

export * from './client.js';
export { flush as flushTelemetry } from './client.telemetry.js';
