import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Competitor, BuyingSignal, IntelligenceLog, BattleCard, RealtimeFeedEvent } from '../types';

export interface ResearchReport {
  id?: string;
  competitorId?: string | null;
  success?: boolean;
  persisted?: boolean;
  persistenceMessage?: string;
  company: string;
  url: string;
  title?: string;
  description?: string;
  summary: string;
  signals: string[];
  strengths: string[];
  risks: string[];
  evidence: string[];
  analyzedAt: string;
  source: string;
  model?: string;
}
export interface SavedCompetitor {
  id: string;
  name: string;
  website: string;
  industry: string;
  notes: string;
  reportCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CompetitorScan {
  id?: string;
  snapshotId?: string;
  competitorId: string;
  company: string;
  website: string;
  summary: string;
  positioning: string;
  pricing: string[];
  features: string[];
  signals: string[];
  evidence: string[];
  changes: {
    hasBaseline: boolean;
    message: string;
    pricingAdded: string[];
    pricingRemoved: string[];
    featuresAdded: string[];
    featuresRemoved: string[];
  };
  sources: { kind: string; url: string; title: string }[];
  pagesScanned: number;
  attemptedPages?: number;
  analyzedAt: string;
  model: string;
  provider?: string;
  persisted: boolean;
}

export interface WorkspaceStatus {
  environment: string;
  dataSource: string;
  ai: { provider: string; configured: boolean; model: string };
  database: { configured: boolean; mode: string };
  authentication: { enabled: boolean };
  integrations: { brightData: { connected: boolean; product?: string; apiKeyConfigured?: boolean; datasetIdConfigured?: boolean }; livePageResearch: { available: boolean } };
}
interface SignalContextProps {
  competitors: Competitor[];
  buyingSignals: BuyingSignal[];
  battleCards: BattleCard[];
  intelligenceLogs: IntelligenceLog[];
  alerts: RealtimeFeedEvent[];
  savedCompetitors: SavedCompetitor[];
  researchHistory: ResearchReport[];
  competitorScans: CompetitorScan[];
  latestCompetitorScan: CompetitorScan | null;
  scanning: boolean;
  status: WorkspaceStatus | null;
  analyticsStats: any;
  loading: boolean;
  refreshing: boolean;
  apiHealthy: boolean;
  lastUpdatedAt: string | null;
  researching: boolean;
  errorMessage: string | null;
  latestResearch: ResearchReport | null;
  refreshData: () => Promise<void>;
  refreshPersistentData: () => Promise<void>;
  runAiResearch: (competitor: string, website?: string) => Promise<{ success: boolean; warning?: string; report?: ResearchReport }>;
  runCompetitorScan: (input: { company: string; url: string }) => Promise<{ success: boolean; warning?: string; report?: CompetitorScan }>;
  saveCompetitor: (input: { name: string; website: string; industry?: string; notes?: string }) => Promise<SavedCompetitor>;
  updateSavedCompetitor: (id: string, input: { name?: string; website?: string; industry?: string; notes?: string }) => Promise<SavedCompetitor>;
  deleteSavedCompetitor: (id: string) => Promise<void>;
  deleteResearchReport: (id: string) => Promise<void>;
}
const SignalContext = createContext<SignalContextProps | undefined>(undefined);

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, { headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}) }, ...init });
  const raw = await response.text();
  let payload: any = {};
  try { payload = raw ? JSON.parse(raw) : {}; } catch { payload = { error: raw }; }
  if (!response.ok) {
    const message = typeof payload.error === 'string' ? payload.error : payload.message || `Request failed (${response.status}).`;
    throw new Error(message);
  }
  return payload as T;
}

async function getJson<T>(path: string): Promise<T> {
  return requestJson<T>(path);
}

export const SignalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [buyingSignals, setBuyingSignals] = useState<BuyingSignal[]>([]);
  const [battleCards, setBattleCards] = useState<BattleCard[]>([]);
  const [intelligenceLogs, setIntelligenceLogs] = useState<IntelligenceLog[]>([]);
  const [alerts, setAlerts] = useState<RealtimeFeedEvent[]>([]);
  const [savedCompetitors, setSavedCompetitors] = useState<SavedCompetitor[]>([]);
  const [researchHistory, setResearchHistory] = useState<ResearchReport[]>([]);
  const [competitorScans, setCompetitorScans] = useState<CompetitorScan[]>([]);
  const [latestCompetitorScan, setLatestCompetitorScan] = useState<CompetitorScan | null>(null);
  const [scanning, setScanning] = useState(false);
  const [status, setStatus] = useState<WorkspaceStatus | null>(null);
  const [analyticsStats, setAnalyticsStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [apiHealthy, setApiHealthy] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string | null>(null);
  const [researching, setResearching] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latestResearch, setLatestResearch] = useState<ResearchReport | null>(null);
  const firstLoad = useRef(true);

  const refreshPersistentData = useCallback(async () => {
    if (!status?.database?.configured) {
      setSavedCompetitors([]);
      setResearchHistory([]);
      setCompetitorScans([]);
      return;
    }
    const [saved, reports, scans] = await Promise.all([
      getJson<SavedCompetitor[]>('/api/saved-competitors'),
      getJson<ResearchReport[]>('/api/research-reports'),
      getJson<CompetitorScan[]>('/api/competitor-scans')
    ]);
    setSavedCompetitors(saved);
    setResearchHistory(reports);
    setCompetitorScans(scans);
  }, [status?.database?.configured]);

  const refreshData = useCallback(async () => {
    if (firstLoad.current) setLoading(true);
    else setRefreshing(true);
    try {
      const results = await Promise.all([
        getJson<WorkspaceStatus>('/api/status'),
        getJson<Competitor[]>('/api/competitors'),
        getJson<BuyingSignal[]>('/api/signals'),
        getJson<BattleCard[]>('/api/battlecards'),
        getJson<IntelligenceLog[]>('/api/intelligence'),
        getJson<RealtimeFeedEvent[]>('/api/alerts'),
        getJson<any>('/api/analytics')
      ]);
      setStatus(results[0]);
      setCompetitors(results[1]);
      setBuyingSignals(results[2]);
      setBattleCards(results[3]);
      setIntelligenceLogs(results[4]);
      setAlerts(results[5]);
      setAnalyticsStats(results[6]);
      setApiHealthy(true);
      firstLoad.current = false;
      setLastUpdatedAt(new Date().toISOString());
      setErrorMessage(null);
      if (results[0].database?.configured) {
        try {
          const [saved, reports, scans] = await Promise.all([
            getJson<SavedCompetitor[]>('/api/saved-competitors'),
            getJson<ResearchReport[]>('/api/research-reports'),
            getJson<CompetitorScan[]>('/api/competitor-scans')
          ]);
          setSavedCompetitors(saved);
          setResearchHistory(reports);
          setCompetitorScans(scans);
        } catch (databaseError) {
          setErrorMessage(databaseError instanceof Error ? databaseError.message : 'Database is configured but could not be reached.');
        }
      } else {
        setSavedCompetitors([]);
        setResearchHistory([]);
        setCompetitorScans([]);
      }
    } catch (error) {
      setApiHealthy(false);
      setErrorMessage(error instanceof Error ? error.message : 'Unable to reach the workspace API.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const runAiResearch = async (competitor: string, website?: string) => {
    setResearching(true);
    setErrorMessage(null);
    try {
      const supplied = (website || '').trim() || (competitor.includes('.') ? competitor.trim() : '');
      if (!supplied) throw new Error('Enter the company website to run source-backed research.');
      const url = /^https?:\/\//i.test(supplied) ? supplied : 'https://' + supplied;
      const payload = await requestJson<ResearchReport>('/api/agent/live-research', {
        method: 'POST',
        body: JSON.stringify({ url })
      });
      if (payload?.success === false) throw new Error('The research provider did not return a successful result.');
      setLatestResearch(payload);
      if (payload.persisted && status?.database?.configured) {
        try {
          const [saved, reports] = await Promise.all([
            getJson<SavedCompetitor[]>('/api/saved-competitors'),
            getJson<ResearchReport[]>('/api/research-reports')
          ]);
          setSavedCompetitors(saved);
          setResearchHistory(reports);
        } catch (databaseError) {
          const message = databaseError instanceof Error ? databaseError.message : 'The report was generated but could not be reloaded from storage.';
          setErrorMessage(message);
          return { success: true, warning: message, report: payload };
        }
      } else if (status?.database?.configured && payload.persistenceMessage) {
        setErrorMessage(payload.persistenceMessage);
        return { success: true, warning: payload.persistenceMessage, report: payload };
      }
      return { success: true, report: payload };
    } catch (error) {
      const message = error instanceof Error ? error.message : (typeof error === 'string' ? error : 'Research could not be completed. Check the Vercel function logs for details.');
      setErrorMessage(message);
      return { success: false, warning: message };
    } finally {
      setResearching(false);
    }
  };

  const runCompetitorScan = async (input: { company: string; url: string }) => {
    setScanning(true);
    setErrorMessage(null);
    try {
      const report = await requestJson<CompetitorScan>('/api/brightdata/research', {
        method: 'POST',
        body: JSON.stringify(input)
      });
      setLatestCompetitorScan(report);
      const [saved, scans] = await Promise.all([
        getJson<SavedCompetitor[]>('/api/saved-competitors'),
        getJson<CompetitorScan[]>('/api/competitor-scans')
      ]);
      setSavedCompetitors(saved);
      setCompetitorScans(scans);
      return { success: true, report };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Competitor scan failed. Check the Bright Data configuration and Vercel logs.';
      setErrorMessage(message);
      return { success: false, warning: message };
    } finally {
      setScanning(false);
    }
  };

  const saveCompetitor = async (input: { name: string; website: string; industry?: string; notes?: string }) => {
    const saved = await requestJson<SavedCompetitor>('/api/saved-competitors', { method: 'POST', body: JSON.stringify(input) });
    setSavedCompetitors(current => [saved, ...current.filter(item => item.id !== saved.id)]);
    return saved;
  };

  const updateSavedCompetitor = async (id: string, input: { name?: string; website?: string; industry?: string; notes?: string }) => {
    const updated = await requestJson<SavedCompetitor>(`/api/saved-competitors/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(input) });
    setSavedCompetitors(current => current.map(item => item.id === id ? updated : item));
    return updated;
  };

  const deleteSavedCompetitor = async (id: string) => {
    await requestJson(`/api/saved-competitors/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setSavedCompetitors(current => current.filter(item => item.id !== id));
  };

  const deleteResearchReport = async (id: string) => {
    await requestJson(`/api/research-reports/${encodeURIComponent(id)}`, { method: 'DELETE' });
    setResearchHistory(current => current.filter(item => item.id !== id));
  };

  useEffect(() => { void refreshData(); }, [refreshData]);

  return <SignalContext.Provider value={{
    competitors, buyingSignals, battleCards, intelligenceLogs, alerts, savedCompetitors, researchHistory, competitorScans, latestCompetitorScan, scanning,
    status, analyticsStats, loading, refreshing, apiHealthy, lastUpdatedAt, researching, errorMessage, latestResearch,
    refreshData, refreshPersistentData, runAiResearch, runCompetitorScan, saveCompetitor, updateSavedCompetitor, deleteSavedCompetitor, deleteResearchReport
  }}>{children}</SignalContext.Provider>;
};

export const useSignal = () => {
  const context = useContext(SignalContext);
  if (!context) throw new Error('useSignal must be used within a SignalProvider Workspace');
  return context;
};
