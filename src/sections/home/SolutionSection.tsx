const MOMENTS = [
  { title: 'Find you', text: 'Our own community health promoters screen in the villages, and every reading goes into one register.' },
  { title: 'Treat you', text: 'Specialist teams and diagnostics at the clinic, then the hospital, with your history already on file when you arrive.' },
  { title: 'Follow you home', text: 'Scheduled check-ins, transport on fixed village routes, and a record that carries on after discharge.' },
]

export default function SolutionSection() {
  return (
    <section className="solution" id="solution" aria-labelledby="solution-h">
      <div className="wrap">
        <h2 id="solution-h">One system, from the village to the hospital.</h2>
        <p className="lede">
          Care shouldn’t stop when a patient changes location. JP Muia connects screening, treatment and recovery on a single record, across five levels of care.
        </p>
        <ol className="moments">
          {MOMENTS.map((m, i) => (
            <li key={m.title}>
              <span className="mn">{String(i + 1).padStart(2, '0')}</span>
              <b>{m.title}</b>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
