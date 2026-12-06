import styles from './system-story.module.css'

const STAGES = [
  ['Set up', 'Studio builds the plan'],
  ['Agree', 'Client confirms by link'],
  ['Send files', 'Send part or forward an item'],
  ['Check the date', 'Both see the possible change'],
  ['Decide', 'Studio keeps or waives the move'],
  ['Approve & pay', 'Payment follows the agreement'],
]

export default function SystemMap() {
  return (
    <ol className={`case-fig ${styles.systemMap}`} aria-label="Six stages of a shared project plan">
      {STAGES.map(([title, detail]) => (
        <li key={title}>
          <strong>{title}</strong>
          <span>{detail}</span>
        </li>
      ))}
    </ol>
  )
}
