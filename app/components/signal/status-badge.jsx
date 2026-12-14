/*
 * A small pill that says how far a piece of the work has got.
 *   tested    filled with the site accent: this was measured with commuters
 *   proposal  outlined: designed, not tested
 *   ai        dashed outline: an AI-generated concept image, not tested
 * The wording is fixed here so every badge on the page reads the same.
 */
export const STATUS = {
  tested: 'Tested with 84 commuters',
  proposal: 'Proposal, not tested',
  ai: 'AI-generated concept, not tested',
}

export default function StatusBadge({ variant = 'proposal', className = '' }) {
  return (
    <span className={`ed-badge ed-badge--${variant} ${className}`}>{STATUS[variant]}</span>
  )
}
