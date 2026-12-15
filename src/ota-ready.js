import { Capacitor } from "@capacitor/core";
import { OtaKit } from "@otakit/capacitor-updater";

// The native updater checks, downloads, verifies and stages releases automatically.
// Show an in-app restart action once a verified update is ready.
if (Capacitor.isNativePlatform()) {
  const showUpdateReady = () => {
    if (document.getElementById("otakit-update-banner")) return;
    const banner = document.createElement("div");
    banner.id = "otakit-update-banner";
    banner.setAttribute("role", "status");
    banner.style.cssText = "position:fixed;z-index:2147483647;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));padding:14px;background:#17365d;color:#fff;border-radius:12px;box-shadow:0 4px 20px #0004;font:14px Arial,sans-serif;display:flex;align-items:center;gap:12px";
    const label = document.createElement("span");
    label.textContent = "नया अपडेट डाउनलोड हो गया है। ऐप अपडेट करने के लिए Restart दबाएँ।";
    label.style.flex = "1";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Restart";
    button.style.cssText = "width:auto;margin:0;padding:10px 14px;border:0;border-radius:8px;background:#fff;color:#17365d;font-weight:700";
    button.addEventListener("click", async () => {
      button.disabled = true;
      button.textContent = "Updating…";
      try {
        await OtaKit.apply();
      } catch (error) {
        console.error("OtaKit apply failed:", error);
        button.disabled = false;
        button.textContent = "Retry";
      }
    });
    banner.append(label, button);
    document.body.append(banner);
  };

  OtaKit.addListener("updateStaged", showUpdateReady).catch((error) => {
    console.error("OtaKit update listener failed:", error);
  });

  window.addEventListener("load", () => {
    OtaKit.notifyAppReady().catch((error) => {
      console.error("OtaKit startup confirmation failed:", error);
    });
  }, { once: true });
}
