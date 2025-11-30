import { WHY_US_TITLE, WHY_US_ITEMS } from "@/lib/content/copy"
import { CheckCircle2 } from "lucide-react"

export function WhyUs() {
  return (
    <section id="por-que-nosotros" className="py-12 sm:py-16 md:py-20 bg-[#dad3c1]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-[#171717]">{WHY_US_TITLE}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
            {WHY_US_ITEMS.map((item, idx) => (
              <div key={idx} className="flex gap-3 sm:gap-4">
                <div className="flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-base sm:text-lg mb-1.5 sm:mb-2 text-[#171717]">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#171717]/80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
