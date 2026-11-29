import { MessageCircle, MapPin, Truck } from "lucide-react";
import LazyVideo from "@/components/LazyVideo";
import { ScrollReveal } from "@/components/ScrollReveal";

const WA = "https://wa.me/56952076192?text=Hola%20Transportes%20Dial%2C%20necesito%20una%20cotizaci%C3%B3n";

const videos = [
  { src: "/videos/flota-1.mp4", poster: "/videos/flota-1-poster.webp", label: "Camión aljibe de Transportes Dial en ruta", tag: "En ruta", icon: MapPin },
  { src: "/videos/flota-2.mp4", poster: "/videos/flota-2-poster.webp", label: "Flota de camiones aljibe en el punto de carga", tag: "Flota en el punto de carga", icon: Truck },
];

const VideoShowcase = () => (
  <section id="flota" className="relative overflow-hidden bg-gradient-deep py-24">
    <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--primary-glow) / 0.25), transparent 65%)" }} />
    <div className="container relative grid items-center gap-14 lg:grid-cols-2">
      <ScrollReveal variant="slideLeft">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary-glow">Flota en acción</span>
        <h2 className="mt-3 mb-6 font-display text-4xl font-bold leading-tight text-white lg:text-5xl">
          Así trabajamos en terreno
        </h2>
        <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/75">
          Camiones aljibe de acero inoxidable, operadores con experiencia y cargas coordinadas en puntos de abastecimiento de la Región Metropolitana. Mira cómo operamos día a día.
        </p>
        <a
          href={WA}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-base font-semibold text-whatsapp-foreground shadow-float transition-smooth hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
          Cotizar por WhatsApp
        </a>
      </ScrollReveal>

      <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-4 sm:gap-6">
        {videos.map((v, i) => (
          <ScrollReveal key={v.src} variant="floatUp" delay={i * 0.15} className={i === 1 ? "mt-10 sm:mt-16" : ""}>
            <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-black shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] ring-1 ring-primary-glow/30 transition-transform duration-500 hover:-translate-y-2">
              <LazyVideo src={v.src} poster={v.poster} label={v.label} className="aspect-[9/16] w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-primary-deep">
                <v.icon className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="truncate">{v.tag}</span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default VideoShowcase;
