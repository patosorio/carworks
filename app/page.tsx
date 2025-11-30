import { Header } from "@/components/Header"
import { Hero } from "@/components/hero/Hero"
import { Services } from "@/components/sections/Services"
import { WhyUs } from "@/components/sections/WhyUs"
import { About } from "@/components/sections/About"
import { Location } from "@/components/sections/Location"
import { Footer } from "@/components/sections/Footer"
import { SITE_CONFIG } from "@/lib/content/site"

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: SITE_CONFIG.areaServed,
    foundingDate: SITE_CONFIG.founded.toString(),
    sameAs: [SITE_CONFIG.social.instagram],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground"
      >
        Saltar al contenido
      </a>
      <Header />
      <Hero />
      <main id="main-content" className="relative z-10 mt-[100vh] bg-background">
        <Services />
        <WhyUs />
        <About />
        <Location />
      </main>
      <Footer />
    </>
  )
}
