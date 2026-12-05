import Image from "next/image";
import styles from "./HeroCover.module.css";

export default function HeroCover() {
  return (
    <section className={styles.hero} aria-label="Hero">

      <Image src="/hero-cover-latest.webp" alt="THAMRA — თმის მოვლის პროდუქტები" width={1706} height={922} priority unoptimized className={styles.heroImage} />

      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.headline}>
            <span className={styles.headlineItalic}>THAMRA</span>
          </h1>

          <p className={styles.description}>
            ქალის თმის ჯანმრთელობაზე ზრუნვა
          </p>

          <a href="/quiz" className={styles.cta}>
            <span className={styles.ctaMain}>გაიგე რა სჭირდება შენს თმას →</span>
            <span className={styles.ctaSub}>2წთ.</span>
          </a>
        </div>
      </div>
    </section>
  );
}
