import { COLORS } from "../theme.js";

function InfoCard({ title, children }) {
  return (
    <div style={{ background: COLORS.surface, borderRadius: 20, padding: 20, marginBottom: 16 }}>
      <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.textLight }}>{title}</div>
      <div style={{ marginTop: 10 }}>{children}</div>
    </div>
  );
}

function Link({ children, href }) {
  return (
    <a
      href={href}
      style={{
        display: "block",
        fontSize: 14,
        fontWeight: 600,
        color: COLORS.accent,
        textDecoration: "none",
        padding: "6px 0",
      }}
    >
      {children}
    </a>
  );
}

export default function AboutScreen({ onBack }) {
  return (
    <div className="screen" style={{ padding: "0 24px", overflowY: "auto" }}>
      <button onClick={onBack} style={{ color: COLORS.textMuted, fontSize: 14, padding: "12px 0 4px" }}>
        ← Back
      </button>

      <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.textLight, marginTop: 4, marginBottom: 22 }}>
        About & Support
      </div>

      <InfoCard title="A gentle pause, not a cure">
        <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.5, margin: 0 }}>
          Pocket Reset offers short, calming exercises to help you take a 60-second break. It is a
          self-help wellbeing tool — not medical treatment, and not a substitute for professional
          care, diagnosis, or therapy.
        </p>
      </InfoCard>

      <InfoCard title="If you're struggling right now">
        <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.5, margin: 0 }}>
          You don't have to go through it alone. If things feel overwhelming or unsafe, please reach
          out:
        </p>
        <p style={{ fontSize: 14, color: COLORS.textLight, lineHeight: 1.4, marginTop: 14 }}>
          • Samaritans (UK) — free, 24/7, any time
        </p>
        <a
          href="tel:116123"
          style={{
            display: "block",
            textAlign: "center",
            background: COLORS.accent,
            color: COLORS.bg,
            fontSize: 15,
            fontWeight: 600,
            padding: 12,
            borderRadius: 14,
            textDecoration: "none",
            marginTop: 10,
          }}
        >
          Call 116 123
        </a>
        <p style={{ fontSize: 14, color: COLORS.textLight, lineHeight: 1.55, marginTop: 14 }}>
          • NHS 111 — urgent mental health help
          <br />• In an emergency, call 999 (or your local emergency number)
        </p>
      </InfoCard>

      <InfoCard title="Your privacy">
        <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.5, margin: 0 }}>
          No ads. No accounts. No tracking. Pocket Reset works fully offline and never sends your
          information anywhere. Anything you type stays on your device.
        </p>
      </InfoCard>

      <InfoCard title="Brought to you by Alpha IT Solutions">
        <img
          src="alpha_logo.png"
          alt="Alpha IT Solutions"
          style={{ width: "100%", height: 88, objectFit: "contain" }}
        />
        <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.5, marginTop: 14 }}>
          Pocket Reset is a free wellbeing app from Alpha IT Solutions, a UK IT and software studio.
          We build calm, useful things.
        </p>
        <div style={{ marginTop: 12 }}>
          <Link href="https://alphaitsolutions.uk">🌐&nbsp; alphaitsolutions.uk</Link>
          <Link href="tel:07859610930">📱&nbsp; 07859 610930</Link>
          <Link href="tel:02037401223">☎&nbsp; 020 3740 1223</Link>
          <Link href="mailto:robert@alphaitsolutions.info">✉️&nbsp; robert@alphaitsolutions.info</Link>
        </div>
      </InfoCard>

      <div style={{ fontSize: 12, color: "#546E7A", lineHeight: 1.5, margin: "8px 0 28px" }}>
        Made with care for anyone who needs a moment.
        <br />
        Pocket Reset · version 1.0
      </div>
    </div>
  );
}
