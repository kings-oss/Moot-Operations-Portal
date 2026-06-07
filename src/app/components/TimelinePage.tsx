import { useState } from "react";
import { Calendar, CheckCircle, Clock, AlertCircle, Flag } from "lucide-react";

interface Milestone {
  date: string;
  isoDate: string;
  label: string;
  description: string;
  status: "completed" | "urgent" | "upcoming" | "future";
  category: "draft" | "review" | "submission" | "competition";
}

const milestones: Milestone[] = [
  {
    date: "15 June 2026",
    isoDate: "2026-06-15",
    label: "Internal Draft Due",
    description:
      "All team members submit their first complete draft of assigned sections for internal peer review before external submission.",
    status: "urgent",
    category: "draft",
  },
  {
    date: "17 June 2026",
    isoDate: "2026-06-17",
    label: "Coach Review Begins",
    description:
      "Mr. Lubeto commences structured review of all internal drafts with written feedback, annotations, and section-level approval.",
    status: "upcoming",
    category: "review",
  },
  {
    date: "20 June 2026",
    isoDate: "2026-06-20",
    label: "Revised Draft Submission",
    description:
      "Revised drafts incorporating initial peer feedback are submitted to the team coordinator for pre-coach quality check.",
    status: "upcoming",
    category: "draft",
  },
  {
    date: "26 June 2026",
    isoDate: "2026-06-26",
    label: "Preliminary Brief Submission",
    description:
      "Official submission of both prosecution and defence preliminary briefs to competition organizers.",
    status: "future",
    category: "submission",
  },
  {
    date: "6 July 2026",
    isoDate: "2026-07-06",
    label: "Prosecution Draft Submission",
    description:
      "First complete prosecution memorial draft ready for final coach review and annotation.",
    status: "future",
    category: "draft",
  },
  {
    date: "15 July 2026",
    isoDate: "2026-07-15",
    label: "Defence Draft Submission",
    description:
      "First complete defence memorial draft submitted for final coach review with targeted feedback.",
    status: "future",
    category: "draft",
  },
  {
    date: "21 July 2026",
    isoDate: "2026-07-21",
    label: "Second Draft Submission",
    description:
      "Revised drafts incorporating all coach feedback submitted for second-round formal review.",
    status: "future",
    category: "draft",
  },
  {
    date: "23 August 2026",
    isoDate: "2026-08-23",
    label: "Final Draft Completion",
    description:
      "All memorial content fully finalized, edited, and formatted to competition standards. No further substantive changes.",
    status: "future",
    category: "draft",
  },
  {
    date: "31 August 2026",
    isoDate: "2026-08-31",
    label: "Final Memorial Submission",
    description:
      "Official submission of both the prosecution and defence memorials to the Great Lakes Moot Court Competition secretariat.",
    status: "future",
    category: "submission",
  },
  {
    date: "5 October 2026",
    isoDate: "2026-10-05",
    label: "Competition Begins",
    description:
      "Great Lakes Moot Court Competition commences. Kisii University team takes the floor for oral arguments.",
    status: "future",
    category: "competition",
  },
];

const catConfig: Record<string, { color: string; label: string }> = {
  draft:       { color: "#D4A017", label: "Draft" },
  review:      { color: "#1E7D32", label: "Review" },
  submission:  { color: "#0A2342", label: "Submission" },
  competition: { color: "#DC2626", label: "Competition" },
};

const statusConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  completed: { color: "#1E7D32", icon: CheckCircle, label: "Completed" },
  urgent:    { color: "#DC2626", icon: AlertCircle, label: "Urgent" },
  upcoming:  { color: "#F59E0B", icon: Clock,       label: "Upcoming" },
  future:    { color: "#4A5568", icon: Calendar,    label: "Scheduled" },
};

const ganttRows = [
  { label: "Research & Analysis", start: 0,  width: 28, color: "#4A5568" },
  { label: "Preliminary Briefs",  start: 0,  width: 22, color: "#D4A017" },
  { label: "Prosecution Memorial",start: 22, width: 44, color: "#1E7D32" },
  { label: "Defence Memorial",    start: 26, width: 44, color: "#2563eb" },
  { label: "Coach Review Rounds", start: 10, width: 58, color: "#F59E0B" },
  { label: "Oral Advocacy Prep",  start: 38, width: 52, color: "#DC2626" },
  { label: "Final Submissions",   start: 78, width: 14, color: "#D4A017" },
];

export function TimelinePage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? milestones
      : milestones.filter((m) => m.category === activeCategory);

  const cats = [
    { key: "all",         label: `All (${milestones.length})` },
    { key: "draft",       label: "Draft" },
    { key: "review",      label: "Review" },
    { key: "submission",  label: "Submission" },
    { key: "competition", label: "Competition" },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4A017" }}>
              Competition Schedule
            </span>
          </div>
          <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
            Competition Timeline
          </h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#4A5568", marginTop: "4px" }}>
            {milestones.length} key milestones · June–October 2026
          </p>
        </div>

        {/* Summary pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Total", count: milestones.length, color: "#0A2342" },
            { label: "Urgent", count: milestones.filter(m => m.status === "urgent").length, color: "#DC2626" },
            { label: "Upcoming", count: milestones.filter(m => m.status === "upcoming").length, color: "#F59E0B" },
            { label: "Future", count: milestones.filter(m => m.status === "future").length, color: "#4A5568" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-4 text-center" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: "2rem", fontWeight: 800, color: s.color }}>{s.count}</div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {cats.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                fontFamily: "Inter, sans-serif",
                backgroundColor:
                  activeCategory === key
                    ? key === "all"
                      ? "#0A2342"
                      : catConfig[key]?.color ?? "#0A2342"
                    : "#ffffff",
                color: activeCategory === key ? "#F8F7F3" : "#0A2342",
                border: `1px solid ${activeCategory === key ? "transparent" : "rgba(10,35,66,0.12)"}`,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative mb-12">
          {/* Spine */}
          <div
            className="absolute top-0 bottom-0"
            style={{
              left: "28px",
              width: "2px",
              background: "linear-gradient(to bottom, #D4A017 0%, rgba(10,35,66,0.15) 100%)",
            }}
          />

          <div className="space-y-4">
            {filtered.map((m, i) => {
              const cat = catConfig[m.category];
              const sc  = statusConfig[m.status];
              const isHovered = hoveredIdx === i;
              return (
                <div
                  key={i}
                  className="relative flex gap-6 pl-14"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Node */}
                  <div
                    className="absolute top-5 flex items-center justify-center transition-transform duration-200"
                    style={{
                      left: "19px",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      backgroundColor: cat.color,
                      border: "3px solid #F8F7F3",
                      boxShadow: `0 0 0 2px ${cat.color}50`,
                      transform: isHovered ? "scale(1.25)" : "scale(1)",
                      zIndex: 10,
                    }}
                  />

                  {/* Card */}
                  <div
                    className="flex-1 rounded-xl p-5 transition-all duration-200"
                    style={{
                      backgroundColor: "#ffffff",
                      border: `1px solid ${isHovered ? cat.color + "60" : "rgba(10,35,66,0.08)"}`,
                      borderLeft: `4px solid ${cat.color}`,
                      boxShadow: isHovered ? `0 4px 20px ${cat.color}22` : "none",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <h3
                          style={{
                            fontFamily: "Playfair Display, serif",
                            color: "#0A2342",
                            fontWeight: 800,
                            fontSize: "1.05rem",
                          }}
                        >
                          {m.label}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar size={12} style={{ color: "#4A5568" }} />
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#4A5568" }}>
                            {m.date}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2.5 py-1 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: `${cat.color}15`,
                            color: cat.color,
                            fontFamily: "Inter, sans-serif",
                            border: `1px solid ${cat.color}30`,
                          }}
                        >
                          {cat.label}
                        </span>
                        <span
                          className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                          style={{
                            backgroundColor: `${sc.color}12`,
                            color: sc.color,
                            fontFamily: "Inter, sans-serif",
                          }}
                        >
                          <sc.icon size={11} />
                          {sc.label}
                        </span>
                      </div>
                    </div>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "13px",
                        color: "#4A5568",
                        lineHeight: 1.6,
                      }}
                    >
                      {m.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gantt overview */}
        <div
          className="rounded-xl p-6"
          style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.2)" }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Flag size={15} style={{ color: "#D4A017" }} />
            <h3 style={{ fontFamily: "Playfair Display, serif", color: "#F8F7F3", fontWeight: 800 }}>
              Gantt Overview · June – October 2026
            </h3>
          </div>

          <div className="space-y-3">
            {ganttRows.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <div className="w-40 flex-shrink-0">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "rgba(248,247,243,0.65)" }}>
                    {row.label}
                  </span>
                </div>
                <div
                  className="flex-1 h-6 rounded relative overflow-hidden"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="absolute h-full rounded"
                    style={{
                      left: `${row.start}%`,
                      width: `${row.width}%`,
                      backgroundColor: row.color,
                      opacity: 0.82,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Axis labels */}
          <div className="mt-3 grid grid-cols-5 text-center">
            {["Jun", "Jul", "Aug", "Sep", "Oct"].map((m) => (
              <span
                key={m}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "rgba(248,247,243,0.35)",
                }}
              >
                {m} 2026
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
