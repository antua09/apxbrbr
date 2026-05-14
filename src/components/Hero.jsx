import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar, MessageCircle, Users, Award, Star, ChevronDown } from 'lucide-react'

const WA_LINK =
  'https://wa.me/13055550147?text=Hola%2C%20me%20gustaría%20reservar%20una%20cita%20en%20APEX%20Barber%20Co.'

const stats = [
  { value: '500+', label: 'Clientes', icon: Users },
  { value: '8 años', label: 'Experiencia', icon: Award },
  { value: '4.9 ★', label: 'Valoración', icon: Star },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.55], ['0%', '8%'])

  return (
    <section ref={ref} id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* ── Background ── */}
      <div className="absolute inset-0 bg-noir">
        {/* Photo layer with parallax */}
        <motion.div className="absolute inset-0 will-change-transform" style={{ y: imgY }}>
          <img
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1800&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover object-center"
            style={{ opacity: 0.22 }}
            loading="eager"
          />
        </motion.div>
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/75 to-noir/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-noir/60" />
        {/* Ambient orbs */}
        <div
          className="absolute top-1/3 right-1/3 w-[500px] h-[500px] rounded-full pointer-events-none animate-pulse-gold"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.10) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 left-1/5 w-[300px] h-[300px] rounded-full pointer-events-none animate-pulse-gold"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
            animationDelay: '1.8s',
          }}
        />
      </div>

      {/* ── Content ── */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 section-container w-full pt-28 pb-20 md:pt-32 md:pb-24"
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div {...fadeUp(0.05)} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold/30 bg-gold/[0.08] text-gold text-xs font-semibold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Miami, Florida · Abierto hoy
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 {...fadeUp(0.12)} className="font-display font-bold leading-[1.04] mb-6">
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-text-primary">
              Precisión
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] gradient-text italic">
              sin compromiso.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.2)}
            className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-xl mb-10"
          >
            Cortes de alta precisión y tratamientos premium para el caballero moderno.
            Cada visita, una experiencia boutique irrepetible.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.28)} className="flex flex-wrap gap-3 mb-16">
            <a href="#reservar" className="btn-primary px-8 py-4 text-sm">
              <Calendar size={17} />
              Reservar Cita
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-8 py-4 text-sm"
            >
              <MessageCircle size={17} />
              WhatsApp
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div {...fadeUp(0.36)} className="flex flex-wrap gap-6 sm:gap-10">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36 + i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/[0.1] border border-gold/20 flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-gold" />
                </div>
                <div>
                  <p className="text-text-primary font-bold text-lg leading-none font-display">{value}</p>
                  <p className="text-text-secondary text-xs mt-0.5 tracking-wide">{label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-text-muted hover:text-text-secondary transition-colors group"
      >
        <span className="text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-gold/50 group-hover:text-gold transition-colors" />
        </motion.div>
      </motion.a>
    </section>
  )
}
