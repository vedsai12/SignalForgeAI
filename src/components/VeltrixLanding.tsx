import React from 'react';
import { motion } from 'motion/react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Radar, Scan, Network, ChartNoAxesCombined, ShieldCheck, Globe2 } from 'lucide-react';

interface VeltrixLandingProps {
  onLogin: () => void;
}

const stages = [
  { n: '00', verb: 'Observe', title: 'Find the signal', copy: 'Monitor the public moves that reveal where a market is heading: product changes, positioning, pricing and momentum.' },
  { n: '01', verb: 'Connect', title: 'Understand the movement', copy: 'Bring fragmented evidence together to see what changed, what connects and what deserves attention.' },
  { n: '02', verb: 'Decide', title: 'Move with context', copy: 'Turn verified observations into clear priorities, sharper strategy and confident go-to-market action.' }
];

const pillars = [
  { n: '01', icon: Radar, title: 'A wider field of view', copy: 'Keep your competitive landscape visible without living in a hundred open tabs.' },
  { n: '02', icon: Network, title: 'Evidence with a thread', copy: 'Follow the connection between a company’s words, product decisions and market activity.' },
  { n: '03', icon: ShieldCheck, title: 'A more deliberate move', copy: 'Separate meaningful changes from noise before they shape your next decision.' }
];

export const VeltrixLanding: React.FC<VeltrixLandingProps> = ({ onLogin }) => (
  <div className="vx-site">
    <header className="vx-nav">
      <a className="vx-brand" href="#" aria-label="VELTRIX home">
        <span className="vx-brand-mark"><Activity size={17} strokeWidth={2.1} /></span>
        <span>VELTRIX</span>
      </a>
      <nav className="vx-nav-links" aria-label="Main navigation">
        <a href="#process">Process</a>
        <a href="#platform">Platform</a>
        <a href="#thesis">Thesis</a>
      </nav>
      <div className="vx-nav-actions">
        <button className="vx-nav-signin" onClick={onLogin}>Sign in</button>
        <button className="vx-nav-cta" onClick={onLogin}>Enter workspace <ArrowUpRight size={14} /></button>
      </div>
    </header>

    <main>
      <section className="vx-hero">
        <div className="vx-hero-image" aria-hidden="true">
          <div className="vx-hero-image-grain" />
          <div className="vx-hero-contours">
            <svg viewBox="0 0 1000 760" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="vx-route" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity=".08" />
                  <stop offset="52%" stopColor="#ffffff" stopOpacity=".8" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity=".12" />
                </linearGradient>
              </defs>
              {Array.from({length: 17}, (_, i) => <path key={'contour-'+i} d={`M ${-80+i*24} ${85+i*34} C ${170+i*18} ${-40+i*25}, ${290+i*28} ${450-i*18}, ${550+i*22} ${120+i*29} S ${840-i*13} ${70+i*34}, 1100 ${170+i*24}`} fill="none" stroke="rgba(255,255,255,.095)" strokeWidth="1" />)}
              <motion.path d="M 90 510 C 230 450, 260 150, 440 210 S 640 560, 815 355 S 920 160, 1010 230" fill="none" stroke="url(#vx-route)" strokeWidth="1.7" strokeDasharray="5 8" animate={{strokeDashoffset:[0,-130]}} transition={{duration:13,repeat:Infinity,ease:"linear"}} />
              <motion.circle cx="440" cy="210" r="5" fill="#fff" animate={{opacity:[.25,1,.25],scale:[.8,1.35,.8]}} transition={{duration:2.8,repeat:Infinity}} />
              <motion.circle cx="815" cy="355" r="4" fill="#fff" animate={{opacity:[.2,.95,.2],scale:[.75,1.3,.75]}} transition={{duration:3.3,repeat:Infinity,delay:.8}} />
              <motion.circle cx="440" cy="210" r="22" fill="none" stroke="rgba(255,255,255,.3)" animate={{r:[15,33],opacity:[.7,0]}} transition={{duration:3,repeat:Infinity}} />
            </svg>
          </div>
          <div className="vx-hero-crosshair vx-crosshair-a" />
          <div className="vx-hero-crosshair vx-crosshair-b" />
          <div className="vx-hero-orbit"><span /><span /><span /></div>
          <div className="vx-hero-data vx-data-one"><small>FIELD NOTE / 001</small><b>Positioning shift</b><span>New category language detected</span></div>
          <div className="vx-hero-data vx-data-two"><small>FIELD NOTE / 014</small><b>Product movement</b><span>Capability expansion observed</span></div>
          <div className="vx-hero-coordinate">MARKET INTELLIGENCE&nbsp;&nbsp; / &nbsp;&nbsp;GLOBAL VIEW<br/><span>COMPETITIVE LANDSCAPE&nbsp;&nbsp; · &nbsp;&nbsp;PUBLIC SIGNALS</span></div>
          <div className="vx-hero-image-index">V / 01</div>
        </div>

        <div className="vx-hero-copy">
          <motion.div className="vx-kicker" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
            <span className="vx-kicker-dot" /> INTELLIGENCE FOR THE NEXT MOVE
          </motion.div>
          <motion.h1 initial={{opacity:0,y:34}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.08}}>
            Your market.<br/>In <em>motion.</em>
          </motion.h1>
          <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}}>
            Understand the companies shaping your space. See what is changing, connect the evidence, and move before the market moves past you.
          </motion.p>
          <motion.div className="vx-hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.3}}>
            <button className="vx-primary" onClick={onLogin}>Enter VELTRIX <ArrowUpRight size={15} /></button>
            <a className="vx-secondary" href="#process">Explore the process <ArrowDown size={14} /></a>
          </motion.div>
          <div className="vx-hero-footnote"><span>COMPETITIVE LANDSCAPE</span><i /> <span>MARKET SIGNALS</span><i /> <span>GTM INTELLIGENCE</span></div>
        </div>

        <a className="vx-scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <div className="vx-hero-side-note">VELTRIX / INTELLIGENCE SYSTEMS</div>
      </section>

      <section className="vx-intro" id="intro">
        <div className="vx-section-label">THE MARKET IS ALWAYS MOVING <span>01 — 04</span></div>
        <div className="vx-intro-grid">
          <motion.h2 initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.7}}>The right signal.<br/>At the right moment.</motion.h2>
          <motion.div className="vx-intro-copy" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.65,delay:.12}}>
            <p>Markets move in public. A product page changes. A new category appears. A company shifts its pricing, positioning or hiring priorities.</p>
            <p>Those moments are easy to miss when they live in separate places. VELTRIX brings them into one considered view, helping teams understand not only what happened, but why it matters.</p>
            <a href="#platform" className="vx-inline-link">Discover the platform <ArrowUpRight size={14}/></a>
          </motion.div>
        </div>
        <div className="vx-intro-rule"><span>OBSERVE</span><i/><span>INTERPRET</span><i/><span>ACT</span></div>
      </section>

      <section className="vx-process" id="process">
        <div className="vx-process-head">
          <div>
            <div className="vx-section-label">A DISCIPLINED INTELLIGENCE LOOP <span>02 — 04</span></div>
            <h2>Built around<br/>the <em>decision.</em></h2>
          </div>
          <p>From the first observation to the next strategic move, every step is designed to keep the signal clear.</p>
        </div>
        <div className="vx-process-index"><span>00</span><span>01</span><span>02</span><span>03</span></div>
        <div className="vx-capabilities">
          {stages.map((item,index) => (
            <motion.article className="vx-capability" key={item.n} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.24}} transition={{duration:.65,delay:index*.12}}>
              <div className="vx-capability-top"><span>{item.n} / {item.verb.toUpperCase()}</span><ArrowUpRight size={18}/></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="vx-capability-rule" />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="vx-platform" id="platform">
        <div className="vx-platform-copy">
          <div className="vx-section-label">THE VELTRIX PLATFORM <span>03 — 04</span></div>
          <h2>One view.<br/>A clearer read<br/>on <em>what changes.</em></h2>
          <p>Track competitors, examine market signals, preserve research and bring the most important evidence into the same workspace.</p>
          <button className="vx-platform-link" onClick={onLogin}>Explore the workspace <ArrowRight size={15}/></button>
        </div>
        <motion.div className="vx-platform-screen" initial={{opacity:0,y:35,rotateX:5}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,amount:.2}} transition={{duration:.85}}>
          <div className="vx-screen-top"><div className="vx-screen-brand"><i/> VELTRIX <span>/ MARKET OVERVIEW</span></div><div className="vx-screen-status"><i/> SYSTEM ONLINE</div></div>
          <div className="vx-screen-body">
            <div className="vx-screen-heading"><div><small>INTELLIGENCE DESK / 001</small><b>Market overview</b></div><span>LAST SYNCHRONIZED&nbsp; 09:41:18</span></div>
            <div className="vx-screen-stats">
              <div><small>TRACKED COMPANIES</small><b>24</b><span>Across 6 sectors</span></div>
              <div><small>OBSERVED SIGNALS</small><b>186</b><span>Last 30 days</span></div>
              <div><small>CHANGES FLAGGED</small><b>12</b><span>Needs review</span></div>
            </div>
            <div className="vx-screen-chart">
              <div className="vx-chart-label"><span>MARKET ACTIVITY / 30D</span><span>OBSERVED MOVEMENT</span></div>
              <svg viewBox="0 0 760 220" preserveAspectRatio="none">
                {Array.from({length:5},(_,i)=><line key={i} x1="0" y1={24+i*42} x2="760" y2={24+i*42} stroke="rgba(255,255,255,.11)" strokeWidth="1" strokeDasharray="3 5"/>)}
                <motion.path d="M0 170 C46 163 66 145 108 151 S162 126 203 139 S258 87 302 105 S355 124 395 93 S449 102 489 72 S546 90 585 62 S651 79 690 43 S731 54 760 22" fill="none" stroke="#fff" strokeWidth="2.4" initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:2.1,ease:"easeInOut"}}/>
                <motion.path d="M0 170 C46 163 66 145 108 151 S162 126 203 139 S258 87 302 105 S355 124 395 93 S449 102 489 72 S546 90 585 62 S651 79 690 43 S731 54 760 22 L760 220 L0 220 Z" fill="url(#vx-chart-fill)" initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:1.4,delay:.6}}/>
                <defs><linearGradient id="vx-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity=".18"/><stop offset="100%" stopColor="#fff" stopOpacity="0"/></linearGradient></defs>
              </svg>
              <div className="vx-chart-axis"><span>01 NOV</span><span>08 NOV</span><span>15 NOV</span><span>22 NOV</span><span>30 NOV</span></div>
            </div>
            <div className="vx-screen-feed">
              <div><span className="vx-feed-dot"/><small>POSITIONING</small><b>New category narrative detected</b><time>12 min ago</time></div>
              <div><span className="vx-feed-dot"/><small>PRODUCT</small><b>Feature set expanded</b><time>48 min ago</time></div>
              <div><span className="vx-feed-dot"/><small>PRICING</small><b>Pricing page updated</b><time>2 hr ago</time></div>
            </div>
          </div>
          <div className="vx-screen-caption"><span>ILLUSTRATIVE WORKSPACE VIEW</span><span>VELTRIX / 001</span></div>
        </motion.div>
      </section>

      <section className="vx-thesis" id="thesis">
        <div className="vx-thesis-number">V.</div>
        <div className="vx-section-label">THE THESIS <span>04 — 04</span></div>
        <div className="vx-thesis-grid">
          <motion.h2 initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.7}}>More information<br/>is not the advantage.<br/><em>Better judgement is.</em></motion.h2>
          <motion.div className="vx-thesis-copy" initial={{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.65,delay:.14}}>
            <p>The advantage belongs to the teams that see a meaningful change, understand its context and decide what to do while there is still time to act.</p>
            <div className="vx-thesis-line" />
            <span>LESS NOISE. MORE SIGNAL. BETTER MOVES.</span>
          </motion.div>
        </div>
      </section>

      <section className="vx-ecosystem">
        <div className="vx-section-label">A CONNECTED INTELLIGENCE WORKFLOW <span>VELTRIX / SYSTEMS</span></div>
        <h2>Every signal has<br/>a place in the picture.</h2>
        <div className="vx-ecosystem-grid">
          {pillars.map((item,index)=>{const Icon=item.icon;return <motion.article key={item.n} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.6,delay:index*.1}}>
            <div className="vx-ecosystem-top"><span>{item.n}</span><Icon size={19}/></div><h3>{item.title}</h3><p>{item.copy}</p><div className="vx-ecosystem-rule"/>
          </motion.article>;})}
        </div>
      </section>

      <section className="vx-final-cta">
        <div className="vx-section-label">THE NEXT MOVE IS YOURS</div>
        <h2>See the shift.<br/><em>Make the move.</em></h2>
        <p>Bring your competitive landscape into focus with VELTRIX.</p>
        <button className="vx-primary" onClick={onLogin}>Enter the workspace <ArrowUpRight size={15}/></button>
      </section>
    </main>

    <footer className="vx-footer">
      <a className="vx-brand" href="#"><span className="vx-brand-mark"><Activity size={16}/></span><span>VELTRIX</span></a>
      <span>COMPETITIVE INTELLIGENCE SYSTEMS</span>
      <div><a href="#process">PROCESS</a><a href="#thesis">THESIS</a><span>© {new Date().getFullYear()} VELTRIX</span></div>
    </footer>
  </div>
);
