import { ArrowUpRight, Cloud, ShieldCheck, Sparkles } from 'lucide-react'
import { SectionLabel } from './SectionLabel'

const services = [
  { icon: Cloud, index: '01', title: 'Облачная инфраструктура', copy: 'Надёжная основа для сервисов и данных. Проектируем среду, которая растёт вместе с вашей командой.' },
  { icon: ShieldCheck, index: '02', title: 'Кибербезопасность', copy: 'Находим слабые места до того, как ими воспользуются. Защищаем доступ, данные и рабочие процессы.' },
  { icon: Sparkles, index: '03', title: 'AI и автоматизация', copy: 'Убираем повторяющиеся задачи и превращаем данные в понятные решения для бизнеса.' },
]

function ServiceCard({ icon: Icon, index, title, copy }: (typeof services)[number]) {
  return <article className="service-card"><div className="card-top"><span>{index} / 03</span><Icon size={21} strokeWidth={1.7} /></div><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Обсудить: ${title}`}><ArrowUpRight size={18} /></a></article>
}

function ServiceGrid() {
  return <div className="service-grid">{services.map((service) => <ServiceCard key={service.index} {...service} />)}</div>
}

export function Solutions() {
  return (
    <section className="solutions section-wrap" id="solutions" aria-labelledby="solutions-title">
      <div className="section-heading"><div><SectionLabel>ЧТО МЫ ДЕЛАЕМ</SectionLabel><h2 id="solutions-title">Сложное —<br /><span>в рабочее.</span></h2></div><p>Не внедряем технологии ради технологий. Находим точку, где они снимают нагрузку, сокращают риск или открывают новый путь.</p></div>
      <ServiceGrid />
    </section>
  )
}
