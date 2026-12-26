import styles from './Footer.module.css'

// Credit the developer and identify the project.
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <strong>Dragon Legacy · The Rift</strong>
        <span>Developed by Tarek Bdrea · 2026</span>
      </div>
    </footer>
  )
}
