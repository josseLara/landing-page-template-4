import { SecurityHeader } from "./components/security-header"
import { SecurityHero } from "./components/security-hero"
import { SecurityFeatures } from "./components/security-features"
import { SecurityStats } from "./components/security-stats"
import { SecurityTestimonials } from "./components/security-testimonials"
import { SecurityCTA } from "./components/security-cta"
import { SecurityFooter } from "./components/security-footer"

export default function HomePage() {
  return (
    <>
      <SecurityHeader />
      <main className="overflow-x-hidden">
        <SecurityHero />
        <SecurityStats />
        <SecurityFeatures />
        <SecurityTestimonials />
        <SecurityCTA />
        <SecurityFooter />
      </main>
    </>
  )
}
