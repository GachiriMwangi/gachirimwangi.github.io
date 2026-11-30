import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useForm, ValidationError } from '@formspree/react'
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiGlobe, FiSend, FiCheck, FiMessageCircle } from 'react-icons/fi'
import { personal, systems, contactTopics } from '../../data'
import { SectionTitle } from '../ui'

const FORMSPREE_ID = 'mreoygnr'

export default function Contact() {
  const [state, handleSubmit] = useForm(FORMSPREE_ID)
  const { search } = useLocation()
  const [topic, setTopic] = useState('job')
  const [system, setSystem] = useState('')
  const { contacts } = personal

  // "Book a demo" buttons link here with ?topic=demo&system=<slug>
  useEffect(() => {
    const params = new URLSearchParams(search)
    const t = params.get('topic')
    if (t && contactTopics.some(c => c.value === t)) setTopic(t)
    const s = params.get('system')
    if (s && systems.some(x => x.slug === s)) setSystem(s)
  }, [search])

  const topicLabel = contactTopics.find(c => c.value === topic)?.label
  const systemName = systems.find(s => s.slug === system)?.name
  const emailSubject = `Portfolio: ${topicLabel}${topic === 'demo' && systemName ? ` (${systemName})` : ''}`

  const info = [
    { Icon: FiMail,  label: 'Personal email', value: contacts.email, href: `mailto:${contacts.email}`, note: 'Jobs, personal enquiries' },
    { Icon: FiMail,  label: 'Business email', value: contacts.businessEmail, href: `mailto:${contacts.businessEmail}`, note: 'Demos, GarviTek projects' },
    { Icon: FiPhone, label: 'Phone / WhatsApp', value: contacts.phone, href: `tel:${contacts.phone.replace(/\s/g, '')}` },
    { Icon: FiMapPin, label: 'Location', value: personal.location },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          kicker="Get in touch"
          title="Let's talk"
          intro="A role, a collaboration, or a demo of one of the GarviTek systems. Tell me what it's about and I'll get back to you."
          center
        />

        <div className="contact__grid">
          <div className="contact__info">
            <ul>
              {info.map(({ Icon, label, value, href, note }) => (
                <li key={label}>
                  <span className="contact__icon"><Icon /></span>
                  <div>
                    <small>{label}</small>
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                    {note && <em>{note}</em>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="contact__social">
              <a href={contacts.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FiMessageCircle /></a>
              <a href={contacts.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={contacts.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href={contacts.garvitek} target="_blank" rel="noreferrer" aria-label="GarviTek website"><FiGlobe /></a>
            </div>
          </div>

          <div className="contact__form">
            {state.succeeded ? (
              <div className="contact__done">
                <span className="contact__done-icon"><FiCheck /></span>
                <h3>Message sent</h3>
                <p>Thanks for reaching out. I'll get back to you as soon as I can.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <input type="hidden" name="_subject" value={emailSubject} />

                <fieldset className="topic-picker">
                  <legend>What's this about?</legend>
                  {contactTopics.map(c => (
                    <label key={c.value} className={topic === c.value ? 'is-active' : ''}>
                      <input
                        type="radio"
                        name="topic"
                        value={c.label}
                        checked={topic === c.value}
                        onChange={() => setTopic(c.value)}
                      />
                      {c.label}
                    </label>
                  ))}
                </fieldset>

                {topic === 'demo' && (
                  <div className="form-group">
                    <label htmlFor="system">Which system?</label>
                    <select id="system" name="system" value={system} onChange={e => setSystem(e.target.value)}>
                      <option value="">Not sure yet</option>
                      {systems.map(s => <option key={s.slug} value={s.slug}>{s.name} ({s.industry})</option>)}
                    </select>
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" type="text" autoComplete="name" required />
                    <ValidationError prefix="Name" field="name" errors={state.errors} className="form-error" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" type="email" autoComplete="email" required />
                    <ValidationError prefix="Email" field="email" errors={state.errors} className="form-error" />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="organisation">Organisation <span className="optional">(optional)</span></label>
                  <input id="organisation" name="organisation" type="text" autoComplete="organization" />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={5} required />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="form-error" />
                </div>

                <ValidationError errors={state.errors} className="form-error" />
                <button type="submit" className="btn btn-primary btn-block" disabled={state.submitting}>
                  <FiSend /> {state.submitting ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
