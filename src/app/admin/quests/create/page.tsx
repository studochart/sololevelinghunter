'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../../admin.module.css';

export default function CreateQuestPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    title: '',
    description: '',
    category: 'Custom',
    xpReward: 5,
    minLevel: 1,
    maxLevel: 999,
    rank: 'E',
    frequency: 'once',
    duration: '',
    scheduledDate: '',
    scheduledDays: []
  });

  const BACKEND_URL = 'http://localhost:3001';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BACKEND_URL}/api/quests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          id: `q${Date.now()}` // Generate a unique ID
        }),
      });

      if (res.ok) {
        // Also sync to local JSON as backup if needed (optional based on existing pattern)
        // For now, let's just go back to list
        router.push('/admin/quests');
      } else {
        const errorData = await res.json();
        alert(`Failed to create quest: ${errorData.error}${errorData.details ? ` (${errorData.details})` : ''}`);
      }
    } catch (error: any) {
      console.error('Error creating quest:', error);
      alert(`Network error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>CREATE NEW QUEST</h2>
          <div className={styles.subtitle}>Define a new mission for the Hunter Association</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>QUEST TITLE</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. Daily Strength Training"
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>DESCRIPTION</label>
            <textarea 
              className={styles.formTextarea}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Describe the quest objectives..."
              rows={4}
              required
            />
          </div>

          <div>
            <label className={styles.formLabel}>CATEGORY</label>
            <select 
              className={styles.formSelect}
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option value="Fitness">FITNESS</option>
              <option value="Study">STUDY</option>
              <option value="Meditation">MEDITATION</option>
              <option value="Finance">FINANCE</option>
              <option value="Mental Health">MENTAL HEALTH</option>
              <option value="Skill Development">SKILLS</option>
              <option value="Custom">CUSTOM</option>
            </select>
          </div>

          <div style={{ opacity: 0.5, pointerEvents: 'none' }}>
            <label className={styles.formLabel}>FREQUENCY (RARE_QUEST_LOCKED)</label>
            <select 
              className={styles.formSelect}
              value="once"
              disabled
            >
              <option value="once">ONE-TIME (RARE QUEST)</option>
            </select>
          </div>

          {(formData.frequency === 'scheduled' || formData.frequency === 'once') && (
            <div>
              <label className={styles.formLabel}>SCHEDULED DATE (YYYY-MM-DD)</label>
              <input 
                type="date" 
                className={styles.formInput}
                onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                required
              />
            </div>
          )}

          {formData.frequency === 'custom' && (
            <div className={styles.fullWidth}>
              <label className={styles.formLabel}>SCHEDULED DAYS (0=Sun, 1=Mon, etc.) - Comma Separated</label>
              <input 
                type="text" 
                className={styles.formInput}
                placeholder="1,3,5"
                onChange={(e) => {
                  const days = e.target.value.split(',').map(d => parseInt(d.trim())).filter(d => !isNaN(d));
                  setFormData({...formData, scheduledDays: days});
                }}
                required
              />
            </div>
          )}

          <div>
            <label className={styles.formLabel}>ASSIGNED RANK</label>
            <select 
              className={styles.formSelect}
              value={formData.rank}
              onChange={(e) => setFormData({...formData, rank: e.target.value})}
            >
              <option value="E">RANK E</option>
              <option value="D">RANK D</option>
              <option value="C">RANK C</option>
              <option value="B">RANK B</option>
              <option value="A">RANK A</option>
              <option value="S">RANK S</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div>
              <label className={styles.formLabel}>MIN LEVEL</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.minLevel}
                onChange={(e) => setFormData({...formData, minLevel: parseInt(e.target.value)})}
                min="1"
              />
            </div>
            <div>
              <label className={styles.formLabel}>MAX LEVEL</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.maxLevel}
                onChange={(e) => setFormData({...formData, maxLevel: parseInt(e.target.value)})}
                min="1"
              />
            </div>
          </div>

          <div>
            <label className={styles.formLabel}>TARGET DURATION (MINS)</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
              placeholder="e.g. 30"
            />
          </div>

          <div>
            <label className={styles.formLabel}>XP REWARD</label>
            <input 
              type="number" 
              className={styles.formInput}
              value={formData.xpReward}
              onChange={(e) => setFormData({...formData, xpReward: parseInt(e.target.value)})}
              min="0"
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryBtn} disabled={loading}>
            {loading ? 'TRANSMITTING...' : 'INITIALIZE QUEST'}
          </button>
          <Link href="/admin/quests" className={styles.secondaryBtn}>
            CANCEL
          </Link>
        </div>
      </form>
    </div>
  );
}
