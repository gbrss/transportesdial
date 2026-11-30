import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo-transportes-dial.png";
import { media } from "@/assets/media";
import { MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/56952076192?text=Hola%20Transportes%20Dial%2C%20necesito%20una%20cotizaci%C3%B3n";

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
  <section ref={ref} id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
    <div className={`absolute inset-0 bg-primary-deep ${visible ? "" : "coin-paused"}`}>
      {[media.flotaPatio, media.freightlinerFrente, media.mercedesL1624].map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          srcSet={img.srcSet}
          sizes="100vw"
          alt={i === 0 ? img.alt : ""}
          aria-hidden={i !== 0}
          width={img.width}
          height={img.height}
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover animate-hero-slide will-change-[transform,opacity] ${i > 0 ? "motion-reduce:hidden" : "motion-reduce:animate-none"}`}
          style={{ animationDelay: `${[-1, 5, 11][i]}s`, transformOrigin: ["60% 50%", "40% 50%", "55% 60%"][i] }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/85 via-primary-deep/60 to-primary-deep/90 lg:bg-gradient-to-r lg:from-primary-deep/90 lg:via-primary-deep/55 lg:to-primary-deep/15" />
    </div>

    <div className="container relative z-10 py-32 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
      <div className="max-w-3xl animate-fade-up lg:flex-1 order-2 lg:order-1">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white border border-white/20 mb-6">
          <span className="h-2 w-2 rounded-full bg-primary-glow animate-pulse" />
          Servicio disponible en toda la Región Metropolitana
        </span>

        <h1 className="font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight mb-6">
          Agua potable donde
          <span className="block bg-gradient-to-r from-primary-glow to-white bg-clip-text text-transparent">
            la necesites, cuando la necesites.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mb-10 leading-relaxed">
          Arriendo de camiones aljibe, abastecimiento de agua potable y llenado de pozos, estanques y piscinas en toda la Región Metropolitana, con rapidez de respuesta y atención personalizada.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-base font-semibold text-whatsapp-foreground shadow-float transition-smooth hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
            Cotizar por WhatsApp
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 border border-white/30 px-7 py-4 text-base font-semibold text-white transition-smooth hover:bg-white/20"
          >
            Ver servicios
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
          {[
            { n: "+10", l: "Años de experiencia" },
            { n: "24/7", l: "Disponibilidad" },
            { n: "RM", l: "Región Metropolitana" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">{s.n}</div>
              <div className="text-xs sm:text-sm text-white/70 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`order-1 lg:order-2 relative shrink-0 h-48 w-48 sm:h-64 sm:w-64 lg:h-80 lg:w-80 animate-coin-float ${visible ? "" : "coin-paused"}`}
        style={{ perspective: "1000px" }}
        aria-hidden="true"
      >
        <span className="absolute inset-0 rounded-full border-2 border-primary-glow/60 animate-coin-ring" />
        <span className="absolute inset-0 rounded-full border-2 border-primary-glow/40 animate-coin-ring [animation-delay:1.5s]" />
        <div className="absolute -inset-8 rounded-full" style={{ background: "radial-gradient(circle, hsl(var(--primary-glow) / 0.35) 0%, transparent 65%)" }} />
        <div className="relative h-full w-full animate-coin-spin motion-reduce:animate-none" style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
          <div className="absolute inset-0 rounded-full overflow-hidden ring-4 ring-white/30" style={{ backfaceVisibility: "hidden" }}>
            <img src={logo} alt="" className="h-full w-full object-cover scale-[1.14]" />
            <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-coin-shine" />
          </div>
          <div className="absolute inset-0 rounded-full overflow-hidden ring-4 ring-white/30" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
            <img src={logo} alt="" className="h-full w-full object-cover scale-[1.14]" />
            <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent animate-coin-shine" />
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Hero;
