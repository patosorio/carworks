import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SERVICES } from "@/lib/content/services"
import { SERVICES_INTRO } from "@/lib/content/copy"

export function Services() {
  return (
    <section id="servicios" className="py-12 sm:py-16 md:py-20 bg-[#171717]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-[#dad3c1]">Nuestros Servicios</h2>
          <p className="text-base sm:text-lg text-gray-300 text-pretty">{SERVICES_INTRO}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 max-w-7xl mx-auto">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Card 
                key={service.id} 
                id={service.anchor} 
                className="scroll-mt-20 backdrop-blur-md bg-black/70 border-accent/20 hover:border-accent/40 transition-all duration-300"
              >
                <CardHeader className="pb-3 sm:pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-accent/20">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-lg sm:text-xl text-[#dad3c1]">{service.title}</CardTitle>
                  <CardDescription className="text-sm sm:text-base text-gray-300">{service.body}</CardDescription>
                </CardHeader>
                {service.bullets && (
                  <CardContent className="pt-0">
                    <ul className="space-y-1.5 sm:space-y-2">
                      {service.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                          <span className="text-accent mt-1">•</span>
                          <span className="text-gray-300">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
