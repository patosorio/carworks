"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { MapPin, Phone, Mail } from "lucide-react"
import { SITE_CONFIG } from "@/lib/content/site"
import { CONTACT_TITLE, CONTACT_BODY, FORM_TITLE, FORM_SUBTITLE } from "@/lib/content/copy"

export function Location() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      })
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Por favor introduce un email válido",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "¡Mensaje enviado!",
      description: "Te responderemos pronto.",
    })

    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contacto" className="py-12 sm:py-16 md:py-20 bg-[#dad3c1]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-[#171717]">{CONTACT_TITLE}</h2>
            <p className="text-base sm:text-lg text-[#171717]/80">{CONTACT_BODY}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
            <div className="space-y-4 sm:space-y-5 md:space-y-6">
              <Card className="backdrop-blur-sm bg-white/40 border-[#171717]/20">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 text-[#171717] text-base sm:text-lg">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    Dirección
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-[#171717]/80 text-sm sm:text-base">
                  <p>{SITE_CONFIG.address.street}</p>
                  <p>
                    {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}
                  </p>
                  <p>
                    {SITE_CONFIG.address.region}, {SITE_CONFIG.address.country}
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/40 border-[#171717]/20">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 text-[#171717] text-base sm:text-lg">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    Teléfono
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm sm:text-base">
                  <a href={`tel:${SITE_CONFIG.contact.phone}`} className="hover:text-accent transition-colors text-[#171717]/80">
                    {SITE_CONFIG.contact.phone}
                  </a>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/40 border-[#171717]/20">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 text-[#171717] text-base sm:text-lg">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm sm:text-base">
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-accent transition-colors text-[#171717]/80">
                    {SITE_CONFIG.contact.email}
                  </a>
                </CardContent>
              </Card>
            </div>

            <Card className="backdrop-blur-sm bg-white/40 border-[#171717]/20">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-[#171717] text-lg sm:text-xl">{FORM_TITLE}</CardTitle>
                <CardDescription className="text-[#171717]/70 text-sm sm:text-base">{FORM_SUBTITLE}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="name" className="text-[#171717] text-sm sm:text-base">Nombre</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Tu nombre"
                      required
                      className="bg-white/60 border-[#171717]/20 text-[#171717] placeholder:text-[#171717]/50 text-sm sm:text-base"
                    />
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="email" className="text-[#171717] text-sm sm:text-base">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tu@email.com"
                      required
                      className="bg-white/60 border-[#171717]/20 text-[#171717] placeholder:text-[#171717]/50 text-sm sm:text-base"
                    />
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="message" className="text-[#171717] text-sm sm:text-base">Mensaje</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Cuéntanos sobre tu proyecto..."
                      rows={4}
                      required
                      className="bg-white/60 border-[#171717]/20 text-[#171717] placeholder:text-[#171717]/50 text-sm sm:text-base"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-sm sm:text-base">
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
