import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight, ArrowUpRight, Activity, Radar, ShieldCheck, Globe2, Sparkles,
  BrainCircuit, ChartNoAxesCombined, Zap, Search, CheckCircle2, LoaderCircle,
  Menu, X, Github, LockKeyhole, Database, Workflow
} from 'lucide-react';

interface LandingPageProps { onEnterConsole: () => void; }

type ResearchResult = {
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
};

const features = [
  { icon: Radar, number: '01', title: 'Continuous market radar', body: 'Watch competitor websites, product pages, pricing and public announcements for meaningful change.' },
  { icon: BrainCircuit, number: '02', title: 'Evidence-led AI analysis', body: 'Turn collected source material into concise intelligence, with evidence kept alongside every insight.' },
  { icon: ChartNoAxesCombined, number: '03', title: 'Buying-signal discovery', body: 'Surface hiring, expansion, funding and technology signals that may indicate a new opportunity.' },
  { icon: ShieldCheck, number: '04', title: 'Sales-ready battle cards', body: 'Give revenue teams practical positioning, strengths, risks and objection-handling context.' }
];

const workflow = [
  { icon: Globe2, title: 'Collect', body: 'Retrieve public pages and source material.' },
  { icon: BrainCircuit, title: 'Understand', body: 'Use AI to structure and interpret evidence.' },
  { icon: Zap, title: 'Activate', body: 'Turn findings into GTM actions and alerts.' }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterConsole }) => {
  const [url, setUrl] = useState('https://www.notion.so');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const runResearch = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setResult(null);
    setBusy(true);
    try {
      const response = await fetch('/api/agent/live-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Research could not be completed.');
      setResult(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="sf-site min-h-screen bg-[#08090c] text-white selection:bg-cyan-300/30">
      <div className="sf-noise" />
      <header className="sf-nav sticky top-0 z-50 border-b border-white/[0.07]">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="SignalForge home">
            <span className="sf-mark"><Activity size={19} strokeWidth={2.5} /></span>
            <span className="leading-tight">
              <span className="block text-[16px] font-semibold tracking-[-0.04em]">signalforge<span className="text-cyan-300">.</span></span>
              <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.22em] text-slate-500">Market intelligence</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-[13px] text-slate-400 md:flex">
            <a className="transition hover:text-white" href="#platform">Platform</a>
            <a className="transition hover:text-white" href="#workflow">How it works</a>
            <a className="transition hover:text-white" href="#research">Live research</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a href="https://github.com/vedsai12/SignalForgeAI" target="_blank" rel="noreferrer" className="sf-quiet-link"><Github size={15} /> GitHub</a>
            <button onClick={onEnterConsole} className="sf-button sf-button-small">Open workspace <ArrowUpRight size={15} /></button>
          </div>
          <button className="rounded-lg border border-white/10 p-2 text-slate-300 md:hidden" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle navigation">
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {mobileOpen && <div className="border-t border-white/10 bg-[#0b0d12] px-5 py-4 md:hidden"><div className="flex flex-col gap-4 text-sm text-slate-300"><a href="#platform" onClick={() => setMobileOpen(false)}>Platform</a><a href="#workflow" onClick={() => setMobileOpen(false)}>How it works</a><a href="#research" onClick={() => setMobileOpen(false)}>Live research</a><button onClick={onEnterConsole} className="sf-button w-full">Open workspace <ArrowRight size={15} /></button></div></div>}
      </header>

      <main>
        <section className="sf-hero relative overflow-hidden px-5 pb-24 pt-20 lg:pb-32 lg:pt-28">
          <div className="sf-hero-glow" />
          <div className="relative mx-auto max-w-[1080px] text-center">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="sf-eyebrow mx-auto mb-8">
              <span className="sf-live-dot" /> INTELLIGENCE THAT MOVES AT MARKET SPEED
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .08 }} className="mx-auto max-w-[980px] text-[clamp(3.2rem,8vw,6.7rem)] font-semibold leading-[.98] tracking-[-.075em]">
              See the market.<br /><span className="sf-gradient-text">Move before it does.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .16 }} className="mx-auto mt-8 max-w-[650px] text-[16px] leading-8 text-slate-400 sm:text-[18px]">
              SignalForge turns public web intelligence into a sharper view of your competitors, emerging buying signals and the next move for your revenue team.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .24 }} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button onClick={onEnterConsole} className="sf-button sf-button-large">Explore the workspace <ArrowRight size={17} /></button>
              <a href="#research" className="sf-button sf-button-secondary sf-button-large">Try live company research <Search size={16} /></a>
            </motion.div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[.16em] text-slate-600">
              <span className="flex items-center gap-2"><LockKeyhole size={13} /> API keys stay server-side</span>
              <span className="flex items-center gap-2"><Database size={13} /> Source-aware insights</span>
              <span className="flex items-center gap-2"><Workflow size={13} /> Built for GTM teams</span>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .32 }} className="relative mx-auto mt-20 max-w-[1120px]">
            <div className="sf-dashboard-frame">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
                <div className="flex items-center gap-3"><span className="sf-mark sf-mark-small"><Activity size={14} /></span><div><div className="text-xs font-semibold">Intelligence overview</div><div className="mt-1 text-[10px] text-slate-500">Workspace / Market pulse</div></div></div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500"><span className="sf-live-dot" /> SYSTEM READY</div>
              </div>
              <div className="grid gap-0 lg:grid-cols-[1.5fr_1fr]">
                <div className="border-b border-white/[0.07] p-5 lg:border-b-0 lg:border-r lg:p-7">
                  <div className="flex items-center justify-between"><div><div className="text-[11px] text-slate-500">Market activity</div><div className="mt-1 text-xl font-semibold tracking-tight">Signal landscape</div></div><span className="sf-chip">Illustrative preview</span></div>
                  <div className="sf-chart mt-8"><div className="sf-chart-grid" /><svg viewBox="0 0 700 210" preserveAspectRatio="none" className="relative h-[190px] w-full"><defs><linearGradient id="sfArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#61e4d1" stopOpacity=".22" /><stop offset="100%" stopColor="#61e4d1" stopOpacity="0" /></linearGradient></defs><path d="M0 160 C55 150 65 120 115 130 S180 155 225 110 S290 92 335 115 S395 75 445 85 S510 45 555 68 S635 24 700 35 L700 210 L0 210Z" fill="url(#sfArea)" /><path d="M0 160 C55 150 65 120 115 130 S180 155 225 110 S290 92 335 115 S395 75 445 85 S510 45 555 68 S635 24 700 35" fill="none" stroke="#61e4d1" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg></div>
                  <div className="mt-5 flex justify-between text-[10px] text-slate-600"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
                </div>
                <div className="p-5 lg:p-7">
                  <div className="text-[11px] text-slate-500">Intelligence stream</div><div className="mt-1 text-xl font-semibold tracking-tight">What matters now</div>
                  <div className="mt-6 space-y-5">
                    {[['PRICING MOVEMENT','Pricing page changed','Source-backed competitor update','cyan'],['HIRING SIGNAL','New role detected','Expansion indicator from public careers page','violet'],['PRODUCT LAUNCH','Release announcement','New capability identified on product page','blue']].map(([type,title,body,tone]) => <div key={title} className="flex gap-3"><span className={'sf-event-icon sf-'+tone}><Activity size={15} /></span><div className="min-w-0 flex-1"><div className="text-[9px] font-semibold tracking-[.16em] text-slate-500">{type}</div><div className="mt-1 text-[13px] font-medium text-slate-200">{title}</div><div className="mt-1 text-[11px] leading-5 text-slate-500">{body}</div></div><ArrowUpRight size={14} className="mt-1 text-slate-700" /></div>)}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.015] px-5 py-3 text-[10px] text-slate-600"><span>Product preview · Sample visualization, not live customer data</span><span className="flex items-center gap-2"><span className="sf-live-dot" /> Ready for connected sources</span></div>
            </div>
          </motion.div>
        </section>

        <section id="platform" className="sf-section border-t border-white/[0.06] px-5 py-24 lg:py-28">
          <div className="mx-auto max-w-[1160px]">
            <div className="max-w-[620px]"><div className="sf-section-kicker">THE PLATFORM</div><h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">From scattered signals to <span className="sf-gradient-text">clear decisions.</span></h2><p className="mt-5 text-[15px] leading-7 text-slate-400">A single operating layer for the market context your team needs to compete, position and win.</p></div>
            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{features.map((feature, index) => { const Icon = feature.icon; return <motion.article key={feature.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }} className="sf-feature-card"><div className="flex items-center justify-between"><span className="sf-feature-icon"><Icon size={19} /></span><span className="text-[10px] font-mono text-slate-700">{feature.number}</span></div><h3 className="mt-8 text-[16px] font-semibold tracking-tight">{feature.title}</h3><p className="mt-3 text-[13px] leading-6 text-slate-500">{feature.body}</p></motion.article>; })}</div>
          </div>
        </section>

        <section id="workflow" className="border-y border-white/[0.06] bg-[#0b0d12] px-5 py-24">
          <div className="mx-auto max-w-[1160px]">
            <div className="text-center"><div className="sf-section-kicker">HOW IT WORKS</div><h2 className="mt-5 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">An intelligence loop, <span className="sf-gradient-text">not another dashboard.</span></h2></div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">{workflow.map((item, index) => { const Icon = item.icon; return <div key={item.title} className="relative text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] text-cyan-200"><Icon size={22} /></div><div className="mt-6 text-[10px] font-mono tracking-[.2em] text-cyan-300/60">STEP 0{index + 1}</div><h3 className="mt-2 text-xl font-semibold">{item.title}</h3><p className="mx-auto mt-2 max-w-[260px] text-sm leading-6 text-slate-500">{item.body}</p>{index < 2 && <ArrowRight className="mx-auto mt-6 hidden text-slate-700 md:block" size={20} />}</div>; })}</div>
          </div>
        </section>

        <section id="research" className="px-5 py-24 lg:py-28">
          <div className="mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
            <div><div className="sf-section-kicker">LIVE RESEARCH</div><h2 className="mt-5 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">Put a company on the <span className="sf-gradient-text">radar.</span></h2><p className="mt-5 max-w-[440px] text-[14px] leading-7 text-slate-400">Run a live public-page analysis. SignalForge retrieves the page, extracts its visible content and asks the AI research layer to summarize what it can substantiate.</p><div className="mt-8 space-y-3 text-[12px] text-slate-500"><div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-300" /> Uses the supplied public URL</div><div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-300" /> Reports source and retrieval status</div><div className="flex items-center gap-2"><CheckCircle2 size={15} className="text-cyan-300" /> No invented sample result on failure</div></div></div>
            <div className="sf-research-card">
              <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-[13px] font-semibold"><span className="sf-mark sf-mark-small"><Search size={13} /></span> Company intelligence scan</div><span className="sf-chip">PUBLIC WEB</span></div>
              <form onSubmit={runResearch} className="mt-7">
                <label htmlFor="research-url" className="mb-2 block text-[11px] font-medium uppercase tracking-[.13em] text-slate-500">Company website</label>
                <div className="flex flex-col gap-2 sm:flex-row"><input id="research-url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://company.com" className="sf-input min-w-0 flex-1" /><button type="submit" disabled={busy || !url.trim()} className="sf-button shrink-0 disabled:cursor-not-allowed disabled:opacity-50">{busy ? <><LoaderCircle size={15} className="animate-spin" /> Researching</> : <>Run analysis <ArrowUpRight size={15} /></>}</button></div>
              </form>
              {error && <div role="alert" className="mt-5 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] p-3 text-[12px] leading-5 text-rose-200">{error}</div>}
              {busy && <div className="mt-6 rounded-xl border border-white/[0.07] bg-black/20 p-5"><div className="flex items-center gap-3 text-sm text-slate-200"><LoaderCircle size={17} className="animate-spin text-cyan-300" /> Fetching page and synthesizing evidence…</div><div className="sf-progress mt-4"><span /></div><p className="mt-3 text-[10px] text-slate-600">This can take several seconds depending on the target website.</p></div>}
              {result && <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-5">
                <div><div className="text-[10px] font-semibold uppercase tracking-[.15em] text-cyan-300">Research complete · {result.source}</div><h3 className="mt-2 text-lg font-semibold">{result.company}</h3><a href={result.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-cyan-200">{result.url} <ArrowUpRight size={12} /></a></div>
                <p className="text-[13px] leading-6 text-slate-300">{result.summary}</p>
                <div className="grid gap-4 sm:grid-cols-2">{[['Signals',result.signals],['Strengths',result.strengths],['Risks / unknowns',result.risks],['Evidence',result.evidence]].map(([heading,items]) => <div key={heading as string} className="rounded-xl border border-white/[0.07] bg-black/20 p-4"><div className="text-[10px] font-semibold uppercase tracking-[.13em] text-slate-500">{heading as string}</div><ul className="mt-3 space-y-2">{(items as string[]).map((item,i) => <li key={i} className="flex gap-2 text-[11px] leading-5 text-slate-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />{item}</li>)}</ul></div>)}</div>
                <div className="text-[10px] text-slate-600">Retrieved {new Date(result.analyzedAt).toLocaleString()} · Findings are limited to retrieved page content.</div>
              </div>}
              {!result && !busy && <div className="mt-6 border-t border-white/[0.07] pt-5 text-[11px] leading-5 text-slate-600">Your report will appear here with the retrieval source and evidence notes. Some websites block automated requests; a failed retrieval is shown clearly rather than replaced with fabricated data.</div>}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24"><div className="sf-cta mx-auto max-w-[1160px] rounded-[28px] px-7 py-14 text-center sm:px-12"><div className="sf-section-kicker">YOUR MARKET, IN FOCUS</div><h2 className="mx-auto mt-5 max-w-[720px] text-4xl font-semibold tracking-[-.06em] sm:text-5xl">Make your next move with <span className="sf-gradient-text">better intelligence.</span></h2><p className="mx-auto mt-5 max-w-[520px] text-sm leading-7 text-slate-400">Open the SignalForge workspace to explore competitor profiles, buying signals and AI-generated battle cards.</p><button onClick={onEnterConsole} className="sf-button sf-button-large mx-auto mt-8">Enter SignalForge <ArrowRight size={16} /></button></div></section>
      </main>

      <footer className="border-t border-white/[0.07] px-5 py-8"><div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 text-[11px] text-slate-600 sm:flex-row"><div className="flex items-center gap-2"><span className="sf-mark sf-mark-tiny"><Activity size={11} /></span><span className="font-semibold tracking-tight text-slate-400">signalforge.</span><span>© {new Date().getFullYear()}</span></div><div className="flex items-center gap-5"><a className="hover:text-slate-300" href="https://github.com/vedsai12/SignalForgeAI" target="_blank" rel="noreferrer">GitHub repository</a><span>Built for teams that move early.</span></div></div></footer>
    </div>
  );
};
