import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

// Los logos se toman automáticamente de src/assets/clients/<slug>.(png|svg|webp|jpg)
const files = import.meta.glob("/src/assets/clients/*.{png,svg,webp,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const logoFor = (slug: string) => Object.entries(files).find(([path]) => path.split("/").pop()?.startsWith(slug))?.[1];

const clients: { name: string; slug: string; rounded?: boolean }[] = [
  { name: "Aguas Andinas", slug: "aguas-andinas" },
  { name: "Supermercados Líder", slug: "lider" },
  { name: "Acuenta", slug: "acuenta", rounded: true },
  { name: "Unisan", slug: "unisan" },
];

const Clients = () => (
  <section id="clientes" className="py-24 bg-gradient-soft">
    <div className="container">
      <ScrollReveal variant="floatUp" className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">Nuestros clientes</span>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-deep mt-3 mb-4">
          Empresas que confían en nosotros
        </h2>
        <p className="text-lg text-muted-foreground">
          Trabajamos con compañías líderes que exigen cumplimiento, calidad y respuesta rápida.
        </p>
      </ScrollReveal>

      <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto" stagger={0.12}>
        {clients.map((c) => {
          const logo = logoFor(c.slug);
          return (
            <StaggerItem key={c.slug} variant="scaleUp">
              <div className="group flex aspect-[3/2] items-center justify-center rounded-2xl border border-border/60 bg-card p-6 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant sm:p-8">
                {logo ? (
                  <img
                    src={logo}
                    alt={c.name}
                    loading="lazy"
                    decoding="async"
                    className={`max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110 ${c.rounded ? "rounded-xl" : ""}`}
                  />
                ) : (
                  <span className="text-center font-display text-xl font-bold text-primary-deep/80 sm:text-2xl">{c.name}</span>
                )}
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </div>
  </section>
);

export default Clients;
