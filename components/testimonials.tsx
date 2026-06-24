import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Cheros delivered our custom plant components on time and at a far lower cost than imports. The quality has held up under heavy daily use.",
    name: "Operations Manager",
    company: "Rhombus Concrete Ltd",
  },
  {
    quote:
      "Reliable machined spares whenever we need them. Working with a local manufacturer has cut our downtime dramatically.",
    name: "Plant Engineer",
    company: "GSC Industries",
  },
  {
    quote:
      "Precise fabrication and a team that understands industrial demands. Cheros has become our go-to supplier for steel parts.",
    name: "Procurement Lead",
    company: "Tiptop Quarry Ltd",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Testimonials
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
            Trusted by Industry Leaders
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.company}
              className="flex flex-col border border-border bg-card p-6"
            >
              <Quote className="size-8 text-primary" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-heading text-sm font-bold uppercase tracking-wide text-foreground">
                  {t.name}
                </div>
                <div className="text-sm text-primary">{t.company}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
