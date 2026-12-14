/*
 * The split result as two pairs of bars, drawn as one inline SVG (no chart
 * library). Positions across are percentages, so the chart stretches with its
 * column while the type stays the same size. The numbers are the study's and
 * must match the evidence table: 48 to 91 and 39 to 60.
 */
const GROUPS = [
  { title: 'The sign names the commuter’s stop', existing: 48, redesign: 91 },
  { title: 'The sign does not name it', existing: 39, redesign: 60 },
]

// Heights in px: a group title, then two rows of (label, bar).
const TITLE = 26
const LABEL = 20
const BAR = 30
const ROW_GAP = 10
const GROUP_GAP = 30
const ROW = LABEL + BAR + ROW_GAP
const GROUP = TITLE + ROW * 2
const PLOT = GROUP * GROUPS.length + GROUP_GAP * (GROUPS.length - 1)
const AXIS = 26

export const CHART_CAPTION = 'First-attempt platform accuracy by whether the sign named the commuter’s own stop. Phone study, 84 commuters; most rode weekly, 7 had ridden 1 to 5 times.'

function Bar({ y, value, name, kind }) {
  return (
    <>
      <text x="0" y={y + 14} className="ed-chart__label">{name}</text>
      <rect x="0" y={y + LABEL} width={`${value}%`} height={BAR} className={`ed-chart__bar ed-chart__bar--${kind}`} />
      {/* The value sits inside the end of its bar. */}
      <text x={`${value}%`} dx="-10" y={y + LABEL + BAR / 2} dominantBaseline="central" textAnchor="end" className="ed-chart__value">{value}%</text>
    </>
  )
}

export default function ResultsChart() {
  return (
    <figure className="ed-fig ed-chart" data-reveal="">
      <svg className="ed-chart__svg" width="100%" height={PLOT + AXIS} role="img" aria-labelledby="ed-chart-title ed-chart-desc">
        <title id="ed-chart-title">First-attempt platform accuracy, existing sign against the first redesign</title>
        <desc id="ed-chart-desc">When the sign named the commuter’s stop, 48% with the existing sign and 91% with the first redesign. When it did not, 39% and 60%.</desc>
        {/* Guide lines at 0, 50 and 100 percent. */}
        {[0, 50, 100].map((t) => (
          <line key={t} x1={`${t}%`} x2={`${t}%`} y1="0" y2={PLOT} className="ed-chart__grid" />
        ))}
        {GROUPS.map((g, i) => {
          const top = i * (GROUP + GROUP_GAP)
          return (
            <g key={g.title}>
              <text x="0" y={top + 15} className="ed-chart__group">{g.title}</text>
              <Bar y={top + TITLE} value={g.existing} name="Existing sign" kind="existing" />
              <Bar y={top + TITLE + ROW} value={g.redesign} name="First redesign" kind="redesign" />
            </g>
          )
        })}
        {[[0, 'start'], [50, 'middle'], [100, 'end']].map(([t, anchor]) => (
          <text key={t} x={`${t}%`} y={PLOT + 20} textAnchor={anchor} className="ed-chart__tick">{t}%</text>
        ))}
      </svg>
      <p className="ed-chart__axis">Across: share of commuters who chose the right platform on the first attempt. Down: sign version.</p>
      <figcaption className="ed-cap">
        <span className="ed-cap__text ed-cap__text--wide">{CHART_CAPTION}</span>
      </figcaption>
    </figure>
  )
}
