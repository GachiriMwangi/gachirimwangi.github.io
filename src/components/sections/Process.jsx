import { workProcess, processClosing } from '../../data'
import { SectionTitle } from '../ui'

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionTitle kicker="How I work" title="From discovery to support" intro={processClosing} center />

        <ol className="process">
          {workProcess.map(p => (
            <li key={p.step} className="process__step">
              <span className="process__num">{p.step}</span>
              <h3 className="process__title">{p.title}</h3>
              <p className="process__text">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
