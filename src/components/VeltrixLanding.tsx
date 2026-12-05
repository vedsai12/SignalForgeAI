import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Activity, ArrowRight, Radar, Network, ChartNoAxesCombined, ShieldCheck, Sparkles } from 'lucide-react';

interface VeltrixLandingProps {
  onLogin: () => void;
}

const capabilities = [
  { number: '01', icon: Radar, title: 'Observe the market', copy: 'Bring competitor websites, product moves and public signals into one clear field of view.' },
  { number: '02', icon: Network, title: 'Connect the evidence', copy: 'See how positioning, pricing, hiring and product activity relate to one another.' },
  { number: '03', icon: ChartNoAxesCombined, title: 'Decide with context', copy: 'Turn scattered information into focused research, useful battlecards and sharper next steps.' }
];

export const VeltrixLanding: React.FC<VeltrixLandingProps> = ({ onLogin }) => (
  <div className="vx-site">
    <header className="vx-nav">
      <a className="vx-brand" href="#" aria-label="VELTRIX home">
        <span className="vx-brand-mark"><Activity size={19} strokeWidth={2.3} /></span>
        <span>VELTRIX</span>
      </a>
      <nav className="vx-nav-links" aria-label="Main navigation">
        <a href="#approach">Approach</a>
        <a href="#platform">Platform</a>
        <a href="#thesis">Thesis</a>
      </nav>
      <div className="vx-nav-actions">
        <button className="vx-nav-signin" onClick={onLogin}>Sign in</button>
        <button className="vx-nav-cta" onClick={onLogin}>Enter workspace <ArrowUpRight size={15} /></button>
      </div>
    </header>

    <main>
      <section className="vx-hero">
        <div className="vx-hero-copy">
          <motion.div className="vx-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
            <span className="vx-kicker-dot" /> COMPETITIVE INTELLIGENCE, IN MOTION
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .06 }}>
            See what’s<br />moving<span className="vx-heading-period">.</span><br /><em>Move with intent.</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .14 }}>
            VELTRIX turns market activity into a clearer picture of your competitors, emerging opportunities and the decisions that come next.
          </motion.p>
          <motion.div className="vx-hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .22 }}>
            <button className="vx-primary" onClick={onLogin}>Open VELTRIX <ArrowUpRight size={16} /></button>
            <a className="vx-secondary" href="#approach">Explore the approach <ArrowDownRight size={16} /></a>
          </motion.div>
          <div className="vx-hero-footnote"><span>MARKET CONTEXT</span><i /> <span>SOURCE-AWARE RESEARCH</span><i /> <span>GTM CLARITY</span></div>
        </div>

        <motion.div className="vx-hero-visual" initial={{ opacity: 0, y: 24, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, delay: .18 }}>
          <div className="vx-visual-grid" />
          <div className="vx-visual-top"><span>VELTRIX / MARKET FIELD</span><span className="vx-visual-live"><i /> PREVIEW SYSTEM</span></div>
          <div className="vx-orbit vx-orbit-one" />
          <div className="vx-orbit vx-orbit-two" />
          <div className="vx-orbit vx-orbit-three" />
          <div className="vx-orbit-core"><Activity size={30} strokeWidth={1.4} /></div>
          <div className="vx-signal vx-signal-a"><span>01 / POSITIONING</span><b>Market narrative</b><small>Competitor language</small></div>
          <div className="vx-signal vx-signal-b"><span>02 / MOMENTUM</span><b>Product movement</b><small>Observed activity</small></div>
          <div className="vx-signal vx-signal-c"><span>03 / OPPORTUNITY</span><b>Buying signals</b><small>Emerging intent</small></div>
          <div className="vx-visual-caption"><span>ONE MARKET. MANY SIGNALS.</span><span>01 — 03</span></div>
        </motion.div>
      </section>

      <section className="vx-intro" id="approach">
        <div className="vx-section-label">THE VELTRIX APPROACH <span>01 / 03</span></div>
        <div className="vx-intro-grid">
          <h2>The market never<br />stands still.</h2>
          <div className="vx-intro-copy">
            <p>But the information needed to understand it is scattered across product pages, pricing updates, hiring signals and company announcements.</p>
            <p>VELTRIX brings those fragments into one considered intelligence workflow—so teams can focus less on collecting tabs and more on making the next move.</p>
          </div>
        </div>
      </section>

      <section className="vx-process" id="platform">
        <div className="vx-process-head">
          <div><div className="vx-section-label">A CLEARER OPERATING LOOP <span>02 / 03</span></div><h2>From signal to<br /><em>direction.</em></h2></div>
          <p>Designed to make complex market activity easier to read, assess and act on.</p>
        </div>
        <div className="vx-capabilities">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return <motion.article className="vx-capability" key={item.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .5, delay: index * .08 }}>
              <div className="vx-capability-top"><span>{item.number}</span><Icon size={21} strokeWidth={1.5} /></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="vx-capability-rule" />
            </motion.article>;
          })}
        </div>
      </section>

      <section className="vx-thesis" id="thesis">
        <div className="vx-thesis-mark"><Sparkles size={18} /></div>
        <div className="vx-section-label">THE THESIS <span>03 / 03</span></div>
        <div className="vx-thesis-grid">
          <h2>Intelligence is<br />only valuable when<br /><em>it changes a decision.</em></h2>
          <div className="vx-thesis-copy">
            <p>The next advantage is not having more information. It is understanding which changes matter, why they matter and what your team should do about them.</p>
            <div className="vx-thesis-line" />
            <span>LESS NOISE. MORE SIGNAL. BETTER MOVES.</span>
          </div>
        </div>
      </section>

      <section className="vx-final-cta">
        <div className="vx-section-label">YOUR NEXT MOVE STARTS HERE</div>
        <h2>Make the market<br /><em>make more sense.</em></h2>
        <p>Bring your competitive landscape into focus with VELTRIX.</p>
        <button className="vx-primary" onClick={onLogin}>Enter the workspace <ArrowRight size={16} /></button>
      </section>
    </main>

    <footer className="vx-footer">
      <a className="vx-brand" href="#"><span className="vx-brand-mark"><Activity size={16} /></span><span>VELTRIX</span></a>
      <span>COMPETITIVE INTELLIGENCE PLATFORM</span>
      <span>© {new Date().getFullYear()} VELTRIX</span>
    </footer>
  </div>
);
