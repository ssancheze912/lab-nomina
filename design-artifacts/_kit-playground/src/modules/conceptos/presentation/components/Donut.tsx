// Donut de dos segmentos (Devengos / Deducciones) con total al centro.
export function Donut({ total, devengos, deducciones }: { total: number; devengos: number; deducciones: number }) {
  const size = 132
  const stroke = 18
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const sum = devengos + deducciones || 1
  const devLen = (devengos / sum) * c
  const dedLen = (deducciones / sum) * c

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--secondary-100)" strokeWidth={stroke} />
        {/* Devengos (azul) */}
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="var(--primary-600)" strokeWidth={stroke}
          strokeDasharray={`${devLen} ${c - devLen}`} strokeDashoffset={0} strokeLinecap="butt"
        />
        {/* Deducciones (ámbar) */}
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="var(--tertiary-400)" strokeWidth={stroke}
          strokeDasharray={`${dedLen} ${c - dedLen}`} strokeDashoffset={-devLen} strokeLinecap="butt"
        />
      </g>
      <text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" style={{ fontSize: 26, fontWeight: 700, fill: 'var(--text-primary)' }}>
        {total}
      </text>
      <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle" style={{ fontSize: 11, fill: 'var(--text-muted)' }}>
        conceptos
      </text>
    </svg>
  )
}
