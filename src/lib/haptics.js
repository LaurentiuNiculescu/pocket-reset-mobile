import { Haptics, ImpactStyle } from "@capacitor/haptics";

// Gentle tap feedback. Safe to call anywhere — no-ops on web / unsupported devices.
export async function tapHaptic() {
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Not available (e.g. running in a desktop browser) — ignore.
  }
}
