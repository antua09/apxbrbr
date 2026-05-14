import { motion } from 'framer-motion'
import { useState } from 'react'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1000&q=80&auto=format&fit=crop',
    alt: 'Interior APEX Barber Co.',
  },
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=700&q=80&auto=format&fit=crop',
    alt: 'Corte de precisión',
  },
  {
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=700&q=80&auto=format&fit=crop',
    alt: 'Fade premium',
  },
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=700&q=80&auto=format&fit=crop',
    alt: 'Acabado perfecto',
  },
  {
    src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1000&q=80&auto=format&fit=crop',
    alt: 'Detalle del trabajo',
  },
]

function GalleryItem({ src, alt, delay, className = '' }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-2xl bg-card ${className}`}
    >
      {/* Skeleton shimmer */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-card via-card-hover to-card" />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-noir/30 group-hover:bg-noir/10 transition-colors duration-400" />
      {/* Caption on hover */}
      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-noir/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-out">
        <p className="text-text-primary text-sm font-medium">{alt}</p>
      </div>
      {/* Corner accent */}
      <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold/0 group-hover:border-gold/60 transition-colors duration-400 rounded-tr-sm" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold/0 group-hover:border-gold/60 transition-colors duration-400 rounded-bl-sm" />
    </motion.div>
  )
}

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 md:py-32 bg-noir relative overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14 md:mb-18"
        >
          <span className="section-label">— Nuestro Trabajo —</span>
          <h2 className="section-title">
            La calidad
            <br />
            <span className="gradient-text italic">habla por sí sola.</span>
          </h2>
        </motion.div>

        {/* Desktop asymmetric grid */}
        <div className="hidden md:grid grid-cols-3 gap-4" style={{ gridTemplateRows: 'repeat(2, 260px)' }}>
          {/* Large featured — col 1-2, row 1-2 */}
          <GalleryItem
            src={photos[0].src}
            alt={photos[0].alt}
            delay={0}
            className="col-span-2 row-span-2"
          />
          {/* Small top right */}
          <GalleryItem src={photos[1].src} alt={photos[1].alt} delay={0.08} />
          {/* Small bottom right */}
          <GalleryItem src={photos[2].src} alt={photos[2].alt} delay={0.14} />
        </div>

        {/* Second desktop row */}
        <div className="hidden md:grid grid-cols-3 gap-4 mt-4" style={{ gridTemplateRows: '220px' }}>
          <GalleryItem src={photos[3].src} alt={photos[3].alt} delay={0.2} />
          <GalleryItem src={photos[4].src} alt={photos[4].alt} delay={0.26} className="col-span-2" />
        </div>

        {/* Mobile: simple 2-col grid */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {photos.map((p, i) => (
            <GalleryItem
              key={p.src}
              src={p.src}
              alt={p.alt}
              delay={i * 0.07}
              className={`${i === 0 ? 'col-span-2' : ''} aspect-square`}
            />
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline gap-3"
          >
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            Ver más en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
