const clients = [
  "Rhombus Concrete Ltd",
  "AllenBridge Ltd",
  "Novum Concrete",
  "GSC Industries",
  "Tiptop Quarry Ltd",
  "Rhombus Quarry Ltd",
]

export function ClientsBar() {
  return (
    <section aria-label="Trusted by leading companies" className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Trusted by Kenya&apos;s leading industrial companies
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <div
              key={client}
              className="flex items-center justify-center text-center font-heading text-sm font-semibold uppercase tracking-wide text-foreground/70 transition-colors hover:text-primary"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
