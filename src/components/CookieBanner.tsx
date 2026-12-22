import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { OPEN_PREFERENCES_EVENT, PIXEL_ID, saveConsent, type Consent } from '../lib/consent'

/** Borra la cookie del píxel cuando el visitante retira su permiso. */
function removePixelCookie() {
  const root = window.location.hostname.replace(/^www\./, '')
  for (const domain of ['', `; domain=.${root}`]) {
    document.cookie = `_fbp=; Max-Age=0; path=/${domain}`
  }
}

export default function CookieBanner({
  consent,
  onChange,
}: {
  consent: Consent | null
  onChange: (value: Consent) => void
}) {
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    const open = () => setReopened(true)
    window.addEventListener(OPEN_PREFERENCES_EVENT, open)
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open)
  }, [])

  if (!PIXEL_ID || (consent !== null && !reopened)) return null

  const choose = (value: Consent) => {
    saveConsent(value)
    setReopened(false)
    if (value === 'denied' && consent === 'granted') {
      // El script ya está en memoria: recargar es la forma segura de apagarlo.
      removePixelCookie()
      window.location.reload()
      return
    }
    onChange(value)
  }

  const button = 'flex-1 sm:flex-none rounded-full text-sm font-medium px-5 py-2.5 border transition-colors'

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md z-[55] bg-white border border-gray-200 rounded-2xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
    >
      <p className="text-sm text-gray-600 leading-relaxed mb-4">
        Usamos cookies de Meta para medir las visitas y mejorar nuestros anuncios. Solo se activan si las
        aceptas.{' '}
        <Link to="/privacidad" className="text-[#7C3AED] underline underline-offset-2">
          Más información
        </Link>
      </p>
      <div className="flex gap-3">
        <button type="button" onClick={() => choose('denied')} className={`${button} border-gray-300 text-gray-900 hover:bg-gray-100`}>
          Rechazar
        </button>
        <button type="button" onClick={() => choose('granted')} className={`${button} border-gray-900 bg-gray-900 text-white hover:bg-black`}>
          Aceptar
        </button>
      </div>
    </div>
  )
}
