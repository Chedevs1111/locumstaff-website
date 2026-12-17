/** Two interlocking links, the practice and the locum, that together make a medical cross. */
export function Mark({ size = 36, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg className={animate ? 'mark mark-animate' : 'mark'} width={size} height={size} viewBox="0 0 64 64" fill="none" strokeWidth="6.5" aria-hidden="true">
      <g stroke="currentColor">
        <path pathLength="1" d="M42 17V15A10 10 0 0 0 22 15V37" />
        <path pathLength="1" d="M22 47V49A10 10 0 0 0 42 49V27" />
      </g>
      <g className="mark-gold" stroke="#e9b63a">
        <path pathLength="1" d="M27 22H49A10 10 0 0 1 49 42H47" />
        <path pathLength="1" d="M37 42H15A10 10 0 0 1 15 22H17" />
      </g>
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
