import type { CloudflareConfig } from "cf/config";

export default {
  accountId: "d28c6b450066dccab2d3db7de4f4efd0",
  worker: {
    name: "leomindlin-com",
    compatibilityDate: "2026-12-16",
    domains: ["leomindlin.com", "www.leomindlin.com"],
    observability: {
      enabled: true,
    },
  },
} satisfies CloudflareConfig;
