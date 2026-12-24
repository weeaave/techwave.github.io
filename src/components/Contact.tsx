import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Code2 } from 'lucide-react'
import { saveDemoRequest, type DemoRequest } from '../firebase'
import { Reveal } from './Reveal'
import { SectionLabel } from './SectionLabel'

type RequestStatus = 'idle' | 'sending' | 'sent' | 'error'

function ContactForm() {
  const [status, setStatus] = useState<RequestStatus>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formElement = event.currentTarget
    const form = new FormData(formElement)
    const request: DemoRequest = {
      name: String(form.get('name') ?? '').trim(),
      email: String(form.get('email') ?? '').trim(),
      message: String(form.get('message') ?? '').trim(),
    }

    setStatus('sending')

    try {
      await saveDemoRequest(request)
      formElement.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Demo request failed', error)
      setStatus('error')
    }
  }

  function handleChange() {
    if (status === 'sent' || status === 'error') setStatus('idle')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} onChange={handleChange}>
      <label>
        Ваше имя
        <input
          name="name"
          autoComplete="name"
          placeholder="Как к вам обращаться"
          required
          maxLength={80}
        />
      </label>

      <label>
        Рабочая почта
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          required
          maxLength={160}
        />
      </label>

      <label>
        Что хотите изменить?
        <textarea
          name="message"
          placeholder="Коротко опишите задачу"
          rows={3}
          required
          maxLength={1200}
        />
      </label>

      <button className="button button-dark" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : 'Отправить демо-заявку'}
        <ArrowRight size={17} />
      </button>

      <p className={`form-feedback ${status}`} aria-live="polite">
        {status === 'sent' && (
          <>
            <Check size={15} aria-hidden="true" />
            Заявка отправлена. Это демонстрация; ответа на неё не будет.
          </>
        )}
        {status === 'error' && 'Не удалось отправить заявку. Попробуйте ещё раз чуть позже.'}
      </p>
    </form>
  )
}

export function Contact() {
  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-copy">
        <SectionLabel>СЛЕДУЮЩИЙ ШАГ</SectionLabel>
        <h2 id="contact-title">
          Есть задача?<br />
          <span>Давайте разберём.</span>
        </h2>
        <p>
          Расскажите, что хотите улучшить. Форма работает в демонстрационном режиме:
          данные не обрабатываются как реальные обращения.
        </p>
        <div className="contact-aside">
          <Code2 size={17} aria-hidden="true" />
          <span>Без обязательств. Сначала — понять задачу.</span>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <ContactForm />
      </Reveal>
    </section>
  )
}
