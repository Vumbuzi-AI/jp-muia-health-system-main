const MILESTONES = [
  { when: 'January 2027', title: 'The Lighthouse clinic opens', text: 'A Level IV clinic at Konza Technopolis, in a building Konza has provided.' },
  { when: 'January 2028', title: 'Hospital groundbreaking', text: 'Construction starts on the 200-bed JP Muia Medical Center in Konza’s special economic zone.' },
  { when: '2030', title: 'First hospital patient', text: 'The Medical Center opens, on the same record and transport routes as the clinic.' },
  { when: 'After 2030', title: 'Specialist care, then scale', text: 'Specialist services for non-communicable diseases at Konza, then the model repeated across Kenya and beyond.' },
]

export default function PlanSection() {
  return (
    <section className="plan on-dark" id="what" aria-labelledby="plan-h">
      <div className="wrap">
        <h2 id="plan-h">The plan, in stages.</h2>
        <p className="lede">Each stage is funded on the evidence the one before it produces. Research and clinical trials run alongside care from the first patient.</p>
        <ol className="timeline">
          {MILESTONES.map(m => (
            <li key={m.when}>
              <span className="when">{m.when}</span>
              <b>{m.title}</b>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
