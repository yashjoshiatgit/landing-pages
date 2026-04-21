import { Navbar }        from '@/components/layout/NavBar'
import { Footer }        from '@/components/layout/Footer'
import { Hero }          from '@/components/sections/Hero'
import { LogoCloud }     from '@/components/sections/LogoCloud'
import { Features }      from '@/components/sections/Features'
import { Pricing }       from '@/components/sections/Pricing'
import { Testimonials }  from '@/components/sections/Testimonials'
import { FAQ }           from '@/components/sections/FAQ'
import { CTA }           from '@/components/sections/CTA'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}