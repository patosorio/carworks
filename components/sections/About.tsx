import { ABOUT_TITLE, ABOUT_BODY } from "@/lib/content/copy"

export function About() {
  return (
    <section id="sobre-nosotros" className="py-12 sm:py-16 md:py-20 bg-[#171717]">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6 text-[#dad3c1]">{ABOUT_TITLE}</h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed text-pretty">{ABOUT_BODY}</p>
        </div>
      </div>
    </section>
  )
}
