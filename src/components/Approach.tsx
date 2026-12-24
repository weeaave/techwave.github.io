import { motion } from 'motion/react'
import { Layers3 } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

const steps = [
  { label: 'Разбираемся', text: 'Изучаем задачу, команду и ограничения.' },
  { label: 'Проектируем', text: 'Собираем решение вокруг ваших процессов.' },
  { label: 'Запускаем', text: 'Внедряем, измеряем и улучшаем.' },
]

function ApproachStep({ label, text, index, last }: { label: string; text: string; index: number; last: boolean }) {
  return (
    <motion.div
      className="step"
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="step-track">
        <span>{String(index + 1).padStart(2, '0')}</span>
        {!last && <motion.i initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 + index * 0.12, ease: 'easeOut' }} />}
      </div>
      <div>
        <h3>{label}</h3>
        <p>{text}</p>
      </div>
    </motion.div>
  )
}

function ProcessSteps() {
  return (
    <div className="steps">
      {steps.map((step, index) => <ApproachStep {...step} index={index} last={index === steps.length - 1} key={step.label} />)}
    </div>
  )
}

export function Approach() {
  return (
    <section className="approach" id="approach" aria-labelledby="approach-title">
      <div className="section-wrap approach-inner">
        <Reveal className="approach-intro">
          <SectionLabel light>КАК МЫ РАБОТАЕМ</SectionLabel>
          <h2 id="approach-title">Ясный путь.<br /><span>Измеримый эффект.</span></h2>
          <p>Каждый этап приближает решение к реальной работе — без лишних слоёв и сюрпризов.</p>
        </Reveal>
        <ProcessSteps />
        <motion.div
          className="approach-stamp"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Layers3 size={21} />
          <span>СОБРАНО<br />ПОД ЗАДАЧУ</span>
        </motion.div>
      </div>
    </section>
  )
}
