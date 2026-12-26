import styles from './Header.module.css'

// Display the game title and crest.
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.row}`}>
        <div className={styles.brand}>
          <img src="/logo.svg" alt="Dragon Legacy — The Rift" width="270" height="48" />
        </div>
      </div>
    </header>
  )
}
