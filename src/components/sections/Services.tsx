import { Truck, Droplets, Container, Waves, ArrowDownToLine, ArrowRight, Check, MessageCircle } from "lucide-react";
import { media } from "@/assets/media";
import { StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

const WA = (msg: string) => `https://wa.me/56952076192?text=${encodeURIComponent(msg)}`;

const services = [
  {
    icon: Truck,
    photo: media.mercedesL1624,
    title: "Arriendo de Camiones Aljibe",
    desc: "Flota disponible para faenas, obras, mineras, eventos y emergencias. Distintas capacidades según tu necesidad.",
    features: ["Diversas capacidades", "Operadores capacitados", "Contratos flexibles", "Toda la Región Metropolitana"],
    cta: "Hola, necesito arrendar un camión aljibe",
  },
  {
    icon: Droplets,
    photo: media.llenadoPlaza,
    title: "Abastecimiento de Agua Potable",
    desc: "Entrega de agua potable certificada a hogares, condominios, empresas, colegios y zonas rurales sin acceso a red.",
    features: ["Agua certificada", "Entrega programada", "Estanques de cualquier tamaño", "Servicio de emergencia"],
    cta: "Hola, necesito abastecimiento de agua potable",
  },
  {
    icon: ArrowDownToLine,
    photo: media.llenadoPozo,
    title: "Llenado de Pozos",
    desc: "Cargamos pozos para riego, parcelas, faenas y viviendas sin conexión a la red, con bomba y mangueras propias.",
    features: ["Bomba y mangueras propias", "Camiones de 10, 15 y 20 m³", "Agua potable certificada", "Coordinación según tu horario"],
    cta: "Hola, necesito llenado de pozo",
  },
  {
    icon: Container,
    photo: media.llenadoEstanque,
    title: "Llenado de Estanques",
    desc: "Llenamos estanques domiciliarios, comunitarios, de condominios y de empresas, llegando hasta donde lo necesites.",
    features: ["Estanques de cualquier tamaño", "Bomba de carga incluida", "En domicilios y empresas", "Entregas programadas"],
    cta: "Hola, necesito llenado de estanque",
  },
  {
    icon: Waves,
    photo: null,
    title: "Llenado de Piscinas",
    desc: "Llenado de piscinas particulares, de condominios y recreativas con agua potable, en el volumen que necesites.",
    features: ["Llenado por volumen (m³)", "Agua potable certificada", "Casas y condominios", "Cotización según tamaño"],
    cta: "Hola, necesito llenado de piscina",
  },
];

const Services = () => (
  <section id="servicios" className="py-24 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Servicios</span>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-deep mt-3 mb-4">
          Soluciones a medida en agua potable
        </h2>
        <p className="text-lg text-muted-foreground">
          Servicios pensados para cubrir cada necesidad, desde un hogar hasta una gran faena industrial.
        </p>
      </div>

      <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" stagger={0.12}>
        {services.map((s) => (
          <StaggerItem key={s.title} variant="scaleUp">
            <article className="group relative h-full bg-card rounded-3xl border border-border/60 shadow-card-soft transition-smooth hover:-translate-y-2 hover:shadow-elegant overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                {s.photo ? (
                  <img
                    src={s.photo.src}
                    srcSet={s.photo.srcSet}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={s.photo.alt}
                    loading="lazy"
                    decoding="async"
                    width={s.photo.width}
                    height={s.photo.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                ) : (
                  <div className="relative h-full w-full bg-gradient-primary overflow-hidden">
                    <svg viewBox="0 0 400 224" preserveAspectRatio="none" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-110" aria-hidden="true">
                      <path d="M0 110 Q50 85 100 110 T200 110 T300 110 T400 110 V224 H0Z" fill="white" fillOpacity="0.18" />
                      <path d="M0 140 Q50 115 100 140 T200 140 T300 140 T400 140 V224 H0Z" fill="white" fillOpacity="0.18" />
                      <path d="M0 170 Q50 145 100 170 T200 170 T300 170 T400 170 V224 H0Z" fill="white" fillOpacity="0.22" />
                    </svg>
                    <Waves className="absolute right-6 top-6 h-20 w-20 text-white/25" strokeWidth={1.5} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[450%] transition-all duration-1000 ease-out" />
              </div>
              <div className="absolute left-8 top-56 z-10 -translate-y-1/2 h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-elegant ring-4 ring-card">
                <s.icon className="h-8 w-8 text-primary-foreground" strokeWidth={2} />
              </div>
              <div className="relative p-8 pt-12 flex flex-col">
                <h3 className="font-display text-2xl font-bold text-primary-deep mb-3">{s.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                      </span>
                      <span className="text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={WA(s.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all"
                >
                  Solicitar cotización <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}

        <StaggerItem variant="scaleUp">
          <article className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-deep p-8 lg:p-10 text-white shadow-elegant">
            <Droplets className="absolute -right-6 -top-6 h-40 w-40 text-white/10" strokeWidth={1.5} />
            <h3 className="relative font-display text-2xl font-bold mb-3">¿Necesitas otro servicio?</h3>
            <p className="relative mb-8 text-white/75 leading-relaxed">
              Obras, faenas, emergencias o cortes de agua. Cuéntanos tu requerimiento y te cotizamos a la medida.
            </p>
            <a
              href={WA("Hola, necesito cotizar un servicio de agua potable")}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex w-fit items-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-whatsapp-foreground shadow-float transition-smooth hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
              Cotizar por WhatsApp
            </a>
          </article>
        </StaggerItem>
      </StaggerContainer>
    </div>
  </section>
);

export default Services;
