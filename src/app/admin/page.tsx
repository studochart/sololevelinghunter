'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './admin.module.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    quests: 0,
    users: 0,
    sRank: 0
  });
  const BACKEND_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const qRes = await fetch(`${BACKEND_URL}/api/quests`);
      let qData = [];
      
      if (qRes.ok) {
        const data = await qRes.json();
        qData = Array.isArray(data) ? data : [];
      }
      
      // Attempt to fetch users if endpoint exists
      let uCount = 0;
      try {
        const uRes = await fetch(`${BACKEND_URL}/api/users/count`);
        if (uRes.ok) {
          const uData = await uRes.json();
          uCount = uData.count || 0;
        }
      } catch (e) {
        console.warn('User count fetch failed', e);
      }

      setStats({
        quests: qData.length,
        users: uCount,
        sRank: qData.filter((q: any) => q.rank === 'S').length
      });
    } catch (error) {
      console.error('Failed to fetch stats', error);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>OVERVIEW</h2>
          <div className={styles.subtitle}>System status and hunter activity</div>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>ACTIVE QUESTS</div>
          <div className={styles.statValue}>{stats.quests}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>TOTAL HUNTERS</div>
          <div className={styles.statValue}>{stats.users ?? 'SYNCING...'}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>S-RANK THREATS</div>
          <div className={styles.statValue}>{stats.sRank}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>SYSTEM UPTIME</div>
          <div className={styles.statValue} style={{ color: '#4ADE80', fontSize: '20px' }}>100% ONLINE</div>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.section}>
          <h3 className={styles.formLabel}>QUICK ACTIONS</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
            <Link href="/admin/quests/create" className={styles.primaryBtn} style={{ textAlign: 'center' }}>
              CREATE NEW MISSION
            </Link>
            <Link href="/admin/quests" className={styles.secondaryBtn}>
              VIEW ALL QUESTS
            </Link>
            <Link href="/admin/users" className={styles.secondaryBtn}>
              VIEW ALL HUNTERS
            </Link>
          </div>
        </div>

        <div className={styles.section}>
          <h3 className={styles.formLabel}>RECENT ACTIVITY</h3>
          <div style={{ marginTop: '20px', color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
            <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              Quest "Strength Training" synchronized to Neon DB
            </div>
            <div style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              System theme updated via Admin Dashboard
            </div>
            <div style={{ padding: '10px 0' }}>
              Sovereign Backend handshake successful
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
