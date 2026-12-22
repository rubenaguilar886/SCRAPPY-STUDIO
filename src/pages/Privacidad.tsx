import PageShell, { PageHeader } from '../components/PageShell'
import { CONTACT_EMAIL } from '../lib/whatsapp'
import { usePageTitle } from '../hooks/usePageTitle'

interface Section {
  title: string
  body: React.ReactNode
}

const email = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#7C3AED] underline underline-offset-2">
    {CONTACT_EMAIL}
  </a>
)

const sections: Section[] = [
  {
    title: '1. Quién es responsable',
    body: <p>Scrappy Studio (Lima, Perú). Para cualquier consulta sobre tus datos, escríbenos a {email}.</p>,
  },
  {
    title: '2. Qué datos nos das',
    body: (
      <p>
        Los formularios de esta web no guardan nada en un servidor: con tu nombre, el nombre de tu negocio, tu
        número y tu mensaje preparan un texto y abren WhatsApp. Los recibimos solo si tú lo envías, y los usamos
        para responderte y preparar tu propuesta. WhatsApp trata esa información según sus propias políticas.
      </p>
    ),
  },
  {
    title: '3. Cookies y medición',
    body: (
      <>
        <p className="mb-4">
          Al visitar esta web se activa el Píxel de Meta. Registra datos como las páginas que visitas, los clics y
          botones que usas, tu navegador y tu dirección IP, y puede relacionarlos con tu cuenta de Facebook o
          Instagram. Nos sirve para medir nuestros anuncios y mostrarlos a personas interesadas. Meta trata estos
          datos, también fuera del Perú, según su propia política de privacidad.
        </p>
        <p>
          Si no quieres que se registren, puedes bloquear las cookies de terceros en tu navegador, usar un
          bloqueador de anuncios o ajustar tus preferencias de anuncios en Facebook e Instagram.
        </p>
      </>
    ),
  },
  {
    title: '4. Alojamiento',
    body: (
      <p>
        La web está alojada en Vercel, que registra datos técnicos de cada visita (como la dirección IP) para
        entregar las páginas y proteger el servicio. Las tipografías se cargan desde Google Fonts.
      </p>
    ),
  },
  {
    title: '5. Tus derechos',
    body: (
      <p>
        Según la Ley 29733 de Protección de Datos Personales puedes pedir acceder a tus datos, corregirlos,
        eliminarlos u oponerte a su uso. Escríbenos a {email}.
      </p>
    ),
  },
]

export default function Privacidad() {
  usePageTitle('Política de Privacidad')
  return (
    <PageShell>
      <PageHeader title="Política de Privacidad" subtitle="Qué datos usamos y para qué." />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">
          {sections.map(section => (
            <div key={section.title}>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{section.title}</h2>
              <div className="text-sm sm:text-base text-gray-600 leading-relaxed">{section.body}</div>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  )
}
