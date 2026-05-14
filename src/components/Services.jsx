import { motion } from 'framer-motion'
import { Scissors, Zap, Droplets, Crown, Sparkles, Star } from 'lucide-react'

const services = [
  {
    icon: Scissors,
    name: 'Corte Clásico',
    price: '$35',
    duration: '30 min',
    description:
      'Corte preciso y acabado profesional. Incluye lavado, corte a medida y peinado final con productos premium.',
    tag: 'Popular',
    tagColor: 'bg-gold/15 text-gold',
  },
  {
    icon: Zap,
    name: 'Fade Premium',
    price: '$45',
    duration: '45 min',
    description:
      'Degradado a medida con técnica avanzada. Definición perfecta en cada transición para un look sin igual.',
    tag: null,
  },
  {
    icon: Droplets,
    name: 'Arreglo de Barba',
    price: '$30',
    duration: '25 min',
    description:
      'Perfilado, diseño y acondicionamiento de barba con productos de alta gama. Incluye aceite hidratante.',
    tag: null,
  },
  {
    icon: Crown,
    name: 'Combo Completo',
    price: '$65',
    duration: '60 min',
    description:
      'Corte + arreglo de barba. La experiencia completa del caballero moderno en una sola sesión.',
    tag: 'Más Vendido',
    tagColor: 'bg-white/10 text-text-primary',
  },
  {
    icon: Sparkles,
    name: 'Tratamiento Luxury',
    price: '$85',
    duration: '75 min',
    description:
      'Combo completo + mascarilla capilar nutritiva + masaje de cuero cabelludo con aceites esenciales.',
    tag: 'Premium',
    tagColor: 'bg-gold/15 text-gold',
  },
  {
    icon: Star,
    name: 'Afeitado Navaja',
    price: '$40',
    duration: '35 min',
    description:
      'Afeitado tradicional con navaja recta, toalla caliente, crema de afeitar artesanal y aceite post-afeitado.',
    tag: null,
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 md:py-32 bg-surface relative overflow-hidden">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="section-label">— Nuestros Servicios —</span>
          <h2 className="section-title mb-5">
            Servicios diseñados
            <br />
            <span className="gradient-text italic">para el detalle.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
            Cada servicio es ejecutado con precisión milimétrica por nuestro equipo certificado,
            usando únicamente productos de primera línea.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="group relative glass-card p-6 overflow-hidden cursor-default"
              >
                {/* Hover glow overlay */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(201,168,76,0.06) 0%, transparent 70%)' }}
                />
                {/* Hover border */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold/18 transition-colors duration-400 pointer-events-none" />

                {/* Tag */}
                {s.tag && (
                  <span className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide ${s.tagColor || 'bg-gold/15 text-gold'}`}>
                    {s.tag}
                  </span>
                )}

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gold/[0.09] border border-gold/[0.15] flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-gold/[0.16] group-hover:border-gold/30">
                  <Icon size={21} className="text-gold" strokeWidth={1.7} />
                </div>

                {/* Text */}
                <h3 className="font-display text-xl font-semibold text-text-primary mb-2">{s.name}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{s.description}</p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-5 border-t border-white/[0.06]">
                  <span className="gradient-text font-bold text-2xl font-display">{s.price}</span>
                  <span className="text-text-muted text-xs tracking-wide bg-white/[0.04] px-3 py-1 rounded-full">
                    {s.duration}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="text-center mt-14"
        >
          <p className="text-text-secondary text-sm mb-5">
            ¿No estás seguro qué servicio elegir?{' '}
            <a
              href="https://wa.me/13055550147?text=Hola%2C%20necesito%20ayuda%20para%20elegir%20un%20servicio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light underline underline-offset-2 transition-colors"
            >
              Consúltanos por WhatsApp
            </a>
          </p>
          <a href="#reservar" className="btn-primary">
            Reservar Ahora
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  )
}
