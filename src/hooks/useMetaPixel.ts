import { useEffect } from 'react'
import { PIXEL_ID } from '../lib/consent'

/**
 * Carga el Píxel de Meta solo si hay ID (variable VITE_META_PIXEL_ID en Vercel)
 * y el visitante aceptó las cookies. Los cambios de página los registra el
 * propio píxel, así que aquí no se repite el PageView.
 */
export function useMetaPixel(allowed: boolean) {
  useEffect(() => {
    if (!allowed || !PIXEL_ID) return

    if (!window.fbq) {
      const fbq: any = function () {
        // fbevents.js espera el objeto `arguments`, no un arreglo.
        fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments)
      }
      fbq.push = fbq
      fbq.loaded = true
      fbq.version = '2.0'
      fbq.queue = []
      window.fbq = fbq
      window._fbq = fbq

      const script = document.createElement('script')
      script.async = true
      script.src = 'https://connect.facebook.net/en_US/fbevents.js'
      document.head.appendChild(script)

      window.fbq('init', PIXEL_ID)
      window.fbq('track', 'PageView')
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="https://wa.me/"]')
      if (link) window.fbq?.('track', 'Contact')
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [allowed])
}

/** Formulario enviado (abre WhatsApp). No hace nada si el píxel no está cargado. */
export function trackLead() {
  window.fbq?.('track', 'Lead')
}

declare global {
  interface Window {
    fbq?: any
    _fbq?: any
  }
}
