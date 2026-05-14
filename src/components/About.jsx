import { motion } from 'framer-motion'

const metrics = [
  { value: '500+', label: 'Clientes satisfechos' },
  { value: '8+', label: 'Años de experiencia' },
  { value: '15+', label: 'Premios de industria' },
  { value: '99%', label: 'Satisfacción garantizada' },
]

const values = [
  {
    title: 'Precisión',
    desc: 'Cada corte ejecutado con milimétrica atención al detalle.',
  },
  {
    title: 'Experiencia',
    desc: 'Barberos certificados con formación continua internacional.',
  },
  {
    title: 'Premium',
    desc: 'Productos de primera línea seleccionados para tu tipo de cabello.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left: Image ── */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Decoration border */}
            <div className="absolute -top-5 -left-5 w-28 h-28 border border-gold/20 rounded-2xl pointer-events-none" />
            <div className="absolute -bottom-5 -right-5 w-20 h-20 border border-gold/12 rounded-xl pointer-events-none" />

            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <img
                src="https://images.unsplash.com/photo-1512864084360-7c0c4d0b9b04?w=900&q=80&auto=format&fit=crop"
                alt="APEX Barber Co."
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/50 via-transparent to-transparent" />
              {/* Gold tint overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-7 -right-4 md:-right-8 glass-card p-5 w-52 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#C9A84C">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-text-primary text-sm font-semibold font-display">Barbería #1</p>
              <p className="text-text-secondary text-xs mt-0.5">en Miami, FL</p>
              <p className="text-gold text-[11px] font-medium mt-1.5">Google Reviews · 2024</p>
            </motion.div>
          </motion.div>

          {/* ── Right: Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">— Nuestra Historia —</span>
            <h2 className="section-title mb-6">
              Más que una barbería,
              <br />
              <span className="gradient-text italic">una experiencia.</span>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-5 text-[15px]">
              Fundada en 2016, APEX Barber Co. nació con una misión clara: elevar el estándar del
              cuidado masculino en Miami. Combinamos técnicas tradicionales con las tendencias más
              modernas para crear looks únicos que definen tu estilo personal.
            </p>
            <p className="text-text-secondary leading-relaxed mb-10 text-[15px]">
              Nuestro equipo de barberos certificados se compromete con la excelencia en cada corte,
              utilizando productos de la más alta calidad para garantizar resultados impecables en
              cada visita.
            </p>

            {/* Values */}
            <div className="space-y-3 mb-10">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.45 }}
                  className="flex items-start gap-4 glass-card p-4"
                >
                  <div className="w-2 h-2 rounded-full bg-gold mt-1.5 shrink-0" />
                  <div>
                    <p className="text-text-primary font-semibold text-sm">{v.title}</p>
                    <p className="text-text-secondary text-sm mt-0.5">{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.45 }}
                  className="glass-card p-4 text-center"
                >
                  <p className="gradient-text font-display text-3xl font-bold leading-none">{m.value}</p>
                  <p className="text-text-secondary text-xs mt-2 leading-snug">{m.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  )
}
