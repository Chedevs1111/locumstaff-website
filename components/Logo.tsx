// The Listener: a stethoscope drawn as one line, ending in a gold chest piece.
const ears = 'M10 6V13A10.5 10.5 0 0 0 31 13V6'
const tube = 'M20.5 24V45A12 12 0 0 0 32.5 57H37A12.5 12.5 0 0 0 49.5 44.5V42'
// The heartbeat travels the other way: from the chest piece up to each ear.
const beat = 'M49.5 42V44.5A12.5 12.5 0 0 1 37 57H32.5A12 12 0 0 1 20.5 45V23.5'

export function Mark({ size = 36, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg className={animate ? 'mark mark-animate' : 'mark'} width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" aria-hidden="true">
      <path className="mark-ears" pathLength="1" d={ears} />
      <path className="mark-tube" pathLength="1" d={tube} />
      {animate && <g className="mark-beat" stroke="#e9b63a" strokeWidth="4">
        <path pathLength="1" d={`${beat}A10.5 10.5 0 0 1 10 13V6`} />
        <path pathLength="1" d={`${beat}A10.5 10.5 0 0 0 31 13V6`} />
      </g>}
      {animate && <circle className="mark-ring" cx="49.5" cy="31" r="8" stroke="#e9b63a" strokeWidth="2" />}
      <circle className="mark-chest" cx="49.5" cy="31" r="8" stroke="#e9b63a" />
    </svg>
  )
}

export function Logo({ animate = false }: { animate?: boolean }) {
  return (
    <span className="logo">
      <Mark animate={animate} />
      <span className="logo-word">Locum<span>Staff</span></span>
    </span>
  )
}
