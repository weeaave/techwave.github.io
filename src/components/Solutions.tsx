import { motion } from 'motion/react'
import { ArrowUpRight, Cloud, ShieldCheck, Sparkles } from 'lucide-react'
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const services = [
  {
    icon: Cloud,
    title: 'Облачная инфраструктура',
    description: 'Надёжная основа для сервисов и данных. Проектируем среду, которая растёт вместе с вашей командой.',
  },
  {
    icon: ShieldCheck,
    title: 'Кибербезопасность',
    description: 'Находим слабые места до того, как ими воспользуются. Защищаем доступ, данные и рабочие процессы.',
  },
  {
    icon: Sparkles,
    title: 'AI и автоматизация',
    description: 'Убираем повторяющиеся задачи и превращаем данные в понятные решения для бизнеса.',
  },
]

type ServiceCardProps = (typeof services)[number] & {
  index: number
  total: number
}

function ServiceCard({ icon: Icon, title, description, index, total }: ServiceCardProps) {
  const number = String(index + 1).padStart(2, '0')
  const count = String(total).padStart(2, '0')

  return (
    <motion.article
      className="service-card"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, delay: index * 0.09, ease: EASE_OUT }}
    >
      <div className="card-top">
        <span>
          {number} / {count}
        </span>
        <span className="card-icon" aria-hidden="true">
          <Icon size={22} strokeWidth={1.7} />
        </span>
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <a href="#contact" aria-label={`Обсудить: ${title}`}>
        <ArrowUpRight size={18} />
      </a>
    </motion.article>
  )
}

export function Solutions() {
  return (
    <section className="solutions section-wrap" id="solutions" aria-labelledby="solutions-title">
      <Reveal className="section-heading">
        <div>
          <SectionLabel>ЧТО МЫ ДЕЛАЕМ</SectionLabel>
          <h2 id="solutions-title">
            Сложные задачи —<br />
            <span>в простые решения.</span>
          </h2>
        </div>
        <p>
          Не внедряем технологии ради технологий. Находим точку, где они снимают нагрузку,
          сокращают риск или открывают новый путь.
        </p>
      </Reveal>

      <div className="service-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.title} {...service} index={index} total={services.length} />
        ))}
      </div>
    </section>
  )
}
