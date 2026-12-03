import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Competitor, BuyingSignal, IntelligenceLog, BattleCard, RealtimeFeedEvent } from '../types';

export interface ResearchReport {
  success: boolean;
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
}
export interface WorkspaceStatus {
  environment: string;
  dataSource: string;
  ai: { provider: string; configured: boolean; model: string };
  database: { configured: boolean; mode: string };
  authentication: { enabled: boolean };
  integrations: { brightData: { connected: boolean }; livePageResearch: { available: boolean } };
}
interface SignalContextProps {
  competitors: Competitor[];
  buyingSignals: BuyingSignal[];
  battleCards: BattleCard[];
  intelligenceLogs: IntelligenceLog[];
  alerts: RealtimeFeedEvent[];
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
  runAiResearch: (competitor: string, website?: string) => Promise<{ success: boolean; warning?: string; report?: ResearchReport }>;
}
const SignalContext = createContext<SignalContextProps | undefined>(undefined);

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(path, { headers: { Accept: 'application/json' } });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || 'Request failed (' + response.status + ')');
  }
  return response.json();
}

export const SignalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [buyingSignals, setBuyingSignals] = useState<BuyingSignal[]>([]);
  const [battleCards, setBattleCards] = useState<BattleCard[]>([]);
  const [intelligenceLogs, setIntelligenceLogs] = useState<IntelligenceLog[]>([]);
  const [alerts, setAlerts] = useState<RealtimeFeedEvent[]>([]);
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
      const response = await fetch('/api/agent/live-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ url })
      });
      const responseText = await response.text();
      let payload: any = {};
      try { payload = responseText ? JSON.parse(responseText) : {}; }
      catch { payload = { error: responseText || `Research request failed (HTTP ${response.status}).` }; }
      const describe = (value: any, depth = 0): string => {
        if (typeof value === 'string' && value.trim()) return value.trim();
        if (typeof value === 'number' || typeof value === 'boolean') return String(value);
        if (value && typeof value === 'object' && depth < 4) {
          for (const key of ['message', 'error_description', 'detail', 'details', 'reason', 'statusText', 'error']) {
            const nested = describe(value[key], depth + 1);
            if (nested) return nested;
          }
          const code = value.code ?? value.status ?? value.statusCode;
          if (code !== undefined) return `Provider error (code ${code}).`;
          try { return JSON.stringify(value); } catch { /* fall through */ }
        }
        return '';
      };
      if (!response.ok) throw new Error(describe(payload?.error ?? payload?.message ?? payload) || `Research request failed (HTTP ${response.status}).`);
      if (payload?.success === false) throw new Error(describe(payload?.error ?? payload?.message) || 'The research provider did not return a successful result.');
      setLatestResearch(payload as ResearchReport);
      return { success: true, report: payload as ResearchReport };
    } catch (error) {
      const message = error instanceof Error ? error.message : (typeof error === 'string' ? error : 'Research could not be completed. Check the Vercel function logs for details.');
      setErrorMessage(message);
      return { success: false, warning: message };
    } finally {
      setResearching(false);
    }
  };

  useEffect(() => { void refreshData(); }, [refreshData]);

  return <SignalContext.Provider value={{
    competitors, buyingSignals, battleCards, intelligenceLogs, alerts, status, analyticsStats,
    loading, refreshing, apiHealthy, lastUpdatedAt, researching, errorMessage, latestResearch,
    refreshData, runAiResearch
  }}>{children}</SignalContext.Provider>;
};

export const useSignal = () => {
  const context = useContext(SignalContext);
  if (!context) throw new Error('useSignal must be used within a SignalProvider Workspace');
  return context;
};
