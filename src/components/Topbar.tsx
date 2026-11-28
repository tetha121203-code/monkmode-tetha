import React from 'react';
import { Icon, CyberShieldLogo } from './Icon';
import { WeightData } from '../types';

interface TopbarProps {
  currentTabLabel: string;
  fmtDate: string;
  dayN: number;
  totalDays: number;
  pct: number;
  weight: WeightData;
  isMobile: boolean;
  slim?: boolean;
  onToggleSlim?: () => void;
  onOpenCalendar: () => void;
  onOpenWeight: () => void;
  onOpenSettings: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  currentTabLabel,
  fmtDate,
  dayN,
  totalDays,
  pct,
  weight,
  isMobile,
  slim,
  onToggleSlim,
  onOpenCalendar,
  onOpenWeight,
  onOpenSettings,
}) => {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        {!isMobile && onToggleSlim && (
          <button
            type="button"
            className="icon-btn"
            style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0 }}
            onClick={onToggleSlim}
            title={slim ? 'Perbesar Sidebar' : 'Kecilkan Sidebar'}
            aria-label={slim ? 'Perbesar Sidebar' : 'Kecilkan Sidebar'}
          >
            <Icon name={slim ? 'panelOpen' : 'panelClose'} size={17} />
          </button>
        )}
        {isMobile && (
          <div className="sb-logo" style={{ width: 34, height: 34, borderRadius: 10 }}>
            <CyberShieldLogo size={22} />
          </div>
        )}
        <div style={{ minWidth: 0 }}>
          <div className="tb-title">
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentTabLabel}
            </span>
          </div>
          <div className="tb-sub">
            <span style={{ color: 'var(--text2)' }}>{fmtDate}</span>
            <span aria-hidden="true" style={{ color: 'var(--text3)' }}>·</span>
            <span style={{ color: 'var(--cyan)', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
              Day {dayN} / {totalDays}
            </span>
          </div>
        </div>
      </div>

      <div className="tb-right">
        {isMobile && (
          <button className="icon-btn" onClick={onOpenSettings} aria-label="Settings" title="Pengaturan">
            <Icon name="settings" size={18} />
          </button>
        )}

        <div className="stat-chip" onClick={onOpenCalendar} title="Buka Kalender Timeline Protokol">
          <Icon name="cal" size={17} style={{ color: 'var(--cyan)' }} />
          <div>
            <div className="chip-label">Protocol</div>
            <div className="chip-val" style={{ color: 'var(--cyan)', fontVariantNumeric: 'tabular-nums' }}>
              {pct}%
            </div>
          </div>
        </div>

        <div className="stat-chip purple" onClick={onOpenWeight} title="Klik untuk Update Berat Badan">
          <Icon name="scale" size={17} style={{ color: 'var(--purple-light)' }} />
          <div>
            <div className="chip-label">Target 63kg</div>
            <div className="chip-val" style={{ color: 'var(--purple-light)', fontVariantNumeric: 'tabular-nums' }}>
              {weight.current}kg
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
