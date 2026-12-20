// This app's client + services. 401 guard lives in @mz/core (base); only URLs come from env.
import { createServiceClient, createInstance } from "@mz/core";

const serviceUrl =
  (typeof window === "undefined"
    ? process.env.SERVICE_URL
    : process.env.NEXT_PUBLIC_SERVICE_URL) ?? "/api/v1";

export const api = createServiceClient({
  serviceUrl,
  basePath: "",
});

// services are defined relative to this app; the central gateway routes to their backend
export const taskManager = createInstance({ microAddress: "/task-manager" });
export const messenger = createInstance({ microAddress: "/messenger" });
export const billing = createInstance({ microAddress: "/billing" });
