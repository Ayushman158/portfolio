import styles from './mockups.module.css'

export default function PendingMockup({ className, alt, loading }) {
  return (
    <div className={`${styles.pendingFrame} ${className}`}>
      <img
        src="/client-commitment/being-checked-framed.webp"
        alt={alt}
        width={760}
        height={1534}
        loading={loading}
      />
    </div>
  )
}
