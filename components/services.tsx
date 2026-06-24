import Image from "next/image"
import { Check } from "lucide-react"

const services = [
  {
    image: "/products/idlers-pallet.jpg",
    title: "Conveyor Rollers & Idlers",
    description:
      "Heavy-duty conveyor rollers, impact idlers, troughing and return sets for mining, quarry and concrete plants — built to outlast imported replacements.",
    features: ["Impact & garland idlers", "Troughing & return sets", "Any diameter & length"],
  },
  {
    image: "/products/cast-elkon-part.jpg",
    title: "Cast Steel & Manganese Parts",
    description:
      "Custom cast steel and manganese wear parts for crushers and batching plants — reverse-engineered to match OEM spares like ELKON components.",
    features: ["Crusher & plant wear parts", "Manganese liners & plates", "Reverse-engineered to spec"],
  },
  {
    image: "/products/wire-mesh.jpg",
    title: "Woven Wire Mesh Screens",
    description:
      "Crimped and woven steel screening mesh for vibrating screens, sized and tensioned to your aperture and deck dimensions.",
    features: ["Crimped & woven mesh", "Custom apertures", "Quarry screen decks"],
  },
  {
    image: "/products/machined-pulley.jpg",
    title: "Precision Machining",
    description:
      "High-tolerance turning, milling and threading — pulleys, bushings, shafts and threaded couplings machined to replace costly imports.",
    features: ["Turning & milling", "Threaded couplings", "Made-to-order spares"],
  },
  {
    image: "/products/custom-machine.jpg",
    title: "Custom Fabrication & Machines",
    description:
      "Bespoke steel fabrication and purpose-built machines designed, welded and assembled around your production requirements.",
    features: ["Structural fabrication", "Purpose-built machines", "Design to assembly"],
  },
  {
    image: "/products/ppe-safety-gear.png",
    title: "Safety Gear & PPE",
    description:
      "A reliable supply of workplace protective equipment — from head protection to specialised apparel — keeping your sites compliant with labour welfare standards.",
    features: ["Head & body protection", "Industrial apparel", "Bulk site supply"],
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Our Services
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
            What We Manufacture
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            From conveyor rollers and cast wear parts to screening mesh, precision machining and
            safety gear, we supply durable, locally made solutions engineered for the toughest
            mining, quarry and construction environments.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden border border-border bg-card"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold uppercase tracking-wide text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
