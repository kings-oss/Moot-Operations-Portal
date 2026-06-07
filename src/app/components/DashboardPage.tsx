import { useState, useEffect } from "react";
import {
  Clock, FileText, BookOpen, Calendar, TrendingUp,
  CheckCircle, AlertCircle, Upload, MessageSquare, ArrowRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend
} from "recharts";

type Page = "timeline" | "memorial" | "research" | "coach";

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
}

/* ── Countdown hook ── */
function useCountdown(targetDate: string) {
  const calc = () => {
    const diff = new Date(targetDate).getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      seconds: Math.floor((diff % 60_000) / 1_000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return t;
}

/* ── Countdown card ── */
function CountdownCard({
  title, subtitle, date, accent, icon: Icon,
}: {
  title: string; subtitle: string; date: string; accent: string; icon: React.ElementType;
}) {
  const t = useCountdown(date);
  const units = [
    { label: "Days", val: t.days },
    { label: "Hrs", val: t.hours },
    { label: "Min", val: t.minutes },
    { label: "Sec", val: t.seconds },
  ];
  return (
    <div
      className="rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
      style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
    >
      {/* Accent band */}
      <div className="h-1" style={{ backgroundColor: accent }} />
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-5">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${accent}18` }}
          >
            <Icon size={17} style={{ color: accent }} />
          </div>
          <div className="min-w-0">
            <p
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0A2342",
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: 1.3,
              }}
            >
              {title}
            </p>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "11.5px",
                color: "#4A5568",
                marginTop: "2px",
              }}
            >
              {subtitle}
            </p>
          </div>
        </div>

        {/* Digits */}
        <div className="grid grid-cols-4 gap-2">
          {units.map(({ label, val }) => (
            <div
              key={label}
              className="text-center rounded-lg py-2.5 px-1"
              style={{ backgroundColor: "#F8F7F3" }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: accent,
                  lineHeight: 1,
                }}
              >
                {String(val).padStart(2, "0")}
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "9.5px",
                  color: "#4A5568",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginTop: "4px",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Progress bar ── */
function ProgressBar({
  label, value, sublabel, accent = "#D4A017",
}: {
  label: string; value: number; sublabel?: string; accent?: string;
}) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex items-center justify-between mb-1">
        <span
          style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#0A2342", fontWeight: 600 }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "13px",
            color: accent,
            fontWeight: 700,
          }}
        >
          {value}%
        </span>
      </div>
      {sublabel && (
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "12px",
            color: "#4A5568",
            marginBottom: "6px",
            lineHeight: 1.4,
          }}
        >
          {sublabel}
        </p>
      )}
      <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#e8e6e0" }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: accent }}
        />
      </div>
    </div>
  );
}

const weeklyData = [
  { day: "Mon", research: 3, drafting: 1 },
  { day: "Tue", research: 2, drafting: 4 },
  { day: "Wed", research: 1, drafting: 2 },
  { day: "Thu", research: 3, drafting: 4 },
  { day: "Fri", research: 2, drafting: 3 },
  { day: "Sat", research: 4, drafting: 4 },
  { day: "Sun", research: 1, drafting: 1 },
];

const progressTrend = [
  { week: "W1", Prosecution: 10, Defence: 5, Oral: 0 },
  { week: "W2", Prosecution: 20, Defence: 12, Oral: 0 },
  { week: "W3", Prosecution: 32, Defence: 22, Oral: 5 },
  { week: "W4", Prosecution: 45, Defence: 38, Oral: 25 },
];

const activity = [
  { type: "upload", msg: "Prosecution Memorial Draft v2 uploaded", by: "Asaya Lydiah", when: "2h ago", color: "#D4A017", Icon: Upload },
  { type: "review", msg: "Coach review completed on Preliminary Brief", by: "Mr. Lubeto", when: "5h ago", color: "#1E7D32", Icon: CheckCircle },
  { type: "note", msg: "Research note added: Tallinn Manual §47", by: "Emmaculate Magoma", when: "1d ago", color: "#4A5568", Icon: BookOpen },
  { type: "approve", msg: "Section I (Jurisdiction) approved", by: "Kingsley", when: "1d ago", color: "#1E7D32", Icon: CheckCircle },
  { type: "comment", msg: "Coach comment on Defence Brief Part II", by: "Mr. Lubeto", when: "2d ago", color: "#F59E0B", Icon: MessageSquare },
];

const upcomingDeadlines = [
  { label: "Internal Draft", date: "15 June 2026", days: 9, color: "#DC2626" },
  { label: "Coach Review", date: "17 June 2026", days: 11, color: "#F59E0B" },
  { label: "Preliminary Brief", date: "26 June 2026", days: 20, color: "#D4A017" },
  { label: "Prosecution Draft", date: "6 July 2026", days: 30, color: "#1E7D32" },
];

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-7xl mx-auto">

        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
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
              Operations Centre
            </span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h1
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0A2342",
                fontSize: "clamp(1.6rem,3vw,2.2rem)",
                fontWeight: 800,
              }}
            >
              Team Dashboard
            </h1>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>
              Great Lakes Moot Court 2026 · Kisii University
            </p>
          </div>
        </div>

        {/* ── Countdown row ── */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <CountdownCard title="Preliminary Brief Submission" subtitle="26 June 2026" date="2026-06-26" accent="#D4A017" icon={FileText} />
          <CountdownCard title="Final Memorial Submission" subtitle="31 August 2026" date="2026-08-31" accent="#1E7D32" icon={BookOpen} />
          <CountdownCard title="Competition Begins" subtitle="5 October 2026" date="2026-10-05" accent="#0A2342" icon={Calendar} />
        </div>

        {/* ── Main grid ── */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">

          {/* Progress card */}
          <div
            className="lg:col-span-2 rounded-xl p-6"
            style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 800 }}>
                Memorial Progress
              </h3>
              <span
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs"
                style={{
                  backgroundColor: "rgba(30,125,50,0.1)",
                  color: "#1E7D32",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
                Live
              </span>
            </div>
            <ProgressBar
              label="Preliminary Briefs"
              value={72}
              accent="#D4A017"
              sublabel="Both sides drafted — coach review in progress"
            />
            <ProgressBar
              label="Prosecution Memorial"
              value={45}
              accent="#1E7D32"
              sublabel="First draft submitted, revision round 2 pending"
            />
            <ProgressBar
              label="Defence Memorial"
              value={38}
              accent="#4A5568"
              sublabel="Research complete, structured outline approved"
            />
            <ProgressBar
              label="Oral Advocacy Preparation"
              value={25}
              accent="#F59E0B"
              sublabel="Mock moot sessions scheduled from July 2026"
            />

            {/* Bar chart */}
            <div className="mt-8">
              <p
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0A2342",
                  fontWeight: 700,
                  fontSize: "14px",
                  marginBottom: "12px",
                }}
              >
                Study Hours This Week
              </p>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={weeklyData} barSize={16} barGap={3}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,35,66,0.05)" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#4A5568", fontSize: 11, fontFamily: "Inter" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#4A5568", fontSize: 11, fontFamily: "'JetBrains Mono'" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      border: "1px solid rgba(10,35,66,0.1)",
                      borderRadius: 8,
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontFamily: "Inter, sans-serif", fontSize: 12 }}
                  />
                  <Bar dataKey="research" name="Research" fill="#0A2342" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="drafting" name="Drafting" fill="#D4A017" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Upcoming deadlines */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.2)" }}
            >
              <div className="px-5 pt-5 pb-3">
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={15} style={{ color: "#D4A017" }} />
                  <h4
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "#F8F7F3",
                      fontWeight: 700,
                      fontSize: "15px",
                    }}
                  >
                    Upcoming Deadlines
                  </h4>
                </div>
                <div className="space-y-3">
                  {upcomingDeadlines.map((d) => (
                    <div
                      key={d.label}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                    >
                      <div>
                        <p
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: "13px",
                            color: "#F8F7F3",
                            fontWeight: 500,
                          }}
                        >
                          {d.label}
                        </p>
                        <p
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "11px",
                            color: "rgba(248,247,243,0.45)",
                          }}
                        >
                          {d.date}
                        </p>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{
                          backgroundColor: `${d.color}20`,
                          color: d.color,
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {d.days}d
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="px-5 py-3 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => onNavigate("timeline")}
                style={{ borderTop: "1px solid rgba(212,160,23,0.15)" }}
              >
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#D4A017", fontWeight: 600 }}>
                  View full timeline
                </span>
                <ArrowRight size={13} style={{ color: "#D4A017" }} />
              </div>
            </div>

            {/* Quick actions */}
            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
            >
              <h4
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0A2342",
                  fontWeight: 700,
                  fontSize: "14px",
                  marginBottom: "12px",
                }}
              >
                Quick Actions
              </h4>
              {[
                { label: "Memorial Workspace", page: "memorial" as Page, Icon: FileText },
                { label: "Research Hub", page: "research" as Page, Icon: BookOpen },
                { label: "Coach Reviews", page: "coach" as Page, Icon: CheckCircle },
              ].map(({ label, page, Icon }) => (
                <button
                  key={label}
                  onClick={() => onNavigate(page)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1.5 last:mb-0 transition-all hover:bg-gray-50 text-left"
                  style={{ border: "1px solid rgba(10,35,66,0.06)" }}
                >
                  <Icon size={14} style={{ color: "#D4A017" }} />
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      color: "#0A2342",
                      fontWeight: 500,
                    }}
                  >
                    {label}
                  </span>
                  <ArrowRight size={12} className="ml-auto" style={{ color: "#4A5568" }} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Progress trend + Activity ── */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Trend chart */}
          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
          >
            <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 800, marginBottom: "16px" }}>
              Progress Trend (Weekly)
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={progressTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,35,66,0.05)" />
                <XAxis
                  dataKey="week"
                  tick={{ fill: "#4A5568", fontSize: 11, fontFamily: "Inter" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#4A5568", fontSize: 11, fontFamily: "'JetBrains Mono'" }}
                  axisLine={false}
                  tickLine={false}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    border: "1px solid rgba(10,35,66,0.1)",
                    borderRadius: 8,
                  }}
                />
                <Legend wrapperStyle={{ fontFamily: "Inter, sans-serif", fontSize: 12 }} />
                <Line type="monotone" dataKey="Prosecution" stroke="#1E7D32" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Defence" stroke="#0A2342" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Oral" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Activity feed */}
          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
          >
            <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 800, marginBottom: "16px" }}>
              Recent Activity
            </h3>
            <div className="space-y-3">
              {activity.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ backgroundColor: "#F8F7F3" }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${a.color}18` }}
                  >
                    <a.Icon size={13} style={{ color: a.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "13px",
                        color: "#0A2342",
                        fontWeight: 500,
                        lineHeight: 1.4,
                      }}
                    >
                      {a.msg}
                    </p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11.5px", color: "#4A5568", marginTop: "2px" }}>
                      {a.by} · {a.when}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
