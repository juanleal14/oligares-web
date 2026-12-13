'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Minus, Trash2, ArrowLeft } from 'lucide-react'
import { useCart } from './CartContext'

const WHATSAPP_NUMBER = '34616015265'

interface CheckoutForm {
  name: string
  street: string
  city: string
  postalCode: string
  email: string
}

const emptyForm: CheckoutForm = { name: '', street: '', city: '', postalCode: '', email: '' }

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, removeItem, updateQty, clear } = useCart()
  const [step, setStep] = useState<'cart' | 'checkout'>('cart')
  const [form, setForm] = useState<CheckoutForm>(emptyForm)

  const reset = () => {
    setStep('cart')
    setForm(emptyForm)
  }

  const handleClose = () => {
    closeCart()
    reset()
  }

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault()
    const lines = items.map(i => `• ${i.name} (${i.format}) x${i.qty} — €${(i.price * i.qty).toFixed(2)}`)
    const customerLines = [
      `Nombre: ${form.name}`,
      `Dirección: ${form.street}, ${form.city}, ${form.postalCode}`,
      ...(form.email ? [`Email: ${form.email}`] : []),
    ]
    const message = `Hola! Quiero hacer este pedido:\n\n${lines.join('\n')}\n\nTotal: €${total.toFixed(2)}\n\nDatos de envío:\n${customerLines.join('\n')}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    clear()
    closeCart()
    reset()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-[#1C1C1A]/50 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[70] flex flex-col shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-[#1C1C1A]/10">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button onClick={() => setStep('cart')} aria-label="Volver al carrito">
                    <ArrowLeft size={20} className="text-[#1C1C1A]" />
                  </button>
                )}
                <h2 className="font-serif text-2xl text-[#1C1C1A]">
                  {step === 'cart' ? 'Tu carrito' : 'Datos de envío'}
                </h2>
              </div>
              <button onClick={handleClose} aria-label="Cerrar carrito">
                <X size={22} className="text-[#1C1C1A]" />
              </button>
            </div>

            {step === 'cart' ? (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6">
                  {items.length === 0 ? (
                    <p className="text-[#1C1C1A]/50 text-sm">Tu carrito está vacío.</p>
                  ) : (
                    <div className="space-y-6">
                      {items.map(item => (
                        <div key={item.id} className="flex items-start justify-between gap-4 pb-6 border-b border-[#1C1C1A]/8">
                          <div className="flex-1">
                            <p className="font-serif text-lg text-[#1C1C1A] leading-snug">{item.name}</p>
                            <p className="text-xs text-[#1C1C1A]/50 uppercase tracking-widest mt-1">{item.format}</p>
                            <p className="text-sm text-[#1C1C1A]/70 mt-2">€{item.price.toFixed(2)} / ud.</p>

                            <div className="flex items-center gap-3 mt-3">
                              <button
                                onClick={() => updateQty(item.id, item.qty - 1)}
                                className="w-7 h-7 flex items-center justify-center border border-[#1C1C1A]/20 hover:border-[#a3af74] transition-colors"
                                aria-label="Restar"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="text-sm w-4 text-center">{item.qty}</span>
                              <button
                                onClick={() => updateQty(item.id, item.qty + 1)}
                                className="w-7 h-7 flex items-center justify-center border border-[#1C1C1A]/20 hover:border-[#a3af74] transition-colors"
                                aria-label="Sumar"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-col items-end justify-between h-full gap-4">
                            <span className="font-serif text-lg text-[#1C1C1A]">€{(item.price * item.qty).toFixed(2)}</span>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-[#1C1C1A]/40 hover:text-[#1C1C1A] transition-colors"
                              aria-label="Eliminar"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="px-6 py-6 border-t border-[#1C1C1A]/10">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-sm uppercase tracking-widest text-[#1C1C1A]/60">Total</span>
                      <span className="font-serif text-2xl text-[#1C1C1A]">€{total.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={() => setStep('checkout')}
                      className="w-full px-6 py-4 bg-[#a3af74] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#1C1C1A] transition-colors duration-300"
                    >
                      Continuar
                    </button>
                  </div>
                )}
              </>
            ) : (
              <form onSubmit={handleConfirm} className="flex-1 flex flex-col overflow-y-auto">
                <div className="flex-1 px-6 py-6 space-y-5">
                  <div>
                    <label className="text-xs text-[#1C1C1A]/60 tracking-widest uppercase block mb-2">Nombre y apellidos *</label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full border-b border-[#1C1C1A]/20 pb-2 text-[#1C1C1A] focus:border-[#a3af74] outline-none transition-colors"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#1C1C1A]/60 tracking-widest uppercase block mb-2">Dirección (calle y número) *</label>
                    <input
                      required
                      value={form.street}
                      onChange={e => setForm(f => ({ ...f, street: e.target.value }))}
                      className="w-full border-b border-[#1C1C1A]/20 pb-2 text-[#1C1C1A] focus:border-[#a3af74] outline-none transition-colors"
                      placeholder="Calle, número, piso..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-[#1C1C1A]/60 tracking-widest uppercase block mb-2">Localidad *</label>
                      <input
                        required
                        value={form.city}
                        onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                        className="w-full border-b border-[#1C1C1A]/20 pb-2 text-[#1C1C1A] focus:border-[#a3af74] outline-none transition-colors"
                        placeholder="Ciudad"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#1C1C1A]/60 tracking-widest uppercase block mb-2">Código postal *</label>
                      <input
                        required
                        value={form.postalCode}
                        onChange={e => setForm(f => ({ ...f, postalCode: e.target.value }))}
                        className="w-full border-b border-[#1C1C1A]/20 pb-2 text-[#1C1C1A] focus:border-[#a3af74] outline-none transition-colors"
                        placeholder="04001"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-[#1C1C1A]/60 tracking-widest uppercase block mb-2">Email (opcional)</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full border-b border-[#1C1C1A]/20 pb-2 text-[#1C1C1A] focus:border-[#a3af74] outline-none transition-colors"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="px-6 py-6 border-t border-[#1C1C1A]/10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm uppercase tracking-widest text-[#1C1C1A]/60">Total</span>
                    <span className="font-serif text-2xl text-[#1C1C1A]">€{total.toFixed(2)}</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-[#a3af74] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#1C1C1A] transition-colors duration-300"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Hacer pedido por WhatsApp
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
