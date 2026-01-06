import Link from 'next/link';
import styles from '../styles/header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Soul Journeys</div>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/tours">Tours</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/checkout">Book Now</Link>
      </nav>
    </header>
  );
}
