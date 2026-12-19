import { useState, type FormEvent } from 'react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type Attendance = 'attending' | 'trying' | 'unable'
type Celebration = 'barat' | 'walima' | 'both'

type FormState = {
  name: string
  attendance: Attendance | ''
  celebration: Celebration | ''
  guests: string
  wishes: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initialState: FormState = {
  name: '',
  attendance: '',
  celebration: '',
  guests: '1',
  wishes: '',
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!values.attendance) errors.attendance = 'Please choose an attendance option.'
  if (!values.celebration) errors.celebration = 'Please choose a celebration.'
  const guests = Number(values.guests)
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    errors.guests = 'Please enter a guest count between 1 and 12.'
  }
  if (values.wishes.trim() && values.wishes.trim().length < 3) {
    errors.wishes = 'Please write a slightly longer blessing, or leave this blank.'
  }
  return errors
}

async function submitRsvp(values: FormState) {
  // Placeholder for a future submission service. Nothing is sent to a server yet.
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  const existing = JSON.parse(localStorage.getItem('wedding-rsvp') ?? '[]') as FormState[]
  localStorage.setItem('wedding-rsvp', JSON.stringify([...existing, values]))
}

export function RSVP() {
  const [values, setValues] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('loading')
    try {
      await submitRsvp(values)
      setStatus('success')
      setValues(initialState)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="rsvp" className="section-shell bg-mist px-4 py-20">
      <Reveal>
        <SectionHeading
          title="Your Blessings Mean Everything"
          subtitle="Share your attendance and a dua for the couple."
        />
      </Reveal>

      <Reveal>
        <form
          onSubmit={onSubmit}
          className="paper fine-border mx-auto max-w-2xl rounded-[28px] px-5 py-8 shadow-[var(--shadow-card)] sm:px-8"
          noValidate
        >
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block font-body text-sm text-navy">Guest Name</span>
              <input
                value={values.name}
                onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
                className="min-h-12 w-full rounded-xl border border-sky bg-white px-4 text-navy"
                autoComplete="name"
                required
              />
              {errors.name ? <span className="mt-1 block text-sm text-navy/80">{errors.name}</span> : null}
            </label>

            <fieldset>
              <legend className="mb-2 font-body text-sm text-navy">Attendance</legend>
              <div className="grid gap-2">
                {[
                  ['attending', 'Joyfully attending'],
                  ['trying', 'Will try my best'],
                  ['unable', "Sorry, can't make it"],
                ].map(([value, label]) => (
                  <label key={value} className="flex min-h-12 items-center gap-3 rounded-xl border border-sky bg-white px-4">
                    <input
                      type="radio"
                      name="attendance"
                      value={value}
                      checked={values.attendance === value}
                      onChange={() => setValues((current) => ({ ...current, attendance: value as Attendance }))}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              {errors.attendance ? <span className="mt-1 block text-sm text-navy/80">{errors.attendance}</span> : null}
            </fieldset>

            <fieldset>
              <legend className="mb-2 font-body text-sm text-navy">Celebration</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {[
                  ['barat', 'Barat'],
                  ['walima', 'Walima'],
                  ['both', 'Both'],
                ].map(([value, label]) => (
                  <label key={value} className="flex min-h-12 items-center gap-3 rounded-xl border border-sky bg-white px-4">
                    <input
                      type="radio"
                      name="celebration"
                      value={value}
                      checked={values.celebration === value}
                      onChange={() => setValues((current) => ({ ...current, celebration: value as Celebration }))}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
              {errors.celebration ? <span className="mt-1 block text-sm text-navy/80">{errors.celebration}</span> : null}
            </fieldset>

            <label className="block">
              <span className="mb-2 block font-body text-sm text-navy">Number of Guests</span>
              <input
                type="number"
                min={1}
                max={12}
                value={values.guests}
                onChange={(event) => setValues((current) => ({ ...current, guests: event.target.value }))}
                className="min-h-12 w-full rounded-xl border border-sky bg-white px-4 text-navy"
              />
              {errors.guests ? <span className="mt-1 block text-sm text-navy/80">{errors.guests}</span> : null}
            </label>

            <label className="block">
              <span className="mb-2 block font-body text-sm text-navy">Wishes and Blessings</span>
              <textarea
                value={values.wishes}
                onChange={(event) => setValues((current) => ({ ...current, wishes: event.target.value }))}
                className="min-h-28 w-full rounded-xl border border-sky bg-white px-4 py-3 text-navy"
                rows={4}
              />
              {errors.wishes ? <span className="mt-1 block text-sm text-navy/80">{errors.wishes}</span> : null}
            </label>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 font-body text-xs uppercase tracking-[0.22em] text-white disabled:opacity-70"
          >
            {status === 'loading' ? 'Sending…' : 'Send Blessings'}
          </button>

          {status === 'success' ? (
            <p className="mt-4 text-center font-body text-sm leading-6 text-navy" role="status">
              Thank you. Your response has been saved on this device. A submission service can be connected later so the
              families receive it directly.
            </p>
          ) : null}
          {status === 'error' ? (
            <p className="mt-4 text-center font-body text-sm text-navy" role="alert">
              Something went wrong. Please try again.
            </p>
          ) : null}
        </form>
      </Reveal>
    </section>
  )
}
