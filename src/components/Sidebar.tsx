import React from 'react';
import { Icon, CyberShieldLogo } from './Icon';

interface SidebarProps {
  tab: string;
  setTab: (tab: string) => void;
  slim: boolean;
  setSlim: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenSettings: () => void;
  onLogout: () => void;
  navItems: Array<{ id: string; n: string; l: string; badge?: string }>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  tab,
  setTab,
  slim,
  setSlim,
  onOpenSettings,
  onLogout,
  navItems
}) => {
  return (
    <aside className={`sidebar${slim ? ' slim' : ''}`} aria-label="Main Sidebar Navigation">
      {/* Floating Edge Collapse Toggle Button */}
      <button
        type="button"
        className="sb-edge-toggle"
        onClick={() => setSlim(p => !p)}
        title={slim ? 'Perbesar Sidebar' : 'Kecilkan Sidebar'}
        aria-label={slim ? 'Perbesar Sidebar' : 'Kecilkan Sidebar'}
      >
        <Icon name={slim ? 'chR' : 'chL'} size={14} />
      </button>

      <div className="sb-top" style={{ justifyContent: slim ? 'center' : 'space-between' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            minWidth: 0
          }}
          onClick={() => setTab('dashboard')}
          title="Monk Mode Cockpit"
        >
          <div className="sb-logo">
            <CyberShieldLogo size={26} />
          </div>
          {!slim && (
            <div style={{ minWidth: 0 }}>
              <div className="sb-title">MONK MODE</div>
              <div className="sb-sub">OBSIDIAN PROTOCOL • 2026</div>
            </div>
          )}
        </div>

        {!slim && (
          <button
            type="button"
            className="icon-btn"
            style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0 }}
            onClick={() => setSlim(true)}
            title="Kecilkan Sidebar"
          >
            <Icon name="panelClose" size={15} />
          </button>
        )}
      </div>

      <nav className="sb-nav">
        {navItems.map(n => {
          const isActive = tab === n.id;
          return (
            <button
              key={n.id}
              className={`nb${isActive ? ' on' : ''}`}
              onClick={() => setTab(n.id)}
              title={n.l}
              style={{ justifyContent: slim ? 'center' : 'flex-start' }}
            >
              <span
                style={{
                  color: isActive ? 'var(--cyan)' : 'var(--text3)',
                  display: 'flex',
                  alignItems: 'center',
                  filter: isActive ? 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.65))' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon name={n.n} size={19} />
              </span>
              {!slim && (
                <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {n.l}
                </span>
              )}
              {!slim && n.badge && (
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    color: isActive ? '#34d399' : 'var(--cyan)',
                    fontVariantNumeric: 'tabular-nums'
                  }}
                >
                  {n.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sb-foot">
        <button
          className="nb"
          style={{ justifyContent: slim ? 'center' : 'flex-start', color: 'var(--text2)' }}
          onClick={onOpenSettings}
          title="Pengaturan Silabus, Latihan & Reset"
        >
          <Icon name="settings" size={18} />
          {!slim && <span>Pengaturan</span>}
        </button>

        <button
          className="nb"
          style={{ justifyContent: slim ? 'center' : 'flex-start', color: 'var(--cyan)' }}
          onClick={() => setSlim(p => !p)}
          title={slim ? 'Perbesar Sidebar' : 'Kecilkan Sidebar'}
        >
          <Icon name={slim ? 'panelOpen' : 'panelClose'} size={18} />
          {!slim && <span>Kecilkan Sidebar</span>}
        </button>

        <button
          className="nb"
          style={{ color: 'var(--red-hover)', justifyContent: slim ? 'center' : 'flex-start' }}
          onClick={onLogout}
          title="Keluar dari Akun"
        >
          <Icon name="logout" size={18} />
          {!slim && <span>Keluar Akun</span>}
        </button>
      </div>
    </aside>
  );
};
