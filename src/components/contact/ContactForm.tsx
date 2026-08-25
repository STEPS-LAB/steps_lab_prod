'use client'

import { useState } from 'react'
import { Button, cx } from '@/components/ui/primitives'
import type { Locale } from '@/lib/i18n'
import { site } from '@/lib/site'

/**
 * Contact form.
 *
 * This phase of the rebuild is frontend-only, so rather than posting to an
 * endpoint that does not exist yet, submitting composes a pre-filled email in the
 * visitor's own client. That works on every host with no backend, no API key and
 * no third-party service — and, unlike v1's `/api/send-form`, it cannot be turned
 * into an unauthenticated spam relay into the company inbox.
 *
 * To move to a server endpoint later: replace `onSubmit` with a `fetch` to your
 * route and keep the field names. See README → "Wiring the contact form".
 */

const copy = {
  uk: {
    name: 'Ім’я',
    email: 'Email',
    company: 'Компанія',
    companyOptional: 'необов’язково',
    budget: 'Орієнтовний бюджет',
    budgetPlaceholder: 'Оберіть діапазон',
    message: 'Задача',
    messagePlaceholder: 'Два-три речення про те, що потрібно зробити і до якого терміну.',
    submit: 'Написати нам',
    submitHint: 'Відкриється ваш поштовий клієнт із заповненим листом.',
    required: 'обов’язкове поле',
    budgets: ['до $2 000', '$2 000 – $5 000', '$5 000 – $15 000', 'понад $15 000', 'ще не визначено'],
    subject: 'Запит на проєкт',
  },
  en: {
    name: 'Name',
    email: 'Email',
    company: 'Company',
    companyOptional: 'optional',
    budget: 'Approximate budget',
    budgetPlaceholder: 'Choose a range',
    message: 'The problem',
    messagePlaceholder: 'Two or three sentences on what needs building and by when.',
    submit: 'Email us',
    submitHint: 'Opens your mail client with the message pre-filled.',
    required: 'required',
    budgets: ['under $2,000', '$2,000 – $5,000', '$5,000 – $15,000', 'over $15,000', 'not decided yet'],
    subject: 'Project enquiry',
  },
} as const

const fieldClass =
  'mt-2 w-full rounded-xl border border-stroke bg-surface px-4 py-3 text-body text-content placeholder:text-content-tertiary transition-colors focus:border-accent focus:outline-none focus-visible:outline-none'

export function ContactForm({ locale }: { locale: Locale }) {
  const c = copy[locale]
  const [budget, setBudget] = useState('')

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    const lines = [
      `${c.name}: ${data.get('name')}`,
      `${c.email}: ${data.get('email')}`,
      data.get('company') ? `${c.company}: ${data.get('company')}` : null,
      data.get('budget') ? `${c.budget}: ${data.get('budget')}` : null,
      '',
      String(data.get('message') ?? ''),
    ].filter((line): line is string => line !== null)

    const subject = `${c.subject} — ${data.get('name')}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-body-sm font-medium text-content">
            {c.name}{' '}
            <span className="font-normal text-content-tertiary">({c.required})</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} />
        </div>

        <div>
          <label htmlFor="email" className="block text-body-sm font-medium text-content">
            {c.email} <span className="font-normal text-content-tertiary">({c.required})</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-body-sm font-medium text-content">
            {c.company}{' '}
            <span className="font-normal text-content-tertiary">({c.companyOptional})</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="budget" className="block text-body-sm font-medium text-content">
            {c.budget}
          </label>
          <select
            id="budget"
            name="budget"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            className={cx(fieldClass, budget === '' && 'text-content-tertiary')}
          >
            <option value="">{c.budgetPlaceholder}</option>
            {c.budgets.map((option) => (
              <option key={option} value={option} className="text-content">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-body-sm font-medium text-content">
          {c.message} <span className="font-normal text-content-tertiary">({c.required})</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={c.messagePlaceholder}
          className={cx(fieldClass, 'resize-y')}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" size="lg">
          {c.submit}
        </Button>
        <p className="text-caption text-content-tertiary">{c.submitHint}</p>
      </div>
    </form>
  )
}
