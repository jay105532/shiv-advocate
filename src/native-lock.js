import { Capacitor } from "@capacitor/core";
import { BiometricAuth } from "@aparajita/capacitor-biometric-auth";
import { SecureStorage } from "@aparajita/capacitor-secure-storage";

const NATIVE = Capacitor.isNativePlatform();
const SALT_KEY = "admin_pin_salt_v1";
const HASH_KEY = "admin_pin_hash_v1";
const BIO_KEY = "admin_biometric_enabled_v1";
const SESSION_KEY = "admin_session_started_v1";
const SESSION_TTL = 60 * 60 * 1000;

async function derive(pin, salt) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 210000, hash: "SHA-256" }, material, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
async function read(key) { return await SecureStorage.get(key); }
async function write(key, value) { await SecureStorage.set(key, String(value)); }
const NativeAppLock = {
  isNative: () => NATIVE,
  async isConfigured() { return NATIVE && !!(await read(HASH_KEY)); },
  async configure(pin) {
    if (!NATIVE || !/^\\d{4}$/.test(pin)) throw new Error("MPIN ठीक 4 अंकों का होना चाहिए।");
    const salt = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, "0")).join("");
    await write(SALT_KEY, salt);
    await write(HASH_KEY, await derive(pin, salt));
  },
  async verifyPin(pin) {
    if (!NATIVE || !/^\\d{4}$/.test(pin)) return false;
    const salt = await read(SALT_KEY), expected = await read(HASH_KEY);
    return !!salt && !!expected && (await derive(pin, salt)) === expected;
  },
  async biometricAvailable() {
    if (!NATIVE) return false;
    const result = await BiometricAuth.checkBiometry();
    return !!result.strongBiometryIsAvailable;
  },
  async enableBiometric() {
    if (!(await this.biometricAvailable())) return false;
    await BiometricAuth.authenticate({ reason: "Shiv Advocate Admin unlock", androidTitle: "Fingerprint से Admin खोलें", androidSubtitle: "MPIN के विकल्प के रूप में" });
    await write(BIO_KEY, "true");
    return true;
  },
  async biometricEnabled() { return NATIVE && (await read(BIO_KEY)) === "true"; },
  async unlockWithBiometric() {
    if (!(await this.biometricEnabled()) || !(await this.biometricAvailable())) return false;
    await BiometricAuth.authenticate({ reason: "Admin Dashboard unlock", androidTitle: "Fingerprint verification" });
    return true;
  },
  async markSession() { if (NATIVE) await write(SESSION_KEY, Date.now()); },
  async isSessionExpired() {
    if (!NATIVE) return true;
    const started = Number(await read(SESSION_KEY) || 0);
    return !started || (Date.now() - started) >= SESSION_TTL;
  },
  async clearSession() { if (NATIVE) await SecureStorage.remove(SESSION_KEY); },
  async clear() {
    if (!NATIVE) return;
    await SecureStorage.remove(HASH_KEY); await SecureStorage.remove(SALT_KEY);
    await SecureStorage.remove(BIO_KEY); await SecureStorage.remove(SESSION_KEY);
  }
};
window.NativeAppLock = NativeAppLock;
window.dispatchEvent(new Event("native-lock-ready"));
