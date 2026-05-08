const topics = [
  { key: "html", label: "HTML5", icon: "⟨/⟩", accent: "var(--accent-html)" },
  { key: "css", label: "CSS3", icon: "✦", accent: "var(--accent-css)" },
  { key: "js", label: "JavaScript", icon: "JS", accent: "var(--accent-js)" },
  { key: "php", label: "PHP", icon: "php", accent: "var(--accent-php)" },
  { key: "react", label: "React", icon: "⚛", accent: "var(--accent-react)" },
];

export default function Sidebar({ activeTopic, setActiveTopic, topicMap }) {
  return (
    <aside style={{
      width: "var(--sidebar-w)",
      minHeight: "100vh",
      background: "var(--surface)",
      borderRight: "1px solid var(--border)",
      position: "fixed",
      left: 0, top: 0, bottom: 0,
      display: "flex",
      flexDirection: "column",
      zIndex: 100,
    }}>
      {/* Header */}
      <div style={{
        padding: "28px 20px 20px",
        borderBottom: "1px solid var(--border)"
      }}>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          color: "var(--text-muted)",
          letterSpacing: 3,
          textTransform: "uppercase",
          marginBottom: 6
        }}>Full Stack Web Dev Lab</p>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          color: "var(--text-dim)"
        }}>PCS-693</p>
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 12px", flex: 1 }}>
        <p style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          color: "var(--text-muted)",
          letterSpacing: 2,
          textTransform: "uppercase",
          padding: "0 8px",
          marginBottom: 8
        }}>Topics</p>

        {topics.map((t) => {
          const isActive = activeTopic === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTopic(t.key)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                background: isActive ? "var(--surface2)" : "transparent",
                cursor: "pointer",
                marginBottom: 2,
                transition: "all 0.15s",
                borderLeft: isActive ? `3px solid ${t.accent}` : "3px solid transparent",
              }}
            >
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                color: isActive ? t.accent : "var(--text-muted)",
                width: 28,
                textAlign: "center",
                transition: "color 0.15s"
              }}>{t.icon}</span>
              <span style={{
                fontSize: 14,
                fontWeight: isActive ? 700 : 400,
                color: isActive ? "var(--text)" : "var(--text-dim)",
                transition: "all 0.15s"
              }}>{t.label}</span>
              <span style={{
                marginLeft: "auto",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: isActive ? t.accent : "var(--text-muted)",
              }}>
                {topicMap[t.key].questions.length}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
     <div
  style={{
    padding: "16px 20px",
    borderTop: "1px solid var(--border)"
  }}
>
  <p
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 10,
      color: "var(--text-muted)",
      lineHeight: 1.6
    }}
  >
    Akshay Khugshal
    <br />
    Roll No. 16
    <br />
    Sec DS1
    <br />
    B.Tech CSE Sem VI
  </p>
</div>
    </aside>
  );
}