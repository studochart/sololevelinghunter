'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../admin.module.css';

interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  minLevel: number;
  rank: string;
  category: string;
}

export default function QuestListPage() {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [loading, setLoading] = useState(true);
  const BACKEND_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchQuests();
  }, []);

  const fetchQuests = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/quests`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setQuests(data);
        } else {
          console.error('Expected array of quests, got:', data);
          setQuests([]);
        }
      } else {
        setQuests([]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch quests', error);
      setQuests([]);
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this quest?')) return;
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/quests/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setQuests(quests.filter(q => q.id !== id));
      }
    } catch (error) {
      alert('Failed to delete quest');
    }
  };

  if (loading) return <div className={styles.loading}>SCANNING DATABASE...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>HUNTER QUESTS</h2>
          <div className={styles.subtitle}>Manage available missions for hunters</div>
        </div>
        <Link href="/admin/quests/create" className={styles.primaryBtn}>
          + CREATE NEW QUEST
        </Link>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>TOTAL QUESTS</div>
          <div className={styles.statValue}>{quests.length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>S-RANK MISSIONS</div>
          <div className={styles.statValue}>{quests.filter(q => q.rank === 'S').length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>A-RANK MISSIONS</div>
          <div className={styles.statValue}>{quests.filter(q => q.rank === 'A').length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>ACTIVE SECTORS</div>
          <div className={styles.statValue}>{new Set(quests.map(q => q.category)).size}</div>
        </div>
      </div>

      <table className={styles.questTable}>
        <thead>
          <tr>
            <th>Quest Title & Category</th>
            <th>Rank</th>
            <th>Min Level</th>
            <th>XP Reward</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {quests.map((quest) => (
            <tr key={quest.id} className={styles.questRow}>
              <td>
                <div className={styles.questTitleCell}>
                  <span className={styles.questMainTitle}>{quest.title}</span>
                  <span className={styles.questSub}>{quest.category} • {quest.description.substring(0, 50)}...</span>
                </div>
              </td>
              <td>
                <span className={styles.rankBadge} style={{ 
                  backgroundColor: getRankColor(quest.rank),
                  color: '#000'
                }}>
                  RANK {quest.rank}
                </span>
              </td>
              <td>LEVEL {quest.minLevel}</td>
              <td>{quest.xpReward} XP</td>
              <td>
                <div className={styles.actionCell}>
                  <Link href={`/admin/quests/edit/${quest.id}`} className={`${styles.actionBtn} ${styles.editBtn}`}>
                    ✏️
                  </Link>
                  <button 
                    onClick={() => handleDelete(quest.id)}
                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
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
