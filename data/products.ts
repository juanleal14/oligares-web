export interface Product {
  id: string
  name: string
  variety: 'Picual'
  format: '100ml' | '500ml' | '5L'
  price: number | null
  description: string
  detail: string
  soldOut?: boolean
  soldOutMessage?: string
}

export const products: Product[] = [
  {
    id: 'botella-cosecha-temprana-filtrada',
    name: 'Botella AOVE 500ml — Cosecha Temprana Filtrada',
    variety: 'Picual',
    format: '500ml',
    price: 26.40,
    description: 'Nuestro aceite más exclusivo. Intensidad máxima, filtrado, verde brillante, y aromas únicos de la cosecha más prematura.',
    detail: 'Monovarietal Picual, cosecha temprana. Extracción en frío en menos de 24h desde la recolección.',
  },
  {
    id: 'botella-cosecha-temprana-sin-filtrar',
    name: 'Botella AOVE 500ml — Cosecha Temprana Sin Filtrar',
    variety: 'Picual',
    format: '500ml',
    price: 24.40,
    description: 'La cosecha temprana en su versión más auténtica, sin filtrar. Mayor turbidez natural y máxima expresión de aromas y sabor.',
    detail: 'Monovarietal Picual, cosecha temprana. Extracción en frío en menos de 24h desde la recolección.',
  },
  {
    id: 'garrafa-picual',
    name: 'Garrafa AOVE 5L — Picual',
    variety: 'Picual',
    format: '5L',
    price: 35.90,
    description: 'El mejor AOVE Picual en gran formato. Para cocinas profesionales y hogares que exigen calidad sin límites. Extracción en frío, primera prensada y con un frutado intenso.',
    detail: 'Extracción en frío, primera prensada. Alto contenido en polifenoles y antioxidantes.',
  },
]
