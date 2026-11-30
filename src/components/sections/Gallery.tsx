import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { media } from "@/assets/media";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Cat = "todo" | "flota" | "terreno" | "carga";

const photos: { img: (typeof media)[string]; cat: Exclude<Cat, "todo"> }[] = [
  { img: media.flotaPatio, cat: "flota" },
  { img: media.llenadoPlaza, cat: "terreno" },
  { img: media.freightlinerVertical, cat: "flota" },
  { img: media.llenadoEstanque, cat: "terreno" },
  { img: media.tanquesBombas, cat: "carga" },
  { img: media.servicioNocturno, cat: "terreno" },
  { img: media.vwAljibe, cat: "flota" },
  { img: media.llenadoEstanqueVertical, cat: "terreno" },
  { img: media.llenadoPozo, cat: "carga" },
  { img: media.mercedesL1624, cat: "flota" },
  { img: media.tuberiasAgua, cat: "carga" },
  { img: media.flotaLineas, cat: "flota" },
  { img: media.freightlinerFrente, cat: "flota" },
  { img: media.bombaEstanqueVw, cat: "carga" },
  { img: media.aljibeLateral, cat: "flota" },
  { img: media.bombaTrasera, cat: "terreno" },
  { img: media.vwMontana, cat: "flota" },
  { img: media.flotaCielo, cat: "flota" },
  { img: media.vwPatio, cat: "flota" },
];

const tabs: { id: Cat; label: string }[] = [
  { id: "todo", label: "Todo" },
  { id: "flota", label: "Flota" },
  { id: "terreno", label: "En terreno" },
  { id: "carga", label: "Punto de carga" },
];

const Gallery = () => {
  const [cat, setCat] = useState<Cat>("todo");
  const [open, setOpen] = useState<number | null>(null);
  const list = photos.filter((p) => cat === "todo" || p.cat === cat).map((p) => p.img);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = open !== null ? list[open] : null;

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container">
        <ScrollReveal variant="floatUp" className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Galería</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-deep mt-3">
            Nuestro trabajo en terreno
          </h2>
        </ScrollReveal>

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filtrar fotos">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={cat === t.id}
              onClick={() => setCat(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-smooth ${cat === t.id ? "bg-gradient-primary text-primary-foreground shadow-elegant" : "bg-secondary text-primary-deep hover:bg-secondary/70"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="columns-2 lg:columns-3 gap-3 sm:gap-5">
          {list.map((img, i) => (
            <ScrollReveal key={`${cat}-${img.src}`} variant="scaleUp" delay={(i % 3) * 0.08} className="mb-3 sm:mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Ampliar: ${img.alt}`}
                className="group relative block w-full overflow-hidden rounded-2xl shadow-card-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              >
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  width={img.width}
                  height={img.height}
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/80 via-primary-deep/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-primary-deep opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                  <Expand className="h-4 w-4" />
                </span>
                <p className="absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.alt}
                </p>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-5xl border-0 bg-transparent p-0 shadow-none [&>button]:text-white [&>button]:opacity-100">
          <DialogTitle className="sr-only">{current?.alt}</DialogTitle>
          <DialogDescription className="sr-only">Galería de fotos de Transportes Dial</DialogDescription>
          {current && (
            <div className="relative flex items-center justify-center">
              <img
                key={current.src}
                src={current.src}
                srcSet={current.srcSet}
                sizes="100vw"
                alt={current.alt}
                className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain animate-fade-up"
              />
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Foto anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary-deep shadow-float transition-transform hover:scale-110"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Foto siguiente"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-primary-deep shadow-float transition-transform hover:scale-110"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
