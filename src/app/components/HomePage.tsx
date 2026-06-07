import { motion } from "motion/react";
import {
  Scale, BookOpen, FileText, Award, Users, Globe,
  ChevronRight, Star, Shield, Clock, CheckCircle, ArrowRight
} from "lucide-react";

type Page =
  | "home" | "dashboard" | "timeline" | "research"
  | "memorial" | "coach" | "storage" | "gallery"
  | "admin" | "notifications";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const GRAD_IMG =
  "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780750472/EN-HD_rsbbo0.png";

const leadership = [
  {
    name: "Miss Benta",
    image: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780763392/benta_byk7vy.png",
    initial: "K",
    role: "Team Coordinator",
    org: "Kisii University School of Law",
    responsibilities: ["Research Oversight", "Memorial Supervision", "Quality Assurance"],
    accent: "#D4A017",
  },
  {
    name: "Mr.Kingsley",
    image: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1779281291/H2_ql7wso.jpg",
    initial: "K",
    role: "Moot Coordinator",
    org: "Kisii University School of Law",
    responsibilities: ["Team Management", "Scheduling", "Progress Monitoring"],
    accent: "#1E7D32",
  },
  {
    name: "Mr Jasper Lubeto, MCIArb, CS, CPA(K)",
    image: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780763539/lubeto_x9fryw.jpg",
    initial: "L",
    role: "Lead Coach",
    org: "TLO Advocates LLP",
    responsibilities: ["Advocacy Training", "Memorial Review", "Oral Hearings"],
    accent: "#4A5568",
  },
];

const team = [
  {
    name: "Asaya Lydiah",
    image: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780762092/h2_rekobt.jpg",
    initial: "AL",
    role: "Mooter & Researcher",
    specialization: "International Humanitarian Law",
    bio: "Dedicated researcher specialising in IHL, the Geneva Conventions, and the Rome Statute. Combines rigorous legal analysis with compelling oral advocacy.",
  },
  {
    name: "Emmaculate Magoma",
    image: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780762994/emma_llfk37.jpg",
    initial: "EM",
    role: "Mooter & Researcher",
    specialization: "Human Rights & International Criminal Justice",
    bio: "Expert in human rights law and international criminal proceedings. Brings precision and depth to memorial drafting and courtroom advocacy.",
  },
];

const features = [
  { icon: FileText, label: "Memorial Workspace", desc: "Draft, version, and collaborate on prosecution and defence memorials", page: "memorial" as Page },
  { icon: BookOpen, label: "Research Hub", desc: "Access Geneva Conventions, Rome Statute, ICC cases and more", page: "research" as Page },
  { icon: Award, label: "Coach Review Centre", desc: "Structured review workflow with approval and revision tracking", page: "coach" as Page },
  { icon: Users, label: "Team Dashboard", desc: "Real-time progress tracking with live countdown timers", page: "dashboard" as Page },
  { icon: Globe, label: "Competition Timeline", desc: "Interactive Gantt-style milestones from draft to competition", page: "timeline" as Page },
  { icon: Shield, label: "Admin Panel", desc: "Role-based permissions for coordinator, coach, and members", page: "admin" as Page },
];

/* ── Animated SVG background ── */
function HeroBg() {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {/* Africa silhouette outline */}
      <g opacity="0.045" stroke="#D4A017" strokeWidth="1" fill="none">
        <ellipse cx="600" cy="420" rx="180" ry="250" />
        <ellipse cx="600" cy="420" rx="120" ry="175" />
        <line x1="420" y1="420" x2="780" y2="420" />
        <line x1="600" y1="170" x2="600" y2="670" />
        <line x1="473" y1="243" x2="727" y2="597" />
        <line x1="727" y1="243" x2="473" y2="597" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={i}
            cx={600 + 180 * Math.cos((i * Math.PI * 2) / 12)}
            cy={420 + 250 * Math.sin((i * Math.PI * 2) / 12)}
            r="5"
            fill="#D4A017"
          />
        ))}
        {Array.from({ length: 8 }, (_, i) => {
          const x1 = 600 + 180 * Math.cos((i * Math.PI * 2) / 8);
          const y1 = 420 + 250 * Math.sin((i * Math.PI * 2) / 8);
          const x2 = 600 + 120 * Math.cos(((i + 4) * Math.PI * 2) / 8);
          const y2 = 420 + 175 * Math.sin(((i + 4) * Math.PI * 2) / 8);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      {/* Network dots */}
      <g opacity="0.06" fill="#D4A017">
        {[[120, 100], [900, 150], [80, 600], [1100, 500], [350, 700], [850, 680], [200, 350], [980, 300]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" />
        ))}
      </g>
      {/* Justice scale watermark */}
      <text x="950" y="700" fontSize="320" opacity="0.025" fill="#D4A017" fontFamily="serif">⚖</text>
    </svg>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8F7F3" }}>

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ backgroundColor: "#0A2342" }}
      >
        <HeroBg />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(125deg,rgba(10,35,66,0.98) 0%,rgba(10,35,66,0.88) 55%,rgba(20,55,100,0.92) 100%)",
          }}
        />

        {/* Left stripe */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: "#D4A017" }} />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 py-28 grid lg:grid-cols-2 gap-14 items-center w-full">

          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12" style={{ backgroundColor: "#D4A017" }} />
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#D4A017",
                }}
              >
                Kisii University · School of Law
              </span>
            </div>

            {/* Title */}
            <h1
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                fontWeight: 800,
                color: "#F8F7F3",
                lineHeight: 1.12,
                marginBottom: "1.5rem",
              }}
            >
              Great Lakes{" "}
              <span style={{ color: "#D4A017" }}>Moot Court</span>
              <br />
              Competition <span style={{ color: "#D4A017" }}>2026</span>
            </h1>

            {/* Mission */}
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.7,
                color: "rgba(248,247,243,0.72)",
                maxWidth: "520px",
                marginBottom: "2.25rem",
              }}
            >
              Advancing excellence in International Humanitarian Law, Human
              Rights, and International Criminal Justice through advocacy,
              research, innovation, and oral advocacy.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-12">
              <button
                onClick={() => onNavigate("dashboard")}
                className="flex items-center gap-2.5 px-6 py-3 rounded transition-all duration-200 hover:brightness-110 hover:-translate-y-px"
                style={{
                  backgroundColor: "#D4A017",
                  color: "#0A2342",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  letterSpacing: "0.02em",
                }}
              >
                Open Dashboard <ChevronRight size={15} />
              </button>
              <button
                onClick={() => onNavigate("research")}
                className="flex items-center gap-2.5 px-6 py-3 rounded transition-all duration-200 hover:bg-white/10"
                style={{
                  border: "1.5px solid rgba(212,160,23,0.55)",
                  color: "#D4A017",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                }}
              >
                Research Hub <BookOpen size={15} />
              </button>
              <button
                onClick={() => onNavigate("memorial")}
                className="flex items-center gap-2.5 px-6 py-3 rounded transition-all duration-200 hover:bg-white/10"
                style={{
                  border: "1.5px solid rgba(248,247,243,0.2)",
                  color: "rgba(248,247,243,0.82)",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                }}
              >
                Memorial Workspace <FileText size={15} />
              </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              {[
                { label: "Competition", value: "2026" },
                { label: "Focus Areas", value: "IHL · ICJ" },
                { label: "Team", value: "5 Members" },
                { label: "Memorials", value: "3 Drafted" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "#D4A017",
                      lineHeight: 1.2,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "10.5px",
                      color: "rgba(248,247,243,0.45)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginTop: "3px",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column – image card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Gold glow halo */}
              <div
                className="absolute -inset-4 rounded-2xl opacity-25 blur-2xl"
                style={{ background: "radial-gradient(ellipse, #D4A017 0%, transparent 70%)" }}
              />

              <div
                className="relative rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(212,160,23,0.35)" }}
              >
                <img
                  src={GRAD_IMG}
                  alt="Kisii University law graduates in academic dress"
                  className="w-full object-cover"
                  style={{ height: "420px" }}
                />
                {/* Gradient overlay on image */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,35,66,0.75) 0%, transparent 50%)",
                  }}
                />

                {/* Caption card */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-5"
                  style={{ backdropFilter: "blur(12px)" }}
                >
                  <div
                    className="rounded-lg px-4 py-3"
                    style={{
                      backgroundColor: "rgba(10,35,66,0.75)",
                      border: "1px solid rgba(212,160,23,0.3)",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Award size={16} style={{ color: "#D4A017", flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "13px",
                          color: "#F8F7F3",
                          fontWeight: 500,
                        }}
                      >
                        Representing Kisii University in IHL &amp; Human Rights Advocacy
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -top-4 -right-4 rounded-full px-4 py-2 flex items-center gap-2"
                style={{ backgroundColor: "#D4A017", boxShadow: "0 8px 24px rgba(212,160,23,0.4)" }}
              >
                <Scale size={13} style={{ color: "#0A2342" }} />
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    fontWeight: 800,
                    color: "#0A2342",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  GL Moot 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, #D4A017, transparent)" }} />
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              color: "rgba(212,160,23,0.5)",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            scroll
          </span>
        </motion.div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="py-24 px-6 sm:px-10" style={{ backgroundColor: "#F8F7F3" }}>
        <div className="max-w-7xl mx-auto">
          <SectionLabel label="Leadership" dark={false} />
          <div className="mt-3 mb-14 flex items-end justify-between flex-wrap gap-4">
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0A2342",
                fontSize: "clamp(1.6rem,3vw,2.2rem)",
                fontWeight: 800,
              }}
            >
              Guiding the Team
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "#4A5568",
                maxWidth: "420px",
              }}
            >
              Expert leadership combining academic excellence with professional legal experience at TLO Advocates LLP.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
                style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
              >
                {/* Accent band */}
                <div className="h-1.5" style={{ backgroundColor: l.accent }} />

                <div className="p-6">
                  {/* Avatar row */}
                  <div className="flex items-center gap-4 mb-5">
                    {l.image ? (
                      <img
                        src={l.image}
                        alt={l.name}
                        className="w-14 h-14 rounded-full flex-shrink-0 object-cover"
                        style={{ border: `2.5px solid ${l.accent}` }}
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = "none";
                          const fallback = target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = "flex";
                        }}
                      />
                    ) : null}
                    <div
                      className="w-14 h-14 rounded-full items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: l.accent,
                        color: l.accent === "#4A5568" ? "#F8F7F3" : "#0A2342",
                        display: l.image ? "none" : "flex",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontSize: "1.3rem",
                          fontWeight: 800,
                        }}
                      >
                        {l.initial}
                      </span>
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "Playfair Display, serif",
                          color: "#0A2342",
                          fontWeight: 800,
                          fontSize: "1.1rem",
                        }}
                      >
                        {l.name}
                      </h3>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568", marginTop: "1px" }}>
                        {l.role}
                      </p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11.5px", color: l.accent, fontWeight: 600, marginTop: "1px" }}>
                        {l.org}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px mb-5" style={{ backgroundColor: "rgba(10,35,66,0.07)" }} />

                  {/* Responsibilities */}
                  <ul className="space-y-2.5">
                    {l.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-center gap-2.5"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: l.accent }}
                        />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM MEMBERS ── */}
      <section className="py-24 px-6 sm:px-10" style={{ backgroundColor: "#0A2342" }}>
        <div className="max-w-7xl mx-auto">
          <SectionLabel label="Team Members" dark />
          <div className="mt-3 mb-14">
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#F8F7F3",
                fontSize: "clamp(1.6rem,3vw,2.2rem)",
                fontWeight: 800,
              }}
            >
              Our Advocates
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-xl p-8 hover:shadow-2xl transition-all duration-300"
                style={{ backgroundColor: "#112d52", border: "1px solid rgba(212,160,23,0.18)" }}
              >
                {/* Avatar */}
                <div className="flex items-center gap-5 mb-6">
                  {m.image ? (
                    <img
                      src={m.image}
                      alt={m.name}
                      className="w-16 h-16 rounded-full flex-shrink-0 object-cover"
                      style={{ border: "2.5px solid #D4A017" }}
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.style.display = "none";
                        const fallback = target.nextElementSibling as HTMLElement;
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className="w-16 h-16 rounded-full items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg,#D4A017 0%,#b8860b 100%)",
                      color: "#0A2342",
                      display: m.image ? "none" : "flex",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontSize: "1.4rem",
                        fontWeight: 800,
                      }}
                    >
                      {m.initial}
                    </span>
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "Playfair Display, serif",
                        color: "#F8F7F3",
                        fontWeight: 800,
                        fontSize: "1.15rem",
                      }}
                    >
                      {m.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "13px",
                        color: "#D4A017",
                        fontWeight: 600,
                        marginTop: "2px",
                      }}
                    >
                      {m.role}
                    </p>
                  </div>
                </div>

                {/* Specialization badge */}
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs mb-4"
                  style={{
                    backgroundColor: "rgba(212,160,23,0.12)",
                    color: "#D4A017",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    border: "1px solid rgba(212,160,23,0.28)",
                  }}
                >
                  {m.specialization}
                </span>

                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "rgba(248,247,243,0.66)",
                    lineHeight: 1.65,
                  }}
                >
                  {m.bio}
                </p>

                {/* Stars */}
                <div className="mt-5 flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, j) => (
                    <Star key={j} size={12} fill="#D4A017" color="#D4A017" />
                  ))}
                  <span
                    className="ml-2 text-xs"
                    style={{ fontFamily: "Inter, sans-serif", color: "rgba(248,247,243,0.35)" }}
                  >
                    Elite Advocate
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-6 sm:px-10" style={{ backgroundColor: "#F8F7F3" }}>
        <div className="max-w-7xl mx-auto">
          <SectionLabel label="Platform Features" dark={false} />
          <div className="mt-3 mb-14 flex items-end justify-between flex-wrap gap-4">
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0A2342",
                fontSize: "clamp(1.6rem,3vw,2.2rem)",
                fontWeight: 800,
              }}
            >
              Your Digital Command Centre
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "#4A5568",
                maxWidth: "380px",
              }}
            >
              Everything the team needs—from research to final submission—in one secure platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.button
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => onNavigate(f.page)}
                className="text-left group rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(10,35,66,0.08)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-lg mb-4 flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212,160,23,0.1)" }}
                >
                  <f.icon size={20} style={{ color: "#D4A017" }} />
                </div>
                <h4
                  style={{
                    fontFamily: "Playfair Display, serif",
                    color: "#0A2342",
                    fontWeight: 700,
                    marginBottom: "6px",
                    fontSize: "1rem",
                  }}
                >
                  {f.label}
                </h4>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    color: "#4A5568",
                    lineHeight: 1.55,
                  }}
                >
                  {f.desc}
                </p>
                <div
                  className="mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    color: "#D4A017",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  Open <ArrowRight size={13} />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK ACTIONS BANNER ── */}
      <section
        className="py-16 px-6 sm:px-10"
        style={{ backgroundColor: "#0A2342", borderTop: "1px solid rgba(212,160,23,0.15)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#F8F7F3",
                fontWeight: 800,
                fontSize: "1.5rem",
              }}
            >
              Competition begins in{" "}
              <span style={{ color: "#D4A017" }}>121 days</span>
            </h3>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "rgba(248,247,243,0.55)",
                marginTop: "4px",
              }}
            >
              5 October 2026 · Track every milestone and stay on schedule
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate("dashboard")}
              className="px-5 py-2.5 rounded text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}
            >
              View Dashboard
            </button>
            <button
              onClick={() => onNavigate("timeline")}
              className="px-5 py-2.5 rounded text-sm font-semibold hover:bg-white/10 transition-colors"
              style={{
                border: "1px solid rgba(212,160,23,0.35)",
                color: "#D4A017",
                fontFamily: "Inter, sans-serif",
              }}
            >
              View Timeline
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 px-6 sm:px-10"
        style={{ backgroundColor: "#07192f", borderTop: "1px solid rgba(212,160,23,0.12)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#D4A017" }}
            >
              <Scale size={14} style={{ color: "#0A2342" }} />
            </div>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                color: "rgba(248,247,243,0.55)",
              }}
            >
              Great Lakes Moot Court 2026 · Kisii University School of Law
            </span>
          </div>
          <div className="flex items-center gap-4">
            {(["Dashboard", "Timeline", "Research", "Admin"] as const).map((p) => (
              <button
                key={p}
                onClick={() =>
                  onNavigate(p.toLowerCase() as Page)
                }
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "rgba(248,247,243,0.35)",
                }}
                className="hover:text-yellow-400 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ label, dark }: { label: string; dark: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-px w-10" style={{ backgroundColor: "#D4A017" }} />
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#D4A017",
        }}
      >
        {label}
      </span>
    </div>
  );
}