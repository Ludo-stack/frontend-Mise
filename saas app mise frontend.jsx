import { useState } from "react";

// ─── Color Palette (from screenshot) ───
const COLORS = {
  purple: "#6B3FA0",
  purpleDark: "#4A2D6E",
  purpleLight: "#8B6BBF",
  orange: "#F27D42",
  orangeLight: "#FF9A5C",
  cream: "#FFF7F0",
  creamDark: "#FFE8D6",
  pink: "#FFD6E0",
  pinkAccent: "#FF6B9D",
  white: "#FFFFFF",
  textDark: "#2D1B4E",
  textMuted: "#8A7A9B",
  cardBg: "#FFFAF5",
  sidebarBg: "#FAF0FF",
  border: "#EDE4F5",
  // Extended palette (previously hardcoded)
  success: "#22C55E",
  successBg: "#F0FDF4",
  error: "#EF4444",
  errorBg: "#FEF2F2",
  warning: "#F59E0B",
  warningBg: "#FFF7ED",
  blue: "#3B82F6",
  darkCanvas: "#1a1a2e",
  darkCanvasAlt: "#16213e",
  // Platform colors
  instagram: "#E4405F",
  facebook: "#1877F2",
  tiktok: "#000000",
};

// ─── Design Tokens ───
const RADIUS = { sm: 8, md: 12, lg: 16, xl: 20, pill: 24, full: "50%" };
const SHADOW = {
  sm: "0 2px 8px rgba(107,63,160,0.06)",
  md: "0 4px 16px rgba(107,63,160,0.08)",
  lg: "0 8px 30px rgba(107,63,160,0.12)",
  glow: (color) => `0 4px 15px ${color}40`,
};

// ─── Icons (SVG inline) ───
const Icons = {
  Search: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  Inspiration: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Video: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Effects: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Text: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M4 7V4h16v3M9 20h6M12 4v16" />
    </svg>
  ),
  Sticker: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Library: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Dashboard: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  ),
  Calendar: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  Publish: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  ),
  Analytics: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Settings: () => (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Bell: () => (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Menu: () => (
    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  ChevronDown: () => (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M19 9l-7 7-7-7" />
    </svg>
  ),
  Plus: () => (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M12 4v16m8-8H4" />
    </svg>
  ),
};

// ─── Global Style Options (shared across Calendar, Publish, Onboarding, Settings) ───
const STYLE_OPTIONS = [
  { id: "professional", label: "Professionale", desc: "Tono curato e formale", emoji: "👔", color: "#3B82F6" },
  { id: "casual", label: "Informale", desc: "Amichevole e rilassato", emoji: "😊", color: "#22C55E" },
  { id: "fun", label: "Divertente", desc: "Scherzoso e creativo", emoji: "🎉", color: "#F59E0B" },
  { id: "elegant", label: "Elegante", desc: "Lusso e raffinatezza", emoji: "✨", color: "#6B3FA0" },
  { id: "young", label: "Giovanile", desc: "Trendy e social", emoji: "🔥", color: "#FF6B9D" },
  { id: "traditional", label: "Tradizionale", desc: "Autentico e genuino", emoji: "🏡", color: "#92400E" },
];

// ─── AI Loading Overlay Component ───
function AIGeneratingOverlay({ isVisible, message, progress }) {
  if (!isVisible) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(45,27,78,0.65)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 500,
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{
        width: 400, background: COLORS.white, borderRadius: 24, padding: 40,
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)", textAlign: "center",
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20, margin: "0 auto 20px",
          background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 32, boxShadow: `0 8px 30px ${COLORS.purple}40`,
        }}>🤖</div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: COLORS.textDark, margin: "0 0 8px" }}>
          L'AI sta lavorando...
        </h3>
        <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 24px", lineHeight: 1.5 }}>
          {message || "Generazione del contenuto in corso"}
        </p>
        <div style={{ height: 8, borderRadius: 4, background: COLORS.border, overflow: "hidden", marginBottom: 12 }}>
          <div style={{
            width: `${progress || 60}%`, height: "100%", borderRadius: 4,
            background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            transition: "width 0.5s ease",
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>{progress || 60}% completato</span>
          <span style={{ fontSize: 11, color: COLORS.purple, fontWeight: 600 }}>~15 sec rimanenti</span>
        </div>
        <div style={{
          marginTop: 20, padding: 16, borderRadius: 14,
          background: COLORS.cardBg, border: `1px solid ${COLORS.border}`, textAlign: "left",
        }}>
          {[
            { label: "Analisi immagine prodotto", done: true },
            { label: "Generazione visual creativo", done: true },
            { label: "Applicazione effetti e stile", done: progress > 50 },
            { label: "Creazione descrizione AI", done: progress > 75 },
            { label: "Ottimizzazione per piattaforma", done: false },
          ].map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "6px 0",
              opacity: s.done ? 1 : 0.4,
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                background: s.done ? "#22C55E" : COLORS.border,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 10, fontWeight: 700,
              }}>{s.done ? "✓" : ""}</div>
              <span style={{ fontSize: 12, fontWeight: 500, color: s.done ? COLORS.textDark : COLORS.textMuted }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar Navigation Items ───
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "Dashboard" },
  { id: "inspiration", label: "Ispirazione", icon: "Inspiration" },
  { id: "create", label: "Crea Video", icon: "Video" },
  { id: "effects", label: "Effetti", icon: "Effects" },
  { id: "calendar", label: "Calendario", icon: "Calendar" },
  { id: "publish", label: "Pubblica", icon: "Publish" },
  { id: "queue", label: "Coda Post", icon: "Menu" },
  { id: "library", label: "Libreria", icon: "Library" },
  { id: "analytics", label: "Analytics", icon: "Analytics" },
  { id: "settings", label: "Impostazioni", icon: "Settings" },
];

// ─── Sidebar Component ───
function Sidebar({ activeTab, onTabChange }) {
  return (
    <div
      style={{
        width: 82,
        minHeight: "100vh",
        background: COLORS.sidebarBg,
        borderRight: `1px solid ${COLORS.border}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 20,
        gap: 4,
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(242,125,66,0.3)",
        }}
      >
        <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>R</span>
      </div>

      {/* Nav Items */}
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        const IconComponent = Icons[item.icon];
        return (
          <div
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: "10px 6px",
              borderRadius: 14,
              cursor: "pointer",
              background: isActive ? COLORS.purple : "transparent",
              color: isActive ? "white" : COLORS.textMuted,
              transition: "all 0.2s ease",
              width: 68,
            }}
          >
            <IconComponent />
            <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 500, letterSpacing: 0.3 }}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Topbar Component ───
function Topbar({ activeTab, onNotificationClick, onNavigate, onLogout }) {
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pageTitles = {
    dashboard: "Dashboard",
    inspiration: "Ispirazione",
    create: "Crea Video",
    effects: "Effetti",
    calendar: "Calendario Editoriale",
    publish: "Pubblica Post",
    queue: "Coda di Pubblicazione",
    library: "Libreria Media",
    analytics: "Analytics",
    settings: "Impostazioni",
  };

  return (
    <div
      style={{
        height: 68,
        background: COLORS.white,
        borderBottom: `1px solid ${COLORS.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        position: "fixed",
        top: 0,
        left: 82,
        right: 0,
        zIndex: 90,
      }}
    >
      {/* Left: Search */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: COLORS.cream,
            borderRadius: 14,
            padding: "10px 18px",
            gap: 10,
            width: 280,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <Icons.Search />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cerca contenuti, template..."
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              fontSize: 13,
              color: COLORS.textDark,
              width: "100%",
              fontFamily: "inherit",
            }}
          />
        </div>
      </div>

      {/* Center: Page Title */}
      <h1
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: COLORS.textDark,
          margin: 0,
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        {pageTitles[activeTab] || "RestoViral AI"}
      </h1>

      {/* Right: Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* Create Campaign Button */}
        <button
          onClick={() => onNavigate && onNavigate("create")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            color: "white",
            border: "none",
            borderRadius: RADIUS.lg,
            padding: "10px 20px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: SHADOW.glow(COLORS.orange),
            fontFamily: "inherit",
          }}
        >
          <Icons.Plus />
          Crea Campagna
        </button>

        {/* Notifications */}
        <div
          onClick={onNotificationClick}
          style={{
            width: 42,
            height: 42,
            borderRadius: RADIUS.md,
            background: COLORS.cream,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: COLORS.textMuted,
            position: "relative",
          }}
        >
          <Icons.Bell />
          <div
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 8,
              height: 8,
              borderRadius: RADIUS.full,
              background: COLORS.pinkAccent,
              border: `2px solid ${COLORS.white}`,
            }}
          />
        </div>

        {/* Profile Dropdown */}
        <div style={{ position: "relative" }}>
          <div
            onClick={() => setShowProfile(!showProfile)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              padding: "6px 12px 6px 6px",
              borderRadius: RADIUS.lg,
              background: showProfile ? `${COLORS.purple}12` : COLORS.cream,
              border: showProfile ? `1px solid ${COLORS.purple}` : "1px solid transparent",
              transition: "all 0.15s",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: RADIUS.full,
                background: `linear-gradient(135deg, ${COLORS.purpleLight}, ${COLORS.purple})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              L
            </div>
            <Icons.ChevronDown />
          </div>

          {/* Dropdown Menu */}
          {showProfile && (
            <div style={{
              position: "absolute", top: 52, right: 0, width: 220,
              background: COLORS.white, borderRadius: RADIUS.lg, padding: 8,
              boxShadow: SHADOW.lg, border: `1px solid ${COLORS.border}`, zIndex: 200,
            }}>
              <div style={{ padding: "10px 12px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 4 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Ludovica</p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0" }}>maccaludovica09@gmail.com</p>
              </div>
              {[
                { label: "Il mio profilo", icon: "👤", action: () => { onNavigate && onNavigate("settings"); setShowProfile(false); } },
                { label: "Impostazioni", icon: "⚙️", action: () => { onNavigate && onNavigate("settings"); setShowProfile(false); } },
                { label: "Piano & Fatturazione", icon: "💳", action: () => { onNavigate && onNavigate("settings"); setShowProfile(false); } },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={item.action}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "9px 12px", borderRadius: RADIUS.sm, cursor: "pointer",
                    fontSize: 12, fontWeight: 500, color: COLORS.textDark,
                    transition: "background 0.1s",
                  }}
                >
                  <span style={{ fontSize: 14 }}>{item.icon}</span>
                  {item.label}
                </div>
              ))}
              <div style={{ height: 1, background: COLORS.border, margin: "4px 0" }} />
              <div
                onClick={() => { setShowProfile(false); onLogout && onLogout(); }}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "9px 12px", borderRadius: RADIUS.sm, cursor: "pointer",
                  fontSize: 12, fontWeight: 600, color: COLORS.error,
                }}
              >
                <span style={{ fontSize: 14 }}>🚪</span>
                Esci dall'account
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Page (Placeholder with stats) ───
function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <div style={{
      textAlign: "center", padding: "48px 24px",
      background: COLORS.white, borderRadius: 20,
      border: `2px dashed ${COLORS.border}`,
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: 20, margin: "0 auto 18px",
        background: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.pink}40)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 34,
      }}>{icon}</div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 8px" }}>{title}</h3>
      <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "0 0 22px", maxWidth: 340, marginLeft: "auto", marginRight: "auto", lineHeight: 1.5 }}>
        {description}
      </p>
      {actionLabel && (
        <button
          onClick={onAction}
          style={{
            padding: "12px 28px", borderRadius: 14, border: "none",
            background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            color: "white", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
            boxShadow: `0 4px 20px ${COLORS.orange}40`,
          }}
        >{actionLabel}</button>
      )}
    </div>
  );
}

function DashboardPage({ onNavigate }) {
  const stats = [
    { label: "Post Pubblicati", value: "127", change: "+12%", color: COLORS.purple },
    { label: "Engagement Rate", value: "4.8%", change: "+0.6%", color: COLORS.orange },
    { label: "Contenuti Generati", value: "342", change: "+28", color: COLORS.pinkAccent },
    { label: "Prossimi Post", value: "8", change: "questa settimana", color: COLORS.purpleLight },
  ];

  const recentPosts = [
    { title: "Burger Special Weekend", platform: "Instagram", status: "Pubblicato", time: "2h fa", img: "🍔" },
    { title: "Nuova Pizza Margherita", platform: "Facebook", status: "Programmato", time: "Domani 12:00", img: "🍕" },
    { title: "Gelato Artigianale", platform: "TikTok", status: "In revisione", time: "Mar 18:00", img: "🍦" },
    { title: "Aperitivo Speciale", platform: "Instagram", status: "Bozza", time: "--", img: "🍸" },
  ];

  const statusColors = {
    Pubblicato: "#22C55E",
    Programmato: COLORS.purple,
    "In revisione": COLORS.orange,
    Bozza: COLORS.textMuted,
  };

  return (
    <div style={{ padding: 8 }}>
      {/* Welcome */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontSize: 26, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
          Bentornata, Ludovica 👋
        </h2>
        <p style={{ color: COLORS.textMuted, fontSize: 14, marginTop: 6 }}>
          Ecco cosa succede con i tuoi contenuti oggi.
        </p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 28 }}>
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: "22px 24px",
              border: `1px solid ${COLORS.border}`,
              boxShadow: "0 2px 12px rgba(107,63,160,0.06)",
            }}
          >
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0, fontWeight: 500 }}>{stat.label}</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 8 }}>
              <span style={{ fontSize: 30, fontWeight: 800, color: stat.color }}>{stat.value}</span>
              <span
                style={{
                  fontSize: 12,
                  color: stat.change.startsWith("+") ? "#22C55E" : COLORS.textMuted,
                  fontWeight: 600,
                  background: stat.change.startsWith("+") ? "#F0FDF4" : COLORS.cream,
                  padding: "3px 8px",
                  borderRadius: 8,
                }}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Two Columns */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Recent Posts */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 24,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Post Recenti</h3>
            <span style={{ fontSize: 12, color: COLORS.purple, fontWeight: 600, cursor: "pointer" }}>
              <span onClick={() => onNavigate && onNavigate("queue")}>Vedi tutti →</span>
            </span>
          </div>
          {recentPosts.map((post, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 0",
                borderBottom: i < recentPosts.length - 1 ? `1px solid ${COLORS.border}` : "none",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: COLORS.cream,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                {post.img}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>{post.title}</p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "3px 0 0" }}>{post.platform} · {post.time}</p>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: statusColors[post.status],
                  background: `${statusColors[post.status]}15`,
                  padding: "4px 10px",
                  borderRadius: 8,
                }}
              >
                {post.status}
              </span>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 24,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: "0 0 18px" }}>Azioni Rapide</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { icon: "🖼️", label: "Genera Immagine", desc: "Da una foto prodotto", bg: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.pink})`, nav: "create" },
              { icon: "🎬", label: "Crea Video", desc: "Animazione automatica", bg: `linear-gradient(135deg, ${COLORS.cream}, #E8D5F5)`, nav: "create" },
              { icon: "📝", label: "Scrivi Caption", desc: "Descrizione AI", bg: `linear-gradient(135deg, ${COLORS.cream}, #D5EEF5)`, nav: "publish" },
              { icon: "📅", label: "Piano Editoriale", desc: "Genera il mese", bg: `linear-gradient(135deg, ${COLORS.cream}, #F5E8D5)`, nav: "calendar" },
            ].map((action, i) => (
              <div
                key={i}
                onClick={() => onNavigate && onNavigate(action.nav)}
                style={{
                  background: action.bg,
                  borderRadius: RADIUS.lg,
                  padding: 18,
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                <span style={{ fontSize: 28 }}>{action.icon}</span>
                <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: "10px 0 4px" }}>
                  {action.label}
                </p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: 0 }}>{action.desc}</p>
              </div>
            ))}
          </div>

          {/* AI Status */}
          <div
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 14,
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#22C55E",
                  boxShadow: "0 0 8px #22C55E",
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600 }}>AI Attiva</span>
            </div>
            <p style={{ fontSize: 11, margin: "8px 0 0", opacity: 0.8 }}>
              3 contenuti in generazione · Piano editoriale Marzo completato al 68%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Create Video Page (matches screenshot layout) ───
function CreateVideoPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("Burger");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const filters = ["Panini", "Burger", "Salse", "Stalo", "Suftze", "Pizza", "Dolci"];

  const inspirationImages = [
    "🍜", "🍣", "🥗", "🍝", "🍰", "🥘",
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr 260px", gap: 20, padding: 8, height: "calc(100vh - 112px)" }}>
      {/* Left Panel: Filters + Inspiration */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, overflowY: "auto" }}>
        {/* Drag & Drop Upload Area */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => { e.preventDefault(); setIsDragging(false); setUploadedFile("foto_prodotto.jpg"); }}
          style={{
            background: isDragging ? `${COLORS.purple}15` : COLORS.white,
            borderRadius: 18,
            padding: 20,
            border: `2px dashed ${isDragging ? COLORS.purple : COLORS.border}`,
            textAlign: "center",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          <div style={{
            width: 44, height: 44, borderRadius: 14, margin: "0 auto 10px",
            background: `${COLORS.orange}15`, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22,
          }}>📤</div>
          {uploadedFile ? (
            <>
              <p style={{ fontSize: 12, fontWeight: 700, color: "#22C55E", margin: "0 0 2px" }}>✓ File caricato</p>
              <p style={{ fontSize: 10, color: COLORS.textMuted, margin: 0 }}>{uploadedFile}</p>
            </>
          ) : (
            <>
              <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.textDark, margin: "0 0 2px" }}>
                Trascina la foto del prodotto
              </p>
              <p style={{ fontSize: 10, color: COLORS.textMuted, margin: 0 }}>
                oppure clicca per selezionare · JPG, PNG, MP4
              </p>
            </>
          )}
        </div>
        {/* Filters */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 20,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 14px" }}>Filtri e Tag</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 20,
                  border: "none",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  background: activeFilter === f ? COLORS.purple : COLORS.cream,
                  color: activeFilter === f ? "white" : COLORS.textDark,
                  transition: "all 0.2s",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Inspiration Feed */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 20,
            border: `1px solid ${COLORS.border}`,
            flex: 1,
            overflowY: "auto",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Inspiration Feed</h3>
            <span style={{ fontSize: 11, color: COLORS.purple, fontWeight: 600, cursor: "pointer" }}>
              Mostra altro
            </span>
          </div>
          <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 14px" }}>Scopri cosa funziona meglio</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {inspirationImages.map((emoji, i) => (
              <div
                key={i}
                style={{
                  aspectRatio: "1",
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${i % 2 === 0 ? "#2D1B4E" : "#1a1a2e"}, ${i % 2 === 0 ? "#4A2D6E" : "#16213e"})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 42,
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  border: `2px solid transparent`,
                }}
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center: Video Preview */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Video Canvas */}
        <div
          style={{
            flex: 1,
            background: COLORS.white,
            borderRadius: 18,
            border: `1px solid ${COLORS.border}`,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px" }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.textDark }}>Canvas in Video</span>
            <span style={{ color: COLORS.textMuted, cursor: "pointer", fontSize: 18 }}>⋯</span>
          </div>
          <div
            style={{
              flex: 1,
              background: "linear-gradient(135deg, #1a1a2e, #16213e)",
              margin: "0 16px 16px",
              borderRadius: 14,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              minHeight: 300,
            }}
          >
            <div style={{ fontSize: 72, marginBottom: 10 }}>🍔</div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 900,
                color: COLORS.orange,
                textShadow: "2px 2px 0 #000, -1px -1px 0 #000",
                letterSpacing: 2,
                textAlign: "center",
                lineHeight: 1.1,
              }}
            >
              ANIMATED
              <br />
              <span style={{ fontSize: 36, color: "#FFD700" }}>BURGER</span>
            </div>

            {/* Video Progress Bar */}
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: 16,
                right: 16,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{ color: "white", fontSize: 16, cursor: "pointer" }}>▶</span>
              <div
                style={{
                  flex: 1,
                  height: 4,
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: 4,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "45%",
                    height: "100%",
                    background: `linear-gradient(90deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
                    borderRadius: 4,
                  }}
                />
              </div>
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>0:04 / 0:10</span>
            </div>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div style={{ display: "flex", gap: 14 }}>
          {[
            { icon: "🎨", label: "Ispirazione", bg: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})` },
            { icon: "🎬", label: "Video", bg: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})` },
            { icon: "✨", label: "Effetti", bg: `linear-gradient(135deg, ${COLORS.purpleLight}, ${COLORS.pink})` },
          ].map((btn, i) => (
            <button
              key={i}
              style={{
                flex: 1,
                padding: "14px 20px",
                borderRadius: 16,
                border: "none",
                background: btn.bg,
                color: "white",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontFamily: "inherit",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              }}
            >
              <span style={{ fontSize: 18 }}>{btn.icon}</span>
              {btn.label}
            </button>
          ))}
        </div>

        {/* Proceed to Publish button */}
        <button
          onClick={() => onNavigate && onNavigate("publish")}
          style={{
            width: "100%",
            padding: "14px 24px",
            borderRadius: 16,
            border: "none",
            background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            color: "white",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: `0 4px 20px ${COLORS.orange}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          📤 Procedi alla Pubblicazione →
        </button>
      </div>

      {/* Right Panel: Edit Tools */}
      <div
        style={{
          background: COLORS.white,
          borderRadius: 18,
          padding: 20,
          border: `1px solid ${COLORS.border}`,
          height: "fit-content",
        }}
      >
        <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 18px" }}>
          Strumenti di Modifica
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { icon: "🎞️", label: "Timeline", desc: "Trascina e modifica clip" },
            { icon: "📚", label: "Livelli", desc: "Gestisci sovrapposizioni" },
            { icon: "🔀", label: "Transizioni", desc: "Aggiungi effetti di passaggio" },
            { icon: "🔤", label: "Testo", desc: "Inserisci titoli e scritte" },
            { icon: "🎵", label: "Audio", desc: "Musica e suoni" },
          ].map((tool, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 16px",
                borderRadius: 14,
                background: COLORS.creamDark,
                cursor: "pointer",
                transition: "all 0.2s",
                border: `1px solid transparent`,
              }}
            >
              <span style={{ fontSize: 22 }}>{tool.icon}</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>{tool.label}</p>
                <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "2px 0 0" }}>{tool.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modifica Button */}
        <button
          style={{
            width: "100%",
            marginTop: 18,
            padding: "12px",
            borderRadius: 14,
            border: `2px solid ${COLORS.purple}`,
            background: "transparent",
            color: COLORS.purple,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          ✏️ Modifica
        </button>
      </div>
    </div>
  );
}

// ─── Calendar Page ───
function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(2); // March (0-indexed)
  const [currentYear] = useState(2026);
  const [selectedDay, setSelectedDay] = useState(null);
  const [viewMode, setViewMode] = useState("month"); // "month" | "week"

  const months = [
    "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
    "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre",
  ];
  const weekDays = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

  // Use global STYLE_OPTIONS
  const styleOptions = STYLE_OPTIONS;

  // Sample scheduled posts data — each post now has its own style
  const scheduledPosts = {
    3: [{ type: "image", title: "Promo Lunch Menu", platform: "Instagram", time: "12:00", status: "approved", emoji: "🍝", style: "professional" }],
    5: [
      { type: "video", title: "Behind the Kitchen", platform: "TikTok", time: "18:00", status: "approved", emoji: "🎬", style: "fun" },
      { type: "image", title: "Happy Hour Special", platform: "Facebook", time: "17:00", status: "draft", emoji: "🍸", style: "young" },
    ],
    7: [{ type: "image", title: "Weekend Burger Fest", platform: "Instagram", time: "11:00", status: "approved", emoji: "🍔", style: "young" }],
    10: [{ type: "video", title: "Chef's Special Reel", platform: "Instagram", time: "13:00", status: "generating", emoji: "👨‍🍳", style: "elegant" }],
    12: [{ type: "image", title: "Dessert del Giorno", platform: "Facebook", time: "15:00", status: "approved", emoji: "🍰", style: "elegant" }],
    14: [
      { type: "image", title: "Pizza Lovers Day", platform: "Instagram", time: "12:00", status: "approved", emoji: "🍕", style: "traditional" },
      { type: "video", title: "Making Pizza Dough", platform: "TikTok", time: "19:00", status: "draft", emoji: "🎥", style: "casual" },
    ],
    16: [{ type: "image", title: "Menù Settimanale", platform: "Instagram", time: "10:00", status: "approved", emoji: "📋", style: "professional" }],
    18: [{ type: "video", title: "Cocktail Tutorial", platform: "TikTok", time: "20:00", status: "generating", emoji: "🍹", style: "young" }],
    20: [{ type: "image", title: "Pasta Fresca Day", platform: "Instagram", time: "12:30", status: "draft", emoji: "🍝", style: "traditional" }],
    22: [{ type: "image", title: "Brunch Weekend", platform: "Facebook", time: "09:00", status: "approved", emoji: "🥐", style: "casual" }],
    24: [{ type: "video", title: "Food Prep Monday", platform: "TikTok", time: "14:00", status: "approved", emoji: "🔪", style: "fun" }],
    26: [
      { type: "image", title: "Gelato Nuovo Gusto", platform: "Instagram", time: "16:00", status: "approved", emoji: "🍦", style: "fun" },
      { type: "image", title: "Spring Menu Launch", platform: "Facebook", time: "11:00", status: "draft", emoji: "🌸", style: "elegant" },
    ],
    28: [{ type: "video", title: "Customer Reviews", platform: "Instagram", time: "18:00", status: "approved", emoji: "⭐", style: "professional" }],
    30: [{ type: "image", title: "Fine Mese Promo", platform: "Instagram", time: "12:00", status: "generating", emoji: "🎉", style: "young" }],
  };

  const getStyle = (styleId) => styleOptions.find((s) => s.id === styleId) || styleOptions[0];

  const statusConfig = {
    approved: { label: "Approvato", color: "#22C55E", bg: "#F0FDF4" },
    draft: { label: "Bozza", color: COLORS.orange, bg: "#FFF7ED" },
    generating: { label: "In generazione", color: COLORS.purple, bg: "#FAF0FF" },
  };

  const platformColors = {
    Instagram: { color: "#E4405F", bg: "#FFF0F3" },
    Facebook: { color: "#1877F2", bg: "#F0F4FF" },
    TikTok: { color: "#000000", bg: "#F5F5F5" },
  };

  // Calculate calendar grid
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Monday start
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const prevMonth = () => setCurrentMonth((p) => (p === 0 ? 11 : p - 1));
  const nextMonth = () => setCurrentMonth((p) => (p === 11 ? 0 : p + 1));

  const today = 16; // March 16

  // Count stats
  const totalScheduled = Object.values(scheduledPosts).flat().length;
  const approvedCount = Object.values(scheduledPosts).flat().filter((p) => p.status === "approved").length;
  const draftCount = Object.values(scheduledPosts).flat().filter((p) => p.status === "draft").length;
  const generatingCount = Object.values(scheduledPosts).flat().filter((p) => p.status === "generating").length;

  return (
    <div style={{ padding: 8 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
            Piano Editoriale
          </h2>
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
            Gestisci e programma i tuoi contenuti automaticamente con l'AI
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              border: `2px solid ${COLORS.purple}`,
              background: "transparent",
              color: COLORS.purple,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            📥 Importa Date
          </button>
          <button
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              border: "none",
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              boxShadow: "0 4px 15px rgba(107,63,160,0.3)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            ✨ Genera Piano AI
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ display: "flex", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Totale Programmati", value: totalScheduled, color: COLORS.purple },
          { label: "Approvati", value: approvedCount, color: "#22C55E" },
          { label: "Bozze", value: draftCount, color: COLORS.orange },
          { label: "In Generazione AI", value: generatingCount, color: COLORS.pinkAccent },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: COLORS.white,
              borderRadius: 14,
              padding: "14px 18px",
              border: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: `${s.color}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</span>
            </div>
            <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 500 }}>{s.label}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selectedDay ? "1fr 320px" : "1fr", gap: 20, transition: "all 0.3s" }}>
        {/* Calendar */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 24,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {/* Month Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button
                onClick={prevMonth}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.cream,
                  cursor: "pointer",
                  fontSize: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ←
              </button>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                {months[currentMonth]} {currentYear}
              </h3>
              <button
                onClick={nextMonth}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.cream,
                  cursor: "pointer",
                  fontSize: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                →
              </button>
            </div>

            {/* View Toggle */}
            <div
              style={{
                display: "flex",
                background: COLORS.cream,
                borderRadius: 10,
                padding: 3,
                gap: 2,
              }}
            >
              {["month", "week"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 8,
                    border: "none",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    background: viewMode === mode ? COLORS.purple : "transparent",
                    color: viewMode === mode ? "white" : COLORS.textMuted,
                  }}
                >
                  {mode === "month" ? "Mese" : "Settimana"}
                </button>
              ))}
            </div>
          </div>

          {/* Week Day Headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 8 }}>
            {weekDays.map((day) => (
              <div
                key={day}
                style={{
                  textAlign: "center",
                  fontSize: 11,
                  fontWeight: 600,
                  color: COLORS.textMuted,
                  padding: "8px 0",
                }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3 }}>
            {Array.from({ length: totalCells }, (_, i) => {
              const dayNum = i - startOffset + 1;
              const isValidDay = dayNum >= 1 && dayNum <= daysInMonth;
              const posts = isValidDay ? scheduledPosts[dayNum] || [] : [];
              const isToday = dayNum === today && currentMonth === 2;
              const isSelected = dayNum === selectedDay;
              const isPast = isValidDay && dayNum < today && currentMonth === 2;

              return (
                <div
                  key={i}
                  onClick={() => isValidDay && setSelectedDay(dayNum === selectedDay ? null : dayNum)}
                  style={{
                    minHeight: 80,
                    borderRadius: 12,
                    padding: "6px 8px",
                    cursor: isValidDay ? "pointer" : "default",
                    background: isSelected
                      ? `${COLORS.purple}12`
                      : isToday
                      ? `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.pink}40)`
                      : isValidDay
                      ? COLORS.cardBg
                      : "transparent",
                    border: isSelected
                      ? `2px solid ${COLORS.purple}`
                      : isToday
                      ? `2px solid ${COLORS.orange}`
                      : `1px solid ${isValidDay ? COLORS.border : "transparent"}`,
                    opacity: isPast ? 0.5 : 1,
                    transition: "all 0.15s",
                  }}
                >
                  {isValidDay && (
                    <>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 4,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: isToday ? 800 : 600,
                            color: isToday ? COLORS.orange : COLORS.textDark,
                          }}
                        >
                          {dayNum}
                        </span>
                        {isToday && (
                          <span
                            style={{
                              fontSize: 8,
                              fontWeight: 700,
                              color: COLORS.orange,
                              background: `${COLORS.orange}20`,
                              padding: "2px 5px",
                              borderRadius: 4,
                            }}
                          >
                            OGGI
                          </span>
                        )}
                      </div>
                      {posts.slice(0, 2).map((post, pi) => {
                        const postStyle = getStyle(post.style);
                        return (
                          <div
                            key={pi}
                            style={{
                              fontSize: 9,
                              padding: "3px 5px",
                              borderRadius: 6,
                              marginBottom: 2,
                              background: statusConfig[post.status]?.bg || COLORS.cream,
                              color: statusConfig[post.status]?.color || COLORS.textDark,
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "flex",
                              alignItems: "center",
                              gap: 3,
                            }}
                          >
                            <div style={{ width: 4, height: 4, borderRadius: "50%", background: postStyle.color, flexShrink: 0 }} />
                            <span style={{ fontSize: 10 }}>{post.emoji}</span>
                            {post.time}
                          </div>
                        );
                      })}
                      {posts.length > 2 && (
                        <span style={{ fontSize: 9, color: COLORS.purple, fontWeight: 600 }}>
                          +{posts.length - 2} altri
                        </span>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Panel: Day Detail */}
        {selectedDay && (
          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: 22,
              border: `1px solid ${COLORS.border}`,
              height: "fit-content",
              position: "sticky",
              top: 100,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                  {selectedDay} {months[currentMonth]}
                </h3>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "4px 0 0" }}>
                  {scheduledPosts[selectedDay]?.length || 0} contenuti programmati
                </p>
              </div>
              <button
                onClick={() => setSelectedDay(null)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.cream,
                  cursor: "pointer",
                  fontSize: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✕
              </button>
            </div>

            {scheduledPosts[selectedDay] ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {scheduledPosts[selectedDay].map((post, i) => (
                  <div
                    key={i}
                    style={{
                      padding: 16,
                      borderRadius: 14,
                      background: COLORS.cardBg,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 28 }}>{post.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                          {post.title}
                        </p>
                        <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 600,
                              padding: "2px 8px",
                              borderRadius: 6,
                              background: platformColors[post.platform]?.bg,
                              color: platformColors[post.platform]?.color,
                            }}
                          >
                            {post.platform}
                          </span>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 600,
                              padding: "2px 8px",
                              borderRadius: 6,
                              background: statusConfig[post.status]?.bg,
                              color: statusConfig[post.status]?.color,
                            }}
                          >
                            {statusConfig[post.status]?.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Style Selector per post */}
                    <div style={{
                      padding: "10px 0",
                      borderTop: `1px solid ${COLORS.border}`,
                      marginTop: 8,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                        <p style={{ fontSize: 10, fontWeight: 700, color: COLORS.textMuted, margin: 0, textTransform: "uppercase", letterSpacing: 0.4 }}>
                          Stile contenuto
                        </p>
                        {/* AI suggestion inline */}
                        <div style={{
                          display: "flex", alignItems: "center", gap: 4,
                          padding: "2px 8px", borderRadius: 6,
                          background: `linear-gradient(135deg, ${COLORS.purple}15, ${COLORS.pinkAccent}15)`,
                        }}>
                          <span style={{ fontSize: 9 }}>🤖</span>
                          <span style={{ fontSize: 9, fontWeight: 700, color: COLORS.purple }}>
                            AI suggerisce: {getStyle(
                              // Suggest a different style than current
                              post.style === "professional" ? "fun" :
                              post.style === "elegant" ? "young" :
                              post.style === "young" ? "professional" :
                              post.style === "fun" ? "elegant" :
                              post.style === "casual" ? "young" :
                              "casual"
                            ).emoji} {getStyle(
                              post.style === "professional" ? "fun" :
                              post.style === "elegant" ? "young" :
                              post.style === "young" ? "professional" :
                              post.style === "fun" ? "elegant" :
                              post.style === "casual" ? "young" :
                              "casual"
                            ).label}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {styleOptions.map((s) => {
                          const isActive = post.style === s.id;
                          return (
                            <div
                              key={s.id}
                              style={{
                                padding: "4px 10px",
                                borderRadius: 8,
                                fontSize: 10,
                                fontWeight: 600,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                                background: isActive ? `${s.color}18` : COLORS.cardBg,
                                color: isActive ? s.color : COLORS.textMuted,
                                border: `1.5px solid ${isActive ? s.color : COLORS.border}`,
                                transition: "all 0.15s",
                              }}
                            >
                              <span style={{ fontSize: 11 }}>{s.emoji}</span>
                              {s.label}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "8px 0",
                        borderTop: `1px solid ${COLORS.border}`,
                      }}
                    >
                      <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                        ⏰ {post.time} · {post.type === "video" ? "🎬 Video" : "🖼️ Immagine"}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          color: COLORS.purple,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Modifica →
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "30px 0",
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: COLORS.cream,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    margin: "0 auto 12px",
                  }}
                >
                  📭
                </div>
                <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: "0 0 4px" }}>
                  Nessun contenuto
                </p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 14px" }}>
                  Questo giorno è libero
                </p>
                <button
                  style={{
                    padding: "8px 16px",
                    borderRadius: 10,
                    border: "none",
                    background: COLORS.purple,
                    color: "white",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  + Aggiungi Post
                </button>
              </div>
            )}

            {/* Add Post Button */}
            {scheduledPosts[selectedDay] && (
              <button
                style={{
                  width: "100%",
                  marginTop: 14,
                  padding: "10px",
                  borderRadius: 12,
                  border: `2px dashed ${COLORS.border}`,
                  background: "transparent",
                  color: COLORS.textMuted,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                + Aggiungi altro contenuto
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Publish / Post Composer Page ───
function PublishPage() {
  const [appToggle, setAppToggle] = useState(true);
  const [selectedPlatforms, setSelectedPlatforms] = useState(["instagram", "facebook"]);
  const [previewPlatform, setPreviewPlatform] = useState("instagram");
  const [selectedStyle, setSelectedStyle] = useState("young");
  const [caption, setCaption] = useState(
    "Il nostro Smash Burger non è solo un panino, è un'esperienza. 🍔🔥\n\nCarne premium, cheddar fuso, salsa segreta e bun tostato al burro. Ogni morso racconta una storia.\n\n📍 Vieni a provarlo — ti aspettiamo!\n\n#SmashBurger #FoodPorn #BurgerLovers #RestoViralAI"
  );
  const [scheduleDate, setScheduleDate] = useState("2026-03-18");
  const [scheduleTime, setScheduleTime] = useState("12:00");
  const [isGenerating, setIsGenerating] = useState(false);

  const ctaText = "\n\n👉 Clicca sul link in bio per iscriverti alla nostra app e scoprire promozioni esclusive!";

  // Use global STYLE_OPTIONS (desc field serves as descHint)
  const styleOptions = STYLE_OPTIONS;

  const platforms = [
    { id: "instagram", name: "Instagram", color: "#E4405F", icon: "📸" },
    { id: "facebook", name: "Facebook", color: "#1877F2", icon: "📘" },
    { id: "tiktok", name: "TikTok", color: "#000000", icon: "🎵" },
  ];

  const togglePlatform = (id) => {
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const simulateGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const fullCaption = appToggle ? caption + ctaText : caption;

  // Platform-specific preview
  const PlatformPreview = ({ platform }) => {
    const previewStyles = {
      instagram: {
        wrapper: { maxWidth: 340, borderRadius: 8, overflow: "hidden", border: "1px solid #dbdbdb", background: "white" },
        header: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" },
      },
      facebook: {
        wrapper: { maxWidth: 360, borderRadius: 10, overflow: "hidden", border: "1px solid #CED0D4", background: "white" },
        header: { display: "flex", alignItems: "center", gap: 10, padding: "12px" },
      },
      tiktok: {
        wrapper: { maxWidth: 280, borderRadius: 12, overflow: "hidden", background: "#000", color: "white", position: "relative" },
        header: { display: "flex", alignItems: "center", gap: 10, padding: "12px", position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 },
      },
    };

    return (
      <div style={previewStyles[platform]?.wrapper}>
        {/* Header */}
        <div style={previewStyles[platform]?.header}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            R
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, margin: 0, color: platform === "tiktok" ? "white" : COLORS.textDark }}>
              restoviral_pizzeria
            </p>
            <p style={{ fontSize: 10, color: platform === "tiktok" ? "rgba(255,255,255,0.7)" : COLORS.textMuted, margin: 0 }}>
              {platform === "tiktok" ? "♬ Original Sound" : "Sponsorizzato"}
            </p>
          </div>
        </div>

        {/* Image */}
        <div
          style={{
            width: "100%",
            aspectRatio: platform === "tiktok" ? "9/16" : "1",
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 56 }}>🍔</span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 900,
              color: COLORS.orange,
              textShadow: "1px 1px 0 #000",
              marginTop: 6,
            }}
          >
            SMASH BURGER
          </span>
        </div>

        {/* Caption Preview */}
        {platform !== "tiktok" && (
          <div style={{ padding: "10px 12px" }}>
            <p style={{ fontSize: 11, color: "#262626", margin: 0, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
              <strong>restoviral_pizzeria</strong>{" "}
              {fullCaption.length > 120 ? fullCaption.substring(0, 120) + "..." : fullCaption}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ padding: 8 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Pubblica Post</h2>
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
            Componi, personalizza e programma la pubblicazione
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.white,
              color: COLORS.textDark,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Salva Bozza
          </button>
          <button
            style={{
              padding: "10px 20px",
              borderRadius: RADIUS.lg,
              border: `2px solid ${COLORS.purple}`,
              background: "transparent",
              color: COLORS.purple,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            ⚡ Pubblica Ora
          </button>
          <button
            style={{
              padding: "10px 24px",
              borderRadius: RADIUS.lg,
              border: "none",
              background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
              color: "white",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              boxShadow: SHADOW.glow(COLORS.orange),
            }}
          >
            📅 Programma Pubblicazione
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 20 }}>
        {/* Left: Composer */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Content Preview */}
          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: 22,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 14px" }}>
              Contenuto
            </h3>
            <div
              style={{
                width: "100%",
                aspectRatio: "16/9",
                borderRadius: 14,
                background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              <span style={{ fontSize: 64 }}>🍔</span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  color: COLORS.orange,
                  textShadow: "1px 1px 0 #000",
                  marginTop: 8,
                }}
              >
                SMASH BURGER
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span
                style={{
                  fontSize: 11,
                  padding: "4px 10px",
                  borderRadius: 8,
                  background: COLORS.cream,
                  color: COLORS.textMuted,
                  fontWeight: 500,
                }}
              >
                🖼️ Immagine AI
              </span>
              <span
                style={{
                  fontSize: 11,
                  padding: "4px 10px",
                  borderRadius: 8,
                  background: "#F0FDF4",
                  color: "#22C55E",
                  fontWeight: 600,
                }}
              >
                ✓ Generato
              </span>
            </div>
          </div>

          {/* Style Selector */}
          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: 22,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                Stile del Post
              </h3>
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>
                L'AI adatterà descrizione e visual
              </span>
            </div>

            {/* AI Suggestion Banner */}
            <div style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 14px", borderRadius: 10,
              background: `linear-gradient(135deg, ${COLORS.purple}10, ${COLORS.pinkAccent}10)`,
              border: `1px solid ${COLORS.purple}20`, marginBottom: 14,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, flexShrink: 0,
              }}>🤖</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: COLORS.purple, margin: 0 }}>
                  L'AI consiglia: <span style={{ color: COLORS.pinkAccent }}>Giovanile 🔥</span>
                </p>
                <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "2px 0 0" }}>
                  I tuoi ultimi 3 post erano Professionale ed Elegante — variare aumenta l'engagement del 23%
                </p>
              </div>
              <button
                onClick={() => setSelectedStyle("young")}
                style={{
                  padding: "5px 12px", borderRadius: 8, border: "none",
                  background: COLORS.purple, color: "white", fontSize: 10, fontWeight: 700,
                  cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
                }}
              >Usa questo</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {styleOptions.map((s) => {
                const isActive = selectedStyle === s.id;
                const isAiSuggested = s.id === "young";
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedStyle(s.id)}
                    style={{
                      padding: "12px 10px",
                      borderRadius: 12,
                      cursor: "pointer",
                      textAlign: "center",
                      background: isActive ? `${s.color}12` : COLORS.cardBg,
                      border: `2px solid ${isActive ? s.color : COLORS.border}`,
                      transition: "all 0.15s",
                      position: "relative",
                    }}
                  >
                    {isAiSuggested && (
                      <div style={{
                        position: "absolute", top: -6, right: -6,
                        padding: "2px 6px", borderRadius: 6,
                        background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.pinkAccent})`,
                        color: "white", fontSize: 8, fontWeight: 700,
                        boxShadow: "0 2px 6px rgba(107,63,160,0.3)",
                      }}>🤖 AI</div>
                    )}
                    <span style={{ fontSize: 20 }}>{s.emoji}</span>
                    <p style={{
                      fontSize: 11, fontWeight: 700, margin: "4px 0 2px",
                      color: isActive ? s.color : COLORS.textDark,
                    }}>{s.label}</p>
                    <p style={{ fontSize: 9, color: COLORS.textMuted, margin: 0 }}>{s.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Caption / Description */}
          <div
            style={{
              background: COLORS.white,
              borderRadius: 18,
              padding: 22,
              border: `1px solid ${COLORS.border}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                Descrizione Post
              </h3>
              <button
                onClick={simulateGenerate}
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  border: "none",
                  background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
                  color: "white",
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {isGenerating ? "⏳ Generando..." : "✨ Rigenera con AI"}
              </button>
            </div>

            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              style={{
                width: "100%",
                minHeight: 140,
                borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                padding: 14,
                fontSize: 13,
                lineHeight: 1.6,
                color: COLORS.textDark,
                fontFamily: "inherit",
                resize: "vertical",
                outline: "none",
                background: COLORS.cardBg,
                boxSizing: "border-box",
              }}
            />

            {/* CTA Preview when toggle is on */}
            {appToggle && (
              <div
                style={{
                  marginTop: 10,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: `${COLORS.orange}12`,
                  border: `1px dashed ${COLORS.orange}`,
                  fontSize: 12,
                  color: COLORS.orange,
                  fontWeight: 500,
                  lineHeight: 1.5,
                }}
              >
                <span style={{ fontWeight: 700 }}>CTA Automatica:</span> {ctaText.trim()}
              </div>
            )}

            <p style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 8, textAlign: "right" }}>
              {fullCaption.length} caratteri
            </p>
          </div>

          {/* App Toggle + Scheduling */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {/* App Toggle */}
            <div
              style={{
                background: COLORS.white,
                borderRadius: 18,
                padding: 22,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>
                App del Ristorante
              </h3>
              <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 16px" }}>
                Aggiungi CTA per scaricare l'app nella descrizione
              </p>

              {/* Toggle Switch */}
              <div
                onClick={() => setAppToggle(!appToggle)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  cursor: "pointer",
                  padding: "12px 16px",
                  borderRadius: 14,
                  background: appToggle ? `${COLORS.purple}12` : COLORS.cream,
                  border: `1px solid ${appToggle ? COLORS.purple : COLORS.border}`,
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 26,
                    borderRadius: 13,
                    background: appToggle
                      ? `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`
                      : "#D1D5DB",
                    position: "relative",
                    transition: "background 0.2s",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "white",
                      position: "absolute",
                      top: 2,
                      left: appToggle ? 24 : 2,
                      transition: "left 0.2s",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                    }}
                  />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>
                    {appToggle ? "Attivo" : "Disattivo"}
                  </p>
                  <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "2px 0 0" }}>
                    Hai l'app del ristorante?
                  </p>
                </div>
              </div>

              {appToggle && (
                <div style={{ marginTop: 12 }}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                    URL Link in Bio
                  </label>
                  <input
                    type="text"
                    defaultValue="https://linktr.ee/mia_pizzeria"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: `1px solid ${COLORS.border}`,
                      fontSize: 12,
                      color: COLORS.textDark,
                      fontFamily: "inherit",
                      outline: "none",
                      background: COLORS.cardBg,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              )}
            </div>

            {/* Scheduling + Platforms */}
            <div
              style={{
                background: COLORS.white,
                borderRadius: 18,
                padding: 22,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 14px" }}>
                Programmazione
              </h3>

              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 10, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 4 }}>Data</label>
                  <input
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 10,
                      border: `1px solid ${COLORS.border}`,
                      fontSize: 12,
                      fontFamily: "inherit",
                      outline: "none",
                      background: COLORS.cardBg,
                      color: COLORS.textDark,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 10, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 4 }}>Ora</label>
                  <input
                    type="time"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px 10px",
                      borderRadius: 10,
                      border: `1px solid ${COLORS.border}`,
                      fontSize: 12,
                      fontFamily: "inherit",
                      outline: "none",
                      background: COLORS.cardBg,
                      color: COLORS.textDark,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>
                Piattaforme
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {platforms.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => togglePlatform(p.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 12px",
                      borderRadius: 10,
                      cursor: "pointer",
                      background: selectedPlatforms.includes(p.id) ? `${p.color}12` : COLORS.cardBg,
                      border: `1px solid ${selectedPlatforms.includes(p.id) ? p.color : COLORS.border}`,
                      transition: "all 0.15s",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 5,
                        border: `2px solid ${selectedPlatforms.includes(p.id) ? p.color : COLORS.border}`,
                        background: selectedPlatforms.includes(p.id) ? p.color : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: 10,
                      }}
                    >
                      {selectedPlatforms.includes(p.id) && "✓"}
                    </div>
                    <span style={{ fontSize: 14 }}>{p.icon}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.textDark }}>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Preview */}
        <div
          style={{
            background: COLORS.white,
            borderRadius: 18,
            padding: 22,
            border: `1px solid ${COLORS.border}`,
            height: "fit-content",
            position: "sticky",
            top: 100,
          }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 4px" }}>
            Anteprima Post
          </h3>
          <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 14px" }}>
            Come apparirà sui social
          </p>

          {/* Platform Tabs */}
          <div style={{ display: "flex", gap: 4, marginBottom: 18, background: COLORS.cream, padding: 3, borderRadius: 10 }}>
            {platforms.map((p) => (
              <button
                key={p.id}
                onClick={() => setPreviewPlatform(p.id)}
                style={{
                  flex: 1,
                  padding: "7px 10px",
                  borderRadius: 8,
                  border: "none",
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  background: previewPlatform === p.id ? COLORS.white : "transparent",
                  color: previewPlatform === p.id ? p.color : COLORS.textMuted,
                  boxShadow: previewPlatform === p.id ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                <span style={{ fontSize: 12 }}>{p.icon}</span>
                {p.name}
              </button>
            ))}
          </div>

          {/* Preview */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PlatformPreview platform={previewPlatform} />
          </div>

          {/* Hashtag Suggestions */}
          <div style={{ marginTop: 18 }}>
            <h4 style={{ fontSize: 12, fontWeight: 700, color: COLORS.textDark, margin: "0 0 8px" }}>
              Hashtag Suggeriti AI
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {["#FoodPorn", "#BurgerTime", "#FoodPhotography", "#Foodie", "#InstaFood", "#Yummy", "#Delicious"].map(
                (tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 10,
                      padding: "4px 8px",
                      borderRadius: 6,
                      background: COLORS.cream,
                      color: COLORS.purple,
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Library Page ───
function LibraryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  const filters = [
    { id: "all", label: "Tutti", count: 24 },
    { id: "images", label: "Immagini", count: 16 },
    { id: "videos", label: "Video", count: 8 },
    { id: "published", label: "Pubblicati", count: 14 },
    { id: "drafts", label: "Bozze", count: 6 },
    { id: "ai", label: "Generati AI", count: 18 },
  ];

  const mediaItems = [
    { id: 1, type: "image", title: "Smash Burger Hero", emoji: "🍔", date: "15 Mar", platform: "Instagram", status: "published", aiGenerated: true },
    { id: 2, type: "video", title: "Kitchen Behind Scenes", emoji: "🎬", date: "14 Mar", platform: "TikTok", status: "published", aiGenerated: true },
    { id: 3, type: "image", title: "Pizza Margherita", emoji: "🍕", date: "13 Mar", platform: "Facebook", status: "published", aiGenerated: true },
    { id: 4, type: "image", title: "Gelato Pistachio", emoji: "🍦", date: "12 Mar", platform: "Instagram", status: "draft", aiGenerated: true },
    { id: 5, type: "video", title: "Cocktail Making", emoji: "🍸", date: "11 Mar", platform: "TikTok", status: "published", aiGenerated: false },
    { id: 6, type: "image", title: "Pasta Carbonara", emoji: "🍝", date: "10 Mar", platform: "Instagram", status: "published", aiGenerated: true },
    { id: 7, type: "image", title: "Dessert Tiramisu", emoji: "🍰", date: "9 Mar", platform: "Facebook", status: "draft", aiGenerated: true },
    { id: 8, type: "video", title: "Chef Special Reel", emoji: "👨‍🍳", date: "8 Mar", platform: "Instagram", status: "published", aiGenerated: true },
    { id: 9, type: "image", title: "Appetizer Plate", emoji: "🥗", date: "7 Mar", platform: "Instagram", status: "published", aiGenerated: false },
    { id: 10, type: "image", title: "Coffee Art", emoji: "☕", date: "6 Mar", platform: "Facebook", status: "draft", aiGenerated: true },
    { id: 11, type: "video", title: "Food Prep ASMR", emoji: "🔪", date: "5 Mar", platform: "TikTok", status: "published", aiGenerated: true },
    { id: 12, type: "image", title: "Brunch Setup", emoji: "🥐", date: "4 Mar", platform: "Instagram", status: "published", aiGenerated: true },
  ];

  const filteredItems = mediaItems.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "images") return item.type === "image";
    if (activeFilter === "videos") return item.type === "video";
    if (activeFilter === "published") return item.status === "published";
    if (activeFilter === "drafts") return item.status === "draft";
    if (activeFilter === "ai") return item.aiGenerated;
    return true;
  });

  const bgGradients = [
    "linear-gradient(135deg, #2D1B4E, #4A2D6E)",
    "linear-gradient(135deg, #1a1a2e, #16213e)",
    "linear-gradient(135deg, #2D1B4E, #1a1a2e)",
    "linear-gradient(135deg, #16213e, #0a3d62)",
  ];

  return (
    <div style={{ padding: 8 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Libreria Media</h2>
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
            Tutti i tuoi contenuti generati, caricati e pubblicati
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.white,
              color: COLORS.textDark,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            📤 Carica File
          </button>
          <div style={{ display: "flex", background: COLORS.cream, borderRadius: 10, padding: 3 }}>
            {["grid", "list"].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  padding: "6px 12px",
                  borderRadius: 8,
                  border: "none",
                  fontSize: 14,
                  cursor: "pointer",
                  background: viewMode === mode ? COLORS.white : "transparent",
                  boxShadow: viewMode === mode ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {mode === "grid" ? "⊞" : "☰"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              border: "none",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "inherit",
              background: activeFilter === f.id ? COLORS.purple : COLORS.white,
              color: activeFilter === f.id ? "white" : COLORS.textDark,
              display: "flex",
              alignItems: "center",
              gap: 6,
              boxShadow: activeFilter === f.id ? "none" : `0 1px 4px rgba(0,0,0,0.06)`,
            }}
          >
            {f.label}
            <span
              style={{
                fontSize: 10,
                padding: "2px 6px",
                borderRadius: 10,
                background: activeFilter === f.id ? "rgba(255,255,255,0.25)" : COLORS.cream,
                color: activeFilter === f.id ? "white" : COLORS.textMuted,
              }}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: viewMode === "grid" ? "repeat(4, 1fr)" : "1fr",
          gap: viewMode === "grid" ? 14 : 10,
        }}
      >
        {filteredItems.map((item, i) =>
          viewMode === "grid" ? (
            <div
              key={item.id}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                background: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <div
                style={{
                  aspectRatio: "1",
                  background: bgGradients[i % bgGradients.length],
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                <span style={{ fontSize: 48 }}>{item.emoji}</span>
                {item.type === "video" && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: "rgba(0,0,0,0.6)",
                      color: "white",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    🎬 Video
                  </div>
                )}
                {item.aiGenerated && (
                  <div
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      padding: "3px 8px",
                      borderRadius: 6,
                      background: `${COLORS.purple}CC`,
                      color: "white",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    ✨ AI
                  </div>
                )}
              </div>
              <div style={{ padding: "12px 14px" }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>
                  {item.title}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10, color: COLORS.textMuted }}>{item.date}</span>
                  <div style={{ display: "flex", gap: 4 }}>
                    <span
                      style={{
                        fontSize: 9,
                        padding: "2px 6px",
                        borderRadius: 4,
                        background: item.status === "published" ? "#F0FDF4" : "#FFF7ED",
                        color: item.status === "published" ? "#22C55E" : COLORS.orange,
                        fontWeight: 600,
                      }}
                    >
                      {item.status === "published" ? "Pubblicato" : "Bozza"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 16px",
                borderRadius: 14,
                background: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: bgGradients[i % bgGradients.length],
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                {item.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>{item.title}</p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0" }}>
                  {item.type === "video" ? "🎬 Video" : "🖼️ Immagine"} · {item.date} · {item.platform}
                </p>
              </div>
              <span
                style={{
                  fontSize: 10,
                  padding: "4px 10px",
                  borderRadius: 6,
                  background: item.status === "published" ? "#F0FDF4" : "#FFF7ED",
                  color: item.status === "published" ? "#22C55E" : COLORS.orange,
                  fontWeight: 600,
                }}
              >
                {item.status === "published" ? "Pubblicato" : "Bozza"}
              </span>
              {item.aiGenerated && (
                <span
                  style={{
                    fontSize: 10,
                    padding: "4px 8px",
                    borderRadius: 6,
                    background: "#FAF0FF",
                    color: COLORS.purple,
                    fontWeight: 600,
                  }}
                >
                  ✨ AI
                </span>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}

// ─── Settings Page ───
function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [appToggle, setAppToggle] = useState(true);
  const [autoPublish, setAutoPublish] = useState(false);
  const [aiStyle, setAiStyle] = useState("modern");
  const [postFrequency, setPostFrequency] = useState("3");
  const [businessType, setBusinessType] = useState("pizzeria");

  const sections = [
    { id: "profile", label: "Profilo Locale", icon: "🏪" },
    { id: "social", label: "Account Social", icon: "📱" },
    { id: "app", label: "App Ristorante", icon: "📲" },
    { id: "ai", label: "Preferenze AI", icon: "🤖" },
    { id: "billing", label: "Abbonamento", icon: "💳" },
    { id: "help", label: "Aiuto & Supporto", icon: "❓" },
  ];

  const socialAccounts = [
    { name: "Instagram", handle: "@restoviral_pizzeria", connected: true, color: "#E4405F", followers: "2.4K" },
    { name: "Facebook", handle: "La Pizzeria di Marco", connected: true, color: "#1877F2", followers: "1.8K" },
    { name: "TikTok", handle: "@restoviral_pizza", connected: false, color: "#000000", followers: "—" },
  ];

  const Toggle = ({ value, onChange }) => (
    <div
      onClick={onChange}
      style={{
        width: 48, height: 26, borderRadius: 13, cursor: "pointer",
        background: value ? `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})` : "#D1D5DB",
        position: "relative", transition: "background 0.2s", flexShrink: 0,
      }}
    >
      <div style={{
        width: 22, height: 22, borderRadius: "50%", background: "white",
        position: "absolute", top: 2, left: value ? 24 : 2, transition: "left 0.2s",
        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
      }} />
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>Profilo del Locale</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>Informazioni sulla tua attività</p>

            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
              <div style={{
                width: 80, height: 80, borderRadius: 20,
                background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 36, color: "white", fontWeight: 800,
              }}>R</div>
              <div>
                <button style={{
                  padding: "8px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
                  background: COLORS.white, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                  color: COLORS.textDark,
                }}>Cambia Logo</button>
                <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "4px 0 0" }}>JPG, PNG — Max 2MB</p>
              </div>
            </div>

            {/* Fields */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {[
                { label: "Nome Locale", value: "La Pizzeria di Marco", type: "text" },
                { label: "Tipo Attività", value: businessType, type: "select", options: ["pizzeria", "gelateria", "bar", "ristorante", "pasticceria", "pub"] },
                { label: "Indirizzo", value: "Via Roma 42, Milano", type: "text" },
                { label: "Telefono", value: "+39 02 1234567", type: "text" },
                { label: "Email", value: "info@pizzeriamarco.it", type: "text" },
                { label: "Sito Web", value: "www.pizzeriamarco.it", type: "text" },
              ].map((field, i) => (
                <div key={i}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                    {field.label}
                  </label>
                  {field.type === "select" ? (
                    <div style={{ position: "relative" }}>
                      <select
                        value={field.value}
                        onChange={(e) => setBusinessType(e.target.value)}
                        style={{
                          width: "100%", padding: "10px 36px 10px 12px", borderRadius: 10,
                          border: `1px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit",
                          outline: "none", background: COLORS.cardBg, color: COLORS.textDark,
                          appearance: "none", cursor: "pointer", boxSizing: "border-box",
                        }}
                      >
                        {field.options.map((o) => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                      </select>
                      <div style={{
                        position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                        pointerEvents: "none", color: COLORS.textMuted,
                      }}>
                        <Icons.ChevronDown />
                      </div>
                    </div>
                  ) : (
                    <input
                      type="text" defaultValue={field.value}
                      style={{
                        width: "100%", padding: "10px 12px", borderRadius: 10,
                        border: `1px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit",
                        outline: "none", background: COLORS.cardBg, color: COLORS.textDark,
                        boxSizing: "border-box",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                Descrizione Locale
              </label>
              <textarea
                defaultValue="La migliore pizza napoletana di Milano. Ingredienti freschi, impasto a lunga lievitazione 72h, forno a legna."
                style={{
                  width: "100%", minHeight: 80, borderRadius: 10, border: `1px solid ${COLORS.border}`,
                  padding: 12, fontSize: 13, fontFamily: "inherit", outline: "none",
                  background: COLORS.cardBg, color: COLORS.textDark, resize: "vertical", boxSizing: "border-box",
                }}
              />
            </div>

            <button style={{
              marginTop: 20, padding: "10px 24px", borderRadius: 12, border: "none",
              background: COLORS.purple, color: "white", fontSize: 13, fontWeight: 600,
              cursor: "pointer", fontFamily: "inherit",
            }}>Salva Modifiche</button>
          </div>
        );

      case "social":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>Account Social</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>Collega i tuoi profili per la pubblicazione automatica</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {socialAccounts.map((acc, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "18px 20px",
                  borderRadius: 16, background: COLORS.cardBg, border: `1px solid ${COLORS.border}`,
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 14, background: `${acc.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 24, fontWeight: 700, color: acc.color,
                  }}>
                    {acc.name[0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>{acc.name}</p>
                    <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "2px 0 0" }}>
                      {acc.handle} · {acc.followers} followers
                    </p>
                  </div>
                  <div style={{
                    padding: "6px 14px", borderRadius: 10, fontSize: 12, fontWeight: 600,
                    background: acc.connected ? "#F0FDF4" : COLORS.cream,
                    color: acc.connected ? "#22C55E" : COLORS.textMuted,
                    border: `1px solid ${acc.connected ? "#22C55E" : COLORS.border}`,
                  }}>
                    {acc.connected ? "✓ Connesso" : "Non connesso"}
                  </div>
                  <button style={{
                    padding: "8px 16px", borderRadius: 10, border: `1px solid ${acc.connected ? COLORS.border : acc.color}`,
                    background: acc.connected ? "transparent" : acc.color, color: acc.connected ? COLORS.textMuted : "white",
                    fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                  }}>
                    {acc.connected ? "Disconnetti" : "Collega"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "app":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>App del Ristorante</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>
              Configura l'integrazione con la tua app per promuoverla nei post
            </p>

            <div style={{
              padding: 24, borderRadius: 18, background: `linear-gradient(135deg, ${COLORS.purple}10, ${COLORS.pink}30)`,
              border: `1px solid ${COLORS.border}`, marginBottom: 20,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <p style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>
                    Hai l'app del ristorante?
                  </p>
                  <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "4px 0 0" }}>
                    Attiva per aggiungere una CTA automatica in ogni post
                  </p>
                </div>
                <Toggle value={appToggle} onChange={() => setAppToggle(!appToggle)} />
              </div>

              {appToggle && (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                      URL Link in Bio
                    </label>
                    <input type="text" defaultValue="https://linktr.ee/mia_pizzeria" style={{
                      width: "100%", padding: "10px 14px", borderRadius: 10,
                      border: `1px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit",
                      outline: "none", background: COLORS.white, color: COLORS.textDark, boxSizing: "border-box",
                    }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                      Testo CTA personalizzato
                    </label>
                    <textarea
                      defaultValue="👉 Clicca sul link in bio per iscriverti alla nostra app e scoprire promozioni esclusive!"
                      style={{
                        width: "100%", minHeight: 60, borderRadius: 10, border: `1px solid ${COLORS.border}`,
                        padding: 12, fontSize: 13, fontFamily: "inherit", outline: "none",
                        background: COLORS.white, color: COLORS.textDark, resize: "vertical", boxSizing: "border-box",
                      }}
                    />
                  </div>
                  <div style={{
                    padding: 14, borderRadius: 12, background: COLORS.white, border: `1px dashed ${COLORS.orange}`,
                  }}>
                    <p style={{ fontSize: 11, fontWeight: 600, color: COLORS.orange, margin: "0 0 4px" }}>
                      Anteprima CTA nel post:
                    </p>
                    <p style={{ fontSize: 12, color: COLORS.textDark, margin: 0, lineHeight: 1.5 }}>
                      ...la nostra specialità ti aspetta!<br/>
                      <span style={{ color: COLORS.purple, fontWeight: 600 }}>
                        👉 Clicca sul link in bio per iscriverti alla nostra app e scoprire promozioni esclusive!
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case "ai":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>Preferenze AI</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>Personalizza come l'AI genera i tuoi contenuti</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Stile Predefinito dei Contenuti */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, display: "block", marginBottom: 4 }}>
                  Stile Predefinito dei Contenuti
                </label>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 12px" }}>
                  Lo stile predefinito verrà applicato ai nuovi contenuti — puoi cambiarlo per ogni singolo post
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {STYLE_OPTIONS.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => setAiStyle(s.id)}
                      style={{
                        padding: "14px 12px", borderRadius: 14, textAlign: "center", cursor: "pointer",
                        background: aiStyle === s.id ? `${s.color}12` : COLORS.cardBg,
                        border: `2px solid ${aiStyle === s.id ? s.color : COLORS.border}`,
                        transition: "all 0.15s",
                      }}
                    >
                      <span style={{ fontSize: 24 }}>{s.emoji}</span>
                      <p style={{ fontSize: 12, fontWeight: 700, color: aiStyle === s.id ? s.color : COLORS.textDark, margin: "6px 0 2px" }}>{s.label}</p>
                      <p style={{ fontSize: 9, color: COLORS.textMuted, margin: 0 }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, display: "block", marginBottom: 10 }}>
                  Frequenza Post (a settimana)
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["2", "3", "5", "7"].map((freq) => (
                    <button
                      key={freq}
                      onClick={() => setPostFrequency(freq)}
                      style={{
                        width: 52, height: 52, borderRadius: 14, border: "none", cursor: "pointer",
                        background: postFrequency === freq ? COLORS.purple : COLORS.cardBg,
                        color: postFrequency === freq ? "white" : COLORS.textDark,
                        fontSize: 18, fontWeight: 700, fontFamily: "inherit",
                        boxShadow: postFrequency === freq ? `0 4px 12px ${COLORS.purple}40` : "none",
                      }}
                    >{freq}</button>
                  ))}
                </div>
              </div>

              {/* Auto publish */}
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "16px 20px", borderRadius: 14, background: COLORS.cardBg, border: `1px solid ${COLORS.border}`,
              }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>Pubblicazione Automatica</p>
                  <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "4px 0 0" }}>
                    L'AI pubblica direttamente senza approvazione
                  </p>
                </div>
                <Toggle value={autoPublish} onChange={() => setAutoPublish(!autoPublish)} />
              </div>
            </div>
          </div>
        );

      case "billing":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>Abbonamento</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>Gestisci il tuo piano e la fatturazione</p>

            <div style={{
              padding: 24, borderRadius: 18,
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white", marginBottom: 20,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontSize: 12, opacity: 0.7, margin: "0 0 4px" }}>Piano Attuale</p>
                  <p style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Pro Plan</p>
                  <p style={{ fontSize: 13, opacity: 0.8, margin: "4px 0 0" }}>€49/mese · Rinnovo il 1 Aprile 2026</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 36, fontWeight: 800, margin: 0 }}>€49</p>
                  <p style={{ fontSize: 11, opacity: 0.7, margin: "2px 0 0" }}>/mese</p>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                { label: "Post Generati", used: 28, total: 50 },
                { label: "Video Generati", used: 8, total: 15 },
                { label: "Account Social", used: 2, total: 5 },
              ].map((stat, i) => (
                <div key={i} style={{
                  padding: 18, borderRadius: 14, background: COLORS.cardBg,
                  border: `1px solid ${COLORS.border}`,
                }}>
                  <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 8px", fontWeight: 500 }}>{stat.label}</p>
                  <p style={{ fontSize: 20, fontWeight: 800, color: COLORS.textDark, margin: "0 0 8px" }}>
                    {stat.used}<span style={{ fontSize: 13, fontWeight: 500, color: COLORS.textMuted }}>/{stat.total}</span>
                  </p>
                  <div style={{ height: 6, borderRadius: 3, background: COLORS.border }}>
                    <div style={{
                      width: `${(stat.used / stat.total) * 100}%`, height: "100%", borderRadius: 3,
                      background: `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "help":
        return (
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px" }}>Aiuto & Supporto</h3>
            <p style={{ fontSize: 12, color: COLORS.textMuted, margin: "0 0 24px" }}>Hai bisogno di aiuto? Siamo qui per te</p>

            {/* Quick Links */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
              {[
                { icon: "📖", title: "Guide & Tutorial", desc: "Impara ad usare tutte le funzionalità", color: COLORS.purple },
                { icon: "🎬", title: "Video Tutorial", desc: "Guide passo-passo in video", color: COLORS.orange },
                { icon: "💬", title: "Chat Supporto", desc: "Parla con il nostro team", color: "#22C55E" },
                { icon: "📧", title: "Email Supporto", desc: "support@restoviral.ai", color: COLORS.pinkAccent },
              ].map((item, i) => (
                <div key={i} style={{
                  padding: 20, borderRadius: 16, cursor: "pointer",
                  background: `${item.color}08`, border: `1px solid ${item.color}20`,
                  transition: "all 0.15s",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14,
                    background: `${item.color}15`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, marginBottom: 12,
                  }}>{item.icon}</div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: COLORS.textDark, margin: "0 0 4px" }}>{item.title}</p>
                  <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: "0 0 14px" }}>Domande Frequenti</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { q: "Come collego i miei account social?", a: "Vai su Impostazioni → Account Social e clicca su 'Collega' per ogni piattaforma." },
                  { q: "Posso cambiare lo stile di un post dopo averlo creato?", a: "Sì! Puoi modificare lo stile in qualsiasi momento dal calendario editoriale o dalla coda di pubblicazione." },
                  { q: "Quanti contenuti posso generare al mese?", a: "Dipende dal tuo piano. Il piano Pro include 50 post e 15 video al mese." },
                  { q: "Come funziona la CTA per l'app del ristorante?", a: "Attivando il toggle 'App del Ristorante', ogni post includerà automaticamente un invito a scaricare la tua app." },
                  { q: "L'AI pubblica da sola o devo approvare?", a: "Per default i contenuti richiedono approvazione. Puoi attivare la pubblicazione automatica dalle Preferenze AI." },
                ].map((faq, i) => (
                  <div key={i} style={{
                    padding: "14px 18px", borderRadius: 14,
                    background: COLORS.cardBg, border: `1px solid ${COLORS.border}`,
                  }}>
                    <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: "0 0 4px" }}>{faq.q}</p>
                    <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0, lineHeight: 1.5 }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact banner */}
            <div style={{
              marginTop: 24, padding: 22, borderRadius: 18,
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white", display: "flex", alignItems: "center", gap: 16,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16, background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0,
              }}>🚀</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>Hai un problema urgente?</p>
                <p style={{ fontSize: 12, opacity: 0.8, margin: 0 }}>Il nostro team risponde entro 2 ore durante gli orari lavorativi.</p>
              </div>
              <button style={{
                padding: "10px 20px", borderRadius: 12, border: "2px solid rgba(255,255,255,0.3)",
                background: "rgba(255,255,255,0.15)", color: "white",
                fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
              }}>Contattaci →</button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ padding: 8 }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: "0 0 22px" }}>Impostazioni</h2>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 }}>
        {/* Sidebar */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 14,
          border: `1px solid ${COLORS.border}`, height: "fit-content",
        }}>
          {sections.map((s) => (
            <div
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                borderRadius: 12, cursor: "pointer", marginBottom: 4,
                background: activeSection === s.id ? `${COLORS.purple}12` : "transparent",
                color: activeSection === s.id ? COLORS.purple : COLORS.textDark,
                fontWeight: activeSection === s.id ? 700 : 500, fontSize: 13,
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 18 }}>{s.icon}</span>
              {s.label}
            </div>
          ))}
        </div>

        {/* Content */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 28,
          border: `1px solid ${COLORS.border}`,
        }}>
          {renderSection()}
        </div>
      </div>
    </div>
  );
}

// ─── Analytics Page ───
function AnalyticsPage() {
  const weekData = [
    { day: "Lun", posts: 2, engagement: 4.2, reach: 1200 },
    { day: "Mar", posts: 1, engagement: 3.8, reach: 980 },
    { day: "Mer", posts: 3, engagement: 5.1, reach: 1800 },
    { day: "Gio", posts: 2, engagement: 4.5, reach: 1400 },
    { day: "Ven", posts: 1, engagement: 6.2, reach: 2200 },
    { day: "Sab", posts: 2, engagement: 7.8, reach: 3100 },
    { day: "Dom", posts: 1, engagement: 5.4, reach: 2400 },
  ];

  const topPosts = [
    { title: "Smash Burger Weekend", emoji: "🍔", engagement: "8.2%", likes: 342, comments: 56, platform: "Instagram" },
    { title: "Pizza Making Video", emoji: "🍕", engagement: "7.1%", likes: 289, comments: 43, platform: "TikTok" },
    { title: "Gelato Nuovo Gusto", emoji: "🍦", engagement: "6.5%", likes: 215, comments: 31, platform: "Instagram" },
    { title: "Brunch Setup", emoji: "🥐", engagement: "5.8%", likes: 198, comments: 27, platform: "Facebook" },
  ];

  const maxReach = Math.max(...weekData.map((d) => d.reach));

  return (
    <div style={{ padding: 8 }}>
      <div style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Analytics</h2>
        <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>Performance dei tuoi contenuti pubblicati</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 22 }}>
        {[
          { label: "Reach Totale", value: "12.4K", change: "+18%", color: COLORS.purple },
          { label: "Engagement Medio", value: "5.3%", change: "+1.2%", color: COLORS.orange },
          { label: "Click Link in Bio", value: "847", change: "+34%", color: COLORS.pinkAccent },
          { label: "Nuovi Follower", value: "+156", change: "questa sett.", color: "#22C55E" },
        ].map((stat, i) => (
          <div key={i} style={{
            background: COLORS.white, borderRadius: 16, padding: "18px 20px",
            border: `1px solid ${COLORS.border}`,
          }}>
            <p style={{ fontSize: 11, color: COLORS.textMuted, margin: 0, fontWeight: 500 }}>{stat.label}</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: stat.color }}>{stat.value}</span>
              <span style={{
                fontSize: 11, fontWeight: 600, padding: "2px 6px", borderRadius: 6,
                background: stat.change.startsWith("+") ? "#F0FDF4" : COLORS.cream,
                color: stat.change.startsWith("+") ? "#22C55E" : COLORS.textMuted,
              }}>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Reach Chart */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 24,
          border: `1px solid ${COLORS.border}`,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: "0 0 20px" }}>
            Reach Settimanale
          </h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 180 }}>
            {weekData.map((d, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: COLORS.textDark }}>
                  {(d.reach / 1000).toFixed(1)}K
                </span>
                <div style={{
                  width: "100%", borderRadius: 8,
                  height: `${(d.reach / maxReach) * 140}px`,
                  background: `linear-gradient(180deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
                  transition: "height 0.3s",
                  minHeight: 20,
                }} />
                <span style={{ fontSize: 11, fontWeight: 500, color: COLORS.textMuted }}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Posts */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 24,
          border: `1px solid ${COLORS.border}`,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: "0 0 16px" }}>
            Top Post della Settimana
          </h3>
          {topPosts.map((post, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
              borderBottom: i < topPosts.length - 1 ? `1px solid ${COLORS.border}` : "none",
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%",
                background: `${COLORS.purple}15`, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontWeight: 800, color: COLORS.purple,
              }}>{i + 1}</div>
              <span style={{ fontSize: 22 }}>{post.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>{post.title}</p>
                <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "2px 0 0" }}>
                  {post.platform} · ❤️ {post.likes} · 💬 {post.comments}
                </p>
              </div>
              <span style={{
                fontSize: 13, fontWeight: 800, color: COLORS.purple,
              }}>{post.engagement}</span>
            </div>
          ))}
        </div>

        {/* Platform Breakdown */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 24,
          border: `1px solid ${COLORS.border}`,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: "0 0 16px" }}>
            Performance per Piattaforma
          </h3>
          {[
            { name: "Instagram", color: "#E4405F", reach: "6.2K", engagement: "5.8%", posts: 8 },
            { name: "Facebook", color: "#1877F2", reach: "3.8K", engagement: "4.2%", posts: 5 },
            { name: "TikTok", color: "#000", reach: "2.4K", engagement: "6.1%", posts: 3 },
          ].map((p, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "14px 0",
              borderBottom: i < 2 ? `1px solid ${COLORS.border}` : "none",
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 12, background: `${p.color}12`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 800, color: p.color,
              }}>{p.name[0]}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0 }}>{p.name}</p>
                <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0" }}>{p.posts} post questa sett.</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>{p.reach}</p>
                <p style={{ fontSize: 11, color: "#22C55E", fontWeight: 600, margin: "2px 0 0" }}>{p.engagement}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Best Times */}
        <div style={{
          background: COLORS.white, borderRadius: 18, padding: 24,
          border: `1px solid ${COLORS.border}`,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.textDark, margin: "0 0 16px" }}>
            Migliori Orari di Pubblicazione
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {[
              { time: "12:00", label: "Pranzo", score: 92, emoji: "🔥" },
              { time: "18:00", label: "Aperitivo", score: 87, emoji: "⭐" },
              { time: "20:00", label: "Cena", score: 78, emoji: "✨" },
              { time: "10:00", label: "Mattina", score: 65, emoji: "☀️" },
            ].map((slot, i) => (
              <div key={i} style={{
                padding: 14, borderRadius: 14, textAlign: "center",
                background: i === 0 ? `${COLORS.orange}12` : COLORS.cardBg,
                border: `1px solid ${i === 0 ? COLORS.orange : COLORS.border}`,
              }}>
                <span style={{ fontSize: 24 }}>{slot.emoji}</span>
                <p style={{ fontSize: 16, fontWeight: 800, color: COLORS.textDark, margin: "6px 0 2px" }}>{slot.time}</p>
                <p style={{ fontSize: 10, color: COLORS.textMuted, margin: "0 0 6px" }}>{slot.label}</p>
                <div style={{
                  padding: "3px 8px", borderRadius: 6, display: "inline-block",
                  background: `${COLORS.purple}15`, fontSize: 11, fontWeight: 700, color: COLORS.purple,
                }}>Score: {slot.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Inspiration Page ───
function InspirationPage() {
  const [activeCategory, setActiveCategory] = useState("trending");
  const categories = [
    { id: "trending", label: "Trending", icon: "🔥" },
    { id: "food_photo", label: "Food Photography", icon: "📸" },
    { id: "reels", label: "Reels & Video", icon: "🎬" },
    { id: "stories", label: "Stories", icon: "📱" },
    { id: "captions", label: "Captions", icon: "✍️" },
  ];

  const inspirations = [
    { title: "Close-up con vapore", desc: "Scatta il piatto appena uscito dalla cucina con il vapore visibile", emoji: "🍜", style: "Giovanile", engagement: "8.2%" },
    { title: "Flat lay ingredienti", desc: "Disponi gli ingredienti in modo ordinato visti dall'alto", emoji: "🥗", style: "Elegante", engagement: "6.5%" },
    { title: "Before/After prep", desc: "Mostra gli ingredienti crudi e il piatto finito", emoji: "🍳", style: "Informale", engagement: "7.1%" },
    { title: "Chef in action", desc: "Cattura il momento della preparazione in cucina", emoji: "👨‍🍳", style: "Professionale", engagement: "5.8%" },
    { title: "Slow motion pour", desc: "Video in slow motion di salsa o cioccolato che cola", emoji: "🍫", style: "Elegante", engagement: "9.4%" },
    { title: "Customer reaction", desc: "Filma le reazioni dei clienti al primo morso", emoji: "😍", style: "Divertente", engagement: "8.7%" },
    { title: "Time-lapse cucina", desc: "Riprendi tutto il processo di preparazione accelerato", emoji: "⏰", style: "Giovanile", engagement: "7.3%" },
    { title: "Piatto con sfondo naturale", desc: "Porta il piatto all'aperto per luce naturale", emoji: "🌿", style: "Tradizionale", engagement: "5.2%" },
  ];

  return (
    <div style={{ padding: 8 }}>
      <div style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Ispirazione AI</h2>
        <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
          Idee creative generate dall'AI per il tuo tipo di attività
        </p>
      </div>

      {/* Categories */}
      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            style={{
              padding: "10px 18px", borderRadius: RADIUS.xl, border: "none",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              background: activeCategory === c.id ? COLORS.purple : COLORS.white,
              color: activeCategory === c.id ? "white" : COLORS.textDark,
              display: "flex", alignItems: "center", gap: 6,
              boxShadow: activeCategory === c.id ? "none" : SHADOW.sm,
            }}
          >
            <span style={{ fontSize: 14 }}>{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* AI Generated Ideas */}
      <div style={{
        padding: "14px 20px", borderRadius: RADIUS.lg, marginBottom: 20,
        background: `linear-gradient(135deg, ${COLORS.purple}08, ${COLORS.pinkAccent}08)`,
        border: `1px solid ${COLORS.purple}15`, display: "flex", alignItems: "center", gap: 12,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: RADIUS.md,
          background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleLight})`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0,
        }}>🤖</div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.purple, margin: 0 }}>
            Suggerimenti personalizzati per la tua Pizzeria
          </p>
          <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0" }}>
            Basati sui trend del settore food e sul tuo engagement passato
          </p>
        </div>
        <button style={{
          padding: "8px 16px", borderRadius: RADIUS.md, border: "none",
          background: COLORS.purple, color: "white", fontSize: 11, fontWeight: 700,
          cursor: "pointer", fontFamily: "inherit",
        }}>🔄 Rigenera</button>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {inspirations.map((item, i) => (
          <div key={i} style={{
            background: COLORS.white, borderRadius: RADIUS.xl, padding: 22,
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
            transition: "box-shadow 0.2s",
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{
                width: 56, height: 56, borderRadius: RADIUS.lg,
                background: `linear-gradient(135deg, ${COLORS.darkCanvas}, ${COLORS.darkCanvasAlt})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, flexShrink: 0,
              }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: COLORS.textDark, margin: "0 0 4px" }}>{item.title}</p>
                <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0, lineHeight: 1.4 }}>{item.desc}</p>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "flex", gap: 6 }}>
                <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: RADIUS.sm, background: COLORS.cream, color: COLORS.textMuted, fontWeight: 600 }}>
                  {item.style}
                </span>
                <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: RADIUS.sm, background: COLORS.successBg, color: COLORS.success, fontWeight: 600 }}>
                  ~ {item.engagement} engagement
                </span>
              </div>
              <button style={{
                padding: "6px 14px", borderRadius: RADIUS.sm, border: "none",
                background: COLORS.purple, color: "white", fontSize: 10, fontWeight: 700,
                cursor: "pointer", fontFamily: "inherit",
              }}>Usa idea →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Effects Page ───
function EffectsPage() {
  const [activeTab, setActiveTab] = useState("filters");

  const tabs = [
    { id: "filters", label: "Filtri", icon: "🎨" },
    { id: "animations", label: "Animazioni", icon: "✨" },
    { id: "overlays", label: "Overlay Testo", icon: "🔤" },
    { id: "transitions", label: "Transizioni", icon: "🔀" },
    { id: "audio", label: "Audio & Musica", icon: "🎵" },
  ];

  const effects = {
    filters: [
      { name: "Warm Food", desc: "Tonalità calda ideale per piatti caldi", emoji: "🔥", popular: true },
      { name: "Fresh & Clean", desc: "Colori vivaci per insalate e piatti freddi", emoji: "🥬", popular: true },
      { name: "Moody Dark", desc: "Sfondo scuro, luce drammatica", emoji: "🌑", popular: false },
      { name: "Golden Hour", desc: "Luce dorata come al tramonto", emoji: "🌅", popular: true },
      { name: "Vintage Trattoria", desc: "Effetto retrò per locali tradizionali", emoji: "📷", popular: false },
      { name: "Neon Pop", desc: "Colori saturi per fast food e street food", emoji: "💥", popular: false },
    ],
    animations: [
      { name: "Zoom In Reveal", desc: "Zoom progressivo sul piatto", emoji: "🔍", popular: true },
      { name: "Rotating Plate", desc: "Piatto che ruota 360°", emoji: "🔄", popular: true },
      { name: "Steam Rising", desc: "Vapore animato sopra il cibo", emoji: "♨️", popular: false },
      { name: "Bounce Text", desc: "Testo che rimbalza in entrata", emoji: "📝", popular: false },
      { name: "Sparkle Overlay", desc: "Particelle luminose sul piatto", emoji: "✨", popular: true },
      { name: "Slide Comparison", desc: "Prima e dopo con slider", emoji: "↔️", popular: false },
    ],
    overlays: [
      { name: "Price Tag", desc: "Etichetta prezzo stile moderno", emoji: "🏷️", popular: true },
      { name: "Rating Stars", desc: "Stelle di valutazione animate", emoji: "⭐", popular: false },
      { name: "Speech Bubble", desc: "Fumetto con recensione cliente", emoji: "💬", popular: true },
      { name: "Ingredients List", desc: "Lista ingredienti con icone", emoji: "📋", popular: false },
      { name: "Location Pin", desc: "Indicatore mappa del locale", emoji: "📍", popular: true },
      { name: "Promo Banner", desc: "Banner sconto o offerta", emoji: "🎫", popular: true },
    ],
    transitions: [
      { name: "Swipe Cut", desc: "Taglio con swipe laterale", emoji: "👆", popular: true },
      { name: "Fade Through Black", desc: "Dissolvenza con nero", emoji: "⬛", popular: false },
      { name: "Morph", desc: "Transizione fluida tra piatti", emoji: "🔮", popular: true },
      { name: "Zoom Warp", desc: "Zoom veloce con distorsione", emoji: "💫", popular: false },
    ],
    audio: [
      { name: "Sizzle Sound", desc: "Sfrigolio della padella", emoji: "🍳", popular: true },
      { name: "Upbeat Cooking", desc: "Musica allegra da cucina", emoji: "🎶", popular: true },
      { name: "Chill Lounge", desc: "Musica rilassante per ristoranti", emoji: "🎧", popular: false },
      { name: "ASMR Crunch", desc: "Suoni croccanti ravvicinati", emoji: "🥨", popular: true },
    ],
  };

  const currentEffects = effects[activeTab] || [];

  return (
    <div style={{ padding: 8 }}>
      <div style={{ marginBottom: 22 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Effetti & Filtri</h2>
        <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
          Libreria di effetti visivi, animazioni e audio per i tuoi contenuti
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 22 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: "10px 16px", borderRadius: RADIUS.xl, border: "none",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              background: activeTab === t.id ? COLORS.purple : COLORS.white,
              color: activeTab === t.id ? "white" : COLORS.textDark,
              display: "flex", alignItems: "center", gap: 6,
              boxShadow: activeTab === t.id ? "none" : SHADOW.sm,
            }}
          >
            <span style={{ fontSize: 14 }}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Effects Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {currentEffects.map((effect, i) => (
          <div key={i} style={{
            background: COLORS.white, borderRadius: RADIUS.xl, overflow: "hidden",
            border: `1px solid ${COLORS.border}`, cursor: "pointer",
          }}>
            <div style={{
              height: 100,
              background: `linear-gradient(135deg, ${COLORS.darkCanvas}, ${COLORS.darkCanvasAlt})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 40, position: "relative",
            }}>
              {effect.emoji}
              {effect.popular && (
                <div style={{
                  position: "absolute", top: 8, right: 8,
                  padding: "2px 8px", borderRadius: RADIUS.sm,
                  background: COLORS.orange, color: "white",
                  fontSize: 9, fontWeight: 700,
                }}>Popolare</div>
              )}
            </div>
            <div style={{ padding: "14px 16px" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: COLORS.textDark, margin: "0 0 4px" }}>{effect.name}</p>
              <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "0 0 10px" }}>{effect.desc}</p>
              <button style={{
                width: "100%", padding: "8px", borderRadius: RADIUS.sm,
                border: `1px solid ${COLORS.border}`, background: COLORS.cardBg,
                fontSize: 11, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                color: COLORS.purple,
              }}>Applica effetto</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Auth / Login Page ───
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `${COLORS.orange}20`, filter: "blur(80px)" }} />
      <div style={{ position: "absolute", bottom: -100, left: -100, width: 350, height: 350, borderRadius: "50%", background: `${COLORS.pinkAccent}15`, filter: "blur(80px)" }} />

      <div style={{ width: 440, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", margin: "0 auto 16px",
            background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 8px 30px rgba(242,125,66,0.4)",
          }}>
            <span style={{ color: "white", fontWeight: 800, fontSize: 26 }}>R</span>
          </div>
          <h1 style={{ color: "white", fontSize: 28, fontWeight: 800, margin: 0 }}>
            Resto<span style={{ color: COLORS.orange }}>Viral</span> AI
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 6 }}>
            Contenuti social automatici per il tuo locale
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: COLORS.white, borderRadius: 24, padding: 36,
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}>
          {/* Mode Toggle */}
          <div style={{ display: "flex", background: COLORS.cream, borderRadius: 12, padding: 4, marginBottom: 28 }}>
            {[
              { id: "login", label: "Accedi" },
              { id: "register", label: "Registrati" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                style={{
                  flex: 1, padding: "10px", borderRadius: 10, border: "none",
                  fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                  background: mode === m.id ? COLORS.purple : "transparent",
                  color: mode === m.id ? "white" : COLORS.textMuted,
                  transition: "all 0.2s",
                }}
              >{m.label}</button>
            ))}
          </div>

          {/* Form Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "register" && (
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                  Nome completo
                </label>
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Mario Rossi"
                  style={{
                    width: "100%", padding: "12px 14px", borderRadius: 12,
                    border: `1px solid ${COLORS.border}`, fontSize: 14, fontFamily: "inherit",
                    outline: "none", background: COLORS.cardBg, color: COLORS.textDark, boxSizing: "border-box",
                  }}
                />
              </div>
            )}
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Email</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@ristorante.it"
                style={{
                  width: "100%", padding: "12px 14px", borderRadius: 12,
                  border: `1px solid ${COLORS.border}`, fontSize: 14, fontFamily: "inherit",
                  outline: "none", background: COLORS.cardBg, color: COLORS.textDark, boxSizing: "border-box",
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: "100%", padding: "12px 14px", borderRadius: 12,
                  border: `1px solid ${COLORS.border}`, fontSize: 14, fontFamily: "inherit",
                  outline: "none", background: COLORS.cardBg, color: COLORS.textDark, boxSizing: "border-box",
                }}
              />
            </div>
          </div>

          <button
            onClick={() => onLogin(mode === "register" ? "onboarding" : "app")}
            style={{
              width: "100%", padding: "14px", borderRadius: 14, border: "none", marginTop: 24,
              background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
              color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
              boxShadow: "0 4px 20px rgba(242,125,66,0.4)",
            }}
          >
            {mode === "login" ? "Accedi" : "Crea Account"}
          </button>

          {/* Social Login */}
          <div style={{ marginTop: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1, height: 1, background: COLORS.border }} />
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>oppure continua con</span>
              <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              {["Google", "Apple", "Facebook"].map((p) => (
                <button
                  key={p}
                  onClick={() => onLogin(mode === "register" ? "onboarding" : "app")}
                  style={{
                    flex: 1, padding: "10px", borderRadius: 12,
                    border: `1px solid ${COLORS.border}`, background: COLORS.white,
                    fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                    color: COLORS.textDark,
                  }}
                >{p}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Onboarding Wizard ───
function OnboardingWizard({ onComplete }) {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [tone, setTone] = useState("");
  const [connectedSocials, setConnectedSocials] = useState([]);

  const totalSteps = 4;

  const businessTypes = [
    { id: "pizzeria", label: "Pizzeria", emoji: "🍕" },
    { id: "ristorante", label: "Ristorante", emoji: "🍽️" },
    { id: "gelateria", label: "Gelateria", emoji: "🍦" },
    { id: "bar", label: "Bar / Caffetteria", emoji: "☕" },
    { id: "pasticceria", label: "Pasticceria", emoji: "🍰" },
    { id: "pub", label: "Pub / Birreria", emoji: "🍺" },
    { id: "sushi", label: "Sushi Bar", emoji: "🍣" },
    { id: "fastfood", label: "Fast Food", emoji: "🍔" },
  ];

  // Use global STYLE_OPTIONS for tone selection
  const tones = STYLE_OPTIONS;

  const socials = [
    { id: "instagram", name: "Instagram", color: "#E4405F", icon: "📸" },
    { id: "facebook", name: "Facebook", color: "#1877F2", icon: "📘" },
    { id: "tiktok", name: "TikTok", color: "#000000", icon: "🎵" },
  ];

  const toggleSocial = (id) => {
    setConnectedSocials((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px", textAlign: "center" }}>
              Che tipo di locale hai?
            </h2>
            <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", margin: "0 0 28px" }}>
              Questo ci aiuta a personalizzare i contenuti AI per la tua attività
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
              {businessTypes.map((bt) => (
                <div
                  key={bt.id}
                  onClick={() => setBusinessType(bt.id)}
                  style={{
                    padding: "18px 16px", borderRadius: 16, cursor: "pointer",
                    background: businessType === bt.id ? `${COLORS.purple}12` : COLORS.cardBg,
                    border: `2px solid ${businessType === bt.id ? COLORS.purple : COLORS.border}`,
                    display: "flex", alignItems: "center", gap: 12, transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: 30 }}>{bt.emoji}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.textDark }}>{bt.label}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px", textAlign: "center" }}>
              Come si chiama il tuo locale?
            </h2>
            <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", margin: "0 0 28px" }}>
              Il nome apparirà nei contenuti generati
            </p>
            <input
              type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Es: La Pizzeria di Marco"
              style={{
                width: "100%", padding: "16px 18px", borderRadius: 14,
                border: `2px solid ${COLORS.border}`, fontSize: 16, fontFamily: "inherit",
                outline: "none", background: COLORS.cardBg, color: COLORS.textDark, boxSizing: "border-box",
                textAlign: "center",
              }}
            />
            <div style={{
              marginTop: 20, padding: 16, borderRadius: 14, background: `${COLORS.purple}08`,
              border: `1px dashed ${COLORS.purple}40`, textAlign: "center",
            }}>
              <p style={{ fontSize: 12, color: COLORS.textMuted, margin: 0 }}>Anteprima nome nel post:</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: COLORS.textDark, margin: "6px 0 0" }}>
                @{businessName ? businessName.toLowerCase().replace(/\s+/g, "_") : "il_tuo_locale"}
              </p>
            </div>
          </div>
        );
      case 3:
        return (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px", textAlign: "center" }}>
              Qual è il tuo stile preferito?
            </h2>
            <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", margin: "0 0 20px" }}>
              Scegli il tono che ti rappresenta di più — potrai cambiarlo per ogni singolo post anche in seguito
            </p>

            {/* Selectable style cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {tones.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setTone(t.id)}
                  style={{
                    padding: "16px 14px", borderRadius: 14, cursor: "pointer",
                    background: tone === t.id ? `${COLORS.purple}12` : COLORS.cardBg,
                    border: `2px solid ${tone === t.id ? COLORS.purple : COLORS.border}`,
                    textAlign: "center", transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: 26 }}>{t.emoji}</span>
                  <p style={{ fontSize: 13, fontWeight: 700, color: tone === t.id ? COLORS.purple : COLORS.textDark, margin: "6px 0 2px" }}>{t.label}</p>
                  <p style={{ fontSize: 10, color: COLORS.textMuted, margin: 0 }}>{t.desc}</p>
                </div>
              ))}
            </div>

            {/* Info: modifiable later + AI suggestion */}
            <div style={{
              marginTop: 18, padding: 14, borderRadius: 14,
              background: `${COLORS.purple}06`, border: `1px solid ${COLORS.purple}15`,
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>🔄</span>
                <p style={{ fontSize: 11, color: COLORS.textDark, margin: 0, lineHeight: 1.5 }}>
                  <strong>Modificabile in ogni momento</strong> — potrai scegliere uno stile diverso per ogni post nel calendario editoriale e al momento della creazione.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>🤖</span>
                <p style={{ fontSize: 11, color: COLORS.textDark, margin: 0, lineHeight: 1.5 }}>
                  <strong>L'AI ti suggerisce</strong> — in base ai contenuti già generati, l'AI ti consiglierà automaticamente lo stile migliore per variare il tuo feed e mantenere l'engagement alto.
                </p>
              </div>
            </div>

            {/* Mini calendar example */}
            <div style={{
              marginTop: 14, padding: 12, borderRadius: 12,
              background: COLORS.white, border: `1px solid ${COLORS.border}`,
            }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: COLORS.textMuted, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: 0.5 }}>
                Esempio: ogni giorno il suo stile
              </p>
              <div style={{ display: "flex", gap: 6 }}>
                {[
                  { day: "13", emoji: "👔", color: "#3B82F6" },
                  { day: "14", emoji: "✨", color: COLORS.purple },
                  { day: "15", emoji: "🔥", color: COLORS.orange },
                  { day: "16", emoji: "🎉", color: "#F59E0B" },
                  { day: "17", emoji: "😊", color: "#22C55E" },
                ].map((ex, i) => (
                  <div key={i} style={{
                    flex: 1, textAlign: "center", padding: "8px 4px",
                    borderRadius: 10, background: `${ex.color}08`, border: `1px solid ${ex.color}20`,
                  }}>
                    <span style={{ fontSize: 14 }}>{ex.emoji}</span>
                    <p style={{ fontSize: 10, fontWeight: 700, color: ex.color, margin: "2px 0 0" }}>{ex.day}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textDark, margin: "0 0 6px", textAlign: "center" }}>
              Collega i tuoi social
            </h2>
            <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", margin: "0 0 28px" }}>
              Per la pubblicazione automatica dei contenuti
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {socials.map((s) => {
                const isConnected = connectedSocials.includes(s.id);
                return (
                  <div
                    key={s.id}
                    onClick={() => toggleSocial(s.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 16, padding: "18px 20px",
                      borderRadius: 16, cursor: "pointer",
                      background: isConnected ? `${s.color}10` : COLORS.cardBg,
                      border: `2px solid ${isConnected ? s.color : COLORS.border}`,
                      transition: "all 0.15s",
                    }}
                  >
                    <span style={{ fontSize: 28 }}>{s.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>{s.name}</p>
                      <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0" }}>
                        {isConnected ? "Pronto per la connessione OAuth" : "Clicca per collegare"}
                      </p>
                    </div>
                    <div style={{
                      width: 24, height: 24, borderRadius: 8,
                      border: `2px solid ${isConnected ? s.color : COLORS.border}`,
                      background: isConnected ? s.color : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "white", fontSize: 12, fontWeight: 700,
                    }}>
                      {isConnected && "✓"}
                    </div>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: 11, color: COLORS.textMuted, textAlign: "center", marginTop: 16 }}>
              Puoi collegare altri account in seguito dalle Impostazioni
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.cream,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div style={{ width: 520 }}>
        {/* Progress Bar */}
        <div style={{ display: "flex", gap: 6, marginBottom: 32 }}>
          {Array.from({ length: totalSteps }, (_, i) => (
            <div key={i} style={{
              flex: 1, height: 5, borderRadius: 3,
              background: i < step
                ? `linear-gradient(90deg, ${COLORS.purple}, ${COLORS.purpleLight})`
                : COLORS.border,
              transition: "background 0.3s",
            }} />
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 500 }}>Step {step} di {totalSteps}</span>
          <span style={{
            fontSize: 11, padding: "4px 10px", borderRadius: 8, background: COLORS.white,
            color: COLORS.purple, fontWeight: 600,
          }}>✨ Setup Guidato</span>
        </div>

        {/* Card */}
        <div style={{
          background: COLORS.white, borderRadius: 24, padding: 36,
          boxShadow: "0 8px 40px rgba(107,63,160,0.08)",
          border: `1px solid ${COLORS.border}`,
        }}>
          {renderStep()}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
          <button
            onClick={() => step > 1 && setStep(step - 1)}
            style={{
              padding: "10px 20px", borderRadius: 12,
              border: `1px solid ${COLORS.border}`, background: COLORS.white,
              fontSize: 13, fontWeight: 600, cursor: step > 1 ? "pointer" : "default",
              fontFamily: "inherit", color: COLORS.textDark,
              opacity: step > 1 ? 1 : 0.4,
            }}
          >← Indietro</button>
          <button
            onClick={() => step < totalSteps ? setStep(step + 1) : onComplete()}
            style={{
              padding: "10px 24px", borderRadius: 12, border: "none",
              background: `linear-gradient(135deg, ${COLORS.purple}, ${COLORS.purpleDark})`,
              color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
              boxShadow: `0 4px 15px ${COLORS.purple}40`,
            }}
          >{step < totalSteps ? "Avanti →" : "🚀 Inizia!"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── Post Queue / Management Page ───
function QueuePage() {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const queueItems = [
    { id: 1, title: "Smash Burger Weekend", desc: "Il nostro Smash Burger non è solo un panino...", emoji: "🍔", type: "image", platform: ["Instagram", "Facebook"], date: "18 Mar 12:00", status: "scheduled", engagement: null },
    { id: 2, title: "Kitchen Behind Scenes", desc: "Scopri cosa succede dietro le quinte...", emoji: "🎬", type: "video", platform: ["TikTok"], date: "19 Mar 18:00", status: "scheduled", engagement: null },
    { id: 3, title: "Pizza Margherita DOP", desc: "La nostra margherita con pomodoro San Marzano...", emoji: "🍕", type: "image", platform: ["Instagram"], date: "20 Mar 12:30", status: "draft", engagement: null },
    { id: 4, title: "Gelato Artigianale", desc: "Nuovi gusti primavera in arrivo...", emoji: "🍦", type: "image", platform: ["Instagram", "Facebook"], date: "15 Mar 16:00", status: "published", engagement: "5.2%" },
    { id: 5, title: "Cocktail Making Reel", desc: "Il nostro barman ti mostra come...", emoji: "🍸", type: "video", platform: ["TikTok", "Instagram"], date: "14 Mar 20:00", status: "published", engagement: "7.8%" },
    { id: 6, title: "Brunch Domenicale", desc: "Ogni domenica il nostro brunch speciale...", emoji: "🥐", type: "image", platform: ["Facebook"], date: "22 Mar 09:00", status: "scheduled", engagement: null },
    { id: 7, title: "Pasta Carbonara Video", desc: "La vera ricetta romana della carbonara...", emoji: "🍝", type: "video", platform: ["TikTok"], date: "13 Mar 13:00", status: "failed", engagement: null },
    { id: 8, title: "Aperitivo Primavera", desc: "Nuova selezione di aperitivi per la primavera...", emoji: "🌸", type: "image", platform: ["Instagram", "Facebook"], date: "24 Mar 17:30", status: "generating", engagement: null },
  ];

  const statusConfig = {
    scheduled: { label: "Programmato", color: COLORS.purple, bg: "#FAF0FF", icon: "📅" },
    published: { label: "Pubblicato", color: "#22C55E", bg: "#F0FDF4", icon: "✅" },
    draft: { label: "Bozza", color: COLORS.orange, bg: "#FFF7ED", icon: "📝" },
    failed: { label: "Fallito", color: "#EF4444", bg: "#FEF2F2", icon: "❌" },
    generating: { label: "In generazione", color: COLORS.pinkAccent, bg: "#FFF0F6", icon: "✨" },
  };

  const platformColors = {
    Instagram: "#E4405F",
    Facebook: "#1877F2",
    TikTok: "#000000",
  };

  const filteredItems = queueItems.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const filterTabs = [
    { id: "all", label: "Tutti", count: queueItems.length },
    { id: "scheduled", label: "Programmati", count: queueItems.filter((i) => i.status === "scheduled").length },
    { id: "published", label: "Pubblicati", count: queueItems.filter((i) => i.status === "published").length },
    { id: "draft", label: "Bozze", count: queueItems.filter((i) => i.status === "draft").length },
    { id: "failed", label: "Falliti", count: queueItems.filter((i) => i.status === "failed").length },
    { id: "generating", label: "In generazione", count: queueItems.filter((i) => i.status === "generating").length },
  ];

  return (
    <div style={{ padding: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Coda di Pubblicazione</h2>
          <p style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>Gestisci tutti i tuoi post programmati, bozze e pubblicati</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: "8px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
              fontSize: 12, fontFamily: "inherit", background: COLORS.white, color: COLORS.textDark,
              cursor: "pointer", outline: "none", appearance: "none",
            }}
          >
            <option value="date">Ordina per data</option>
            <option value="status">Ordina per stato</option>
            <option value="platform">Ordina per piattaforma</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto" }}>
        {filterTabs.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{
              padding: "8px 14px", borderRadius: 20, border: "none",
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              background: filter === f.id ? COLORS.purple : COLORS.white,
              color: filter === f.id ? "white" : COLORS.textDark,
              display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
              boxShadow: filter === f.id ? "none" : "0 1px 4px rgba(0,0,0,0.06)",
            }}
          >
            {f.label}
            <span style={{
              fontSize: 10, padding: "1px 6px", borderRadius: 10,
              background: filter === f.id ? "rgba(255,255,255,0.25)" : COLORS.cream,
              color: filter === f.id ? "white" : COLORS.textMuted,
            }}>{f.count}</span>
          </button>
        ))}
      </div>

      {/* Queue Table */}
      <div style={{
        background: COLORS.white, borderRadius: 18, border: `1px solid ${COLORS.border}`, overflow: "hidden",
      }}>
        {/* Table Header */}
        <div style={{
          display: "grid", gridTemplateColumns: "48px 1fr 160px 140px 120px 100px 80px",
          padding: "12px 18px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.cardBg,
          gap: 12, alignItems: "center",
        }}>
          {["", "Contenuto", "Piattaforme", "Data", "Stato", "Engage", ""].map((h, i) => (
            <span key={i} style={{ fontSize: 10, fontWeight: 700, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</span>
          ))}
        </div>

        {/* Table Rows */}
        {filteredItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: "grid", gridTemplateColumns: "48px 1fr 160px 140px 120px 100px 80px",
              padding: "14px 18px", borderBottom: `1px solid ${COLORS.border}`,
              gap: 12, alignItems: "center", cursor: "pointer",
              transition: "background 0.1s",
            }}
          >
            {/* Thumbnail */}
            <div style={{
              width: 42, height: 42, borderRadius: 10,
              background: "linear-gradient(135deg, #2D1B4E, #1a1a2e)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
            }}>{item.emoji}</div>

            {/* Content */}
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, margin: 0, display: "flex", alignItems: "center", gap: 6 }}>
                {item.title}
                {item.type === "video" && (
                  <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 4, background: "#FAF0FF", color: COLORS.purple, fontWeight: 600 }}>🎬 Video</span>
                )}
              </p>
              <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 280 }}>
                {item.desc}
              </p>
            </div>

            {/* Platforms */}
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {item.platform.map((p) => (
                <span key={p} style={{
                  fontSize: 10, padding: "3px 8px", borderRadius: 6,
                  background: `${platformColors[p]}12`, color: platformColors[p], fontWeight: 600,
                }}>{p}</span>
              ))}
            </div>

            {/* Date */}
            <span style={{ fontSize: 12, color: COLORS.textDark, fontWeight: 500 }}>{item.date}</span>

            {/* Status */}
            <span style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 8, fontWeight: 600,
              background: statusConfig[item.status].bg, color: statusConfig[item.status].color,
              display: "inline-flex", alignItems: "center", gap: 4, width: "fit-content",
            }}>
              <span style={{ fontSize: 10 }}>{statusConfig[item.status].icon}</span>
              {statusConfig[item.status].label}
            </span>

            {/* Engagement */}
            <span style={{ fontSize: 12, fontWeight: 700, color: item.engagement ? "#22C55E" : COLORS.textMuted }}>
              {item.engagement || "—"}
            </span>

            {/* Actions */}
            <div style={{ display: "flex", gap: 6 }}>
              <button style={{
                width: 30, height: 30, borderRadius: 8, border: `1px solid ${COLORS.border}`,
                background: COLORS.cardBg, cursor: "pointer", fontSize: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>✏️</button>
              <button style={{
                width: 30, height: 30, borderRadius: 8, border: `1px solid ${COLORS.border}`,
                background: COLORS.cardBg, cursor: "pointer", fontSize: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Notification Panel Component ───
function NotificationPanel({ isOpen, onClose, onNavigate }) {
  if (!isOpen) return null;

  const notifications = [
    { id: 1, type: "success", title: "Post pubblicato", desc: "Smash Burger Weekend è live su Instagram", time: "2 min fa", read: false, navigateTo: "analytics" },
    { id: 2, type: "ai", title: "Contenuto generato", desc: "Nuovo video 'Kitchen Behind Scenes' pronto per la revisione", time: "15 min fa", read: false, navigateTo: "queue" },
    { id: 3, type: "warning", title: "Pubblicazione fallita", desc: "Errore OAuth su TikTok — riconnetti l'account", time: "1h fa", read: false, navigateTo: "settings" },
    { id: 4, type: "info", title: "Piano editoriale", desc: "Il piano di Aprile è pronto per essere generato", time: "3h fa", read: true, navigateTo: "calendar" },
    { id: 5, type: "success", title: "Post pubblicato", desc: "Gelato Artigianale è live su Facebook", time: "5h fa", read: true, navigateTo: "analytics" },
  ];

  const typeConfig = {
    success: { color: "#22C55E", icon: "✅" },
    ai: { color: COLORS.purple, icon: "✨" },
    warning: { color: "#EF4444", icon: "⚠️" },
    info: { color: COLORS.orange, icon: "ℹ️" },
  };

  return (
    <div style={{
      position: "fixed", top: 68, right: 20, width: 360, maxHeight: "70vh",
      background: COLORS.white, borderRadius: 18, boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
      border: `1px solid ${COLORS.border}`, zIndex: 200, overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>Notifiche</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ fontSize: 11, color: COLORS.purple, fontWeight: 600, cursor: "pointer" }}>Segna tutte lette</span>
          <button onClick={onClose} style={{
            width: 24, height: 24, borderRadius: 6, border: `1px solid ${COLORS.border}`,
            background: COLORS.cream, cursor: "pointer", fontSize: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>
      </div>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {notifications.map((n) => (
          <div key={n.id} onClick={() => { if (onNavigate && n.navigateTo) { onNavigate(n.navigateTo); onClose(); } }} style={{
            display: "flex", gap: 12, padding: "14px 20px",
            borderBottom: `1px solid ${COLORS.border}`,
            background: n.read ? "transparent" : `${COLORS.purple}05`,
            cursor: n.navigateTo ? "pointer" : "default",
            transition: "background 0.1s",
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: `${typeConfig[n.type].color}15`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
            }}>{typeConfig[n.type].icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: COLORS.textDark, margin: 0 }}>{n.title}</p>
                {!n.read && <div style={{ width: 7, height: 7, borderRadius: "50%", background: COLORS.purple }} />}
              </div>
              <p style={{ fontSize: 11, color: COLORS.textMuted, margin: "3px 0 0", lineHeight: 1.4 }}>{n.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                <span style={{ fontSize: 10, color: COLORS.textMuted, opacity: 0.7 }}>{n.time}</span>
                {n.navigateTo && (
                  <span style={{ fontSize: 10, color: COLORS.purple, fontWeight: 600 }}>Vai →</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Toast Component ───
function Toast({ message, type, visible }) {
  if (!visible) return null;
  const colors = {
    success: { bg: "#22C55E", icon: "✅" },
    error: { bg: "#EF4444", icon: "❌" },
    info: { bg: COLORS.purple, icon: "ℹ️" },
    warning: { bg: COLORS.orange, icon: "⚠️" },
  };
  const c = colors[type] || colors.info;
  return (
    <div style={{
      position: "fixed", bottom: 30, right: 30, zIndex: 300,
      display: "flex", alignItems: "center", gap: 10,
      padding: "14px 22px", borderRadius: 14,
      background: c.bg, color: "white", fontSize: 13, fontWeight: 600,
      boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
      animation: "fadeIn 0.3s ease",
      fontFamily: "'Inter', sans-serif",
    }}>
      <span style={{ fontSize: 16 }}>{c.icon}</span>
      {message}
    </div>
  );
}

// ─── Confirm Modal ───
function ConfirmModal({ isOpen, title, message, onConfirm, onCancel }) {
  if (!isOpen) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 400,
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{
        width: 400, background: COLORS.white, borderRadius: 20, padding: 32,
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 16, margin: "0 auto 16px",
          background: `${COLORS.orange}15`, display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28,
        }}>⚠️</div>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.textDark, textAlign: "center", margin: "0 0 8px" }}>
          {title}
        </h3>
        <p style={{ fontSize: 13, color: COLORS.textMuted, textAlign: "center", margin: "0 0 24px", lineHeight: 1.5 }}>
          {message}
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onCancel} style={{
            flex: 1, padding: "12px", borderRadius: 12, border: `1px solid ${COLORS.border}`,
            background: COLORS.white, color: COLORS.textDark, fontSize: 13, fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
          }}>Annulla</button>
          <button onClick={onConfirm} style={{
            flex: 1, padding: "12px", borderRadius: 12, border: "none",
            background: `linear-gradient(135deg, ${COLORS.orange}, ${COLORS.pinkAccent})`,
            color: "white", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          }}>Conferma</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ───
export default function RestoViralAI() {
  const [appState, setAppState] = useState("auth"); // "auth" | "onboarding" | "app"
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState({ message: "", type: "success" });
  const [showConfirm, setShowConfirm] = useState(false);
  const [showAILoading, setShowAILoading] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);

  const triggerAIGeneration = (message) => {
    setShowAILoading(true);
    setAiProgress(0);
    const steps = [15, 35, 55, 78, 95, 100];
    steps.forEach((p, i) => {
      setTimeout(() => {
        setAiProgress(p);
        if (p === 100) {
          setTimeout(() => {
            setShowAILoading(false);
            setAiProgress(0);
            triggerToast("Contenuto generato con successo!", "success");
          }, 600);
        }
      }, (i + 1) * 1200);
    });
  };

  const triggerToast = (message, type) => {
    setToastMsg({ message, type });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLogin = (destination) => {
    setAppState(destination);
    if (destination === "app") {
      triggerToast("Benvenuta, Ludovica!", "success");
    }
  };

  // Auth Screen
  if (appState === "auth") {
    return <AuthPage onLogin={handleLogin} />;
  }

  // Onboarding
  if (appState === "onboarding") {
    return (
      <OnboardingWizard
        onComplete={() => {
          setAppState("app");
          triggerToast("Setup completato! Benvenuta su RestoViral AI", "success");
        }}
      />
    );
  }

  const renderPage = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardPage onNavigate={(tab) => setActiveTab(tab)} />;
      case "create":
        return <CreateVideoPage onNavigate={(tab) => setActiveTab(tab)} />;
      case "inspiration":
        return <InspirationPage />;
      case "effects":
        return <EffectsPage />;
      case "calendar":
        return <CalendarPage />;
      case "publish":
        return <PublishPage />;
      case "queue":
        return <QueuePage />;
      case "library":
        return <LibraryPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
        background: COLORS.cream,
        minHeight: "100vh",
        color: COLORS.textDark,
      }}
    >
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <Topbar
        activeTab={activeTab}
        onNotificationClick={() => setShowNotifications(!showNotifications)}
        onNavigate={(tab) => setActiveTab(tab)}
        onLogout={() => { setAppState("auth"); setActiveTab("dashboard"); }}
      />
      <div style={{ marginLeft: 82, marginTop: 68, padding: 24 }}>{renderPage()}</div>

      {/* Overlay Components */}
      <AIGeneratingOverlay isVisible={showAILoading} message="Stiamo creando il tuo contenuto perfetto..." progress={aiProgress} />
      <NotificationPanel isOpen={showNotifications} onClose={() => setShowNotifications(false)} onNavigate={(tab) => setActiveTab(tab)} />
      <Toast message={toastMsg.message} type={toastMsg.type} visible={showToast} />
      <ConfirmModal
        isOpen={showConfirm}
        title="Conferma pubblicazione"
        message="Stai per pubblicare questo contenuto su Instagram e Facebook. Vuoi procedere?"
        onConfirm={() => { setShowConfirm(false); triggerToast("Post pubblicato con successo!", "success"); }}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}
