import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { media } from "@/assets/media";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const photos = [
  media.flotaPatio,
  media.freightlinerVertical,
  media.tanquesBombas,
  media.vwAljibe,
  media.llenadoPozo,
  media.mercedesL1624,
  media.tuberiasAgua,
  media.freightlinerFrente,
  media.aljibeLateral,
  media.bombaTrasera,
  media.flotaCielo,
];

const Gallery = () => {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const current = open !== null ? photos[open] : null;

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="container">
        <ScrollReveal variant="floatUp" className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Galería</span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-deep mt-3">
            Nuestro trabajo en terreno
          </h2>
        </ScrollReveal>

        <div className="columns-2 lg:columns-3 gap-3 sm:gap-5">
          {photos.map((img, i) => (
            <ScrollReveal key={img.src} variant="scaleUp" delay={(i % 3) * 0.08} className="mb-3 sm:mb-5 break-inside-avoid">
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
