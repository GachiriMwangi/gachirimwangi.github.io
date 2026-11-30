import { otherWork } from '../../data'
import { ImageSlot, SectionTitle, Tags } from '../ui'

export default function OtherWork() {
  const items = otherWork.filter(w => !w.hidden)

  return (
    <section id="work" className="section section--grey">
      <div className="container">
        <SectionTitle
          kicker="Beyond GarviTek"
          title="Other work"
          intro="Academic research and client projects outside the six GarviTek systems."
          center
        />

        <div className="work__list">
          {items.map((w, i) => (
            <article key={w.slug} id={w.slug} className={`work-item${i % 2 ? ' work-item--flip' : ''}`}>
              <ImageSlot src={w.image} alt={w.name} label={`${w.name} image`} hint="1600 × 1000px · 16:10" ratio="16 / 10" />
              <div className="work-item__body">
                <p className="work-item__context">{w.context}</p>
                <h3 className="work-item__name">{w.name}</h3>
                <p>{w.description}</p>
                {w.myPart && <p className="work-item__part"><strong>My part:</strong> {w.myPart}</p>}
                <Tags items={w.tags} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
