"use client"

import { Button } from "@/components/ui/button"
import { scrollToAnchor } from "@/lib/utils/scroll"
import { SITE_CONFIG } from "@/lib/content/site"
import { Menu } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDarkLogo, setIsDarkLogo] = useState(false)

  const navItems = [
    { label: "Servicios", anchor: "#servicios" },
    { label: "Por Qué Nosotros", anchor: "#por-que-nosotros" },
    { label: "Sobre Nosotros", anchor: "#sobre-nosotros" },
    { label: "Contacto", anchor: "#contacto" },
  ]

  const handleNavClick = (anchor: string) => {
    scrollToAnchor(anchor)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      // Get the light background sections (WhyUs and Location)
      const whyUsSection = document.getElementById("por-que-nosotros")
      const locationSection = document.getElementById("contacto")
      
      if (!whyUsSection || !locationSection) return

      const whyUsRect = whyUsSection.getBoundingClientRect()
      const locationRect = locationSection.getBoundingClientRect()
      const headerHeight = 120 // Height of header
      
      // Check if either light section is visible in the viewport
      const isWhyUsVisible = whyUsRect.top <= headerHeight && whyUsRect.bottom > headerHeight
      const isLocationVisible = locationRect.top <= headerHeight && locationRect.bottom > headerHeight

      setIsDarkLogo(isWhyUsVisible || isLocationVisible)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Check initial position

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-transparent py-2 md:py-4">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-24">
          <button 
            onClick={() => scrollToAnchor("#")} 
            className="hover:opacity-80 transition-opacity pt-2 md:pt-4"
            aria-label="Car Works BCN - Home"
          >
            <Image
              src={isDarkLogo ? "/images/logos/carworks-full-black.png" : "/images/logos/carworks-silouette.png"}
              alt="Car Works BCN Logo"
              width={300}
              height={0}
              priority
              className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto transition-all duration-300"
            />
          </button>

          <nav className="hidden md:flex items-center gap-4 lg:gap-6 font-archivo">
            {navItems.map((item) => (
              <Button 
                key={item.anchor} 
                variant="ghost" 
                onClick={() => handleNavClick(item.anchor)} 
                className={`text-xs lg:text-sm font-archivo transition-colors duration-300 ${
                  isDarkLogo 
                    ? "text-[#171717] hover:text-[#171717]/70" 
                    : "text-[#722F37] hover:text-gray-400"
                }`}
              >
                {item.label}
              </Button>
            ))}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <Menu className={`h-5 w-5 ${isDarkLogo ? "text-[#171717]" : "text-[#dad3c1]"}`} />
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 bg-[#171717]/95 backdrop-blur-lg rounded-md mt-2 font-archivo border border-accent/20 shadow-xl">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.anchor}
                  variant="ghost"
                  onClick={() => handleNavClick(item.anchor)}
                  className="justify-start font-archivo text-[#dad3c1] hover:text-accent hover:bg-accent/10 text-sm"
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
