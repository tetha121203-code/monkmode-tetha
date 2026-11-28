import React, { useState } from 'react';
import { DEFAULT_RECOVERY } from '../../data/defaults';
import { HabitLog, RecoveryItem, RecoveryLog, RecoveryProtocol } from '../../types';
import { Icon } from '../Icon';
import { Modal } from '../Modal';
import { ProgressBar } from '../ProgressBar';
import { calculateHabitStreak, calculateHabit30DayRate } from '../../utils/streak';

interface RecoveryViewProps {
  recoveryData: RecoveryProtocol;
  setRecoveryData: React.Dispatch<React.SetStateAction<RecoveryProtocol>>;
  recoveryLog: RecoveryLog;
  setRecoveryLog: React.Dispatch<React.SetStateAction<RecoveryLog>>;
  habitLog: HabitLog;
  setHabitLog: React.Dispatch<React.SetStateAction<HabitLog>>;
  dateKey: string;
  fmtDate: string;
  today: Date;
}

export const RecoveryView: React.FC<RecoveryViewProps> = ({
  recoveryData,
  setRecoveryData,
  recoveryLog,
  setRecoveryLog,
  habitLog,
  setHabitLog,
  dateKey,
  fmtDate,
  today
}) => {
  const [editItem, setEditItem] = useState<{
    isNew: boolean;
    session: 'pagi' | 'malam';
    item?: RecoveryItem;
  } | null>(null);

  const safeData: RecoveryProtocol =
    recoveryData && Array.isArray(recoveryData.pagi) && Array.isArray(recoveryData.malam)
      ? recoveryData
      : DEFAULT_RECOVERY;

  const safeLog = recoveryLog || {};
  const safeHL = habitLog || {};

  const pagiList = safeData.pagi || DEFAULT_RECOVERY.pagi;
  const malamList = safeData.malam || DEFAULT_RECOVERY.malam;
  const allItems = [...pagiList, ...malamList];

  const keyFor = (itemId: string) => `${dateKey}-recovery-${itemId}`;
  const isItemDone = (itemId: string) => !!safeLog[keyFor(itemId)];

  const pagiDone = pagiList.filter(i => isItemDone(i.id)).length;
  const malamDone = malamList.filter(i => isItemDone(i.id)).length;
  const totalDone = pagiDone + malamDone;
  const totalCount = allItems.length;

  const isHabitDone = !!safeHL[dateKey]?.recovery;
  const recoveryStreak = calculateHabitStreak('recovery', safeHL, today);
  const recoveryRate = calculateHabit30DayRate('recovery', safeHL, today, 30);

  const syncHabitStatus = (nextLog: RecoveryLog) => {
    const completedAll =
      allItems.length > 0 && allItems.every(item => !!nextLog[`${dateKey}-recovery-${item.id}`]);
    if (completedAll && !safeHL[dateKey]?.recovery) {
      setHabitLog(prev => {
        const s = prev || {};
        const d = s[dateKey] || {};
        return { ...s, [dateKey]: { ...d, recovery: true } };
      });
    }
  };

  const toggleItem = (itemId: string) => {
    setRecoveryLog(prev => {
      const s = prev || {};
      const k = keyFor(itemId);
      const next = { ...s, [k]: !s[k] };
      syncHabitStatus(next);
      return next;
    });
  };

  const toggleAllSession = (session: 'pagi' | 'malam') => {
    const list = session === 'pagi' ? pagiList : malamList;
    const allSessionDone = list.every(i => isItemDone(i.id));
    setRecoveryLog(prev => {
      const next = { ...(prev || {}) };
      list.forEach(i => {
        next[keyFor(i.id)] = !allSessionDone;
      });
      syncHabitStatus(next);
      return next;
    });
  };

  const toggleRecoveryHabitManual = () => {
    setHabitLog(prev => {
      const s = prev || {};
      const d = s[dateKey] || {};
      return { ...s, [dateKey]: { ...d, recovery: !d.recovery } };
    });
  };

  const saveRecoveryItem = (formData: { name: string; detail: string; target: string }) => {
    if (!editItem) return;
    setRecoveryData(prev => {
      const cur =
        prev && Array.isArray(prev.pagi) && Array.isArray(prev.malam) ? prev : DEFAULT_RECOVERY;
      const list = [...cur[editItem.session]];
      if (editItem.isNew) {
        list.push({
          id: `${editItem.session}_${Date.now()}`,
          name: formData.name,
          detail: formData.detail,
          target: formData.target,
          session: editItem.session
        });
      } else if (editItem.item) {
        const idx = list.findIndex(x => x.id === editItem.item?.id);
        if (idx !== -1) {
          list[idx] = {
            ...list[idx],
            name: formData.name,
            detail: formData.detail,
            target: formData.target
          };
        }
      }
      return { ...cur, [editItem.session]: list };
    });
    setEditItem(null);
  };

  const deleteRecoveryItem = (session: 'pagi' | 'malam', itemId: string) => {
    if (!confirm('Hapus gerakan recovery ini?')) return;
    setRecoveryData(prev => {
      const cur =
        prev && Array.isArray(prev.pagi) && Array.isArray(prev.malam) ? prev : DEFAULT_RECOVERY;
      return {
        ...cur,
        [session]: cur[session].filter(x => x.id !== itemId)
      };
    });
  };

  return (
    <div className="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Header Banner */}
      <div className="between" style={{ flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <span
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: 'var(--cyan)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              RECOVERY & POSTURAL ALIGNMENT • {fmtDate}
            </span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--text)', letterSpacing: '-0.02em' }}>
            {safeData.title || '1. Posture Correction — Di Rumah'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 500, marginTop: 2 }}>
            {safeData.subtitle}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="btn btn-ghost"
            style={{ fontSize: 12, padding: '9px 14px', color: 'var(--text2)' }}
            onClick={() => {
              if (confirm('Kembalikan daftar gerakan Posture Correction (Pagi & Malam) ke protokol awal?')) {
                setRecoveryData(DEFAULT_RECOVERY);
              }
            }}
          >
            <Icon name="reset" size={14} /> Reset Default
          </button>
        </div>
      </div>

      {/* Integrated Daily Activity Recovery Sync Card */}
      <div
        className="card glow-card-blue"
        style={{
          background: 'linear-gradient(135deg, rgba(8, 17, 38, 0.92) 0%, rgba(12, 26, 54, 0.85) 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18
        }}
      >
        <div className="between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              onClick={toggleRecoveryHabitManual}
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: isHabitDone
                  ? 'linear-gradient(135deg, #10b981, #059669)'
                  : 'rgba(56, 189, 248, 0.12)',
                border: `1.5px solid ${isHabitDone ? '#34d399' : 'rgba(56, 189, 248, 0.45)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer',
                boxShadow: isHabitDone
                  ? '0 0 22px rgba(16, 185, 129, 0.45)'
                  : '0 0 18px rgba(56, 189, 248, 0.2)',
                transition: 'all 0.2s ease'
              }}
              title="Klik untuk centang/batal Daily Activity Recovery secara manual"
            >
              {isHabitDone ? <Icon name="check" size={24} /> : <Icon name="recovery" size={24} style={{ color: 'var(--cyan)' }} />}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 17, fontWeight: 900, color: '#ffffff' }}>
                  Daily Activity: Recovery
                </span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: isHabitDone ? '#34d399' : 'var(--cyan)',
                    letterSpacing: '0.04em'
                  }}
                >
                  · {isHabitDone ? 'TERCENTANG HARI INI' : 'BELUM SELESAI'}
                </span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4 }}>
                Terintegrasi penuh ke Overview, Daily Activity, & Kalender. Otomatis selesai saat Pagi + Malam tuntas, atau klik tombol di kanan untuk centang manual.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#ffffff', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                {totalDone} <span style={{ fontSize: 15, color: 'var(--text3)', fontWeight: 700 }}>/ {totalCount}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600, marginTop: 4 }}>
                Streak: <strong style={{ color: 'var(--cyan)' }}>{recoveryStreak} Hari</strong> · 30d: <strong style={{ color: '#34d399' }}>{recoveryRate}%</strong>
              </div>
            </div>

            <button
              onClick={toggleRecoveryHabitManual}
              className={`btn ${isHabitDone ? 'btn-green' : 'btn-blue'}`}
              style={{ fontSize: 12, padding: '10px 16px', fontWeight: 800 }}
            >
              <Icon name={isHabitDone ? 'check' : 'recovery'} size={15} />
              {isHabitDone ? 'Habit Recovery Selesai' : 'Tandai Habit Selesai'}
            </button>
          </div>
        </div>

        <ProgressBar cur={totalDone} tot={totalCount} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontSize: 12, color: 'var(--text2)', fontWeight: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span>
              Sesi Pagi: <strong style={{ color: '#fbbf24', fontVariantNumeric: 'tabular-nums' }}>{pagiDone}/{pagiList.length}</strong>
            </span>
            <span>·</span>
            <span>
              Sesi Malam: <strong style={{ color: 'var(--cyan)', fontVariantNumeric: 'tabular-nums' }}>{malamDone}/{malamList.length}</strong>
            </span>
          </div>
          <span style={{ color: 'var(--text3)' }}>
            Lokasi: Di Rumah (Resistance Band, Doorway & Dinding)
          </span>
        </div>
      </div>

      {/* 2-Column Fluid Grid: Sesi Pagi & Sesi Malam */}
      <div className="grid2" style={{ alignItems: 'stretch' }}>
        {/* Sesi Pagi Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(245, 158, 11, 0.14)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fbbf24'
                }}
              >
                <Icon name="sun" size={20} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  SESI 01 • PAGI HARI
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#ffffff' }}>
                  Pagi — Aktivasi & Mobilitas
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                className="btn btn-ghost"
                style={{ fontSize: 11, padding: '6px 12px', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.3)' }}
                onClick={() => toggleAllSession('pagi')}
              >
                <Icon name="check" size={13} />
                {pagiDone === pagiList.length && pagiList.length > 0 ? 'Batal Semua' : 'Selesai Semua'}
              </button>
              <button
                className="icon-btn"
                onClick={() => setEditItem({ isNew: true, session: 'pagi' })}
                title="Tambah gerakan sesi pagi"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>

          <ProgressBar cur={pagiDone} tot={pagiList.length} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            {pagiList.map((item, idx) => {
              const done = isItemDone(item.id);
              return (
                <div
                  key={item.id}
                  className={`ex-card${done ? ' done' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div
                    className="ex-num"
                    style={{
                      borderColor: done ? 'var(--green)' : 'rgba(245, 158, 11, 0.45)',
                      color: done ? 'var(--green)' : '#fbbf24',
                      fontVariantNumeric: 'tabular-nums'
                    }}
                  >
                    {done ? <Icon name="check" size={14} /> : idx + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="ex-title">{item.name}</div>
                    <div className="ex-meta">
                      {item.detail} · {item.target}
                    </div>
                  </div>
                  <button
                    className="icon-btn"
                    onClick={e => {
                      e.stopPropagation();
                      setEditItem({ isNew: false, session: 'pagi', item });
                    }}
                    title="Edit gerakan"
                  >
                    <Icon name="pencil" size={14} />
                  </button>
                  <button
                    className="icon-btn red"
                    onClick={e => {
                      e.stopPropagation();
                      deleteRecoveryItem('pagi', item.id);
                    }}
                    title="Hapus gerakan"
                  >
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sesi Malam Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '1px solid rgba(56, 189, 248, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--cyan)'
                }}
              >
                <Icon name="moon" size={20} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  SESI 02 • MALAM HARI
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#ffffff' }}>
                  Malam — Dekompresi & Alignment
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                className="btn btn-ghost"
                style={{ fontSize: 11, padding: '6px 12px', color: 'var(--cyan)', borderColor: 'rgba(56, 189, 248, 0.3)' }}
                onClick={() => toggleAllSession('malam')}
              >
                <Icon name="check" size={13} />
                {malamDone === malamList.length && malamList.length > 0 ? 'Batal Semua' : 'Selesai Semua'}
              </button>
              <button
                className="icon-btn"
                onClick={() => setEditItem({ isNew: true, session: 'malam' })}
                title="Tambah gerakan sesi malam"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>

          <ProgressBar cur={malamDone} tot={malamList.length} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            {malamList.map((item, idx) => {
              const done = isItemDone(item.id);
              return (
                <div
                  key={item.id}
                  className={`ex-card${done ? ' done' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div
                    className="ex-num"
                    style={{
                      borderColor: done ? 'var(--green)' : 'rgba(56, 189, 248, 0.45)',
                      color: done ? 'var(--green)' : 'var(--cyan)',
                      fontVariantNumeric: 'tabular-nums'
                    }}
                  >
                    {done ? <Icon name="check" size={14} /> : idx + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="ex-title">{item.name}</div>
                    <div className="ex-meta">
                      {item.detail} · {item.target}
                    </div>
                  </div>
                  <button
                    className="icon-btn"
                    onClick={e => {
                      e.stopPropagation();
                      setEditItem({ isNew: false, session: 'malam', item });
                    }}
                    title="Edit gerakan"
                  >
                    <Icon name="pencil" size={14} />
                  </button>
                  <button
                    className="icon-btn red"
                    onClick={e => {
                      e.stopPropagation();
                      deleteRecoveryItem('malam', item.id);
                    }}
                    title="Hapus gerakan"
                  >
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title={
          editItem?.isNew
            ? `Tambah Gerakan Recovery (${editItem.session === 'pagi' ? 'Pagi' : 'Malam'})`
            : `Edit Gerakan Recovery (${editItem?.session === 'pagi' ? 'Pagi' : 'Malam'})`
        }
      >
        {editItem && (
          <RecoveryItemForm
            init={editItem.item}
            onSave={saveRecoveryItem}
            onClose={() => setEditItem(null)}
          />
        )}
      </Modal>
    </div>
  );
};

const RecoveryItemForm: React.FC<{
  init?: RecoveryItem;
  onSave: (data: { name: string; detail: string; target: string }) => void;
  onClose: () => void;
}> = ({ init, onSave, onClose }) => {
  const [name, setName] = useState(init?.name || '');
  const [detail, setDetail] = useState(init?.detail || '');
  const [target, setTarget] = useState(init?.target || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      detail: detail.trim() || '3 set × 12 repetisi',
      target: target.trim() || 'Posture & Scapular Alignment'
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <span className="label">Nama Gerakan</span>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          className="inp"
          required
          placeholder="Contoh: Chin Tuck / Wall Angel..."
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <span className="label">Repetisi / Durasi</span>
          <input
            value={detail}
            onChange={e => setDetail(e.target.value)}
            className="inp"
            required
            placeholder="50x / 3 set × 12..."
          />
        </div>
        <div>
          <span className="label">Fokus Postur / Otot</span>
          <input
            value={target}
            onChange={e => setTarget(e.target.value)}
            className="inp"
            required
            placeholder="Cervical / Scapula..."
          />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1 }}>
          Batal
        </button>
        <button type="submit" className="btn btn-blue" style={{ flex: 2 }}>
          Simpan Gerakan
        </button>
      </div>
    </form>
  );
};
