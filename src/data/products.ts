/**
 * Catálogo real de Scrappy Studio — un solo paquete: tienda online + CRM.
 * `storeFeatures` es lo que ve el cliente del negocio (el salón) y
 * `panelFeatures` es donde el negocio controla todo (la cocina).
 */
export interface Product {
  slug: string
  name: string
  tagline: string
  /** Precio base del paquete; se muestra con "Desde". */
  priceLabel: string
  storeFeatures: string[]
  panelFeatures: string[]
  includedFeatures: string[]
  ctaLabel: string
  deliveryDays: string
  revisionRounds: string
}

export const products: Product[] = [
  {
    slug: 'tienda-online',
    name: 'Tienda Online + CRM',
    tagline: 'No es solo una web: es tu canal de venta. Recibe pedidos y automatiza.',
    priceLabel: 'US$1,300',
    storeFeatures: [
      'Cargamos tus primeros 15 productos con sus variantes; los demás los subes tú desde tu CRM',
      'Carrito de compras y checkout',
      'Instalación de pasarela de pago',
      'Píxeles y analíticas instalados',
      'Páginas legales incluidas (políticas, términos, libro de reclamaciones)',
    ],
    panelFeatures: [
      'Dashboard con métricas, analíticas y resúmenes',
      'Todos tus pedidos en un solo lugar, con su estado',
      'Inventario y control de stock',
      'Finanzas de tu negocio',
      'Tus clientes y su historial de compras',
      'Subes y editas tus productos cuando quieras',
    ],
    includedFeatures: [
      'Instalamos y configuramos tu dominio y hosting, a tu nombre',
      'El proyecto es tuyo — te compartimos los archivos',
      '4 sesiones de ajustes incluidas y soporte los primeros 30 días tras publicar',
      'Emitimos boleta o factura',
    ],
    ctaLabel: 'Muéstrame mi tienda (15 min)',
    deliveryDays: '4 semanas',
    revisionRounds: '4 sesiones de ajustes',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug)
}
