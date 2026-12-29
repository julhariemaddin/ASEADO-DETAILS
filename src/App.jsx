import { useState } from "react";
import { WindowsGlyph, LinuxGlyph, AndroidGlyph } from "./PlatformIcons";
import { ShieldIcon, BoltIcon, SlidersIcon, RefreshIcon, LockIcon, GaugeIcon } from "./IconSet";
import "./App.css";

const CREATOR = {
  name: "Julharie M. Maddin",
  title: "Lead Architect & Software Engineer",
  portfolio: "https://julhariemaddin.is-a.dev/",
  statement: "ASEADO was engineered from the ground up to bring uncompromising speed, total offline data privacy, and cryptographic security to campus and institutional attendance operations.",
};

const PLATFORMS = [
  {
    id: "desktop",
    name: "ASEADO Desktop",
    tech: "Spring Boot 4.1 & Tauri (React)",
    Icon: WindowsGlyph,
    badge: "DESKTOP CONSOLE",
    summary: "Central administrative dashboard managing multi-tenant isolated SQLite databases, RS256 JWT licensing, dynamic sanction formulas, and Apache POI Excel report generation.",
    highlights: ["Per-profile JDBC database isolation", "RS256 RSA JWT verification", "Apache POI .xlsx report export", "Two-phase roster CSV/Excel importer"]
  },
  {
    id: "android",
    name: "ASEADO Android",
    tech: "Native Kotlin & Jetpack Compose",
    Icon: AndroidGlyph,
    badge: "MOBILE SCANNER",
    summary: "Native Android application built with CameraX and ML Kit. Features debounced QR scanning, 3D Canvas ID Studio, and live Student Standing evaluation.",
    highlights: ["CameraX + ML Kit barcode analyzer", "Debounced scan cooldown protection", "ZXing 3D Canvas digital ID generator", "Student Standing & Sanction breakdown"]
  },
  {
    id: "web",
    name: "ASEADO Web Extend",
    tech: "React & STOMP WebSockets",
    Icon: LinuxGlyph,
    badge: "WEB EXTEND",
    summary: "Lightweight web scanning and monitoring interface communicating with the desktop host over local Wi-Fi via jmDNS or Cloud Relay.",
    highlights: ["Real-time STOMP scan stream", "Zero-install web scanner compatibility", "jmDNS LAN auto-discovery pairing", "Live attendance monitor board"]
  }
];

const ARCHITECTURE_NODES = [
  {
    id: "db-isolation",
    title: "Dual-Layer Database Isolation",
    type: "STORAGE ARCHITECTURE",
    desc: "System metadata is managed via a global JPA registry (registry.db), while student roster and event attendance records live inside isolated, runtime-loaded SQLite databases (data.db) via direct JDBC connections. Guarantees zero cross-profile data leakage.",
  },
  {
    id: "crypto-auth",
    title: "Asymmetric RS256 Cryptography",
    type: "SECURITY ENGINE",
    desc: "Uses asymmetric RSA-256 JWT signature verification (licence_public.pem). Enables complete offline verification without phone-home requirements, keeping the private signing key completely protected.",
  },
  {
    id: "websocket-sync",
    title: "Real-Time STOMP & LAN Discovery",
    type: "NETWORKING ENGINE",
    desc: "Integrated jmDNS network discovery allows mobile devices on local Wi-Fi to pair automatically. Real-time scan updates travel over STOMP WebSockets with dynamic self-signed SSL certificate bootstrapping.",
  },
  {
    id: "formula-parser",
    title: "Safe Expression Formula Parser",
    type: "SANCTION ENGINE",
    desc: "Evaluates custom attendance fine and sanction formulas dynamically using a custom AST-like mathematical expression parser. Supports variables like count and rate%, exponents, and operators without dangerous eval() calls.",
  }
];

const FAQ = [
  {
    q: "What is ASEADO?",
    a: "ASEADO is a multi-platform institutional attendance, clearance, and sanction management platform engineered for educational institutions, campuses, student councils, and event coordinators.",
  },
  {
    q: "Who designed and developed ASEADO?",
    a: "ASEADO was architected and built by Julharie M. Maddin. You can view his engineering portfolio at https://julhariemaddin.is-a.dev/",
  },
  {
    q: "How does ASEADO ensure complete data privacy offline?",
    a: "ASEADO operates entirely offline or over local Wi-Fi using a dual-layer SQLite architecture. Each institution/profile's records live in an isolated SQLite database file loaded only when selected.",
  },
  {
    q: "Are the source code repositories open or private?",
    a: "The ASEADO source code repositories are proprietary and private. This showcase page presents the conceptual system architecture and capabilities without exposing private source code.",
  },
  {
    q: "How do mobile scanners pair with the desktop host?",
    a: "Mobile devices running ASEADO Android or Web Extend auto-discover the desktop host on local Wi-Fi using jmDNS and pair via secure WebSocket connections over encrypted local WSS/HTTPS.",
  },
];

function App() {
  const [selectedNode, setSelectedNode] = useState("db-isolation");

  const activeNode = ARCHITECTURE_NODES.find((n) => n.id === selectedNode) || ARCHITECTURE_NODES[0];

  return (
    <div className="page-shell">
      {/* Header Bar */}
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="brand">
            <img src="/logo.png" alt="Aseado" className="brand-mark" />
            <span className="brand-name">Aseado</span>
          </div>

          <nav className="header-nav">
            <a href="#overview">Overview</a>
            <a href="#platforms">Platforms</a>
            <a href="#architecture">Architecture</a>
            <a href="#creator">Creator</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a
            href={CREATOR.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-header-portfolio"
          >
            Julharie's Portfolio ↗
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero" id="overview">
          <div className="wrap">
            <div className="hero-content">
              <h1 className="hero-headline">
                Attendance &amp; Clearance,
                <br />
                <span className="text-gradient">Reimagined for Institutions.</span>
              </h1>
              <p className="hero-subline">
                A multi-platform attendance engine powered by offline database isolation, RS256 cryptographic licensing, and native mobile scanning.
              </p>

              <div className="hero-cta-group">
                <a href="#architecture" className="btn-primary">
                  Explore Architecture
                </a>
                <a
                  href={CREATOR.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Julharie's Portfolio ↗
                </a>
              </div>
            </div>

            {/* Realistic App Window Mockup */}
            <div className="app-window-frame">
              <div className="window-titlebar">
                <div className="window-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="window-title">ASEADO Admin Console &mdash; Profile: CS-Dept-2026</div>
                <div className="window-badge">STOMP LIVE</div>
              </div>

              <div className="window-body">
                {/* Stats Bar */}
                <div className="mock-stats-bar">
                  <div className="mock-stat">
                    <span className="mock-stat-label">REGISTERED</span>
                    <span className="mock-stat-value">1,420</span>
                  </div>
                  <div className="mock-stat">
                    <span className="mock-stat-label">PRESENT</span>
                    <span className="mock-stat-value text-green">1,398 (98.4%)</span>
                  </div>
                  <div className="mock-stat">
                    <span className="mock-stat-label">ABSENT</span>
                    <span className="mock-stat-value text-red">22</span>
                  </div>
                  <div className="mock-stat">
                    <span className="mock-stat-label">SYNC</span>
                    <span className="mock-stat-value text-cyan">WSS 100%</span>
                  </div>
                </div>

                {/* Ticker Stream */}
                <div className="mock-feed">
                  <div className="mock-feed-title">REAL-TIME ATTENDANCE FEED</div>
                  <div className="mock-feed-list">
                    <div className="feed-row">
                      <span className="feed-time">15:42:30</span>
                      <span className="feed-id">2023-01429</span>
                      <span className="feed-name">MADDIN, JULHARIE M.</span>
                      <span className="feed-pill pill-green">LOGGED IN</span>
                    </div>
                    <div className="feed-row">
                      <span className="feed-time">15:42:18</span>
                      <span className="feed-id">2023-08812</span>
                      <span className="feed-name">SANTOS, MARIA C.</span>
                      <span className="feed-pill pill-green">LOGGED IN</span>
                    </div>
                    <div className="feed-row">
                      <span className="feed-time">15:41:50</span>
                      <span className="feed-id">2023-00109</span>
                      <span className="feed-name">CRUZ, JUAN A.</span>
                      <span className="feed-pill pill-amber">LATE LOGIN</span>
                    </div>
                  </div>
                </div>

                {/* Sanction Trigger Banner */}
                <div className="mock-sanction-box">
                  <div className="sanction-box-label">DYNAMIC SANCTION FORMULA EVALUATOR</div>
                  <div className="sanction-box-code">
                    Notice: 2 Absences &rarr; Community Service: <span className="highlight-code">&#123;[count * 2]&#125;</span> = 4 hrs.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Ecosystem */}
        <section className="section-padding" id="platforms">
          <div className="wrap">
            <div className="section-header">
              <h2>Ecosystem Platforms</h2>
              <p>Three specialized applications working as a unified offline network.</p>
            </div>

            <div className="platform-cards-grid">
              {PLATFORMS.map((p) => (
                <div key={p.id} className="platform-window">
                  <div className="platform-window-head">
                    <p.Icon className="platform-window-icon" />
                    <div>
                      <h3>{p.name}</h3>
                      <span className="platform-window-tech">{p.tech}</span>
                    </div>
                  </div>

                  <p className="platform-window-desc">{p.summary}</p>

                  <div className="platform-highlights-tags">
                    {p.highlights.map((h, i) => (
                      <span key={i} className="highlight-tag">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Architecture Map */}
        <section className="section-padding section-alt" id="architecture">
          <div className="wrap">
            <div className="section-header">
              <h2>System Architecture Topology</h2>
              <p>Conceptual blueprint of ASEADO's offline multi-tenant isolation and security engine.</p>
            </div>

            {/* Architecture Node Map Canvas */}
            <div className="arch-canvas">
              <div className="arch-nav-nodes">
                {ARCHITECTURE_NODES.map((node) => (
                  <button
                    key={node.id}
                    className={`node-button ${selectedNode === node.id ? "active" : ""}`}
                    onClick={() => setSelectedNode(node.id)}
                  >
                    <span className="node-type">{node.type}</span>
                    <span className="node-title">{node.title}</span>
                  </button>
                ))}
              </div>

              <div className="arch-node-detail">
                <div className="node-detail-badge">{activeNode.type}</div>
                <h3>{activeNode.title}</h3>
                <p>{activeNode.desc}</p>

                <div className="node-confidential-notice">
                  <LockIcon className="lock-icon" />
                  <span>
                    Proprietary Architecture &bull; Source code is private and protected under copyright.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creator Signature Spotlight */}
        <section className="section-padding" id="creator">
          <div className="wrap">
            <div className="creator-card">
              <div className="creator-eyebrow">CREATOR &amp; LEAD ENGINEER</div>
              <h2 className="creator-name">{CREATOR.name}</h2>
              <p className="creator-title">{CREATOR.title}</p>
              <blockquote className="creator-quote">
                &ldquo;{CREATOR.statement}&rdquo;
              </blockquote>

              <div className="creator-actions">
                <a
                  href={CREATOR.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-creator"
                >
                  Visit Julharie's Portfolio ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding section-alt" id="faq">
          <div className="wrap">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
            </div>

            <div className="faq-container">
              {FAQ.map(({ q, a }) => (
                <details key={q} className="faq-box">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="wrap footer-content">
          <div className="footer-left">
            <span className="footer-brand">Aseado</span>
            <span className="footer-credits">
              Architected &amp; Engineered by{" "}
              <a href={CREATOR.portfolio} target="_blank" rel="noopener noreferrer" className="creator-link">
                {CREATOR.name}
              </a>
            </span>
          </div>

          <div className="footer-right">
            <a href={CREATOR.portfolio} target="_blank" rel="noopener noreferrer">
              Julharie's Portfolio ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
