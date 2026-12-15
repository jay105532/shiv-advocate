import { Capacitor } from "@capacitor/core";
import { OtaKit } from "@otakit/capacitor-updater";

// Native app shell: never expose the browser-only APK download panel in the app.
if (Capacitor.isNativePlatform()) {
  const hideBrowserDownload = () => {
    document.getElementById("apkDownloadBox")?.classList.add("hidden");
  };
  hideBrowserDownload();
  document.addEventListener("DOMContentLoaded", hideBrowserDownload, { once: true });

  // The plugin's default policies download in the background and apply a staged
  // bundle on the next cold launch. No extra download/restart button is required.
  OtaKit.addListener("downloadFailed", (failure) => {
    console.error("OtaKit download failed:", failure);
  }).catch((error) => console.error("OtaKit listener setup failed:", error));

  window.addEventListener("load", async () => {
    try {
      await OtaKit.notifyAppReady();
      const state = await OtaKit.getState();
      console.info("OtaKit ready; current bundle:", state?.current?.version ?? "unknown");
    } catch (error) {
      console.error("OtaKit startup check failed:", error);
    }
  }, { once: true });
}
