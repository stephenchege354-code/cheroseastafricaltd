import Image from "next/image"

const items = [
  {
    src: "/products/idlers-pallet.jpg",
    title: "Finished Conveyor Idlers",
    caption: "Batch of painted steel idler rollers ready for dispatch",
  },
  {
    src: "/products/impact-idlers.jpg",
    title: "Rubber Impact Idlers",
    caption: "Grooved impact rollers that absorb load at transfer points",
  },
  {
    src: "/products/cast-elkon-part.jpg",
    title: "Cast Steel Plant Part",
    caption: "Reverse-engineered ELKON batching-plant component",
  },
  {
    src: "/products/cast-wear-plate.jpg",
    title: "Manganese Wear Plate",
    caption: "Hard-wearing cast plate machined to OEM dimensions",
  },
  {
    src: "/products/wire-mesh.jpg",
    title: "Crimped Screening Mesh",
    caption: "Woven steel mesh for quarry vibrating screens",
  },
  {
    src: "/products/mesh-panel.jpg",
    title: "Vibrating Screen Panel",
    caption: "Custom-tensioned screen deck on the workshop floor",
  },
  {
    src: "/products/rollers-sizes.jpg",
    title: "Rollers — All Sizes",
    caption: "Rollers manufactured to any diameter and length",
  },
  {
    src: "/products/machined-pulley.jpg",
    title: "Precision Machined Pulley",
    caption: "Turned and welded pulley assembly",
  },
  {
    src: "/products/threaded-couplings.jpg",
    title: "Threaded Couplings",
    caption: "Machined pipe sleeves and threaded fittings",
  },
  {
    src: "/products/custom-machine.jpg",
    title: "Custom-Built Machine",
    caption: "Purpose-built fabricated processing machine",
  },
  {
    src: "/products/rollers-batch.jpg",
    title: "Production Run",
    caption: "High-volume roller production in progress",
  },
  {
    src: "/products/rollers-drum.jpg",
    title: "Machined Shaft Ends",
    caption: "Squared roller shafts ready for assembly",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="scroll-mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Our Portfolio
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
            Work From Our Workshop
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Real components fabricated and machined at Cheros East Africa — supplied to concrete,
            quarry and industrial operators across the region.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <figure
              key={item.title}
              className="group relative overflow-hidden border border-border bg-card"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
