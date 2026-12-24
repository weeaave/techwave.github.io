import { motion } from 'motion/react'
import { ArrowUpRight, Cloud, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const services = [
  { icon: Cloud, index: '01', title: 'Облачная инфраструктура', copy: 'Надёжная основа для сервисов и данных. Проектируем среду, которая растёт вместе с вашей командой.' },
  { icon: ShieldCheck, index: '02', title: 'Кибербезопасность', copy: 'Находим слабые места до того, как ими воспользуются. Защищаем доступ, данные и рабочие процессы.' },
  { icon: Sparkles, index: '03', title: 'AI и автоматизация', copy: 'Убираем повторяющиеся задачи и превращаем данные в понятные решения для бизнеса.' },
]

function ServiceCard({ icon: Icon, index, title, copy, order }: (typeof services)[number] & { order: number }) {
  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: order * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="card-top">
        <span>{index} / 03</span>
        <span className="card-icon"><Icon size={22} strokeWidth={1.7} /></span>
      </div>
      <h3>{title}</h3>
      <p>{copy}</p>
      <a href="#contact" aria-label={`Обсудить: ${title}`}><ArrowUpRight size={18} /></a>
    </motion.article>
  )
}

function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service, index) => <ServiceCard key={service.index} {...service} order={index} />)}
    </div>
  )
}

export function Solutions() {
  return (
    <section className="solutions section-wrap" id="solutions" aria-labelledby="solutions-title">
      <Reveal className="section-heading">
        <div>
          <SectionLabel>ЧТО МЫ ДЕЛАЕМ</SectionLabel>
          <h2 id="solutions-title">Сложное —<br /><span>в рабочее.</span></h2>
        </div>
        <p>Не внедряем технологии ради технологий. Находим точку, где они снимают нагрузку, сокращают риск или открывают новый путь.</p>
      </Reveal>
      <ServiceGrid />
    </section>
  )
}
