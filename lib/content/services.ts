import { Wrench, Paintbrush, Gauge, Wind, Bike, Car, Sparkles } from "lucide-react"

export type Service = {
  id: string
  title: string
  body: string
  bullets?: string[]
  anchor: string
  icon: any
  keywords: string[]
}

export const SERVICES: Service[] = [
  {
    id: "mecanica",
    title: "Mecánica & Motor",
    body: "Diagnóstico completo y reparación de motores clásicos y modernos. Nuestros mecánicos especializados entienden las particularidades de cada vehículo.",
    bullets: [
      "Diagnóstico electrónico y tradicional",
      "Reparación y reconstrucción de motores",
      "Mantenimiento preventivo",
      "Ajuste de carburadores y sistemas de inyección",
    ],
    anchor: "mecanica",
    icon: Wrench,
    keywords: ["mecánica", "motor", "diagnóstico", "reparación"],
  },
  {
    id: "carroceria",
    title: "Carrocería & Pintura",
    body: "Trabajos de chapa, pintura personalizada y detailing profesional. Restauramos la belleza original de tu vehículo con acabados impecables.",
    bullets: [
      "Reparación de chapa y soldadura",
      "Pintura personalizada y restauración",
      "Detailing y pulido profesional",
      "Protección cerámica",
    ],
    anchor: "carroceria",
    icon: Paintbrush,
    keywords: ["carrocería", "pintura", "chapa", "detailing"],
  },
  {
    id: "neumaticos",
    title: "Neumáticos & Alineado",
    body: "Servicio completo de neumáticos con cambio, equilibrado y alineado de precisión para garantizar la mejor conducción.",
    bullets: [
      "Cambio de neumáticos",
      "Equilibrado de ruedas",
      "Alineado de precisión",
      "Asesoramiento en neumáticos clásicos",
    ],
    anchor: "neumaticos",
    icon: Gauge,
    keywords: ["neumáticos", "ruedas", "alineado", "equilibrado"],
  },
  {
    id: "aire",
    title: "Aire Acondicionado & Confort",
    body: "Instalación, reparación y carga de sistemas de aire acondicionado. Revisión completa del sistema eléctrico para tu comodidad.",
    bullets: [
      "Carga y reparación de A/C",
      "Instalación de sistemas modernos",
      "Diagnóstico eléctrico",
      "Reparación de sistemas de confort",
    ],
    anchor: "aire",
    icon: Wind,
    keywords: ["aire acondicionado", "climatización", "eléctrico"],
  },
  {
    id: "motos",
    title: "Motos",
    body: "Mantenimiento y restauración de motocicletas clásicas y modernas con la misma pasión y precisión que dedicamos a los coches.",
    bullets: ["Mantenimiento general", "Restauración de motos clásicas", "Personalización", "Reparaciones mecánicas"],
    anchor: "motos",
    icon: Bike,
    keywords: ["motos", "motocicletas", "restauración motos"],
  },
  {
    id: "coches-americanos",
    title: "Especialistas en Coches Americanos",
    body: "Nuestra especialidad: muscle cars, hot rods y clásicos americanos. Conocemos cada detalle de estos vehículos icónicos.",
    bullets: [
      "Muscle cars y hot rods",
      "Piezas originales y réplicas de calidad",
      "Restauración completa",
      "Asesoramiento especializado",
    ],
    anchor: "coches-americanos",
    icon: Car,
    keywords: ["coches americanos", "muscle cars", "hot rods", "clásicos"],
  },
  {
    id: "restauracion",
    title: "Restauración Completa",
    body: "Proyectos de restauración integral desde el chasis hasta el último detalle. Devolvemos la vida a vehículos clásicos con autenticidad y calidad.",
    bullets: [
      "Restauración de chasis",
      "Reconstrucción mecánica completa",
      "Restauración de interiores",
      "Acabados originales o personalizados",
    ],
    anchor: "restauracion",
    icon: Sparkles,
    keywords: ["restauración", "restauración completa", "proyecto completo"],
  },
]
