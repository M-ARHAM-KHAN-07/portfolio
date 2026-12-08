/**
 * Architecture diagrams built from the `flows` steps in caseMeta.js.
 *  - MiniFlow: a compact pipeline strip for project cards (nodes, edges, moving data packets)
 *  - FlowDiagram: the numbered step-by-step diagram at the top of a case study
 */

const W = 300
const H = 112
const PAD_X = 22

export function MiniFlow({ steps }) {
  const n = steps.length
  const pts = steps.map((_, i) => ({
    x: PAD_X + (i * (W - PAD_X * 2)) / Math.max(n - 1, 1),
    y: 46 + (i % 2 === 0 ? 12 : -12),
  }))
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y}`).join(' ')

  return (
    <svg className="mini-flow" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pipeline: ${steps.join(' to ')}`}>
      <path className="mini-edge" d={path} />
      {[0, 1].map((k) => (
        <circle key={k} className="mini-packet" r="2.6">
          <animateMotion dur={`${2.2 + n * 0.35}s`} begin={`${k * 1.4}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
      {pts.map((p, i) => (
        <circle key={i} className={`mini-node${i === 0 || i === n - 1 ? ' end' : ''}`} cx={p.x} cy={p.y} r={i === 0 || i === n - 1 ? 5.5 : 4.2} />
      ))}
      {/* source label bottom-left, destination label top-right: they can never overlap */}
      <text className="mini-label" x={pts[0].x - 4} y={H - 10} textAnchor="start">
        {steps[0]}
      </text>
      <text className="mini-label" x={pts[n - 1].x + 4} y={13} textAnchor="end">
        {steps[n - 1]}
      </text>
      <text className="mini-count" x={W - PAD_X + 4} y={H - 10} textAnchor="end">
        {n} stages
      </text>
    </svg>
  )
}

export function FlowDiagram({ steps }) {
  return (
    <figure className="diagram">
      <ol className="flow" aria-label="Architecture flow">
        {steps.map((s, i) => (
          <li key={s} className="flow-node">
            <span className="flow-step mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="flow-text mono">{s}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mono diagram-cap">Architecture, left to right</figcaption>
    </figure>
  )
}
