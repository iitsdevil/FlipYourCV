import { Capacitor } from "@capacitor/core";

// In the Android/iOS app there is no same-origin server, so API calls go to the live site.
export const IS_NATIVE = Capacitor.isNativePlatform();
export const API_BASE = IS_NATIVE ? "https://www.flipyourcv.tech" : "";

// Cloudflare only accepts the real key on flipyourcv.tech, so local dev uses
// Cloudflare's official always-pass test key. Production builds use the real key.
export const TURNSTILE_SITE_KEY = import.meta.env.DEV ? "1x00000000000000000000AA" : "0x4AAAAAACtiYlNeMBElx1HD";
