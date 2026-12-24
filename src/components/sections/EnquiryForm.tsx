import { useId, type FormEvent, type ReactNode } from 'react'
import { ChevronDown, Phone } from 'lucide-react'
import { useCopy } from '../../i18n/locale'
import { mailtoHref, telHref, whatsappHref } from '../../lib/contact-links'
import { useContactChooser, useOpenContactChooser } from '../contact/ContactChooser'
import { buttonClasses } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const fieldClass =
  'mt-2 block w-full rounded-none border-0 border-b border-plum-900/20 bg-transparent px-0 py-3 text-[1.125rem] text-ink ' +
  'placeholder:text-muted/55 transition-[border-color,box-shadow] duration-300 ' +
  'focus:border-gold-600 focus:shadow-[0_1px_0_0_var(--color-gold-600)] focus:outline-none'

function Field({ label, htmlFor, optional, children }: { label: string; htmlFor: string; optional?: boolean; children: ReactNode }) {
  const t = useCopy()
  return (
    <div>
      <label htmlFor={htmlFor} className="eyebrow text-muted">
        {label}
        {optional && <span className="ml-2 font-normal tracking-normal normal-case opacity-70">{t.form.optional}</span>}
      </label>
      {children}
    </div>
  )
}

/**
 * No backend needed: the enquiry is composed into a WhatsApp message. The
 * visitor picks which of our numbers to send it to, then reviews and sends it
 * in WhatsApp themselves.
 */
export function EnquiryForm() {
  const id = useId()
  const t = useCopy()
  const { form } = t
  const openChooser = useOpenContactChooser()
  const chooseNumber = useContactChooser()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    const lines = [
      form.compose.greeting,
      '',
      `${form.compose.name}: ${value('name')}`,
      `${form.compose.event}: ${value('eventType')}`,
    ]
    if (value('date')) lines.push(`${form.compose.date}: ${value('date')}`)
    if (value('location')) lines.push(`${form.compose.location}: ${value('location')}`)
    if (value('message')) lines.push('', value('message'))

    const message = lines.join('\n')
    if (openChooser) openChooser({ kind: 'whatsapp', message })
    else window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
  }

  return (
    // Edge-to-edge on phones so fields get the full screen width; a bordered card from sm up.
    <div className="-mx-6 border-y border-plum-900/10 bg-white px-6 py-10 sm:mx-0 sm:border-x sm:p-12">
      <h3 className="font-serif text-[2.1rem] leading-tight text-plum-900">{form.title}</h3>
      <p className="mt-2 text-[1.0625rem] lg:text-[1.125rem] leading-relaxed text-muted">
        {form.note}
      </p>

      <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <Field label={form.name} htmlFor={`${id}-name`}>
          <input id={`${id}-name`} name="name" type="text" required autoComplete="name" className={fieldClass} />
        </Field>

        <Field label={form.eventType} htmlFor={`${id}-event`}>
          <div className="relative">
            <select id={`${id}-event`} name="eventType" defaultValue={form.eventTypes[0]} className={`${fieldClass} appearance-none pr-8`}>
              {form.eventTypes.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted" />
          </div>
        </Field>

        <Field label={form.date} htmlFor={`${id}-date`} optional>
          <input id={`${id}-date`} name="date" type="text" placeholder={form.datePlaceholder} className={fieldClass} />
        </Field>

        <Field label={form.location} htmlFor={`${id}-location`} optional>
          <input id={`${id}-location`} name="location" type="text" placeholder={form.locationPlaceholder} className={fieldClass} />
        </Field>

        <div className="sm:col-span-2">
          <Field label={form.message} htmlFor={`${id}-message`} optional>
            <textarea
              id={`${id}-message`}
              name="message"
              rows={3}
              placeholder={form.messagePlaceholder}
              className={`${fieldClass} resize-none`}
            />
          </Field>
        </div>

        <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:max-xl:flex-col lg:max-xl:items-start">
          <button type="submit" className={buttonClasses('primary', 'w-full shrink-0 cursor-pointer max-sm:px-4 sm:w-auto')}>
            <WhatsAppIcon className="size-4" />
            {form.submit}
          </button>
          <p className="text-center text-[1.0625rem] lg:text-[1.125rem] text-muted sm:text-left">
            {form.or}{' '}
            <a
              href={telHref()}
              onClick={chooseNumber('call')}
              className="inline-flex min-h-11 items-center gap-1.5 text-plum-900 underline decoration-gold-500/40 underline-offset-4 hover:decoration-gold-600"
            >
              <Phone aria-hidden className="size-3.5" />
              {form.call}
            </a>
            <span className="mx-2 text-muted/50">·</span>
            <a href={mailtoHref(t.emailSubject)} className="inline-flex min-h-11 items-center text-plum-900 underline decoration-gold-500/40 underline-offset-4 hover:decoration-gold-600">
              {form.email}
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}
