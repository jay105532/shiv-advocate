import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "in.shivadvocate.associates",
  appName: "Shiv Advocate & Associates",
  webDir: "dist",
  plugins: {
    StatusBar: { overlaysWebView: false },
    OtaKit: {
      appId: "0f231629-2ede-4444-8079-ac3bdf3fa90a"
    }
  }
};

export default config;
