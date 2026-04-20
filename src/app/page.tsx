import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.heroBg}>
        <Image 
          src="/hero-bg.png" 
          alt="Hero Background" 
          fill 
          priority 
          className={styles.heroBgImage}
        />
        <div className="hero-gradient" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }} />
      </div>
      
      <nav className={`${styles.nav} glass`}>
        <div className={styles.navContent}>
          <div className={styles.logo}>
            <Image src="/icon.png" alt="Solo Leveling Hunter Icon" width={40} height={40} />
            <span className="glow-text-primary">SOLO LEVELING HUNTER</span>
          </div>
          <div className={styles.navLinks}>
            <Link href="#features">Features</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="#" className={styles.ctaSmall}>DOWNLOAD</Link>
          </div>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroBadge}>RANK: S-LEVEL SYSTEM ENABLED</div>
        <h1 className={styles.heroTitle}>RISE FROM THE <span className={styles.highlight}>ASHES</span></h1>
        <p className={styles.heroSubtitle}>
          The system has chosen you. Track your daily quests, increase your stats, 
          and prepare for the next raid. The pinnacle is within reach.
        </p>
        <div className={styles.heroActions}>
          <button id="btn-join-raid" className={`${styles.primaryBtn} glow-primary`}>JOIN THE RAID</button>
          <button id="btn-learn-more" className={styles.secondaryBtn}>LEARN MORE</button>
        </div>
      </section>

      <section id="features" className={styles.features}>
        <div className={styles.featureGrid}>
          <div className={`${styles.featureCard} glass`}>
            <h3>QUEST SYSTEM</h3>
            <p>Daily missions designed to push your limits. Complete them or face penalty.</p>
          </div>
          <div className={`${styles.featureCard} glass`}>
            <h3>STAT TRACKING</h3>
            <p>Monitor your Strength, Agility, and Intelligence as you evolve.</p>
          </div>
          <div className={`${styles.featureCard} glass`}>
            <h3>HUNTER LICENSE</h3>
            <p>Your digital identity in the Hunter Guild. Verified and authenticated.</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2026 Solo Leveling Hunter. All Rights Reserved.</p>
          <div className={styles.footerLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
