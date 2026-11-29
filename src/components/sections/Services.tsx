import { Truck, Droplets, ArrowRight, Check } from "lucide-react";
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
    photo: media.tanquesBombas,
    title: "Abastecimiento de Agua Potable",
    desc: "Entrega de agua potable certificada a hogares, condominios, empresas, colegios y zonas rurales sin acceso a red.",
    features: ["Agua certificada", "Entrega programada", "Estanques de cualquier tamaño", "Servicio de emergencia"],
    cta: "Hola, necesito abastecimiento de agua potable",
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
          Dos servicios principales pensados para cubrir cada necesidad, desde un hogar hasta una gran faena industrial.
        </p>
      </div>

      <StaggerContainer className="grid md:grid-cols-2 gap-8" stagger={0.18}>
        {services.map((s) => (
          <StaggerItem key={s.title} variant="scaleUp">
            <article className="group relative bg-card rounded-3xl border border-border/60 shadow-card-soft transition-smooth hover:-translate-y-2 hover:shadow-elegant overflow-hidden">
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={s.photo.src}
                  srcSet={s.photo.srcSet}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={s.photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={s.photo.width}
                  height={s.photo.height}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[450%] transition-all duration-1000 ease-out" />
              </div>
              <div className="absolute left-8 top-56 sm:top-64 z-10 -translate-y-1/2 h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-elegant ring-4 ring-card">
                <s.icon className="h-8 w-8 text-primary-foreground" strokeWidth={2} />
              </div>
              <div className="relative p-8 lg:p-10 pt-12 lg:pt-12">
                <h3 className="font-display text-2xl font-bold text-primary-deep mb-3">{s.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2.5 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary">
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
      </StaggerContainer>
    </div>
  </section>
);

export default Services;
