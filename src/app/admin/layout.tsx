import React from 'react';
import Link from 'next/link';
import styles from './admin.module.css';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>SYSTEM COMMAND CENTER</h1>
            <div className={styles.subtitle}>Sovereign Administrative Interface</div>
          </div>
          <Link href="/" className={styles.exitBtn}>EXIT SYSTEM</Link>
        </div>
      </header>

      <div className={styles.layoutBody}>
        <aside className={styles.sidebar}>
          <nav className={styles.sideNav}>
            <Link href="/admin" className={styles.navLink}>
              <span className={styles.navIcon}>📊</span> DASHBOARD
            </Link>
            <div className={styles.navGroup}>
              <div className={styles.navGroupTitle}>QUEST MANAGEMENT</div>
              <Link href="/admin/quests" className={styles.navLink}>
                <span className={styles.navIcon}>📜</span> ALL QUESTS
              </Link>
              <Link href="/admin/quests/create" className={styles.navLink}>
                <span className={styles.navIcon}>➕</span> CREATE NEW
              </Link>
            </div>
            <div className={styles.navGroup}>
              <div className={styles.navGroupTitle}>HUNTER MANAGEMENT</div>
              <Link href="/admin/users" className={styles.navLink}>
                <span className={styles.navIcon}>👤</span> ALL HUNTERS
              </Link>
            </div>
            <div className={styles.navGroup}>
              <div className={styles.navGroupTitle}>DUNGEON MANAGEMENT</div>
              <Link href="/admin/dungeons" className={styles.navLink}>
                <span className={styles.navIcon}>🏰</span> DUNGEON GATES
              </Link>
            </div>
            <div className={styles.navGroup}>
              <div className={styles.navGroupTitle}>SYSTEM SETTINGS</div>
              <Link href="/admin/settings" className={styles.navLink}>
                <span className={styles.navIcon}>⚙️</span> CONFIGURATION
              </Link>
            </div>
          </nav>
        </aside>

        <main className={styles.mainContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
