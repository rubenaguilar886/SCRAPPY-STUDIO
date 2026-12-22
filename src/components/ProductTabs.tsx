import { Check, Store, LayoutDashboard } from 'lucide-react'
import { RollBtn } from './ui'
import { products } from '../data/products'
import { useModal } from '../context/ModalContext'

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {features.map(f => (
        <li key={f} className="text-sm text-gray-600 leading-snug flex items-start gap-2">
          <Check size={15} className="flex-shrink-0 mt-0.5 text-[#7C3AED]" />
          <div>
            {f}
            {f.startsWith('Instalación de pasarela') && (
              <div className="flex items-center gap-4 mt-2.5">
                <img src="/logos/culqi.svg" alt="Culqi" className="h-4 w-auto" loading="lazy" />
                <span className="text-[13px] font-bold tracking-tight text-[#0B5FD8] leading-none">niubiz</span>
                <span className="bg-[#0E1B3D] rounded-md px-2 py-1 flex items-center">
                  <img src="/logos/izipay.png" alt="Izipay" className="h-3.5 w-auto" loading="lazy" />
                </span>
              </div>
            )}
            {f.startsWith('Píxeles y analíticas') && (
              <div className="flex items-center gap-4 mt-2.5">
                <img src="/logos/meta.svg" alt="Meta" className="h-4 w-auto" loading="lazy" />
                <img src="/logos/tiktok.svg" alt="TikTok" className="h-4 w-auto" loading="lazy" />
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function ProductTabs() {
  const { openProductModal } = useModal()
  const product = products[0]

  return (
    <section
      id="que-frena"
      className="bg-white pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-20 lg:pb-24"
      style={{ scrollMarginTop: 'var(--site-header-h, 76px)' }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-10 sm:mb-14">
          <h2
            className="font-medium text-gray-900 leading-[1.08] tracking-[-0.03em] mb-3"
            style={{ fontSize: 'clamp(1.75rem, 6vw, 3.4rem)' }}
          >
            No es una web más.
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
            Es tu canal de venta, como un restaurante: en el salón tu cliente elige y paga, y en la cocina tú
            controlas y preparas cada pedido.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl border-2 border-[#7C3AED] p-6 sm:p-10 shadow-[0_16px_40px_rgba(124,58,237,0.25)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(124,58,237,0.38)] motion-reduce:transition-none">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">{product.tagline}</p>

            <p className="flex items-baseline justify-center gap-2">
              <span className="text-lg sm:text-xl font-medium text-gray-500">Desde</span>
              <span className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">{product.priceLabel}</span>
            </p>
            <p className="text-xs text-[#7C3AED] mt-1 mb-4">Precio incluye IGV</p>
            <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3.5 py-1.5 rounded-full">
              Entrega en {product.deliveryDays}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-200 p-5">
              <h4 className="flex items-center gap-2 text-base font-bold text-gray-900">
                <Store size={20} strokeWidth={1.75} className="text-[#7C3AED]" />
                El salón: tu tienda
              </h4>
              <p className="text-xs text-gray-500 mt-1 mb-4">Lo que ve tu cliente.</p>
              <FeatureList features={product.storeFeatures} />
            </div>

            <div className="rounded-xl border border-gray-200 bg-[#F5F3FF] p-5">
              <h4 className="flex items-center gap-2 text-base font-bold text-gray-900">
                <LayoutDashboard size={20} strokeWidth={1.75} className="text-[#7C3AED]" />
                La cocina: tu CRM
              </h4>
              <p className="text-xs text-gray-500 mt-1 mb-4">Donde controlas y preparas todo.</p>
              <FeatureList features={product.panelFeatures} />
            </div>
          </div>

          <div className="mt-6 mb-8">
            <FeatureList features={product.includedFeatures} />
          </div>

          <RollBtn
            onClick={() => openProductModal(product.slug)}
            className="text-sm pl-5 pr-2 py-2 w-full justify-center bg-[#7C3AED] hover:bg-[#6d28d9] text-white"
          >
            {product.ctaLabel}
          </RollBtn>
        </div>
      </div>
    </section>
  )
}
