import { useState } from "react";
import { CheckCircle, AlertCircle, XCircle, MessageSquare, Upload, Clock, ChevronDown, ChevronUp, User } from "lucide-react";

type StatusType = "approved" | "revision" | "major";

interface ReviewComment {
  id: number;
  section: string;
  text: string;
  author: string;
  date: string;
  resolved: boolean;
}

interface ReviewItem {
  id: number;
  document: string;
  submittedBy: string;
  submittedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  status: StatusType;
  overallComment: string;
  sections: { name: string; status: StatusType; comment: string }[];
  comments: ReviewComment[];
}

const reviews: ReviewItem[] = [
  {
    id: 1,
    document: "Prosecution Preliminary Brief v2.0",
    submittedBy: "Asaya Lydiah",
    submittedDate: "2026-06-04",
    reviewedBy: "Mr. Lubeto",
    reviewedDate: "2026-06-05",
    status: "revision",
    overallComment: "Solid framework. The jurisdictional arguments in Part I are well-structured. Part II on the merits needs stronger IHL nexus and more precise citation to Geneva Convention IV Art. 78. Resubmit within 48 hours.",
    sections: [
      { name: "I. Jurisdiction & Admissibility", status: "approved", comment: "Arguments well-structured. Complementarity analysis is thorough." },
      { name: "II. Merits — War Crimes", status: "revision", comment: "Strengthen the IHL nexus. Cite GC IV Art. 78 specifically. The proportionality analysis needs AP I Art. 51(5)(b)." },
      { name: "III. Merits — CAH", status: "approved", comment: "Good use of Katanga judgment. Expand on systematic element." },
      { name: "IV. Prayer for Relief", status: "revision", comment: "Too brief. Specify remedies more precisely." },
    ],
    comments: [
      { id: 1, section: "Part II, Para 14", text: "The citation to Lubanga is correct but incomplete. Cross-reference Ntaganda judgment on the direct participation threshold.", author: "Mr. Lubeto", date: "2026-06-05", resolved: false },
      { id: 2, section: "Part I, Para 7", text: "Excellent articulation of the complementarity test. Reference Katanga as well.", author: "Mr. Lubeto", date: "2026-06-05", resolved: true },
    ],
  },
  {
    id: 2,
    document: "Defence Preliminary Brief v1.0",
    submittedBy: "Emmaculate Magoma",
    submittedDate: "2026-06-03",
    reviewedBy: "Mr. Lubeto",
    reviewedDate: "2026-06-04",
    status: "major",
    overallComment: "Major revision required. The defence's jurisdiction challenge needs to be re-grounded in the Rome Statute Art. 17. The nexus between State actions and ICC jurisdiction is not adequately argued. The overall structure needs to mirror the Prosecution's brief for clarity.",
    sections: [
      { name: "I. Jurisdiction Challenge", status: "major", comment: "Re-ground in Art. 17 RS. The argumentation is too thin." },
      { name: "II. Merits — War Crimes Rebuttal", status: "revision", comment: "The IHL analysis is present but scattered. Reorganize by element of the crime." },
      { name: "III. Merits — CAH Rebuttal", status: "revision", comment: "Policy argument is strong but needs legal authority to support it." },
    ],
    comments: [
      { id: 3, section: "General", text: "Review Bemba Appeals Chamber judgment on superior responsibility — very relevant to your defence theory.", author: "Mr. Lubeto", date: "2026-06-04", resolved: false },
    ],
  },
];

const statusConfig = {
  approved: { color: "#1E7D32", bg: "#1E7D3215", icon: CheckCircle, label: "Approved" },
  revision: { color: "#F59E0B", bg: "#F59E0B15", icon: AlertCircle, label: "Revision Required" },
  major: { color: "#DC2626", bg: "#DC262615", icon: XCircle, label: "Major Revision Required" },
};

function ReviewCard({ review }: { review: ReviewItem }) {
  const [expanded, setExpanded] = useState(false);
  const [newComment, setNewComment] = useState("");
  const sc = statusConfig[review.status];

  return (
    <div className="rounded-lg overflow-hidden" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}>
      <div className="p-5 cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700 }}>{review.document}</h3>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", marginTop: "2px" }}>
              Submitted by {review.submittedBy} · {review.submittedDate}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: sc.bg, color: sc.color, fontFamily: "Inter, sans-serif", border: `1px solid ${sc.color}30` }}
            >
              <sc.icon size={12} />
              {sc.label}
            </span>
            {expanded ? <ChevronUp size={16} style={{ color: "#4A5568" }} /> : <ChevronDown size={16} style={{ color: "#4A5568" }} />}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <User size={12} style={{ color: "#4A5568" }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568" }}>
            Reviewed by {review.reviewedBy} · {review.reviewedDate}
          </span>
        </div>
      </div>

      {expanded && (
        <div className="border-t" style={{ borderColor: "rgba(10,35,66,0.08)" }}>
          {/* Overall comment */}
          <div className="p-5" style={{ backgroundColor: `${sc.bg}` }}>
            <div className="flex items-center gap-2 mb-2">
              <sc.icon size={14} style={{ color: sc.color }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: sc.color, fontWeight: 600 }}>Coach Overall Assessment</span>
            </div>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#0A2342", lineHeight: 1.6 }}>{review.overallComment}</p>
          </div>

          {/* Section breakdown */}
          <div className="p-5">
            <h4 className="mb-3" style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700, fontSize: "14px" }}>Section Review</h4>
            <div className="space-y-2">
              {review.sections.map((sec, i) => {
                const s = statusConfig[sec.status];
                return (
                  <div key={i} className="p-3 rounded" style={{ backgroundColor: "#F8F7F3", borderLeft: `3px solid ${s.color}` }}>
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#0A2342", fontWeight: 500 }}>{sec.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${s.color}15`, color: s.color, fontFamily: "Inter, sans-serif" }}>{s.label}</span>
                    </div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", lineHeight: 1.5 }}>{sec.comment}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Comments */}
          <div className="p-5 border-t" style={{ borderColor: "rgba(10,35,66,0.08)" }}>
            <h4 className="mb-3" style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700, fontSize: "14px" }}>
              Inline Comments ({review.comments.length})
            </h4>
            <div className="space-y-2 mb-4">
              {review.comments.map((c) => (
                <div key={c.id} className="p-3 rounded" style={{ backgroundColor: "#F8F7F3", border: "1px solid rgba(10,35,66,0.06)", opacity: c.resolved ? 0.6 : 1 }}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#D4A017" }}>{c.section}</span>
                    <div className="flex items-center gap-2">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568" }}>{c.author} · {c.date}</span>
                      {c.resolved && <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "#1E7D3215", color: "#1E7D32", fontFamily: "Inter, sans-serif" }}>Resolved</span>}
                    </div>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#0A2342", lineHeight: 1.5 }}>{c.text}</p>
                </div>
              ))}
            </div>

            {/* Reply box */}
            <div className="flex gap-2">
              <input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment or response..."
                className="flex-1 px-3 py-2 rounded text-sm outline-none"
                style={{ backgroundColor: "#F8F7F3", border: "1px solid rgba(10,35,66,0.12)", fontFamily: "Inter, sans-serif", color: "#0A2342" }}
              />
              <button className="px-4 py-2 rounded text-sm font-medium transition-opacity hover:opacity-90" style={{ backgroundColor: "#0A2342", color: "#F8F7F3", fontFamily: "Inter, sans-serif" }}>
                <MessageSquare size={14} />
              </button>
            </div>
          </div>

          {/* Upload revised */}
          <div className="p-5 border-t" style={{ borderColor: "rgba(10,35,66,0.08)", backgroundColor: "rgba(212,160,23,0.04)" }}>
            <button className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-opacity hover:opacity-90" style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}>
              <Upload size={13} /> Upload Revised Draft
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CoachReview() {
  const approved = reviews.filter(r => r.status === "approved").length;
  const revision = reviews.filter(r => r.status === "revision").length;
  const major = reviews.filter(r => r.status === "major").length;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#D4A017", fontFamily: "Inter, sans-serif" }}>Mr. Lubeto — TLO Advocates LLP</span>
          </div>
          <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "2rem", fontWeight: 800 }}>Coach Review Centre</h1>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Approved", count: approved, ...statusConfig.approved },
            { label: "Revision Required", count: revision, ...statusConfig.revision },
            { label: "Major Revision", count: major, ...statusConfig.major },
          ].map((s) => (
            <div key={s.label} className="rounded-lg p-4 flex items-center gap-3" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)", borderTop: `3px solid ${s.color}` }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: s.bg }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <div>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: "1.6rem", fontWeight: 800, color: s.color }}>{s.count}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Coach info banner */}
        <div className="rounded-lg p-4 mb-6 flex items-center gap-4" style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.2)" }}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#D4A017", color: "#0A2342" }}>
            <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1.2rem", fontWeight: 800 }}>L</span>
          </div>
          <div>
            <p style={{ fontFamily: "Playfair Display, serif", color: "#F8F7F3", fontWeight: 700 }}>Mr. Lubeto</p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "rgba(248,247,243,0.6)" }}>Lead Coach · TLO Advocates LLP · Available Mon–Fri for review sessions</p>
          </div>
          <div className="ml-auto">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-4">
          {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>

        {/* Upload for review */}
        <div className="mt-6 rounded-lg p-6 border-2 border-dashed text-center" style={{ borderColor: "rgba(10,35,66,0.15)" }}>
          <Clock size={24} className="mx-auto mb-2" style={{ color: "#4A5568" }} />
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>Submit a document for coach review</p>
          <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded text-sm font-medium mx-auto transition-opacity hover:opacity-90" style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}>
            <Upload size={13} /> Submit for Review
          </button>
        </div>
      </div>
    </div>
  );
}
