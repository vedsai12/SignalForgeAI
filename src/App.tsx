import React, { Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, Command, LayoutDashboard, Users, Zap, Layers3, Radio, Settings, RefreshCw, Menu, Search, ArrowRight, Database } from 'lucide-react';
import { SignalProvider, useSignal } from './context/SignalContext';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
const loadWorkspaceScreens = () => import('./components/WorkspaceScreens');
const DashboardView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.DashboardView })));
const CompetitorsView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.CompetitorsView })));
const SignalsView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.SignalsView })));
const BattleCardsView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.BattleCardsView })));
const LiveFeedView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.LiveFeedView })));
const SettingsView = React.lazy(() => loadWorkspaceScreens().then(module => ({ default: module.SettingsView })));

const tabs = [
  { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={16} /> },
  { id: 'competitors', label: 'Competitors', icon: <Users size={16} /> },
  { id: 'signals', label: 'Buying signals', icon: <Zap size={16} /> },
  { id: 'battlecards', label: 'Battlecards', icon: <Layers3 size={16} /> },
  { id: 'livefeed', label: 'Research activity', icon: <Radio size={16} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={16} /> }
];
const titles: Record<string, string> = {
  dashboard: 'Overview', competitors: 'Competitor intelligence', signals: 'Buying signals',
  battlecards: 'Sales battlecards', livefeed: 'Research activity', settings: 'Workspace settings'
};

function ConsoleLayout() {
  const { refreshing, status, lastUpdatedAt, refreshData, apiHealthy } = useSignal();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(value => !value);
      }
      if (event.key === 'Escape') {
        setCommandOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => setMobileOpen(false), [currentTab]);

  const filteredTabs = tabs.filter(tab => tab.label.toLowerCase().includes(commandQuery.toLowerCase()));
  const renderPage = () => {
    switch (currentTab) {
      case 'competitors': return <CompetitorsView />;
      case 'signals': return <SignalsView />;
      case 'battlecards': return <BattleCardsView />;
      case 'livefeed': return <LiveFeedView />;
      case 'settings': return <SettingsView />;
      default: return <DashboardView onNavTab={setCurrentTab} />;
    }
  };

  return (
    <div className="workspace-shell">
      <div className="workspace-ambient workspace-ambient-one" />
      <div className="workspace-ambient workspace-ambient-two" />
      {mobileOpen ? <button className="workspace-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} /> : null}
      <Sidebar currentTab={currentTab} onChangeTab={setCurrentTab} onExit={() => { window.location.hash = ''; }} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="workspace-main">
        <header className="workspace-topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={18} /></button>
            <div className="topbar-title">
              <div className="topbar-breadcrumb"><span>Workspace</span><span>/</span><strong>{titles[currentTab]}</strong></div>
              <div className="topbar-subtitle">Market intelligence workspace</div>
            </div>
          </div>
          <div className="topbar-actions">
            <button className="command-trigger" onClick={() => setCommandOpen(true)} aria-label="Open command menu">
              <Search size={15} /><span>Search or jump to…</span><kbd><Command size={11} /> K</kbd>
            </button>
            <span className={'connection-pill ' + (apiHealthy ? 'connection-ok' : 'connection-warn')}><span className="connection-dot" />{apiHealthy ? 'API connected' : 'API unavailable'}</span>
            <span className="preview-pill"><Database size={12} />{status?.dataSource === 'sample' ? 'Sample dataset' : 'Checking source'}</span>
            <button className="icon-button" onClick={() => void refreshData()} disabled={refreshing} aria-label="Refresh workspace data" title="Refresh workspace data"><RefreshCw size={16} className={refreshing ? 'spin' : ''} /></button>
            <div className="topbar-avatar" title="Preview workspace">SF</div>
          </div>
        </header>
        <div className="workspace-content">
          {!apiHealthy ? <div className="inline-warning">Workspace API is unavailable. Refresh to retry; previously loaded records remain visible.</div> : null}
          <AnimatePresence mode="wait">
            <motion.div key={currentTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.2 }}>
              <Suspense fallback={<div className="surface-panel workspace-loading"><span className="loading-orbit" /><strong>Opening workspace view</strong><p>Preparing intelligence panels…</p></div>}>{renderPage()}</Suspense>
            </motion.div>
          </AnimatePresence>
          <div className="workspace-footer">
            <span><Activity size={12} /> SignalForge AI <span className="footer-divider">/</span> Preview workspace</span>
            <span>{lastUpdatedAt ? 'Last synced ' + new Date(lastUpdatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Not yet synced'}</span>
          </div>
        </div>
      </main>
      <AnimatePresence>
        {commandOpen ? (
          <motion.div className="command-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
            <motion.div className="command-dialog" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.16 }}>
              <div className="command-input-row"><Search size={17} /><input autoFocus value={commandQuery} onChange={event => setCommandQuery(event.target.value)} placeholder="Search workspace or jump to…" /><kbd>ESC</kbd></div>
              <div className="command-caption">NAVIGATION</div>
              {filteredTabs.map(tab => <button key={tab.id} className="command-item" onClick={() => { setCurrentTab(tab.id); setCommandOpen(false); setCommandQuery(''); }}><span className="command-icon">{tab.icon}</span><span>{tab.label}</span><ArrowRight size={14} className="command-arrow" /></button>)}
              <div className="command-divider" />
              <button className="command-item" onClick={() => { void refreshData(); setCommandOpen(false); }}><span className="command-icon"><RefreshCw size={16} /></span><span>Refresh workspace data</span><ArrowRight size={14} className="command-arrow" /></button>
              <div className="command-help">Keyboard shortcut <kbd>⌘ K</kbd> or <kbd>Ctrl K</kbd></div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'console'>('landing');
  useEffect(() => {
    const handleHashChange = () => setViewMode(window.location.hash === '#console' ? 'console' : 'landing');
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  const handleEnterConsole = () => { window.location.hash = 'console'; };
  return <SignalProvider>{viewMode === 'landing' ? <LandingPage onEnterConsole={handleEnterConsole} /> : <ConsoleLayout />}</SignalProvider>;
}
