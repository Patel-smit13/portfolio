import { useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

function buildGmailComposeUrl({ to, subject = '', body = '' }) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
  })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

function buildMailtoUrl({ to, subject = '', body = '' }) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString()
  return `mailto:${to}${query ? `?${query}` : ''}`
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'compose' | 'error'
  const [errorMessage, setErrorMessage] = useState('')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = buildMailtoUrl({ to: PROFILE.email })
    }
  }

  const getInquiryPayload = () => ({
    to: PROFILE.email,
    subject: `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`,
    body: `${formState.message.trim()}\n\nFrom: ${formState.name.trim()} (${formState.email.trim()})`,
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const name = formState.name.trim()
    const email = formState.email.trim()
    const message = formState.message.trim()
    if (!name || !email || !message) return

    const accessKey = PROFILE.web3formsAccessKey?.trim()

    // If no Web3Forms access key is configured yet, open Gmail Compose prefilled
    if (!accessKey) {
      const gmailUrl = buildGmailComposeUrl(getInquiryPayload())
      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
      setStatus('compose')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          replyto: email,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: `${PROFILE.name} Portfolio`,
          message,
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok || !data.success) {
        setStatus('error')
        setErrorMessage(
          typeof data.message === 'string' && data.message.trim()
            ? data.message
            : 'Could not send message right now. Please try Gmail below.'
        )
        return
      }

      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage(
        'Network error while sending. You can retry or send directly via Gmail below.'
      )
    }
  }

  const directGmailUrl = buildGmailComposeUrl({
    to: PROFILE.email,
    subject: `Hello ${PROFILE.name}`,
  })

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Open to internships, full-stack projects, and engineering collaborations. Drop a
              note or reach out directly via email.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={directGmailUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800/80 px-3.5 py-2 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Address
                  </>
                )}
              </button>
            </div>

            <div className="mt-2.5">
              <a
                href={buildMailtoUrl({ to: PROFILE.email })}
                className="font-mono text-[11px] text-zinc-500 underline underline-offset-2 transition-colors hover:text-zinc-300"
              >
                Or open default mail app ({PROFILE.email})
              </a>
            </div>

            <div className="mt-8 space-y-2 border-t border-zinc-800/80 pt-6">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-zinc-900/60 hover:text-zinc-100"
                >
                  <span>{social.label}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500">
                    {social.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <SpotlightCard className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 sm:p-8">
              {status === 'success' || status === 'compose' ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-zinc-100">
                    {status === 'success'
                      ? `Message sent to ${PROFILE.name}`
                      : `Gmail compose opened for ${PROFILE.name}`}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {status === 'success' ? (
                      <>
                        Thanks, {formState.name}. Your note has been delivered to{' '}
                        <span className="text-zinc-200">{PROFILE.email}</span>.
                      </>
                    ) : (
                      <>
                        If the Gmail tab didn&apos;t open automatically, click below to send your
                        prefilled message to <span className="text-zinc-200">{PROFILE.email}</span>.
                      </>
                    )}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {status === 'compose' && (
                      <a
                        href={buildGmailComposeUrl(getInquiryPayload())}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open Gmail Compose
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle')
                        setFormState({ name: '', email: '', message: '' })
                      }}
                      className="rounded-md border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                    >
                      Send another note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={status === 'sending'}
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Jane Doe"
                        className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none disabled:opacity-60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        disabled={status === 'sending'}
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="jane@company.com"
                        className="mt-1.5 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      disabled={status === 'sending'}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Tell me about the role, project scope, or timeline..."
                      className="mt-1.5 w-full resize-none rounded-md border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3.5 py-3 text-xs text-amber-200"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <div className="space-y-2">
                          <p>{errorMessage}</p>
                          <a
                            href={buildGmailComposeUrl(getInquiryPayload())}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-medium text-amber-300 underline underline-offset-2 hover:text-amber-100"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Open Gmail Compose instead
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        Sending...
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
