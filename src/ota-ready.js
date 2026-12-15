import { Capacitor } from "@capacitor/core";
import { OtaKit } from "@otakit/capacitor-updater";

// Signal a successful startup only in the installed native app.
if (Capacitor.isNativePlatform()) {
  window.addEventListener("load", () => {
    OtaKit.notifyAppReady().catch((error) => {
      console.error("OtaKit startup confirmation failed:", error);
    });
  }, { once: true });
}
