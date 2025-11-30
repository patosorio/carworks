"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HotspotMap } from "../sections/HotspotMap"
import { HOTSPOTS } from "@/lib/content/hotspots"
import { SERVICES } from "@/lib/content/services"
import { HOME_H1, HOME_SUB, HOME_CTA_PRIMARY, HOME_CTA_SECONDARY } from "@/lib/content/copy"
import { scrollToAnchor } from "@/lib/utils/scroll"

export function Hero() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // Fade in animation on mount
  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])
  
  // Find the selected service based on the anchor match
  const selectedService = selectedServiceId 
    ? SERVICES.find(service => `#${service.anchor}` === selectedServiceId)
    : null

  // Debounced hover handler to prevent rapid state changes
  const handleHotspotHover = useCallback((anchor: string | null) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    if (anchor === null) {
      timeoutRef.current = setTimeout(() => {
        setSelectedServiceId(null)
      }, 100)
    } else {
      setSelectedServiceId(anchor)
    }
  }, [])

  return (
    <section className="fixed inset-0 z-0 h-screen flex items-center justify-center px-4 bg-transparent">
      <div 
        className={`relative w-full h-full transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        {/* Mobile Layout - Vertical Flow */}
        <div className="md:hidden flex flex-col items-center justify-center h-full px-4 gap-6">
          {/* Interactive Car */}
          <div className="w-full max-w-xs flex-shrink-0">
            <HotspotMap
              imageSrc="/images/car-hero-transparent.png"
              imageAlt="Muscle car clásico americano con motor supercharger - Car Works BCN"
              naturalWidth={499}
              naturalHeight={274}
              hotspots={HOTSPOTS}
              onHotspotHover={handleHotspotHover}
              selectedHotspotAnchor={selectedServiceId}
              shouldScale={false}
            />
          </div>
          
          {/* Hero Text - Center Space */}
          <div className="w-full text-center flex-shrink-0">
            <h1 className="text-3xl font-bold tracking-tight text-[#dad2c1] uppercase whitespace-pre-line">
              {HOME_H1}
            </h1>
            <p className="text-sm mt-3 text-muted-foreground">
              {HOME_SUB}
            </p>
            <div className="flex flex-col gap-3 mt-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-sm"
                onClick={() => scrollToAnchor("#servicios")}
              >
                {HOME_CTA_PRIMARY}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => scrollToAnchor("#contacto")}
                className="text-sm"
              >
                {HOME_CTA_SECONDARY}
              </Button>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Absolute Positioning */}
        <div className="hidden md:block">
          {/* Hero Text - Bottom Left */}
          <div className="absolute bottom-16 left-8 lg:left-16 xl:left-24 right-auto max-w-xl z-10">
            <div className="text-left space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-[#dad2c1] uppercase whitespace-pre-line">
                {HOME_H1}
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                {HOME_SUB}
              </p>
              <div className="flex flex-row gap-4 pt-2">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  onClick={() => scrollToAnchor("#servicios")}
                >
                  {HOME_CTA_PRIMARY}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  onClick={() => scrollToAnchor("#contacto")}
                >
                  {HOME_CTA_SECONDARY}
                </Button>
              </div>
            </div>
          </div>

          {/* Interactive Car - Centered */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-16">
            <div className={`transition-all duration-500 ${selectedService ? 'scale-90 -translate-x-32' : 'scale-100'} w-full max-w-xl lg:max-w-2xl xl:max-w-3xl px-4`}>
              <HotspotMap
                imageSrc="/images/car-hero-transparent.png"
                imageAlt="Muscle car clásico americano con motor supercharger - Car Works BCN"
                naturalWidth={499}
                naturalHeight={274}
                hotspots={HOTSPOTS}
                onHotspotHover={handleHotspotHover}
                selectedHotspotAnchor={selectedServiceId}
                shouldScale={false}
              />
              <p className="text-center text-xs text-muted-foreground/70 mt-2 pointer-events-none">
                {selectedService ? 'Explora otros servicios pasando el cursor sobre los puntos' : 'Pasa el cursor sobre los puntos del coche para ver nuestros servicios'}
              </p>
            </div>
          </div>

          {/* Service Card - Right Side */}
          {selectedService && (
            <div className="hidden lg:block absolute right-8 xl:right-16 top-1/2 -translate-y-1/2 max-w-lg animate-in fade-in slide-in-from-right-5 duration-500 pointer-events-none z-10">
              <Card className="w-full shadow-2xl backdrop-blur-md bg-black/70 border-accent/20">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 rounded-lg bg-accent/20">
                      <selectedService.icon className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-[#dad2c1]">{selectedService.title}</CardTitle>
                  <CardDescription className="text-base text-gray-300">{selectedService.body}</CardDescription>
                </CardHeader>
                {selectedService.bullets && (
                  <CardContent>
                    <ul className="space-y-2">
                      {selectedService.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-accent mt-1 text-lg">•</span>
                          <span className="text-gray-300">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
