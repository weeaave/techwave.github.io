import { motion } from 'motion/react'
import { Layers3 } from 'lucide-react'
import { EASE_OUT, VIEWPORT_ONCE } from '../lib/motion'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const steps = [
  { label: 'Разбираемся', description: 'Изучаем задачу, команду и ограничения.' },
  { label: 'Проектируем', description: 'Собираем решение вокруг ваших процессов.' },
  { label: 'Запускаем', description: 'Внедряем, измеряем и улучшаем.' },
]

type ProcessStepProps = (typeof steps)[number] & {
  index: number
  isLast: boolean
}

function ProcessStep({ label, description, index, isLast }: ProcessStepProps) {
  return (
    <motion.div
      className="step"
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: EASE_OUT }}
    >
      <div className="step-track">
        <span>{String(index + 1).padStart(2, '0')}</span>
        {!isLast && (
          <motion.span
            className="step-line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 + index * 0.12, ease: 'easeOut' }}
          />
        )}
      </div>

      <div>
        <h3>{label}</h3>
        <p>{description}</p>
      </div>
    </motion.div>
  )
}

export function Approach() {
  return (
    <section className="approach" id="approach" aria-labelledby="approach-title">
      <div className="section-wrap approach-inner">
        <Reveal className="approach-intro">
          <SectionLabel>КАК МЫ РАБОТАЕМ</SectionLabel>
          <h2 id="approach-title">
            Ясный путь.<br />
            <span>Измеримый эффект.</span>
          </h2>
          <p>Каждый этап приближает решение к реальной работе — без лишних слоёв и сюрпризов.</p>
        </Reveal>

        <div className="steps">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.label}
              {...step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        <motion.div
          className="approach-stamp"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, delay: 0.25, ease: EASE_OUT }}
        >
          <Layers3 size={21} aria-hidden="true" />
          <span>
            СОБРАНО
            <br />
            ПОД ЗАДАЧУ
          </span>
        </motion.div>
      </div>
    </section>
  )
}
