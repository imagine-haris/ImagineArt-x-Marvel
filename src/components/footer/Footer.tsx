import Image from "next/image";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Image src="/assets/imagineart-logo.svg" alt="ImagineArt" width={297} height={57} unoptimized />
      <div className={styles.legal}>
        <span>© 2026 Vyro. All rights reserved.</span>
        <span>Avengers: Doomsday and its characters belong to Marvel.</span>
      </div>
    </footer>
  );
}
