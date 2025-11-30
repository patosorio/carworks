export type Hotspot = {
  id: string
  label: string
  description: string
  xPct: number
  yPct: number
  anchor: string
}

export const HOTSPOTS: Hotspot[] = [
  {
    id: "motor",
    label: "Mecánica & Motor",
    description: "Diagnóstico y reparación de motores clásicos y modernos.",
    xPct: 46,
    yPct: 42,
    anchor: "#mecanica",
  },
  {
    id: "frontal",
    label: "Coches Americanos",
    description: "Especialistas en muscle cars y piezas originales.",
    xPct: 35,
    yPct: 38,
    anchor: "#coches-americanos",
  },
  {
    id: "puerta",
    label: "Carrocería & Pintura",
    description: "Chapa, pintura personalizada y detailing.",
    xPct: 58,
    yPct: 52,
    anchor: "#carroceria",
  },
  {
    id: "rueda",
    label: "Neumáticos & Alineado",
    description: "Cambio, equilibrado y alineado de precisión.",
    xPct: 66,
    yPct: 63,
    anchor: "#neumaticos",
  },
  {
    id: "interior",
    label: "A/C & Confort",
    description: "Cargas de aire acondicionado y revisión eléctrica.",
    xPct: 55,
    yPct: 44,
    anchor: "#aire",
  },
  {
    id: "trasera",
    label: "Restauración Completa",
    description: "Del chasis al detalle final.",
    xPct: 75,
    yPct: 46,
    anchor: "#restauracion",
  },
  {
    id: "moto",
    label: "Motos",
    description: "Mantenimiento y restauración.",
    xPct: 14,
    yPct: 60,
    anchor: "#motos",
  },
]
