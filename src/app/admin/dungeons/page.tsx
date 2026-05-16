'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../admin.module.css';

interface Dungeon {
  id: string;
  name: string;
  rank: string;
  x: number;
  y: number;
  status: string;
  xpReward: number;
  goldReward: number;
  locationName: string;
  items: string[];
}

export default function DungeonListPage() {
  const [dungeons, setDungeons] = useState<Dungeon[]>([]);
  const [loading, setLoading] = useState(true);
  const BACKEND_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchDungeons();
  }, []);

  const fetchDungeons = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/dungeons`);
      if (res.ok) {
        const data = await res.json();
        setDungeons(Array.isArray(data) ? data : []);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dungeons', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this dungeon gate?')) return;
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/dungeons/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setDungeons(dungeons.filter(d => d.id !== id));
      }
    } catch (error) {
      alert('Failed to delete dungeon');
    }
  };

  if (loading) return <div className={styles.loading}>SCANNING FOR MANA SIGNATURES...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>DUNGEON GATES</h2>
          <div className={styles.subtitle}>Coordinate and deploy active dungeon instances</div>
        </div>
        <Link href="/admin/dungeons/create" className={styles.primaryBtn}>
          + DEPLOY NEW GATE
        </Link>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>ACTIVE GATES</div>
          <div className={styles.statValue}>{dungeons.length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>S-RANK THREATS</div>
          <div className={styles.statValue}>{dungeons.filter(d => d.rank === 'S').length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>UNSTABLE SECTORS</div>
          <div className={styles.statValue}>{dungeons.filter((d: any) => d.status === 'INSTABILITY').length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>AVG SOLO REWARD</div>
          <div className={styles.statValue}>
            {dungeons.length > 0 ? Math.floor(dungeons.reduce((acc: number, d: any) => acc + (d.soloXpReward || 0), 0) / dungeons.length) : 0} XP
          </div>
        </div>
      </div>

      <table className={styles.questTable}>
        <thead>
          <tr>
            <th>Dungeon Name & Location</th>
            <th>Rank</th>
            <th>Coordinates (X,Y)</th>
            <th>Status</th>
            <th>Solo / Group Rewards</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dungeons.map((dungeon: any) => (
            <tr key={dungeon.id} className={styles.questRow}>
              <td>
                <div className={styles.questTitleCell}>
                  <span className={styles.questMainTitle}>{dungeon.name}</span>
                  <span className={styles.questSub}>{dungeon.locationName}</span>
                </div>
              </td>
              <td>
                <span className={styles.rankBadge} style={{ 
                  backgroundColor: getRankColor(dungeon.rank),
                  color: '#000'
                }}>
                  {dungeon.rank}-RANK
                </span>
              </td>
              <td>
                <code style={{ color: '#00d1ff', fontSize: '12px' }}>
                  {dungeon.x.toFixed(1)}%, {dungeon.y.toFixed(1)}%
                </code>
              </td>
              <td>
                <span style={{ 
                  color: dungeon.status === 'INSTABILITY' ? '#FF3E3E' : '#4ADE80',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {dungeon.status}
                </span>
              </td>
              <td style={{ fontSize: '11px' }}>
                {dungeon.availableModes?.includes('SOLO') && (
                  <div style={{ color: '#00d1ff', marginBottom: '4px' }}>
                    SOLO: {dungeon.soloXpReward}XP / {dungeon.soloGoldReward}G
                  </div>
                )}
                {dungeon.availableModes?.includes('GROUP') && (
                  <div style={{ color: '#A78BFA' }}>
                    GRP: {dungeon.groupXpReward}XP / {dungeon.groupGoldReward}G
                  </div>
                )}
              </td>
              <td>
                <div className={styles.actionCell}>
                  <Link href={`/admin/dungeons/edit/${dungeon.id}`} className={`${styles.actionBtn} ${styles.editBtn}`}>
                    ✏️
                  </Link>
                  <button 
                    onClick={() => handleDelete(dungeon.id)}
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {dungeons.length === 0 && (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.3)' }}>
                NO ACTIVE MANA SIGNATURES DETECTED
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function getRankColor(rank: string) {
  const colors: Record<string, string> = {
    'E': '#9BA3AF',
    'D': '#4ADE80',
    'C': '#60A5FA',
    'B': '#A78BFA',
    'A': '#F97373',
    'S': '#FBBF24',
  };
  return colors[rank] || '#fff';
}
