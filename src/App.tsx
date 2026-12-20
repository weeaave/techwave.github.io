import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cloud, Code2, Layers3, LockKeyhole, Menu, Radio, ShieldCheck, Sparkles, X } from 'lucide-react'
import BlurText from './components/reactbits/BlurText'
import { saveDemoRequest } from './firebase'

const services = [
  { icon: Cloud, index: '01', title: 'Облачная инфраструктура', copy: 'Надёжная основа для сервисов и данных. Проектируем среду, которая растёт вместе с вашей командой.' },
  { icon: ShieldCheck, index: '02', title: 'Кибербезопасность', copy: 'Находим слабые места до того, как ими воспользуются. Защищаем доступ, данные и рабочие процессы.' },
  { icon: Sparkles, index: '03', title: 'AI и автоматизация', copy: 'Убираем повторяющиеся задачи и превращаем данные в понятные решения для бизнеса.' },
]

const steps = [
  { label: 'Разбираемся', text: 'Изучаем задачу, команду и ограничения.' },
  { label: 'Проектируем', text: 'Собираем решение вокруг ваших процессов.' },
  { label: 'Запускаем', text: 'Внедряем, измеряем и улучшаем.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    setStatus('sending')
    const form = new FormData(formElement)
    try {
      await saveDemoRequest({
        name: String(form.get('name') ?? '').trim(),
        email: String(form.get('email') ?? '').trim(),
        message: String(form.get('message') ?? '').trim(),
      })
      setStatus('sent')
      formElement.reset()
    } catch (error) {
      console.error('Firebase demo request failed', error)
      setStatus('error')
    }
  }

  return (
    <>
      <div className="demo-strip"><span className="demo-dot" /> Демонстрационный проект · Форма подключена к Firebase</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TechWave — на главную"><span className="brand-mark"><Radio size={19} strokeWidth={2.3} /></span><span>techwave<span className="brand-period">.</span></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Основная навигация">
          <a href="#solutions" onClick={() => setMenuOpen(false)}>Решения</a><a href="#approach" onClick={() => setMenuOpen(false)}>Подход</a><a href="#contact" onClick={() => setMenuOpen(false)}>Контакты</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Обсудить задачу <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> ТЕХНОЛОГИИ С ПОНЯТНОЙ ЦЕЛЬЮ</div>
            <h1 className="sr-only">Технологии, которые двигают бизнес вперёд</h1>
            <div className="hero-title" aria-hidden="true"><BlurText text="Технологии," trigger="load" delay={70} stepDuration={0.42} effect="focus" /><BlurText text="которые двигают" trigger="load" delay={45} stepDuration={0.42} effect="focus" /><span className="title-accent"><BlurText text="бизнес вперёд." trigger="load" delay={45} stepDuration={0.42} effect="focus" /></span></div>
            <p className="hero-lead">Облачные решения, безопасность и AI — собранные вокруг задач вашей команды.</p>
            <div className="hero-actions"><a className="button button-dark" href="#contact">Обсудить проект <ArrowRight size={17} /></a><a className="text-link" href="#solutions">Наши решения <ArrowDown size={15} /></a></div>
            <div className="hero-note"><span className="note-rule" /> От идеи до устойчивой системы — рядом на каждом этапе.</div>
          </div>
          <div className="hero-art" aria-label="Абстрактная визуализация технологических волн">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
            <div className="art-core"><span>TW</span><div className="core-wave" /></div>
            <div className="art-label label-top"><span className="signal-pulse" /> SYSTEMS IN SYNC</div>
            <div className="art-label label-bottom">Поток данных <span>→</span> результат</div>
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
          </div>
          <div className="hero-index"><span>01</span><i /> ТЕХНОЛОГИИ В ДВИЖЕНИИ</div>
        </section>

        <section className="proof-band" aria-label="Направления работы"><div className="section-wrap proof-inner"><span>СИСТЕМЫ, КОТОРЫЕ РАБОТАЮТ ВМЕСТЕ</span><div><b>Облако</b><i /><b>Безопасность</b><i /><b>Интеллект</b><i /><b>Интеграции</b></div></div></section>

        <section className="solutions section-wrap" id="solutions">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> ЧТО МЫ ДЕЛАЕМ</div><h2>Сложное —<br /><span>в рабочее.</span></h2></div><p>Не внедряем технологии ради технологий. Находим точку, где они снимают нагрузку, сокращают риск или открывают новый путь.</p></div>
          <div className="service-grid">{services.map(({ icon: Icon, index, title, copy }) => <article className="service-card" key={index}><div className="card-top"><span>{index} / 03</span><Icon size={21} strokeWidth={1.7} /></div><h3>{title}</h3><p>{copy}</p><a href="#contact" aria-label={`Обсудить: ${title}`}><ArrowUpRight size={18} /></a></article>)}</div>
        </section>

        <section className="approach" id="approach"><div className="section-wrap approach-inner"><div className="approach-intro"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> КАК МЫ РАБОТАЕМ</div><h2>Ясный путь.<br /><span>Измеримый эффект.</span></h2><p>Каждый этап приближает решение к реальной работе — без лишних слоёв и сюрпризов.</p></div><div className="steps">{steps.map((step, index) => <div className="step" key={step.label}><div className="step-track"><span>{String(index + 1).padStart(2, '0')}</span>{index < steps.length - 1 && <i />}</div><div><h3>{step.label}</h3><p>{step.text}</p></div></div>)}</div><div className="approach-stamp"><Layers3 size={21} /><span>СОБРАНО<br />ПОД ЗАДАЧУ</span></div></div></section>

        <section className="contact section-wrap" id="contact"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> СЛЕДУЮЩИЙ ШАГ</div><h2>Есть задача?<br /><span>Давайте разберём.</span></h2><p>Расскажите в двух словах, что хотите улучшить. Это демонстрационная форма: отправленные данные сохраняются в Firestore проекта TechWave Demo.</p><div className="contact-aside"><Code2 size={17} /><span>Без обязательств. Сначала — понять задачу.</span></div></div>
          <form className="contact-form" onSubmit={handleSubmit}><label>Ваше имя<input name="name" autoComplete="name" placeholder="Как к вам обращаться" required maxLength={80} /></label><label>Рабочая почта<input name="email" type="email" autoComplete="email" placeholder="name@company.com" required maxLength={160} /></label><label>Что хотите изменить?<textarea name="message" placeholder="Коротко опишите задачу" rows={3} required maxLength={1200} /></label><button className="button button-dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Отправляем…' : 'Отправить заявку'} <ArrowRight size={17} /></button><p className={`form-feedback ${status}`} aria-live="polite">{status === 'sent' && <><Check size={15} /> Заявка сохранена в Firebase. Это демо, с вами никто не свяжется.</>}{status === 'error' && 'Не удалось сохранить заявку. Проверьте подключение Firebase и правила Firestore.'}</p></form>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand footer-brand" href="#top"><span className="brand-mark"><Radio size={18} /></span><span>techwave<span className="brand-period">.</span></span></a><span className="footer-demo"><LockKeyhole size={14} /> ДЕМО-ПРОЕКТ · НЕ КОММЕРЧЕСКИЙ ПРОДУКТ</span><a className="footer-top" href="#top">Наверх <ArrowUpRight size={15} /></a></div><div className="section-wrap footer-bottom"><span>© 2026 TechWave Demo</span><span>Сделано как концепт цифровой платформы</span></div></footer>
    </>
  )
}

export default App
