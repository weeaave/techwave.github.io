import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Check, Code2 } from 'lucide-react'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

type RequestStatus = 'idle' | 'sending' | 'sent'

function ContactForm() {
  const [status, setStatus] = useState<RequestStatus>('idle')
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    setStatus('sending')
    timer.current = window.setTimeout(() => {
      formElement.reset()
      setStatus('sent')
    }, 600)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onChange={() => status === 'sent' && setStatus('idle')}>
      <label>Ваше имя<input name="name" autoComplete="name" placeholder="Как к вам обращаться" required maxLength={80} /></label>
      <label>Рабочая почта<input name="email" type="email" autoComplete="email" placeholder="name@company.com" required maxLength={160} /></label>
      <label>Что хотите изменить?<textarea name="message" placeholder="Коротко опишите задачу" rows={3} required maxLength={1200} /></label>
      <button className="button button-dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Отправляем…' : 'Отправить демо-заявку'} <ArrowRight size={17} /></button>
      <p className={`form-feedback ${status}`} aria-live="polite">
        {status === 'sent' && <><Check size={15} /> Это демо-форма: данные никуда не отправлены и не сохранены.</>}
      </p>
    </form>
  )
}

export function Contact() {
  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-copy">
        <SectionLabel>СЛЕДУЮЩИЙ ШАГ</SectionLabel>
        <h2 id="contact-title">Есть задача?<br /><span>Давайте разберём.</span></h2>
        <p>Расскажите, что хотите улучшить. Это демонстрационная форма: она показывает сценарий обращения, но не отправляет и не сохраняет данные.</p>
        <div className="contact-aside"><Code2 size={17} /><span>Без обязательств. Сначала — понять задачу.</span></div>
      </Reveal>
      <Reveal delay={0.12}>
        <ContactForm />
      </Reveal>
    </section>
  )
}
