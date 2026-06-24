"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.24 8.25h4.52V23H.24V8.25zM8.34 8.25h4.33v2.02h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V23h-4.52v-6.54c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46V23H8.34V8.25z" />
    </svg>
  )
}

// TODO: Replace these placeholder details with your real contact info.
const CONTACT = {
  phone: "+254 722424824, +254 729523588",
  whatsapp: "254722424824",
  email: "CHEROSEAK@GMAIL.COM",
  location: "Nairobi, Kenya",
  linkedin: "https://www.linkedin.com/in/cheros-east-africa-ltd-b0023a419",
}

const details = [
  { icon: Phone, label: "Call us", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: "Location", value: CONTACT.location, href: undefined },
]

export function Contact() {
  const [form, setForm] = useState({ name: "", company: "", message: "" })

  const whatsappHref = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
    `Hello Cheros East Africa, I'm ${form.name || "[name]"} from ${form.company || "[company]"
    }. ${form.message}`,
  )}`

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(`Enquiry from ${form.name} - ${form.company}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\n\n${form.message}`,
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Contact Us
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold uppercase leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
              Let&apos;s Build Something Together
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Tell us what you need fabricated or machined and our team will get back to you with
              a quote. Reach out by phone, email, WhatsApp or the form.
            </p>

            <div className="mt-10 space-y-4">
              {details.map((d) => {
                const content = (
                  <div className="flex items-center gap-4">
                    <span className="flex size-11 items-center justify-center border border-border bg-card text-primary">
                      <d.icon className="size-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-muted-foreground">
                        {d.label}
                      </div>
                      <div className="font-medium text-foreground">{d.value}</div>
                    </div>
                  </div>
                )
                return d.href ? (
                  <a key={d.label} href={d.href} className="block transition-opacity hover:opacity-80">
                    {content}
                  </a>
                ) : (
                  <div key={d.label}>{content}</div>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                render={<a href={whatsappHref} target="_blank" rel="noopener noreferrer" />}
                variant="outline"
                className="rounded-none border-border bg-transparent font-semibold uppercase tracking-wide"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </Button>
              <Button
                render={<a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" />}
                variant="outline"
                className="rounded-none border-border bg-transparent font-semibold uppercase tracking-wide"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="border border-border bg-card p-6 sm:p-8">
            <div className="grid gap-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Your name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-none border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
                  placeholder="Jane Mwangi"
                />
              </div>
              <div>
                <label htmlFor="company" className="text-sm font-medium text-foreground">
                  Company
                </label>
                <input
                  id="company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="mt-2 w-full rounded-none border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  What do you need?
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full resize-none rounded-none border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
                  placeholder="Describe the components or fabrication you need..."
                />
              </div>
              <Button type="submit" size="lg" className="rounded-none font-semibold uppercase tracking-wide">
                <Send className="size-4" />
                Send Enquiry
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
