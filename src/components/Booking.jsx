import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Calendar, Send, MessageCircle, CheckCircle } from 'lucide-react'

const WA_LINK =
  'https://wa.me/13055550147?text=Hola%2C%20me%20gustaría%20reservar%20una%20cita%20en%20APEX%20Barber%20Co.'

const info = [
  {
    icon: MapPin,
    label: 'Ubicación',
    value: '1234 Brickell Ave, Suite 200',
    sub: 'Miami, FL 33131',
  },
  {
    icon: Clock,
    label: 'Horario',
    value: 'Lun – Sáb: 9:00 am – 8:00 pm',
    sub: 'Dom: 10:00 am – 6:00 pm',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+1 (305) 555-0147',
    sub: 'WhatsApp disponible',
  },
]

const serviceOptions = [
  'Corte Clásico – $35',
  'Fade Premium – $45',
  'Arreglo de Barba – $30',
  'Combo Completo – $65',
  'Tratamiento Luxury – $85',
  'Afeitado Navaja – $40',
]

export default function Booking() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', date: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section id="reservar" className="py-24 md:py-32 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom right, rgba(201,168,76,0.06) 0%, transparent 70%)' }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span className="section-label">— Reserva tu Cita —</span>
          <h2 className="section-title">
            Tu próxima visita
            <br />
            <span className="gradient-text italic">te está esperando.</span>
          </h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto text-[15px] leading-relaxed">
            Reserva tu cita en minutos. Sin esperas, sin complicaciones — solo tú y el mejor servicio
            de Miami.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* ── Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* WhatsApp highlight CTA */}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 glass-card p-5 border border-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-300 hover:bg-[#25D366]/[0.04]"
            >
              <div className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-[0_0_20px_rgba(37,211,102,0.35)]">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-text-primary font-semibold text-sm">Reservar por WhatsApp</p>
                <p className="text-text-secondary text-xs mt-0.5">Respuesta inmediata · Disponible ahora</p>
              </div>
              <div className="ml-auto text-[#25D366] opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </a>

            {/* Divider */}
            <div className="flex items-center gap-3 py-1">
              <div className="flex-1 h-px bg-white/[0.07]" />
              <span className="text-text-muted text-xs tracking-widest uppercase">o escríbenos</span>
              <div className="flex-1 h-px bg-white/[0.07]" />
            </div>

            {/* Info cards */}
            {info.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.45 }}
                  className="glass-card p-4 flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-lg bg-gold/[0.1] border border-gold/[0.15] flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-gold" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-text-secondary text-xs mb-0.5 tracking-wide uppercase">{item.label}</p>
                    <p className="text-text-primary text-sm font-medium">{item.value}</p>
                    <p className="text-text-secondary text-xs mt-0.5">{item.sub}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-7 md:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
                    <CheckCircle size={30} className="text-gold" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">¡Solicitud enviada!</h3>
                  <p className="text-text-secondary text-sm max-w-xs leading-relaxed">
                    Nos pondremos en contacto contigo en menos de 2 horas para confirmar tu cita.
                  </p>
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary mt-2">
                    <MessageCircle size={16} />
                    También por WhatsApp
                  </a>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-text-secondary text-xs tracking-wide mb-2 uppercase">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-text-secondary text-xs tracking-wide mb-2 uppercase">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+1 (305) 000-0000"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-wide mb-2 uppercase">
                      Servicio *
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Elige un servicio…</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} className="bg-card text-text-primary">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-wide mb-2 uppercase">
                      Fecha preferida *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="input-field"
                      style={{ colorScheme: 'dark' }}
                    />
                  </div>

                  <div>
                    <label className="block text-text-secondary text-xs tracking-wide mb-2 uppercase">
                      Mensaje adicional
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="¿Alguna preferencia especial o comentario?"
                      className="input-field resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                          </svg>
                          Enviando…
                        </>
                      ) : (
                        <>
                          <Calendar size={17} />
                          Solicitar Cita
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-text-muted text-xs text-center leading-relaxed">
                    Al enviar, aceptas ser contactado por nuestro equipo para confirmar tu reserva.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
    </section>
  )
}
