import Link from 'next/link';
import styles from './NavigationBar.module.css';

export default function NavigationBar() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        DevPortfolio
      </Link>
      <div className={styles.navLinks}>
        <Link href="/" className={styles.navLink}>Home</Link>
        <Link href="/about" className={styles.navLink}>About</Link>
        <Link href="/projects" className={styles.navLink}>Projects</Link>
        <Link href="/contact" className={styles.navLink}>Contact</Link>
      </div>
    </nav>
  );
}
