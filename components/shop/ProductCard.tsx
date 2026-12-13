'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { type Product } from '@/data/products'
import { useCart } from '@/components/cart/CartContext'

const placeholderImages: Record<string, string> = {
  'garrafa-picual': '/images/Garrafa_blanca.jpeg',
  'botella-cosecha-temprana-filtrada': '/images/Filtrada_Blanca.jpeg',
  'botella-cosecha-temprana-sin-filtrar': '/images/Sin_Filtrar_Blanca.jpeg',
}

export default function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false)
  const { addItem } = useCart()

  return (
    <motion.div
      className="group bg-white flex flex-col"
      style={{ boxShadow: hovered && !product.soldOut ? '0 8px 40px rgba(163,175,116,0.22)' : '0 2px 16px rgba(0,0,0,0.10)', border: '1px solid rgba(163,175,116,0.25)' }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={!product.soldOut ? { y: -8 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Línea superior verde */}
      <div className={`h-[2px] transition-all duration-500 ${hovered && !product.soldOut ? 'bg-[#a3af74]' : 'bg-[#a3af74]/30'}`} />

      {/* Imagen */}
      <div className="relative overflow-hidden bg-white" style={{ height: '320px' }}>
        <motion.div
          className="absolute inset-0 bg-contain bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${placeholderImages[product.id]}')`, padding: '16px' }}
          animate={{ scale: hovered && !product.soldOut ? 1.05 : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />

        {product.soldOut && (
          <div className="absolute inset-0 flex items-center justify-center">
            <img src="/images/sold-out.png" alt="Stock agotado" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Badge formato */}
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 text-[#a3af74] text-[10px] px-3 py-1 tracking-[0.2em] uppercase border border-[#a3af74]/30">
            {product.format}
          </span>
        </div>
      </div>

      {/* Separador */}
      <div className="mx-6 h-px bg-[#1C1C1A]/6" />

      {/* Info */}
      <div className="p-7 flex flex-col flex-1">
        <p className="text-[10px] text-[#a3af74] tracking-[0.35em] uppercase mb-3">{product.variety}</p>
        <h3 className="font-serif text-xl text-[#1C1C1A] mb-3 leading-snug">{product.name}</h3>
        <p className="text-[#1C1C1A]/90 text-sm leading-relaxed flex-1">{product.description}</p>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#1C1C1A]/8">
          <div>
            <p className="text-[9px] text-[#1C1C1A]/90 tracking-widest uppercase mb-1">Precio</p>
            <span className="font-serif text-2xl text-[#1C1C1A]">
              {product.price ? `€${product.price.toFixed(2)}` : '—'}
            </span>
          </div>

          {!product.soldOut && (
            <button
              onClick={() => addItem(product)}
              className="px-6 py-3 bg-[#a3af74] text-white text-[10px] tracking-[0.25em] uppercase hover:bg-[#1C1C1A] transition-colors duration-400"
            >
              Añadir al carrito
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
