/** Helpers para conectar wallet (Safari / iOS no tienen extensión usable). */

export function isIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  // iPadOS reporta MacIntel
  return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

export function isAndroidDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent);
}

export function isMobileDevice(): boolean {
  return isIOSDevice() || isAndroidDevice();
}

export function isSafariBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  // Safari de verdad (no Chrome/Chromium/Firefox en iOS/Mac)
  const isSafari = /Safari/i.test(ua) && !/Chrome|CriOS|Chromium|Edg|Firefox|FxiOS|OPR/i.test(ua);
  return isSafari;
}

/** Extensión / in-app Phantom inyectó el provider. */
export function isPhantomInjected(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as Window & {
    phantom?: { solana?: { isPhantom?: boolean } };
    solana?: { isPhantom?: boolean };
  };
  return !!(w.phantom?.solana?.isPhantom || w.solana?.isPhantom);
}

/** Dentro del navegador in-app de Phantom ya hay provider. */
export function isInPhantomInAppBrowser(): boolean {
  return isPhantomInjected();
}

/**
 * Safari (Mac/iPhone) y móvil sin extensión: hay que abrir en Phantom.
 * Chrome/Brave con extensión: flujo normal del modal.
 */
export function needsPhantomDeepLink(): boolean {
  if (typeof window === "undefined") return false;
  if (isPhantomInjected()) return false;
  return isSafariBrowser() || isMobileDevice();
}

/**
 * Deep link: abre la URL actual dentro de la app Phantom.
 * En iPhone/Safari es el camino correcto (no hay extensión).
 * Requiere HTTPS público en producción; localhost en el teléfono no alcanza.
 */
export function getPhantomBrowseLink(pageUrl?: string): string {
  const href =
    pageUrl ?? (typeof window !== "undefined" ? window.location.href : "");
  const url = encodeURIComponent(href);
  const ref = encodeURIComponent(
    typeof window !== "undefined" ? window.location.origin : ""
  );
  return `https://phantom.app/ul/browse/${url}?ref=${ref}`;
}

export function openInPhantomApp(pageUrl?: string): void {
  if (typeof window === "undefined") return;
  window.location.href = getPhantomBrowseLink(pageUrl);
}

/**
 * Acción del Select Wallet morado (Safari / Apple / Android sin extensión).
 * Abre la web dentro de la app Phantom — no obliga a Chrome.
 * En producción usá HTTPS (Vercel); localhost a veces no lo abre Phantom.
 */
export function connectViaPhantomFallback(pageUrl?: string): void {
  openInPhantomApp(pageUrl);
}
