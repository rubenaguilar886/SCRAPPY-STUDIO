/** Elección del visitante sobre las cookies de publicidad. Ningún rastreador carga sin 'granted'. */
export type Consent = 'granted' | 'denied'

const KEY = 'scrappy-cookie-consent'
export const OPEN_PREFERENCES_EVENT = 'scrappy-open-cookie-preferences'

/** Sin ID no hay rastreador, así que tampoco aviso de cookies. */
export const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // Navegación privada: la elección vale solo para esta visita.
  }
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}
