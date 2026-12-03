import React from 'react';
import { motion } from 'motion/react';
import { Activity, LayoutDashboard, Users, Zap, Layers3, Radio, Settings, LogOut, X, ChevronRight, Database } from 'lucide-react';
import { useSignal } from '../context/SignalContext';

interface SidebarProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  onExit: () => void;
  mobileOpen?: boolean;
  onClose?: () => void;
}

const items = [
  { id: 'dashboard', label: 'Overview', group: 'WORKSPACE', icon: LayoutDashboard },
  { id: 'competitors', label: 'Competitors', group: 'WORKSPACE', icon: Users },
  { id: 'signals', label: 'Buying signals', group: 'WORKSPACE', icon: Zap },
  { id: 'battlecards', label: 'Battlecards', group: 'ENABLEMENT', icon: Layers3 },
  { id: 'livefeed', label: 'Research activity', group: 'ENABLEMENT', icon: Radio },
  { id: 'settings', label: 'Settings', group: 'SYSTEM', icon: Settings }
];

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onChangeTab, onExit, mobileOpen = false, onClose }) => {
  const { status } = useSignal();
  const groups = ['WORKSPACE', 'ENABLEMENT', 'SYSTEM'];
  return (
    <aside className={'workspace-sidebar ' + (mobileOpen ? 'sidebar-open' : '')}>
      <div className="sidebar-brand">
        <div className="brand-glyph"><Activity size={18} strokeWidth={2.4} /></div>
        <div><div className="brand-name">SignalForge<span>AI</span></div><div className="brand-caption">INTELLIGENCE PLATFORM</div></div>
        <button className="sidebar-close icon-button" aria-label="Close navigation" onClick={onClose}><X size={17} /></button>
      </div>
      <div className="sidebar-workspace-switch">
        <div className="workspace-switch-avatar">R</div>
        <div className="min-w-0 flex-1"><strong>Revenue workspace</strong><span>Personal preview</span></div>
        <ChevronRight size={15} />
      </div>
      <nav className="sidebar-nav" aria-label="Primary navigation">
        {groups.map(group => <div className="sidebar-group" key={group}>
          <div className="sidebar-group-label">{group}</div>
          {items.filter(item => item.group === group).map(item => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return <button key={item.id} className={'sidebar-link ' + (active ? 'sidebar-link-active' : '')} aria-current={active ? 'page' : undefined} onClick={() => { onChangeTab(item.id); if (onClose) onClose(); }}>
              {active ? <motion.span layoutId="sidebar-active-indicator" className="sidebar-active-indicator" /> : null}
              <Icon size={16} strokeWidth={1.8} /><span>{item.label}</span>
              {item.id === 'signals' ? <span className="sidebar-count">4</span> : null}
            </button>;
          })}
        </div>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-data-card">
          <div className="sidebar-data-heading"><Database size={13} /><span>DATA ENVIRONMENT</span></div>
          <div className="sidebar-data-row"><span>Workspace records</span><b>{status?.dataSource === 'sample' ? 'Sample' : 'Checking'}</b></div>
          <div className="sidebar-data-row"><span>AI research</span><b className={status?.ai?.configured ? 'text-emerald-300' : 'text-amber-300'}>{status?.ai?.configured ? 'Ready' : 'Needs key'}</b></div>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">SF</div>
          <div className="min-w-0 flex-1"><strong>Preview workspace</strong><span>Demo environment</span></div>
          <button className="icon-button profile-exit" title="Back to landing page" aria-label="Exit workspace" onClick={onExit}><LogOut size={15} /></button>
        </div>
      </div>
    </aside>
  );
};
