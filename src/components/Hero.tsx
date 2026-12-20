import { ArrowDown, ArrowRight, Cloud, LockKeyhole, Sparkles } from 'lucide-react'
import { AuroraBackground } from './AuroraBackground'
import BlurText from './reactbits/BlurText'
import { SectionLabel } from './SectionLabel'

const pillars = [
  { icon: Cloud, label: 'Облако' },
  { icon: LockKeyhole, label: 'Защита' },
  { icon: Sparkles, label: 'AI' },
]

function HeroPillars() {
  return <div className="hero-pillars" aria-label="Направления TechWave">{pillars.map(({ icon: Icon, label }) => <span className="hero-pillar" key={label}><Icon size={15} />{label}</span>)}</div>
}

export function Hero() {
  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <AuroraBackground />
      <div className="hero-copy">
        <SectionLabel>ТЕХНОЛОГИИ С ПОНЯТНОЙ ЦЕЛЬЮ</SectionLabel>
        <h1 className="sr-only" id="hero-title">Технологии, которые двигают бизнес вперёд</h1>
        <div className="hero-title" aria-hidden="true"><BlurText text="Технологии," trigger="load" delay={70} stepDuration={0.42} effect="focus" /><BlurText text="которые двигают" trigger="load" delay={45} stepDuration={0.42} effect="focus" /><span className="title-accent"><BlurText text="бизнес вперёд." trigger="load" delay={45} stepDuration={0.42} effect="focus" /></span></div>
        <p className="hero-lead">Облачные решения, безопасность и AI — собранные вокруг задач вашей команды.</p>
        <div className="hero-actions"><a className="button button-dark" href="#contact">Обсудить проект <ArrowRight size={17} /></a><a className="text-link" href="#solutions">Наши решения <ArrowDown size={15} /></a></div>
        <HeroPillars />
        <div className="hero-note"><span className="note-rule" /> От идеи до устойчивой системы — рядом на каждом этапе.</div>
      </div>
      <div className="hero-index"><span>01</span><i /> ТЕХНОЛОГИИ В ДВИЖЕНИИ</div>
    </section>
  )
}
