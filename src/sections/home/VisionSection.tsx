const VALUES = [
  { title: 'Ubuntu', text: 'I am because we are. We build with communities.' },
  { title: 'Integrity', text: 'Zero tolerance for corruption, at every level.' },
  { title: 'Dignity', text: 'Every member of staff is treated with respect.' },
  { title: 'Time discipline', text: 'Patients’ time is precious, and so is ours.' },
  { title: 'African science', text: 'Africa has the right to generate its own science.' },
]

export default function VisionSection() {
  return (
    <section className="vision" id="vision" aria-labelledby="vision-h">
      <div className="wrap">
        <h2 id="vision-h" className="statement">An Africa where the best care available anywhere is built here.</h2>
        <p className="mission">
          Our mission is to build health systems where every patient is known, seen, and never lost. JP Muia is African-led, built in Kenya by people from the communities it serves.
        </p>
        <ul className="values">
          {VALUES.map(v => <li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>)}
        </ul>
      </div>
    </section>
  )
}
