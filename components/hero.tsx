import Image from "next/image"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "15+", label: "Years of expertise" },
  { value: "200+", label: "Projects delivered" },
  { value: "100%", label: "Made in Kenya" },
]

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero-fabrication.png"
          alt="Welder fabricating a steel structure with sparks flying in the Cheros East Africa workshop"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col px-4 py-24 sm:px-6 md:py-32 lg:px-8 lg:py-40">
        <div className="inline-flex w-fit items-center gap-2 border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <ShieldCheck className="size-4" />
          Industrial Spare Parts & Safety Gear
        </div>

        <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
          Durable Industrial Components,{" "}
          <span className="text-primary">Engineered in Kenya</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Cheros East Africa Ltd manufactures conveyor rollers, cast steel and manganese wear
          parts, screening mesh and precision machined spares — and supplies workplace safety
          gear. We replace expensive imports with locally made, world-class solutions that keep
          mining, quarry and construction operations running.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            render={<a href="#services" />}
            size="lg"
            className="rounded-none font-semibold uppercase tracking-wide"
          >
            Explore Our Services
            <ArrowRight className="size-4" />
          </Button>
          <Button
            render={<a href="#contact" />}
            size="lg"
            variant="outline"
            className="rounded-none border-border bg-transparent font-semibold uppercase tracking-wide"
          >
            Request a Quote
          </Button>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-border pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-heading text-3xl font-bold text-primary sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs uppercase tracking-wide text-muted-foreground sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
