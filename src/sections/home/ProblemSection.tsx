const NUMBERS = [
  { fig: <>4<small>M</small></>, label: 'people live in Machakos, Kitui and Makueni' },
  { fig: '0', label: 'specialist referral centres across the three counties' },
  { fig: <>5<small>hrs</small></>, label: 'to the nearest specialist centre for most residents' },
  { fig: <>1<span className="wd">in</span>3</>, label: 'women we screened at AIC Kathiiani had raised blood pressure. None had come looking for care.' },
]

type Stage = 'screening' | 'referral' | 'specialist' | 'recovery'

const BREAKS: { icon: Stage; step: string; text: string }[] = [
  { icon: 'screening', step: 'Community screening', text: 'The reading is written on paper, and the paper goes home.' },
  { icon: 'referral', step: 'Referral', text: 'The patient is sent elsewhere. Nobody confirms they arrived.' },
  { icon: 'specialist', step: 'Specialist care', text: 'Treatment often comes late, and the history doesn’t travel with the patient.' },
  { icon: 'recovery', step: 'Recovery and follow-up', text: 'After discharge no one calls. The family reconnects the pieces.' },
]

/** Icons from the original site's patient-journey card. */
function StageIcon({ name }: { name: Stage }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (name === 'screening') return <svg {...common}><path d="M9 4h6M9 7h6M8 3H6a2 2 0 0 0-2 2v15h16V5a2 2 0 0 0-2-2h-2" /><path d="M8 13h8M12 9v8" /></svg>
  if (name === 'referral') return <svg {...common}><path d="M5 7h10M12 4l3 3-3 3M19 17H9M12 14l-3 3 3 3" /></svg>
  if (name === 'specialist') return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0M18 3v4M16 5h4" /></svg>
  return <svg {...common}><path d="M20 11a8 8 0 1 1-2.3-5.7L20 8" /><path d="M20 3v5h-5M9 12l2 2 4-5" /></svg>
}

export default function ProblemSection() {
  return (
    <section className="problem" id="problem" aria-labelledby="problem-h">
      <div className="wrap">
        <h2 id="problem-h">Care exists. The connections don’t.</h2>
        <p className="lede">
          The three counties have clinics, a mission hospital and a county facility, with Nairobi five hours away. Almost nothing connects them, and there is no specialist referral centre between them.
        </p>
        <ul className="bignums">
          {NUMBERS.map(n => (
            <li key={n.label}><span className="fig">{n.fig}</span><span className="lab">{n.label}</span></li>
          ))}
        </ul>
        <p className="src">Screening figures from JP Muia community health sessions, Makueni County, 2026.</p>

        <div className="journey">
          <div className="journey-intro">
            <h3 className="sub-h">Where continuity breaks</h3>
            <p>
              A patient can pass through several parts of the health system without one path connecting their information, treatment and recovery. At every handoff, records, decisions and responsibility can be lost.
            </p>
          </div>
          <ol className="journey-card" aria-label="The disconnected patient journey">
            {BREAKS.map(b => (
              <li key={b.step}>
                <span className="journey-icon"><StageIcon name={b.icon} /></span>
                <div>
                  <b>{b.step}</b>
                  <p>{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
