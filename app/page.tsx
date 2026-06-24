import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ClientsBar } from "@/components/clients-bar"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ClientsBar />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
