import { useState } from "react";
import './App.css';

const skills = [
  { label: "React.js", highlight: true },
  { label: "Node.js", highlight: true },
  { label: "Python", highlight: true },
  { label: "TypeScript", highlight: false },
  { label: "PostgreSQL", highlight: false },
  { label: "Docker", highlight: false },
  { label: "Figma", highlight: false },
  { label: "REST API", highlight: false },
  { label: "Git", highlight: false },
  { label: "Linux", highlight: false },
];

const projects = [
  { icon: "📱", title: "Kantin Apps", desc: "Aplikasi pemesanan makanan untuk kantin kampus berbasis React Native.", tag: "React Native" },
  { icon: "📊", title: "DashData", desc: "Dashboard visualisasi data real-time untuk monitoring IoT sensor.", tag: "Vue + Node.js" },
  { icon: "🤖", title: "AgroBot", desc: "Chatbot pertanian berbasis NLP untuk petani lokal di daerah terpencil.", tag: "Python + FastAPI" },
];

const stats = [
  { num: "3+", label: "Tahun Exp" },
  { num: "24", label: "Proyek Selesai" },
  { num: "8", label: "Klien Puas" },
  { num: "∞", label: "Kopi Habis" },
];

function App() {
  const [activeNav, setActiveNav] = useState(null);

  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo">raka.dev</span>
        <div className="nav-links">
          {["Proyek", "Keahlian", "Kontak"].map((item) => (
            <span
              key={item}
              onClick={() => setActiveNav(item)}
              className={`nav-link ${activeNav === item ? "active" : ""}`}
            >
              {item}
            </span>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <span className="hero-dot" />
          Tersedia untuk proyek baru
        </div>
        <h1 className="hero-title">
          Raka<br />Pra<span>tama</span>
        </h1>
        <p className="hero-tagline">
          Software developer yang senang membangun produk digital — dari antarmuka yang terasa intuitif sampai sistem yang bekerja senyap di balik layar.
        </p>
        <div className="hero-cta">
          <button className="btn-primary">Lihat Proyek →</button>
          <button className="btn-secondary">Unduh CV</button>
        </div>
      </div>

      {/* Stats */}
      <div className="section">
        <p className="section-label">Ringkasan</p>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="section">
        <p className="section-label">Proyek Pilihan</p>
        <div className="project-grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <div className="project-icon">{p.icon}</div>
              <div className="project-title">{p.title}</div>
              <div className="project-desc">{p.desc}</div>
              <span className="project-tag">{p.tag}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="section">
        <p className="section-label">Keahlian</p>
        <div className="skills-wrap">
          {skills.map((s) => (
            <span key={s.label} className={`skill-pill ${s.highlight ? "highlight" : "normal"}`}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="section">
        <p className="section-label">Hubungi Saya</p>
        <div className="contact-row">
          {[
            { icon: "✉️", label: "email@raka.dev" },
            { icon: "🐙", label: "github.com/raka" },
            { icon: "💼", label: "LinkedIn" },
            { icon: "📄", label: "Unduh CV" },
          ].map((c) => (
            <div key={c.label} className="contact-link">
              {c.icon} {c.label}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <span>© 2026 Raka Pratama</span>
        <span>Dibuat dengan React.js</span>
      </div>

    </div>
  );
}

export default App;