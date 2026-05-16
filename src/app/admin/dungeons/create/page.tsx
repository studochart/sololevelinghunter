'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from '../../admin.module.css';

export default function CreateDungeonPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    name: '',
    description: '',
    rank: 'E',
    status: 'OPEN',
    x: 50,
    y: 50,
    soloXpReward: 500,
    soloGoldReward: 1000,
    groupXpReward: 2500,
    groupGoldReward: 5000,
    minTeamSize: 1,
    durationDays: 1,
    penaltyXp: 100,
    penaltyGold: 500,
    availableModes: ['SOLO', 'GROUP'],
    locationName: '',
    itemsString: '',
    quests: [
      { title: 'ELIMINATE THE GATEKEEPER', xpReward: 500, goldReward: 1000, day: 1, duration: 10, questType: 'MAIN', subQuests: [] }
    ]
  });

  const mapRef = useRef<HTMLDivElement>(null);
  const BACKEND_URL = 'http://localhost:3001';

  const addQuest = (day: number = 1) => {
    setFormData({
      ...formData,
      quests: [...formData.quests, { title: '', xpReward: 0, goldReward: 0, day, duration: 0, questType: 'MAIN', subQuests: [] }]
    });
  };

  const addSubQuest = (parentIndex: number) => {
    const newQuests = [...formData.quests];
    const parent = newQuests[parentIndex];
    if (!parent.subQuests) parent.subQuests = [];
    parent.subQuests.push({ title: '', xpReward: 0, goldReward: 0, day: parent.day, duration: 0, questType: 'SUB' });
    setFormData({ ...formData, quests: newQuests });
  };

  const removeQuest = (index: number) => {
    const newQuests = [...formData.quests];
    newQuests.splice(index, 1);
    setFormData({ ...formData, quests: newQuests });
  };

  const removeSubQuest = (parentIndex: number, subIndex: number) => {
    const newQuests = [...formData.quests];
    newQuests[parentIndex].subQuests.splice(subIndex, 1);
    setFormData({ ...formData, quests: newQuests });
  };

  const updateQuest = (index: number, field: string, value: any) => {
    const newQuests = [...formData.quests];
    newQuests[index] = { ...newQuests[index], [field]: value };
    // If day changes, update subquests too
    if (field === 'day' && newQuests[index].subQuests) {
      newQuests[index].subQuests = newQuests[index].subQuests.map((sq: any) => ({ ...sq, day: value }));
    }
    setFormData({ ...formData, quests: newQuests });
  };

  const updateSubQuest = (parentIndex: number, subIndex: number, field: string, value: any) => {
    const newQuests = [...formData.quests];
    newQuests[parentIndex].subQuests[subIndex] = { ...newQuests[parentIndex].subQuests[subIndex], [field]: value };
    setFormData({ ...formData, quests: newQuests });
  };

  const handleMapClick = (e: React.MouseEvent) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setFormData({ ...formData, x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.availableModes.length === 0) {
      alert('Please select at least one raid mode (SOLO or GROUP)');
      return;
    }

    const maxQuestDay = formData.quests?.reduce((max: number, q: any) => Math.max(max, q.day || 1), 1) || 1;
    const finalDurationDays = Math.max(formData.durationDays || 1, maxQuestDay);

    setLoading(true);

    try {
      const payload = {
        ...formData,
        durationDays: finalDurationDays,
        items: formData.itemsString.split(',').map((s: string) => s.trim()).filter((s: string) => s !== '')
      };
      delete payload.itemsString;

      const res = await fetch(`${BACKEND_URL}/api/dungeons`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/dungeons');
      } else {
        alert('Failed to deploy dungeon gate');
      }
    } catch (error) {
      console.error('Error creating dungeon:', error);
      alert('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.sectionHeader}>
        <div>
          <h2 className={styles.title}>DEPLOY NEW GATE</h2>
          <div className={styles.subtitle}>Initialize a new mana signature on the global tactical map</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>DUNGEON NAME</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. FROZEN WASTELAND"
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>LOCATION (CITY, COUNTRY)</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={formData.locationName}
              onChange={(e) => setFormData({...formData, locationName: e.target.value})}
              placeholder="e.g. Seoul, South Korea"
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>TACTICAL COORDINATES (CLICK MAP TO SET)</label>
            <div 
              ref={mapRef}
              onClick={handleMapClick}
              style={{ 
                width: '100%', 
                aspectRatio: '2752/1536', 
                backgroundImage: 'url(/tactical_map.png)', 
                backgroundSize: 'cover',
                position: 'relative',
                borderRadius: '8px',
                border: '2px solid rgba(0, 209, 255, 0.3)',
                cursor: 'crosshair',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute',
                left: `${formData.x}%`,
                top: `${formData.y}%`,
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: getRankColor(formData.rank),
                border: '2px solid #fff',
                transform: 'translate(-50%, -50%)',
                boxShadow: `0 0 15px ${getRankColor(formData.rank)}`,
                zIndex: 10
              }} />
              <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.7)', padding: '5px 10px', borderRadius: '4px', fontSize: '10px', color: '#00d1ff' }}>
                X: {formData.x}% | Y: {formData.y}%
              </div>
            </div>
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>DUNGEON DESCRIPTION / INTELLIGENCE</label>
            <textarea 
              className={styles.formTextarea}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Provide intelligence on mana density and threat type..."
              rows={3}
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>DUNGEON RANK</label>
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

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>GATE STATUS</label>
            <select 
              className={styles.formSelect}
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="OPEN">OPEN</option>
              <option value="INSTABILITY">INSTABILITY</option>
              <option value="CLEARED">CLEARED</option>
            </select>
          </div>

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>AVAILABLE MODES</label>
            <div style={{ display: 'flex', gap: '20px', padding: '10px 0' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={formData.availableModes.includes('SOLO')}
                  onChange={(e) => {
                    const modes = e.target.checked 
                      ? [...formData.availableModes, 'SOLO']
                      : formData.availableModes.filter((m: string) => m !== 'SOLO');
                    setFormData({...formData, availableModes: modes});
                  }}
                /> SOLO RAID
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={formData.availableModes.includes('GROUP')}
                  onChange={(e) => {
                    const modes = e.target.checked 
                      ? [...formData.availableModes, 'GROUP']
                      : formData.availableModes.filter((m: string) => m !== 'GROUP');
                    setFormData({...formData, availableModes: modes});
                  }}
                /> GROUP RAID
              </label>
            </div>
          </div>

          {formData.availableModes.includes('GROUP') && (
            <div className={styles.fullWidth}>
              <label className={styles.formLabel}>MINIMUM TEAM SIZE (FOR GROUP RAIDS)</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.minTeamSize}
                onChange={(e) => setFormData({...formData, minTeamSize: parseInt(e.target.value)})}
                min="1"
                max="40"
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }} className={styles.fullWidth}>
            <div>
              <label className={styles.formLabel}>DUNGEON DURATION (DAYS)</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.durationDays}
                onChange={(e) => setFormData({...formData, durationDays: parseInt(e.target.value)})}
                min="1"
              />
            </div>
            <div>
              <label className={styles.formLabel}>PENALTY XP (IF FAILED)</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.penaltyXp}
                onChange={(e) => setFormData({...formData, penaltyXp: parseInt(e.target.value)})}
              />
            </div>
            <div>
              <label className={styles.formLabel}>PENALTY GOLD (IF FAILED)</label>
              <input 
                type="number" 
                className={styles.formInput}
                value={formData.penaltyGold}
                onChange={(e) => setFormData({...formData, penaltyGold: parseInt(e.target.value)})}
              />
            </div>
          </div>

          <div className={styles.fullWidth} style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', marginTop: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <label className={styles.formLabel} style={{ marginBottom: 0, color: '#00d1ff' }}>DUNGEON RAID SEQUENCE (HIERARCHICAL)</label>
              <button type="button" onClick={() => addQuest(1)} className={styles.secondaryBtn} style={{ padding: '4px 10px', fontSize: '11px' }}>+ ADD MAIN QUEST</button>
            </div>

            {formData.quests.map((quest: any, idx: number) => (
              <div key={idx} style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #00d1ff', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ color: '#00d1ff', fontSize: '10px', fontWeight: '900' }}>MAIN_QUEST #{idx+1}</span>
                  <button type="button" onClick={() => removeQuest(idx)} style={{ color: '#FF3E3E', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                  <div>
                    <label className={styles.formLabel} style={{ fontSize: '10px' }}>QUEST TITLE</label>
                    <input 
                      type="text" 
                      className={styles.formInput}
                      placeholder="e.g. BREAK THE DEFENSE"
                      value={quest.title}
                      onChange={(e) => updateQuest(idx, 'title', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.formLabel} style={{ fontSize: '10px' }}>UNLOCK DAY</label>
                    <input type="number" className={styles.formInput} value={quest.day} min="1" onChange={(e) => updateQuest(idx, 'day', parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className={styles.formLabel} style={{ fontSize: '10px' }}>TIMER (MINS)</label>
                    <input type="number" className={styles.formInput} value={quest.duration} min="0" onChange={(e) => updateQuest(idx, 'duration', parseInt(e.target.value))} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                  <div>
                    <label className={styles.formLabel} style={{ fontSize: '10px' }}>XP REWARD</label>
                    <input type="number" className={styles.formInput} value={quest.xpReward} onChange={(e) => updateQuest(idx, 'xpReward', parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className={styles.formLabel} style={{ fontSize: '10px' }}>GOLD REWARD</label>
                    <input type="number" className={styles.formInput} value={quest.goldReward} onChange={(e) => updateQuest(idx, 'goldReward', parseInt(e.target.value))} />
                  </div>
                </div>

                {/* Sub Quests Section */}
                <div style={{ paddingLeft: '20px', borderLeft: '1px dashed rgba(255,255,255,0.1)', marginTop: '15px' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <label className={styles.formLabel} style={{ fontSize: '9px', marginBottom: 0, color: 'rgba(255,255,255,0.4)' }}>SUB_QUESTS (CHILD OBJECTIVES)</label>
                      <button type="button" onClick={() => addSubQuest(idx)} style={{ color: '#00d1ff', background: 'none', border: '1px solid rgba(0,209,255,0.3)', padding: '2px 8px', borderRadius: '4px', fontSize: '9px', cursor: 'pointer' }}>+ SUB</button>
                   </div>
                   
                   {quest.subQuests?.map((sub: any, sIdx: number) => (
                      <div key={sIdx} style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '6px', marginBottom: '10px', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <input 
                            type="text" 
                            className={styles.formInput}
                            style={{ padding: '4px 8px', fontSize: '12px' }}
                            placeholder="SUB QUEST TITLE"
                            value={sub.title}
                            onChange={(e) => updateSubQuest(idx, sIdx, 'title', e.target.value)}
                            required
                          />
                          <button type="button" onClick={() => removeSubQuest(idx, sIdx)} style={{ color: '#FF3E3E', background: 'none', border: 'none', cursor: 'pointer', padding: '0 5px' }}>✕</button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                           <div style={{ display: 'flex', flexDirection: 'column' }}>
                             <label style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>TIMER (MIN)</label>
                             <input type="number" className={styles.formInput} style={{ fontSize: '11px' }} value={sub.duration} onChange={(e) => updateSubQuest(idx, sIdx, 'duration', parseInt(e.target.value))} />
                           </div>
                           <div style={{ display: 'flex', flexDirection: 'column' }}>
                             <label style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>XP</label>
                             <input type="number" className={styles.formInput} style={{ fontSize: '11px' }} value={sub.xpReward} onChange={(e) => updateSubQuest(idx, sIdx, 'xpReward', parseInt(e.target.value))} />
                           </div>
                           <div style={{ display: 'flex', flexDirection: 'column' }}>
                             <label style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', marginBottom: '4px' }}>GOLD</label>
                             <input type="number" className={styles.formInput} style={{ fontSize: '11px' }} value={sub.goldReward} onChange={(e) => updateSubQuest(idx, sIdx, 'goldReward', parseInt(e.target.value))} />
                           </div>
                        </div>
                      </div>
                   ))}
                </div>
              </div>
            ))}
          </div>

          {formData.availableModes.includes('SOLO') && (
            <div style={{ border: '1px solid rgba(0, 209, 255, 0.2)', padding: '15px', borderRadius: '8px', backgroundColor: 'rgba(0, 209, 255, 0.05)' }} className={styles.fullWidth}>
              <label className={styles.formLabel} style={{ color: '#00d1ff' }}>SOLO RAID REWARDS</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
                <div>
                  <label className={styles.formLabel}>XP</label>
                  <input 
                    type="number" 
                    className={styles.formInput}
                    value={formData.soloXpReward}
                    onChange={(e) => setFormData({...formData, soloXpReward: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className={styles.formLabel}>GOLD</label>
                  <input 
                    type="number" 
                    className={styles.formInput}
                    value={formData.soloGoldReward}
                    onChange={(e) => setFormData({...formData, soloGoldReward: parseInt(e.target.value)})}
                  />
                </div>
              </div>
            </div>
          )}

          {formData.availableModes.includes('GROUP') && (
            <div style={{ border: '1px solid rgba(167, 139, 250, 0.2)', padding: '15px', borderRadius: '8px', backgroundColor: 'rgba(167, 139, 250, 0.05)' }} className={styles.fullWidth}>
              <label className={styles.formLabel} style={{ color: '#A78BFA' }}>GROUP RAID REWARDS (TOTAL TEAM POOL)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
                <div>
                  <label className={styles.formLabel}>TOTAL XP</label>
                  <input 
                    type="number" 
                    className={styles.formInput}
                    value={formData.groupXpReward}
                    onChange={(e) => setFormData({...formData, groupXpReward: parseInt(e.target.value)})}
                  />
                </div>
                <div>
                  <label className={styles.formLabel}>TOTAL GOLD</label>
                  <input 
                    type="number" 
                    className={styles.formInput}
                    value={formData.groupGoldReward}
                    onChange={(e) => setFormData({...formData, groupGoldReward: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <div style={{ marginTop: '10px', fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}>
                Estimated per hunter (at min team {formData.minTeamSize}): {Math.floor(formData.groupXpReward / formData.minTeamSize)} XP | {Math.floor(formData.groupGoldReward / formData.minTeamSize)}G
              </div>
            </div>
          )}

          <div className={styles.fullWidth}>
            <label className={styles.formLabel}>LOOT / ITEMS (COMMA SEPARATED)</label>
            <input 
              type="text" 
              className={styles.formInput}
              value={formData.itemsString}
              onChange={(e) => setFormData({...formData, itemsString: e.target.value})}
              placeholder="e.g. Mana Potion, High-Grade Rune, Dragon Scale"
            />
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryBtn} disabled={loading}>
            {loading ? 'DEPLOYING...' : 'DEPOY DUNGEON GATE'}
          </button>
          <Link href="/admin/dungeons" className={styles.secondaryBtn}>
            ABORT MISSION
          </Link>
        </div>
      </form>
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
