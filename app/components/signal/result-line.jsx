/*
 * The headline result: the two numbers at display size with an arrow between,
 * and one plain line saying what was measured and with how many commuters.
 * Screen readers hear "45% to 80%" instead of the arrow.
 */
export default function ResultLine({ from = '45%', to = '80%', caption = 'First-attempt platform accuracy, 84 commuters' }) {
  return (
    <p className="ed-result">
      <span className="ed-result__figures tnum">
        <span aria-hidden="true">{from}<span className="ed-result__arrow">→</span><wbr />{to}</span>
        <span className="sr-only">{from} to {to}</span>
      </span>
      <span className="ed-result__caption">{caption}</span>
    </p>
  )
}
