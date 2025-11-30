import { SITE_CONFIG } from "@/lib/content/site"

export function Footer() {
  return (
    <footer className="bg-black py-8 sm:py-10 md:py-12 relative z-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8 mb-6 sm:mb-7 md:mb-8">
            <div>
              <h3 className="font-bold text-lg sm:text-xl mb-3 sm:mb-4 text-[#dad3c1]">{SITE_CONFIG.name}</h3>
              <p className="text-xs sm:text-sm text-gray-300">{SITE_CONFIG.description}</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-[#dad3c1] text-base sm:text-lg">Contacto</h4>
              <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-300">
                <p>{SITE_CONFIG.contact.phone}</p>
                <p className="break-words">{SITE_CONFIG.contact.email}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-[#dad3c1] text-base sm:text-lg">Ubicación</h4>
              <div className="space-y-1 text-xs sm:text-sm text-gray-300">
                <p>{SITE_CONFIG.address.street}</p>
                <p>
                  {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}
                </p>
                <p>{SITE_CONFIG.address.region}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 sm:pt-7 md:pt-8 text-center text-xs sm:text-sm text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Fundado en {SITE_CONFIG.founded}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
