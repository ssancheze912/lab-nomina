interface DonutProps {
  total: number
  segments: { value: number; color: string }[]
  size?: number
  stroke?: number
}

/** Donut SVG simple: arcos proporcionales sobre un anillo. Centro = total. */
export function Donut({ total, segments, size = 132, stroke = 18 }: DonutProps) {
  const r = (size - stroke) / 2
  const cx = size / 2
  const c = 2 * Math.PI * r
  const sum = segments.reduce((s, x) => s + x.value, 0) || 1
  let offset = 0

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${total} conceptos`}>
      <circle cx={cx} cy={cx} r={r} fill="none" stroke="var(--secondary-100)" strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const len = (seg.value / sum) * c
        const dash = `${len} ${c - len}`
        const el = (
          <circle
            key={i}
            cx={cx} cy={cx} r={r}
            fill="none" stroke={seg.color} strokeWidth={stroke}
            strokeDasharray={dash}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${cx} ${cx})`}
            strokeLinecap="butt"
          />
        )
        offset += len
        return el
      })}
      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: 26, fontWeight: 700, fill: 'var(--text-primary)' }}>
        {total}
      </text>
      <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: 11, fill: 'var(--text-muted)' }}>
        conceptos
      </text>
    </svg>
  )
}
