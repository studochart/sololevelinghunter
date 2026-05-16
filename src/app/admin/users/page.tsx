'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../admin.module.css';

interface User {
  id: string;
  email: string;
  hunterId: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  rank: string;
  streak: number;
  totalTasksCompleted: number;
  createdAt: string;
}

export default function UserListPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const BACKEND_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/users`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.error('Expected array of users, got:', data);
          setUsers([]);
        }
      } else {
        setUsers([]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch users', error);
      setUsers([]);
      setLoading(false);
    }
  };

  if (loading) return <div className={styles.loading}>SCANNING HUNTER REGISTRY...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>HUNTER REGISTRY</h2>
          <div className={styles.subtitle}>All awakened hunters currently in the system</div>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>TOTAL HUNTERS</div>
          <div className={styles.statValue}>{users.length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>S-RANK HUNTERS</div>
          <div className={styles.statValue}>{users.filter(u => u.rank === 'S').length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>ACTIVE STREAKS</div>
          <div className={styles.statValue}>{users.filter(u => u.streak > 0).length}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>AVG LEVEL</div>
          <div className={styles.statValue}>
            {users.length > 0 
              ? (users.reduce((acc, u) => acc + u.level, 0) / users.length).toFixed(1) 
              : 0}
          </div>
        </div>
      </div>

      <table className={styles.questTable}>
        <thead>
          <tr>
            <th>Hunter Info</th>
            <th>Rank</th>
            <th>Level & XP</th>
            <th>Stats</th>
            <th>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', padding: '50px', color: 'rgba(255,255,255,0.2)' }}>
                NO HUNTERS DETECTED IN THE REGISTRY
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className={styles.questRow}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '50%', 
                      backgroundColor: 'rgba(255,255,255,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                      border: `1px solid ${getRankColor(user.rank)}`,
                      overflow: 'hidden'
                    }}>
                      {user.avatar && typeof user.avatar === 'string' && user.avatar.startsWith('http') ? (
                        <img 
                          src={user.avatar} 
                          alt={user.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        />
                      ) : (
                        user.avatar || '👤'
                      )}
                    </div>
                    <div className={styles.questTitleCell}>
                      <span className={styles.questMainTitle}>{user.name || 'Anonymous Hunter'}</span>
                      <span className={styles.questSub}>{user.email || user.hunterId}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={styles.rankBadge} style={{ 
                    backgroundColor: getRankColor(user.rank),
                    color: '#000'
                  }}>
                    {user.rank}-RANK
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 'bold' }}>Level {user.level}</span>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{user.xp} XP</span>
                  </div>
                </td>
                <td>
                  <div style={{ fontSize: '12px' }}>
                    <div>🔥 Streak: {user.streak}</div>
                    <div>✅ Quests: {user.totalTasksCompleted}</div>
                  </div>
                </td>
                <td style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))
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
