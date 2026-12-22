/**
 * El sitio informa del uso de cookies, pero no pide elegir: el Píxel de Meta
 * carga en todas las visitas (decisión del dueño, 2026-12-22).
 */
const KEY = 'scrappy-cookie-consent'

export const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID

function read(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

/** Quien rechazó cuando existía esa opción sigue sin ser rastreado. */
export const hasOptedOut = () => read() === 'denied'

export const hasSeenNotice = () => read() !== null

export function markNoticeSeen() {
  try {
    localStorage.setItem(KEY, 'seen')
  } catch {
    // Navegación privada: el aviso puede volver a salir en otra visita.
  }
}
