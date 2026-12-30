export const THANK_YOU_REDIRECT_SECONDS = 5;

const THANK_YOU_STORAGE_KEY = "hive_thank_you_access";
const THANK_YOU_EVENT = "hive-thank-you-change";
const THANK_YOU_MAX_AGE_MS = 10 * 60 * 1000;

export interface ThankYouPayload {
  type: "booked-visit" | "enquiry";
  name?: string;
  city?: string;
  visitDate?: string;
  returnTo: string;
  createdAt: number;
}

export function getCurrentReturnPath(): string {
  if (typeof window === "undefined") return "/";
  return `${window.location.pathname}${window.location.search}` || "/";
}

function notifyThankYouChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(THANK_YOU_EVENT));
}

export function subscribeThankYouAccess(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(THANK_YOU_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(THANK_YOU_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function readThankYouRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(THANK_YOU_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function parseThankYouAccess(raw: string | null): ThankYouPayload | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ThankYouPayload>;
    if (
      !parsed ||
      (parsed.type !== "booked-visit" && parsed.type !== "enquiry") ||
      typeof parsed.createdAt !== "number"
    ) {
      return null;
    }

    if (Date.now() - parsed.createdAt > THANK_YOU_MAX_AGE_MS) {
      return null;
    }

    return {
      type: parsed.type,
      name: typeof parsed.name === "string" ? parsed.name : undefined,
      city: typeof parsed.city === "string" ? parsed.city : undefined,
      visitDate:
        typeof parsed.visitDate === "string" ? parsed.visitDate : undefined,
      returnTo:
        typeof parsed.returnTo === "string" && parsed.returnTo.startsWith("/")
          ? parsed.returnTo
          : "/",
      createdAt: parsed.createdAt,
    };
  } catch {
    return null;
  }
}

export function grantThankYouAccess(
  payload: Omit<ThankYouPayload, "createdAt">
): void {
  if (typeof window === "undefined") return;
  try {
    const fullPayload: ThankYouPayload = {
      ...payload,
      returnTo: payload.returnTo || getCurrentReturnPath(),
      createdAt: Date.now(),
    };
    window.sessionStorage.setItem(
      THANK_YOU_STORAGE_KEY,
      JSON.stringify(fullPayload)
    );
    notifyThankYouChange();
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function readThankYouAccess(): ThankYouPayload | null {
  return parseThankYouAccess(readThankYouRaw());
}

export function clearThankYouAccess(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(THANK_YOU_STORAGE_KEY);
    notifyThankYouChange();
  } catch {
    // Ignore storage errors
  }
}
