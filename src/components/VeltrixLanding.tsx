import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Radar, Scan, Network, ChartNoAxesCombined, ShieldCheck, Globe2 } from 'lucide-react';

interface VeltrixLandingProps {
  onLogin: () => void;
}

const stages = [
  { n: '00', verb: 'Observe', title: 'Find the signal', copy: 'Monitor the public moves that reveal where a market is heading: product changes, positioning, pricing and momentum.' },
  { n: '01', verb: 'Connect', title: 'Understand the movement', copy: 'Bring fragmented evidence together to see what changed, what connects and what deserves attention.' },
  { n: '02', verb: 'Decide', title: 'Move with context', copy: 'Turn verified observations into clear priorities, sharper strategy and confident go-to-market action.' }
];


const stageDetails = [
  {
    eyebrow: 'FIELD INTELLIGENCE / 00',
    title: 'Find the signal.',
    lead: 'Start with the changes that are visible in the market — before they become obvious to everyone else.',
    description: 'VELTRIX keeps a structured watch on public-facing market activity so teams can spot meaningful shifts without manually checking every competitor touchpoint.',
    points: [
      ['Product & feature changes', 'Notice when capabilities, pages or product narratives change.'],
      ['Positioning & messaging', 'Catch new category language, claims and audience shifts.'],
      ['Pricing & commercial moves', 'Track changes to plans, packaging and public offers.']
    ],
    output: 'A focused stream of observable market events — with the source and context attached.',
    tag: 'OBSERVATION / SOURCE FIRST'
  },
  {
    eyebrow: 'EVIDENCE GRAPH / 01',
    title: 'Understand the movement.',
    lead: 'A single change is a clue. Connected changes reveal the direction of travel.',
    description: 'Bring separate observations into one evidence trail. Compare what a company says with what it ships, prices and prioritizes.',
    points: [
      ['Connect related events', 'Group product, pricing and positioning changes into a coherent timeline.'],
      ['Compare the evidence', 'See what is new, what is repeated and what has materially shifted.'],
      ['Keep the source visible', 'Preserve links and observations so the reasoning can be reviewed.']
    ],
    output: 'A connected view of the movement — not a pile of disconnected alerts.',
    tag: 'CONTEXT / EVIDENCE LED'
  },
  {
    eyebrow: 'DECISION SUPPORT / 02',
    title: 'Move with context.',
    lead: 'Turn verified observations into a clear next step for your go-to-market team.',
    description: 'Prioritize what deserves attention, understand the likely implications and give your team a stronger starting point for its next move.',
    points: [
      ['Prioritize what matters', 'Separate high-impact changes from background market noise.'],
      ['Shape the response', 'Translate evidence into sharper positioning and competitive strategy.'],
      ['Align the team', 'Bring the context behind a decision into one shared workspace.']
    ],
    output: 'A more deliberate go-to-market move, grounded in evidence your team can revisit.',
    tag: 'ACTION / STRATEGIC CLARITY'
  }
];

const pillarDetails = [
  {
    eyebrow: 'LANDSCAPE INTELLIGENCE / 01',
    title: 'See the whole field.',
    lead: 'A useful signal starts with knowing what is happening around it.',
    description: 'VELTRIX brings competitor activity into one considered view, helping teams move beyond scattered tabs, disconnected updates and fragmented research.',
    points: [
      ['A living competitor view', 'Keep important companies, products and market categories in one place.'],
      ['Changes worth noticing', 'Surface product launches, website updates, pricing shifts and new messaging.'],
      ['A clearer market map', 'Understand where activity is clustering and which players are changing direction.']
    ],
    output: 'A more complete view of the competitive landscape, ready for closer inspection.',
    tag: 'LANDSCAPE / CONTINUOUS VISIBILITY'
  },
  {
    eyebrow: 'CONNECTED EVIDENCE / 02',
    title: 'Follow the thread.',
    lead: 'The meaning is rarely in one update. It emerges in the connections.',
    description: 'VELTRIX helps connect public statements, product decisions and market activity into a traceable story, so teams can understand not only what changed but how the pieces relate.',
    points: [
      ['Link related observations', 'Bring separate updates together around a company, product or strategic theme.'],
      ['Trace the timeline', 'See how positioning, product and commercial decisions evolve over time.'],
      ['Keep evidence attached', 'Retain the source context behind each observation for review and discussion.']
    ],
    output: 'An evidence trail that turns isolated updates into a story your team can follow.',
    tag: 'EVIDENCE / CONNECTED CONTEXT'
  },
  {
    eyebrow: 'STRATEGIC CLARITY / 03',
    title: 'Choose the move.',
    lead: 'Give important changes the attention they deserve — and let the noise pass.',
    description: 'VELTRIX gives teams a structured starting point for evaluating market movement, prioritizing what matters and shaping a response with the evidence in view.',
    points: [
      ['Separate signal from noise', 'Focus attention on changes with meaningful competitive implications.'],
      ['Understand the implication', 'Consider what a shift may mean for positioning, timing and go-to-market priorities.'],
      ['Move as one team', 'Share the context behind a decision so everyone starts from the same picture.']
    ],
    output: 'A deliberate next step, supported by market context rather than guesswork.',
    tag: 'DECISION / INTENTIONAL ACTION'
  }
];

const pillars = [
  { n: '01', icon: Radar, title: 'A wider field of view', copy: 'Keep your competitive landscape visible without living in a hundred open tabs.' },
  { n: '02', icon: Network, title: 'Evidence with a thread', copy: 'Follow the connection between a company’s words, product decisions and market activity.' },
  { n: '03', icon: ShieldCheck, title: 'A more deliberate move', copy: 'Separate meaningful changes from noise before they shape your next decision.' }
];

export const VeltrixLanding: React.FC<VeltrixLandingProps> = ({ onLogin }) => {
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 95, damping: 28, restDelta: 0.001 });
  const heroParallax = useTransform(scrollYProgress, [0, 0.22], [0, 118]);
  const heroScale = useTransform(scrollYProgress, [0, 0.22], [1, 1.075]);
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [activePillar, setActivePillar] = useState<number | null>(null);
  useEffect(() => {
    if (activeStage === null && activePillar === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setActiveStage(null); setActivePillar(null); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStage, activePillar]);
  return (
  <>
    <motion.div className="vx-site-progress" style={{ scaleX: progressScale }} />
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
        <motion.div className="vx-hero-image" aria-hidden="true" style={{ y: heroParallax, scale: heroScale }}>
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
        </motion.div>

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

      <div className="vx-marquee-band" aria-label="VELTRIX intelligence workflow">
        <div className="vx-marquee-track">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 34, repeat: Infinity, ease: "linear" }}>
            {[0,1].map(copy => <div className="vx-marquee-run" key={copy}>
              <span>OBSERVE THE MARKET</span><i/><span>CONNECT THE EVIDENCE</span><i/><span>FIND THE SIGNAL</span><i/><span>MOVE WITH INTENT</span><i/><span>OBSERVE THE MARKET</span><i/><span>CONNECT THE EVIDENCE</span><i/><span>FIND THE SIGNAL</span><i/><span>MOVE WITH INTENT</span><i/>
            </div>)}
          </motion.div>
        </div>
        <span className="vx-marquee-corner">VELTRIX / INTELLIGENCE SYSTEMS</span>
      </div>
      <section className="vx-process" id="process">
        <div className="vx-process-scene" aria-hidden="true">
          <div className="vx-process-globe">
            <svg viewBox="0 0 620 620" role="presentation">
              <defs>
                <radialGradient id="vx-globe-light" cx="36%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#858a8d" stopOpacity=".24"/>
                  <stop offset="58%" stopColor="#34383a" stopOpacity=".09"/>
                  <stop offset="100%" stopColor="#080a0b" stopOpacity=".02"/>
                </radialGradient>
                <clipPath id="vx-globe-clip"><circle cx="310" cy="310" r="258"/></clipPath>
              </defs>
              <circle cx="310" cy="310" r="258" fill="url(#vx-globe-light)" stroke="rgba(235,239,240,.42)" strokeWidth="1.2"/>
              <g clipPath="url(#vx-globe-clip)" fill="none" stroke="rgba(230,235,237,.22)" strokeWidth="1">
                <ellipse cx="310" cy="310" rx="104" ry="258"/>
                <ellipse cx="310" cy="310" rx="188" ry="258"/>
                <ellipse cx="310" cy="310" rx="235" ry="258"/>
                <ellipse cx="310" cy="310" rx="258" ry="84"/>
                <ellipse cx="310" cy="310" rx="258" ry="166"/>
                <path d="M52 310H568M75 224C195 263 425 263 545 224M75 396C195 357 425 357 545 396"/>
                <path d="M145 128C202 173 248 191 310 191C372 191 418 173 475 128M145 492C202 447 248 429 310 429C372 429 418 447 475 492"/>
                <path d="M144 173C182 139 215 145 227 174L248 197L239 228L211 244L203 277L175 288L149 261L126 246L116 205Z" fill="rgba(230,235,237,.08)" />
                <path d="M267 242L298 218L330 227L352 252L346 283L367 304L356 337L331 359L318 396L290 431L272 397L261 357L241 331L248 299L229 276Z" fill="rgba(230,235,237,.07)"/>
                <path d="M370 173L407 158L448 170L478 196L467 222L435 236L410 222L388 244L359 226Z" fill="rgba(230,235,237,.07)"/>
                <path d="M399 302L426 279L462 291L478 320L460 347L430 351L411 333Z" fill="rgba(230,235,237,.07)"/>
                <path d="M185 350L206 337L219 364L205 392L185 384Z" fill="rgba(230,235,237,.06)"/>
                <path d="M490 240C430 190 380 186 327 229S230 317 154 282" stroke="rgba(255,255,255,.66)" strokeDasharray="5 7" strokeWidth="1.8"/>
                <path d="M168 389C245 439 321 420 380 357S471 272 520 313" stroke="rgba(255,255,255,.47)" strokeDasharray="4 8"/>
              </g>
              <circle cx="310" cy="310" r="258" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" strokeDasharray="1 18"/>
              <motion.circle cx="490" cy="240" r="5" fill="#fff" animate={{opacity:[.25,1,.25],scale:[.8,1.5,.8]}} transition={{duration:2.7,repeat:Infinity}}/>
              <motion.circle cx="154" cy="282" r="4" fill="#fff" animate={{opacity:[.2,.95,.2],scale:[.75,1.4,.75]}} transition={{duration:3.2,repeat:Infinity,delay:.8}}/>
              <motion.circle cx="380" cy="357" r="4" fill="#fff" animate={{opacity:[.2,1,.2],scale:[.8,1.5,.8]}} transition={{duration:3.5,repeat:Infinity,delay:1.2}}/>
              <motion.path d="M490 240C430 190 380 186 327 229S230 317 154 282" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 18" initial={{pathLength:.1,opacity:.25}} animate={{pathLength:[.1,.85,.1],opacity:[.2,.75,.2]}} transition={{duration:7,repeat:Infinity,ease:"easeInOut"}}/>
            </svg>
            <div className="vx-globe-orbit vx-globe-orbit-one"><i/></div>
            <div className="vx-globe-orbit vx-globe-orbit-two"><i/></div>
          </div>
          <div className="vx-process-data vx-process-data-a"><span>GLOBAL FIELD / 01</span><b>Signal detected</b><small>Market movement observed</small></div>
          <div className="vx-process-data vx-process-data-b"><span>NETWORK / 04</span><b>Evidence connected</b><small>Three related movements</small></div>
          <div className="vx-process-coordinate"><span>VELTRIX / GLOBAL INTELLIGENCE</span><b>OBSERVE — CONNECT — DECIDE</b></div>
        </div>
        <div className="vx-process-head">
          <div>
            <div className="vx-section-label">A DISCIPLINED INTELLIGENCE LOOP <span>02 — 04</span></div>
            <motion.h2 initial={{opacity:0,y:36,filter:"blur(8px)"}} whileInView={{opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.35}} transition={{duration:.85,ease:[.22,1,.36,1]}}>Built around<br/>the <em>decision.</em></motion.h2>
          </div>
          <p>From the first observation to the next strategic move, every step is designed to keep the signal clear.</p>
        </div>
        <div className="vx-process-index"><span>00</span><span>01</span><span>02</span><span>03</span></div>
        <div className="vx-capabilities">
          {stages.map((item,index) => (
            <motion.article className="vx-capability" key={item.n} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.24}} transition={{duration:.65,delay:index*.12}}>
              <div className="vx-capability-top"><span>{item.n} / {item.verb.toUpperCase()}</span><motion.button type="button" className="vx-card-arrow" aria-label={'Open details for ' + item.verb} onClick={() => setActiveStage(index)} whileHover={{x:4,y:-4,scale:1.12}} whileTap={{scale:.92}}><ArrowUpRight size={19}/></motion.button></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="vx-capability-rule" />
            </motion.article>
          ))}
        </div>
        {typeof document !== 'undefined' && createPortal(
          <AnimatePresence>
            {activeStage !== null && (
            <motion.div className="vx-stage-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(event) => { if(event.target === event.currentTarget) setActiveStage(null); }}>
              <motion.aside className="vx-stage-drawer" role="dialog" aria-modal="true" aria-labelledby="vx-stage-title" initial={{x:'105%',opacity:.6}} animate={{x:0,opacity:1}} exit={{x:'105%',opacity:.6}} transition={{type:'spring',stiffness:270,damping:30}}>
                <div className="vx-stage-drawer-top">
                  <span>VELTRIX / PROCESS NOTE</span>
                  <button type="button" className="vx-stage-close" aria-label="Close details" onClick={() => setActiveStage(null)}>×</button>
                </div>
                <div className="vx-stage-drawer-index"><span>{stages[activeStage].n}</span><i/><span>03 / 03</span></div>
                <div className="vx-stage-drawer-content">
                  <motion.span className="vx-stage-eyebrow" key={'eyebrow-'+activeStage} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>{stageDetails[activeStage].eyebrow}</motion.span>
                  <motion.h2 id="vx-stage-title" key={'title-'+activeStage} initial={{opacity:0,y:22,filter:'blur(6px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{stageDetails[activeStage].title}</motion.h2>
                  <motion.p className="vx-stage-lead" key={'lead-'+activeStage} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.08}}>{stageDetails[activeStage].lead}</motion.p>
                  <p className="vx-stage-description">{stageDetails[activeStage].description}</p>
                  <div className="vx-stage-detail-list">
                    {stageDetails[activeStage].points.map((point,i)=><motion.div key={point[0]} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.12+i*.09,duration:.45}}>
                      <span>0{i+1}</span><div><b>{point[0]}</b><p>{point[1]}</p></div><ArrowUpRight size={16}/>
                    </motion.div>)}
                  </div>
                  <div className="vx-stage-output"><span>THE OUTPUT</span><p>{stageDetails[activeStage].output}</p></div>
                  <div className="vx-stage-drawer-bottom"><span>{stageDetails[activeStage].tag}</span><button type="button" onClick={() => {setActiveStage(null); if(activeStage===2) onLogin(); else document.getElementById(activeStage===0?'platform':'thesis')?.scrollIntoView({behavior:'smooth',block:'start'});}}>Continue <ArrowRight size={15}/></button></div>
                </div>
              </motion.aside>
            </motion.div>
          )}
          </AnimatePresence>,
          document.body
        )}
      </section>

      <section className="vx-platform" id="platform">
        <div className="vx-platform-copy">
          <div className="vx-section-label">THE VELTRIX PLATFORM <span>03 — 04</span></div>
          <motion.h2 initial={{opacity:0,y:32,filter:"blur(7px)"}} whileInView={{opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.3}} transition={{duration:.8,ease:[.22,1,.36,1]}}>One view.<br/>A clearer read<br/>on <em>what changes.</em></motion.h2>
          <motion.p initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.65,delay:.12}}>Track competitors, examine market signals, preserve research and bring the most important evidence into the same workspace.</motion.p>
          <motion.button className="vx-platform-link" onClick={onLogin} whileHover={{x:5}} whileTap={{scale:.98}}>Explore the workspace <ArrowRight size={15}/></motion.button>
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
        <div className="vx-ecosystem-scene" aria-hidden="true">
          <div className="vx-engine-halo" />
          <div className="vx-signal-engine">
            <motion.svg viewBox="0 0 760 520" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="vx-engine-metal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e7ebec" stopOpacity=".8"/>
                  <stop offset="48%" stopColor="#81898d" stopOpacity=".5"/>
                  <stop offset="100%" stopColor="#e5e9e9" stopOpacity=".16"/>
                </linearGradient>
                <linearGradient id="vx-engine-flow" x1="0" x2="1">
                  <stop offset="0%" stopColor="#bfc7ca" stopOpacity="0"/>
                  <stop offset="50%" stopColor="#f5f7f6" stopOpacity="1"/>
                  <stop offset="100%" stopColor="#bfc7ca" stopOpacity="0"/>
                </linearGradient>
                <filter id="vx-engine-glow">
                  <feGaussianBlur stdDeviation="5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <g fill="none" stroke="url(#vx-engine-metal)" strokeWidth="1.25">
                <motion.path d="M380 68L589 178L589 345L380 454L171 345L171 178Z" animate={{rotate:[0,360]}} transition={{duration:52,repeat:Infinity,ease:"linear"}} style={{transformOrigin:"380px 261px"}}/>
                <motion.path d="M380 112L535 194L535 329L380 411L225 329L225 194Z" strokeDasharray="8 7" animate={{rotate:[360,0]}} transition={{duration:38,repeat:Infinity,ease:"linear"}} style={{transformOrigin:"380px 261px"}}/>
                <motion.path d="M380 151L481 207L481 315L380 371L279 315L279 207Z" animate={{rotate:[0,-360]}} transition={{duration:31,repeat:Infinity,ease:"linear"}} style={{transformOrigin:"380px 261px"}}/>
                <path d="M380 68V112M589 178L535 194M589 345L535 329M380 454L380 411M171 345L225 329M171 178L225 194"/>
                <path d="M380 24V68M380 454V496M128 261H171M589 261H632" strokeDasharray="4 7" opacity=".6"/>
              </g>
              <g fill="none" stroke="rgba(241,244,244,.42)" strokeWidth="1">
                <path d="M85 126H210L267 184H320"/>
                <path d="M675 136H550L493 193H440"/>
                <path d="M62 394H190L260 329H304"/>
                <path d="M698 388H570L500 325H456"/>
                <path d="M380 24V140M380 382V496"/>
                <path d="M128 261H270M490 261H632" strokeDasharray="3 9"/>
              </g>
              <g fill="none" stroke="rgba(238,242,242,.68)" strokeWidth="1.5">
                <path d="M85 126H210L267 184H320" strokeDasharray="5 10" />
                <path d="M675 136H550L493 193H440" strokeDasharray="5 10" />
                <path d="M62 394H190L260 329H304" strokeDasharray="5 10" />
                <path d="M698 388H570L500 325H456" strokeDasharray="5 10" />
              </g>
              <g fill="#e9eded" filter="url(#vx-engine-glow)">
                <motion.circle cx="267" cy="184" r="4" animate={{opacity:[.25,1,.25],r:[3,5,3]}} transition={{duration:2.8,repeat:Infinity}}/>
                <motion.circle cx="493" cy="193" r="4" animate={{opacity:[.2,1,.2],r:[3,5,3]}} transition={{duration:3.2,repeat:Infinity,delay:.6}}/>
                <motion.circle cx="260" cy="329" r="4" animate={{opacity:[.2,1,.2],r:[3,5,3]}} transition={{duration:3,repeat:Infinity,delay:1.1}}/>
                <motion.circle cx="500" cy="325" r="4" animate={{opacity:[.2,1,.2],r:[3,5,3]}} transition={{duration:3.5,repeat:Infinity,delay:1.7}}/>
              </g>
              <g fill="none" stroke="url(#vx-engine-flow)" strokeWidth="2.2" strokeDasharray="2 13" strokeLinecap="round">
                <motion.path d="M85 126H210L267 184H320" animate={{strokeDashoffset:[0,-90]}} transition={{duration:5,repeat:Infinity,ease:"linear"}}/>
                <motion.path d="M675 136H550L493 193H440" animate={{strokeDashoffset:[0,90]}} transition={{duration:5.8,repeat:Infinity,ease:"linear"}}/>
                <motion.path d="M62 394H190L260 329H304" animate={{strokeDashoffset:[0,-90]}} transition={{duration:5.4,repeat:Infinity,ease:"linear"}}/>
                <motion.path d="M698 388H570L500 325H456" animate={{strokeDashoffset:[0,90]}} transition={{duration:6.2,repeat:Infinity,ease:"linear"}}/>
              </g>
              <path d="M380 207L430 234V288L380 315L330 288V234Z" fill="rgba(220,227,229,.1)" stroke="rgba(243,246,246,.76)" strokeWidth="1.3"/>
              <motion.path d="M380 226L412 243V278L380 295L348 278V243Z" fill="rgba(255,255,255,.12)" stroke="#e8eded" strokeWidth="1" animate={{opacity:[.45,.95,.45]}} transition={{duration:3.8,repeat:Infinity}}/>
              <motion.path d="M380 240L400 251V270L380 281L360 270V251Z" fill="rgba(255,255,255,.17)" stroke="#fff" strokeWidth="1.1" animate={{scale:[.94,1.05,.94]}} transition={{duration:4,repeat:Infinity}} style={{transformOrigin:"380px 260px"}}/>
              <text x="380" y="264" textAnchor="middle" fill="#fff" fontSize="8" letterSpacing="2">VX</text>
              <g fill="#9ea6a8" fontSize="9" letterSpacing="2">
                <text x="49" y="111">OBSERVE / 01</text>
                <text x="604" y="119">CONNECT / 02</text>
                <text x="35" y="419">VERIFY / 03</text>
                <text x="594" y="414">DECIDE / 04</text>
              </g>
            </motion.svg>
          </div>
          <div className="vx-engine-readout vx-engine-readout-a"><span>INTELLIGENCE CORE</span><b>Signal architecture / 04</b><i><em/></i></div>
          <div className="vx-engine-readout vx-engine-readout-b"><span>LIVE SYSTEM STATUS</span><b>Connections synchronized</b><strong>ACTIVE</strong></div>
          <div className="vx-engine-corner vx-engine-corner-a">V / SYSTEM 01</div>
          <div className="vx-engine-corner vx-engine-corner-b">SIGNAL FLOW — CONTINUOUS</div>
        </div>
        <div className="vx-section-label">A CONNECTED INTELLIGENCE WORKFLOW <span>VELTRIX / SYSTEMS</span></div>
        <motion.h2 initial={{opacity:0,y:38,filter:"blur(8px)"}} whileInView={{opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.3}} transition={{duration:.9,ease:[.22,1,.36,1]}}>Every signal has<br/>a place in the picture.</motion.h2>
        <div className="vx-ecosystem-grid">
          {pillars.map((item,index)=>{const Icon=item.icon;return <motion.article key={item.n} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.6,delay:index*.1}}>
            <div className="vx-ecosystem-top"><span>{item.n}</span><motion.button type="button" className="vx-card-arrow" aria-label={'Explore ' + item.title} onClick={() => setActivePillar(index)} whileHover={{x:4,y:-4,scale:1.12}} whileTap={{scale:.92}}><ArrowUpRight size={19}/></motion.button></div><h3>{item.title}</h3><p>{item.copy}</p><div className="vx-ecosystem-rule"/>
          </motion.article>;})}
        </div>
      </section>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {activePillar !== null && (
            <motion.div className="vx-pillar-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(event) => { if(event.target === event.currentTarget) setActivePillar(null); }}>
              <motion.aside className="vx-pillar-drawer" role="dialog" aria-modal="true" aria-labelledby="vx-pillar-title" initial={{x:'105%',opacity:.5}} animate={{x:0,opacity:1}} exit={{x:'105%',opacity:.5}} transition={{type:'spring',stiffness:245,damping:29}}>
                <div className="vx-pillar-atmosphere" aria-hidden="true">
                  <motion.div className="vx-pillar-orbit vx-pillar-orbit-a" animate={{rotate:360}} transition={{duration:34,repeat:Infinity,ease:'linear'}}/>
                  <motion.div className="vx-pillar-orbit vx-pillar-orbit-b" animate={{rotate:-360}} transition={{duration:47,repeat:Infinity,ease:'linear'}}/>
                  <motion.div className="vx-pillar-beam" animate={{y:[-110,530],opacity:[0,.8,0]}} transition={{duration:6.5,repeat:Infinity,ease:'easeInOut'}}/>
                  {Array.from({length:9},(_,i)=><motion.i key={i} style={{left:(8+i*10)+'%',top:(18+(i%4)*17)+'%'}} animate={{y:[0,-16,0],opacity:[.15,.8,.15],scale:[.7,1.2,.7]}} transition={{duration:3.2+i*.31,repeat:Infinity,delay:i*.22}}/>)}
                </div>
                <div className="vx-pillar-top"><span>VELTRIX / INTELLIGENCE SYSTEMS</span><button type="button" className="vx-stage-close" aria-label="Close details" onClick={() => setActivePillar(null)}>×</button></div>
                <div className="vx-pillar-index"><span>{pillars[activePillar].n}</span><i/><span>FIELD NOTE / 03</span><b>0{activePillar+1} — 03</b></div>
                <div className="vx-pillar-content">
                  <motion.span className="vx-stage-eyebrow" key={'pillar-eyebrow-'+activePillar} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>{pillarDetails[activePillar].eyebrow}</motion.span>
                  <motion.h2 id="vx-pillar-title" key={'pillar-title-'+activePillar} initial={{opacity:0,y:28,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.65,ease:[.22,1,.36,1]}}>{pillarDetails[activePillar].title}</motion.h2>
                  <motion.p className="vx-pillar-lead" key={'pillar-lead-'+activePillar} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.08}}>{pillarDetails[activePillar].lead}</motion.p>
                  <p className="vx-pillar-description">{pillarDetails[activePillar].description}</p>
                  <div className="vx-pillar-detail-list">
                    {pillarDetails[activePillar].points.map((point,i)=><motion.div key={point[0]} initial={{opacity:0,x:22}} animate={{opacity:1,x:0}} transition={{delay:.16+i*.11,duration:.48}}>
                      <span>0{i+1}</span><div><b>{point[0]}</b><p>{point[1]}</p></div><ArrowUpRight size={16}/>
                    </motion.div>)}
                  </div>
                  <div className="vx-pillar-output"><span>WHAT THIS MAKES POSSIBLE</span><p>{pillarDetails[activePillar].output}</p></div>
                  <div className="vx-pillar-bottom"><span>{pillarDetails[activePillar].tag}</span><button type="button" onClick={() => {const next=(activePillar+1)%pillars.length;setActivePillar(next);}}>Next perspective <ArrowRight size={15}/></button></div>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
      <section className="vx-final-cta">
        <div className="vx-section-label">THE NEXT MOVE IS YOURS</div>
        <motion.h2 initial={{opacity:0,y:34,filter:"blur(9px)",scale:.96}} whileInView={{opacity:1,y:0,filter:"blur(0px)",scale:1}} viewport={{once:true,amount:.3}} transition={{duration:1,ease:[.22,1,.36,1]}}>See the shift.<br/><em>Make the move.</em></motion.h2>
        <motion.p initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.65,delay:.16}}>Bring your competitive landscape into focus with VELTRIX.</motion.p>
        <motion.button className="vx-primary" onClick={onLogin} whileHover={{y:-4,scale:1.025}} whileTap={{scale:.975}}>Enter the workspace <ArrowUpRight size={15}/></motion.button>
      </section>
    </main>

    <motion.footer className="vx-footer" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.5}} transition={{duration:.7}}>
      <a className="vx-brand" href="#"><span className="vx-brand-mark"><Activity size={16}/></span><span>VELTRIX</span></a>
      <span>COMPETITIVE INTELLIGENCE SYSTEMS</span>
      <div><a href="#process">PROCESS</a><a href="#thesis">THESIS</a><span>© {new Date().getFullYear()} VELTRIX</span></div>
    </motion.footer>
  </div>
  </>
  );
};
