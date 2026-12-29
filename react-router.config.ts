import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: true,
  routeDiscovery: { mode: "initial" },
} satisfies Config;
