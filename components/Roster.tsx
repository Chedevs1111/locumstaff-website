'use client'
import { useSeen } from './Reveal'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const rows: [string, string][] = [['Pretoria', 'xxoxxox'], ['Durban', 'xoxxoxx'], ['Cape Town', 'xxxoxxo']]

/** Example roster: the open shifts fill one after another once it is on screen. */
export function Roster() {
  const [ref, seen] = useSeen<HTMLElement>(0.5)
  let n = 0
  return (
    <figure ref={ref} className={seen ? 'roster seen' : 'roster'}>
      <div className="roster-grid" aria-hidden="true">
        <span />{days.map(d => <b key={d}>{d}</b>)}
        {rows.map(([town, cells]) => [
          <b key={town} className="roster-town">{town}</b>,
          ...[...cells].map((c, i) => c === 'x'
            ? <span key={town + i} className="cell" />
            : <span key={town + i} className="cell open"><i style={{ animationDelay: `${0.2 + n++ * 0.28}s` }}>Filled</i></span>),
        ])}
      </div>
      <figcaption>Example week of GP shifts. Gold shifts were open this morning.</figcaption>
    </figure>
  )
}
