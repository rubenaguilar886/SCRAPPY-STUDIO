import { useState } from 'react'
import { Link } from 'react-router-dom'
import { hasSeenNotice, markNoticeSeen, PIXEL_ID } from '../lib/consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !hasSeenNotice())

  if (!PIXEL_ID || !visible) return null

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md z-[55] bg-white border border-gray-200 rounded-2xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
    >
      <p className="text-sm text-gray-600 leading-relaxed mb-4">
        Esta web usa cookies, incluido el Píxel de Meta, para medir las visitas y mejorar nuestros anuncios.{' '}
        <Link to="/privacidad" className="text-[#7C3AED] underline underline-offset-2">
          Más información
        </Link>
      </p>
      <button
        type="button"
        onClick={() => {
          markNoticeSeen()
          setVisible(false)
        }}
        className="w-full sm:w-auto rounded-full text-sm font-medium px-6 py-2.5 bg-gray-900 text-white hover:bg-black transition-colors"
      >
        Entendido
      </button>
    </div>
  )
}
