import { Layers3 } from 'lucide-react'
import { SectionLabel } from './SectionLabel'

const steps = [
  { label: 'Разбираемся', text: 'Изучаем задачу, команду и ограничения.' },
  { label: 'Проектируем', text: 'Собираем решение вокруг ваших процессов.' },
  { label: 'Запускаем', text: 'Внедряем, измеряем и улучшаем.' },
]

function ApproachStep({ label, text, index, last }: { label: string; text: string; index: number; last: boolean }) {
  return <div className="step"><div className="step-track"><span>{String(index + 1).padStart(2, '0')}</span>{!last && <i />}</div><div><h3>{label}</h3><p>{text}</p></div></div>
}

function ProcessSteps() {
  return <div className="steps">{steps.map((step, index) => <ApproachStep {...step} index={index} last={index === steps.length - 1} key={step.label} />)}</div>
}

export function Approach() {
  return (
    <section className="approach" id="approach" aria-labelledby="approach-title"><div className="section-wrap approach-inner">
      <div className="approach-intro"><SectionLabel light>КАК МЫ РАБОТАЕМ</SectionLabel><h2 id="approach-title">Ясный путь.<br /><span>Измеримый эффект.</span></h2><p>Каждый этап приближает решение к реальной работе — без лишних слоёв и сюрпризов.</p></div>
      <ProcessSteps />
      <div className="approach-stamp"><Layers3 size={21} /><span>СОБРАНО<br />ПОД ЗАДАЧУ</span></div>
    </div></section>
  )
}
