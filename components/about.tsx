import Image from "next/image"
import { Factory, Users, Globe2, Target } from "lucide-react"

const pillars = [
  {
    icon: Globe2,
    title: "Local Manufacturing",
    description:
      "We produce world-class steel components right here in Kenya, cutting the cost and long lead times of imported parts.",
  },
  {
    icon: Users,
    title: "Creating Employment",
    description:
      "Every project we deliver supports skilled local jobs, building technical capacity within our communities.",
  },
  {
    icon: Target,
    title: "Precision & Quality",
    description:
      "From design to finish, our parts are machined to exacting tolerances and built to perform under heavy industrial loads.",
  },
  {
    icon: Factory,
    title: "Proven Track Record",
    description:
      "A trusted supplier to renowned concrete, quarry and industrial firms across East Africa.",
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image
              src="/products/rollers-batch.jpg"
              alt="A production batch of conveyor rollers manufactured at Cheros East Africa"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              About Us
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
              Building Kenya&apos;s Industrial Backbone
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Cheros East Africa Ltd is an engineering and supply firm specialising in durable
              industrial spare parts and personal protective equipment for heavy-duty sectors
              such as mining and construction. Established by veteran professionals, we
              manufacture high-quality metal components — including cast steel and manganese
              products — engineered to outperform standard market replacements.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Beyond mechanical hardware, we are a critical provider of workplace safety gear,
              from head protection to specialised apparel, helping our clients stay compliant
              with labour welfare standards. Our mission is to bolster the local economy with
              reliable, custom-engineered solutions that sustain high-intensity industrial
              operations — and cut the cost and lead times of imported parts.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-card p-6">
              <pillar.icon className="size-8 text-primary" />
              <h3 className="mt-4 font-heading text-lg font-bold uppercase tracking-wide text-foreground">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
