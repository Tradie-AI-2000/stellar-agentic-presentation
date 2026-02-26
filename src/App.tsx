import { motion } from 'framer-motion';
import {
  ChevronDown,
  Waves,
  TrendingDown,
  Cpu,
  Rocket,
  Server,
  Search,
  HardHat,
  AlertTriangle
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "", style }: { children: React.ReactNode, delay?: number, className?: string, style?: React.CSSProperties }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, amount: 0.3 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <div className="presentation-container">

      {/* Slide 1: Hero */}
      <section className="slide">
        <div className="pulse-circle" style={{ width: '600px', height: '600px', top: '20%', left: '50%', transform: 'translate(-50%, -20%)' }}></div>
        <div className="content-wrapper" style={{ textAlign: 'center' }}>
          <FadeIn>
            <h1 className="title">Stellar Recruitment</h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h2 className="subtitle">The Path to an Agentic Future</h2>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
              <div>
                <span className="highlight">TO:</span> Kym Tupai, Robbie McIllraith
              </div>
              <div>
                <span className="highlight">FROM:</span> Joe Ward
              </div>
              <div>
                <span className="highlight">DATE:</span> 25th February 2026
              </div>
            </div>
          </FadeIn>
        </div>
        <div className="nav-hint">
          <span>Scroll to begin</span>
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Slide 2: The Threat */}
      <section className="slide">
        <div className="content-wrapper">
          <FadeIn>
            <h2 className="heading">The Water is Already at Our Chest</h2>
            <p className="paragraph" style={{ margin: '0 auto', textAlign: 'center' }}>
              Many companies are standing on the beach watching the tide go out, unaware of the AI tsunami. We are witnessing the birth of <span className="highlight">Autonomous Agents</span> that perform actual labor.
            </p>
          </FadeIn>

          <div className="card-grid">
            <FadeIn delay={0.2} className="glass-card">
              <h3 className="card-title"><Waves /> The Tsunami</h3>
              <p>We've entered a recursive loop of models training models. What took months now happens in weeks. AGI is at the doorstep.</p>
            </FadeIn>
            <FadeIn delay={0.4} className="glass-card">
              <h3 className="card-title"><TrendingDown /> Operational Obsolescence</h3>
              <p>Competitors using compute-based overhead can operate at 5% margins. Our legacy 15–20% margins paying for human admin layers will make us obsolete overnight.</p>
            </FadeIn>
            <FadeIn delay={0.6} className="glass-card">
              <h3 className="card-title"><Cpu /> Market Collapse</h3>
              <p>Traditional mid-level knowledge work is facing fundamental displacement. The only "safe" zones are roles requiring vital human-to-human contact and physical manual labor.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Slide 3: The Opportunity */}
      <section className="slide">
        <div className="content-wrapper">
          <FadeIn>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Rocket size={64} className="highlight" style={{ marginBottom: '1rem' }} />
              <h2 className="heading">The Opportunity to Pivot is Now</h2>
              <p className="paragraph" style={{ textAlign: 'center' }}>
                By initiating the <strong>Stellar Intelligence Platform</strong>, we evolve into the undisputed leader in AI-driven recruitment. We are no longer just selling "bodies"; we are sourcing the new workforce paradigm.
              </p>
            </div>
          </FadeIn>

          <div className="card-grid">
            <FadeIn delay={0.2} className="glass-card" style={{ padding: '1.5rem', minWidth: '200px' }}>
              <h3 className="highlight" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Admin Decimation</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Aggressively reduce manual workload bogging down staff.</p>
            </FadeIn>
            <FadeIn delay={0.3} className="glass-card" style={{ padding: '1.5rem', minWidth: '200px' }}>
              <h3 className="highlight" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Elevated Satisfaction</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Streamlined processes mean higher retention and client happiness.</p>
            </FadeIn>
            <FadeIn delay={0.4} className="glass-card" style={{ padding: '1.5rem', minWidth: '200px' }}>
              <h3 className="highlight" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Orchestration</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Upskill staff from "admin drones" to high-value AI Orchestrators.</p>
            </FadeIn>
            <FadeIn delay={0.5} className="glass-card" style={{ padding: '1.5rem', minWidth: '200px' }}>
              <h3 className="highlight" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Bottom-Line Growth</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Drive massive profitability through AI-assisted data insights.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Slide 4: Dual Pathway */}
      <section className="slide">
        <div className="content-wrapper">
          <FadeIn>
            <h2 className="heading">Strategic Pathways</h2>
            <p className="paragraph" style={{ margin: '0 auto', textAlign: 'center', marginBottom: '3rem' }}>
              Two distinct but complementary pathways to ensure Stellar remains the market leader.
            </p>
          </FadeIn>

          <div className="pathways-container">
            <FadeIn delay={0.2} className="glass-card" style={{ maxWidth: '100%' }}>
              <h3 className="card-title" style={{ color: '#00a4ef' }}>Pathway A: Microsoft Ecosystem</h3>
              <p className="paragraph" style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>The "Quick Win" Pathway</p>

              <div className="icon-list-item">
                <Server className="icon-list-icon" style={{ color: '#00a4ef' }} size={20} />
                <p><strong>Seamless Integration:</strong> Utilize our existing M365 infrastructure to avoid friction.</p>
              </div>
              <div className="icon-list-item">
                <Cpu className="icon-list-icon" style={{ color: '#00a4ef' }} size={20} />
                <p><strong>Copilot & Power Automate:</strong> Custom internal agents relieving immediate admin bottlenecks.</p>
              </div>
              <div className="icon-list-item">
                <HardHat className="icon-list-icon" style={{ color: '#00a4ef' }} size={20} />
                <p><strong>Universal Agents:</strong> e.g., Visa/Immigration tracking bot, World-Class Internal Housing/Travel Agent.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.4} className="glass-card" style={{ maxWidth: '100%' }}>
              <h3 className="card-title">Pathway B: Stellar Intelligence</h3>
              <p className="paragraph" style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>The Bespoke Future (MVP ready)</p>

              <div className="icon-list-item">
                <Server className="icon-list-icon" size={20} />
                <p><strong>The "Hybrid" Bridge:</strong> Proprietary Intelligence Layer "piping" data directly natively from SharePoint/Outlook.</p>
              </div>
              <div className="icon-list-item">
                <Search className="icon-list-icon" size={20} />
                <p><strong>Single Source of Truth:</strong> Unified, real-time data architecture eliminating data silos and sync delays.</p>
              </div>
              <div className="icon-list-item">
                <AlertTriangle className="icon-list-icon" size={20} />
                <p><strong>Total Workspace Control:</strong> NO MORE SILOS, NO MORE SCREEN HOPPING. A predictive environment anticipating needs.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Slide 5: Case Study */}
      <section className="slide">
        <div className="content-wrapper">
          <FadeIn>
            <h2 className="heading">Case Study: Labour Hire (Build Trades)</h2>
          </FadeIn>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
            <FadeIn delay={0.2} className="glass-card" style={{ width: '100%', maxWidth: '800px', background: 'rgba(255, 50, 50, 0.05)', borderColor: 'rgba(255, 50, 50, 0.2)' }}>
              <h3 style={{ color: '#ff4b4b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Legacy State (Manual)
              </h3>
              <p>Consultants drowning in admin: constant back-and-forth comms, H&S compliance, and 40-minute "data hunts" to find a single piece of information.</p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <ChevronDown size={32} className="highlight" />
            </FadeIn>

            <FadeIn delay={0.6} className="glass-card" style={{ width: '100%', maxWidth: '800px', background: 'rgba(102, 252, 241, 0.1)' }}>
              <h3 style={{ color: 'var(--accent-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Copilot State (Agent-Driven)
              </h3>
              <p>A single source of truth across all staff. The "Agent Swarm" handles the chaotic logistics of deployment and compliance.</p>
              <div className="quote-block" style={{ margin: '1rem 0 0 0', padding: '1rem' }}>
                The consultant stops being a logistics clerk and becomes a <strong>Workforce Partner</strong>.
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Slide 6: Execution */}
      <section className="slide">
        <div className="content-wrapper">
          <FadeIn>
            <h2 className="heading">Required Resources to Execute</h2>
          </FadeIn>

          <div className="card-grid">
            <FadeIn delay={0.2} className="glass-card">
              <h3 className="card-title">Discovery Engine</h3>
              <p>Launch internal discovery with lead users (Kym, Robbie, Blair, Courtney). We'll map exact workflows via our web app and human workshops.</p>
            </FadeIn>

            <FadeIn delay={0.4} className="glass-card">
              <h3 className="card-title">Development Team</h3>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '0.5rem' }}><strong>Joe Ward:</strong> R&D / Platform Architecture (20 hrs/week outside core hours)</li>
                <li style={{ marginBottom: '0.5rem' }}><strong>Ben DuChateau:</strong> Specialist Contractor & MS Ecosystem Expert.</li>
              </ul>
            </FadeIn>

            <FadeIn delay={0.6} className="glass-card">
              <h3 className="card-title">Core Toolkit</h3>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Microsoft Copilot Studio</li>
                <li style={{ marginBottom: '0.5rem' }}>Google Ultra, Claude Code, Codex environments</li>
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Slide 7: Call to Action */}
      <section className="slide">
        <div className="pulse-circle" style={{ width: '800px', height: '800px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.15 }}></div>
        <div className="content-wrapper" style={{ textAlign: 'center' }}>
          <FadeIn>
            <AlertTriangle size={80} className="highlight" style={{ marginBottom: '2rem', animation: 'bounce 2s infinite' }} />
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="quote-block" style={{ borderLeft: 'none', borderTop: '4px solid var(--accent-primary)', borderBottom: '4px solid var(--accent-primary)', padding: '3rem', margin: '0 auto', maxWidth: '800px', borderRadius: 0, textAlign: 'center', fontSize: '2rem', lineHeight: 1.4, color: '#fff' }}>
              "The AI Tsunami is here. Now. We either ride the wave into the future, or we get crushed on the reef….."
            </div>
          </FadeIn>

          <FadeIn delay={0.6}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <button className="button-primary">
                Deploy the Hybrid Agent
              </button>
            </a>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}

export default App;
