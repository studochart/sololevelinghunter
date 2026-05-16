'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import styles from '../../../admin.module.css';

export default function EditQuestPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<any>({
    title: '',
    description: '',
    category: 'Custom',
    xpReward: 500,
    minLevel: 1,
    rank: 'E',
    frequency: 'daily',
    scheduledDate: '',
    scheduledDays: []
  });

  const BACKEND_URL = 'http://localhost:3001';

  useEffect(() => {
    fetchQuest();
  }, [id]);

  const fetchQuest = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/quests`);
      const allQuests = await res.json();
      const quest = allQuests.find((q: any) => q.id === id);
      
      if (quest) {
        setFormData({
          title: quest.title,
          description: quest.description,
          category: quest.category,
          xpReward: quest.xpReward,
          minLevel: quest.minLevel,
          rank: quest.rank,
          frequency: quest.frequency || 'daily',
          scheduledDate: quest.scheduledDate || '',
          scheduledDays: quest.scheduledDays || []
        });
      } else {
        alert('Quest not found');
        router.push('/admin/quests');
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching quest:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch(`${BACKEND_URL}/api/quests`, {
        method: 'POST', // The backend uses POST for upsert
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          id: id
        }),
      });

      if (res.ok) {
        router.push('/admin/quests');
      } else {
        alert('Failed to update quest');
      }
    } catch (error) {
      console.error('Error updating quest:', error);
      alert('Network error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className={styles.loading}>RETRIEVING DATA...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>EDIT QUEST</h2>
          <div className={styles.subtitle}>ID: {id}</div>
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
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>DESCRIPTION</label>
            <textarea 
              className={styles.formTextarea}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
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

          <div>
            <label className={styles.formLabel}>FREQUENCY</label>
            <select 
              className={styles.formSelect}
              value={formData.frequency}
              onChange={(e) => setFormData({...formData, frequency: e.target.value})}
            >
              <option value="daily">DAILY</option>
              <option value="once">ONE-TIME</option>
              <option value="custom">CUSTOM (WEEKLY DAYS)</option>
              <option value="scheduled">SCHEDULED (SPECIFIC DATE)</option>
            </select>
          </div>

          {(formData.frequency === 'scheduled' || formData.frequency === 'once') && (
            <div>
              <label className={styles.formLabel}>SCHEDULED DATE (YYYY-MM-DD)</label>
              <input 
                type="date" 
                className={styles.formInput}
                value={formData.scheduledDate}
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
                value={formData.scheduledDays.join(',')}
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

          <div>
            <label className={styles.formLabel}>MINIMUM LEVEL REQUIRED</label>
            <input 
              type="number" 
              className={styles.formInput}
              value={formData.minLevel}
              onChange={(e) => setFormData({...formData, minLevel: parseInt(e.target.value)})}
            />
          </div>

          <div>
            <label className={styles.formLabel}>XP REWARD</label>
            <input 
              type="number" 
              className={styles.formInput}
              value={formData.xpReward}
              onChange={(e) => setFormData({...formData, xpReward: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryBtn} disabled={saving}>
            {saving ? 'UPDATING...' : 'UPDATE QUEST'}
          </button>
          <Link href="/admin/quests" className={styles.secondaryBtn}>
            CANCEL
          </Link>
        </div>
      </form>
    </div>
  );
}
