import { Droplets, ShieldCheck, Truck } from "lucide-react";
import { media } from "@/assets/media";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

const About = () => (
  <section id="nosotros" className="py-24 bg-gradient-soft">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <ScrollReveal variant="slideLeft">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">Sobre Nosotros</span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-deep mt-3 mb-6 leading-tight">
              Especialistas en transporte y abastecimiento de agua potable
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              En <strong className="text-foreground">Transportes Dial</strong> llevamos más de una década entregando soluciones confiables de agua potable a hogares, empresas, faenas y proyectos en toda la Región Metropolitana. Operamos con una flota moderna de camiones aljibe certificados y personal altamente capacitado.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nos comprometemos con cada cliente: tiempos de entrega cumplidos, agua de calidad garantizada y atención cercana en cada servicio.
            </p>
            <div className="group relative mt-8 overflow-hidden rounded-3xl shadow-elegant">
              <img
                src={media.flotaPatio.src}
                srcSet={media.flotaPatio.srcSet}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={media.flotaPatio.alt}
                loading="lazy"
                decoding="async"
                width={media.flotaPatio.width}
                height={media.flotaPatio.height}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-primary-deep shadow-float">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                Flota propia · Región Metropolitana
              </div>
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 gap-5" stagger={0.12}>
          {[
            { icon: Droplets, title: "Agua certificada", text: "Calidad garantizada según normativa chilena vigente." },
            { icon: Truck, title: "Flota moderna", text: "Camiones aljibe de distintas capacidades y autonomía." },
            { icon: ShieldCheck, title: "Servicio seguro", text: "Personal calificado y protocolos estrictos." },
            { icon: Droplets, title: "Atención 24/7", text: "Respondemos emergencias en horarios extendidos." },
          ].map((f, i) => (
            <StaggerItem key={i} variant="scaleUp">
              <div className="bg-card rounded-2xl p-6 shadow-card-soft border border-border/50 transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-elegant">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg text-primary-deep mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  </section>
);

export default About;
