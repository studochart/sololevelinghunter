'use client';

import React, { useState, useEffect } from 'react';
import styles from '../admin.module.css';

interface SystemConfig {
  theme: {
    ranks: Record<string, string>;
  };
  labels: {
    systemTitle: string;
    loadingMessage: string;
  };
}

export default function SettingsPage() {
  const [config, setConfig] = useState<SystemConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const res = await fetch('/api/system/config');
      const data = await res.json();
      if (data && !data.error) {
        setConfig(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch config', error);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!config) return;
    const res = await fetch('/api/admin/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'config', data: config }),
    });
    if (res.ok) alert('System configuration updated!');
  };

  if (loading) return <div className={styles.loading}>ACCESSING SYSTEM CORE...</div>;

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>SYSTEM CONFIGURATION</h2>
          <div className={styles.subtitle}>Adjust core parameters and aesthetics</div>
        </div>
        <button className={styles.primaryBtn} onClick={handleSave}>SAVE CHANGES</button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.formLabel}>RANK COLORS</h3>
        <div className={styles.grid}>
          {config && Object.entries(config.theme.ranks).map(([rank, color]) => (
            <div key={rank} className={styles.inputGroup}>
              <label>RANK {rank}</label>
              <div className={styles.colorPickerContainer}>
                <input 
                  type="color" 
                  value={color} 
                  onChange={(e) => {
                    const newRanks = { ...config.theme.ranks, [rank]: e.target.value };
                    setConfig({ ...config, theme: { ...config.theme, ranks: newRanks } });
                  }}
                />
                <span style={{ fontSize: '12px', opacity: 0.7 }}>{color}</span>
              </div>
            </div>
          ))}
        </div>

        <h3 className={styles.formLabel} style={{marginTop: '40px'}}>SYSTEM LABELS</h3>
        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>SYSTEM TITLE</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={config?.labels.systemTitle}
              onChange={(e) => setConfig({ ...config!, labels: { ...config!.labels, systemTitle: e.target.value } })}
            />
          </div>
          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>LOADING MESSAGE</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={config?.labels.loadingMessage}
              onChange={(e) => setConfig({ ...config!, labels: { ...config!.labels, loadingMessage: e.target.value } })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
