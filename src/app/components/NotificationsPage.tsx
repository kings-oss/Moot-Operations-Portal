import { useState } from "react";
import {
  Bell, CheckCircle, Upload, MessageSquare,
  Calendar, AlertCircle, X, Check, BellOff
} from "lucide-react";

interface Notification {
  id: number;
  type: "deadline" | "upload" | "comment" | "reminder" | "approval";
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: "high" | "medium" | "low";
}

const initialNotifications: Notification[] = [
  {
    id: 1, type: "deadline", priority: "high", read: false,
    title: "Deadline Approaching — Internal Draft",
    message: "Internal draft is due in 9 days (15 June 2026). All sections must be submitted for peer review before this date.",
    time: "1 hour ago",
  },
  {
    id: 2, type: "comment", priority: "high", read: false,
    title: "Coach Comment — Prosecution Brief v2.0",
    message: "Mr. Lubeto has left comments on Prosecution Preliminary Brief v2.0. Section II requires revision — IHL nexus needs strengthening with Art. 78 GC IV.",
    time: "5 hours ago",
  },
  {
    id: 3, type: "upload", priority: "medium", read: false,
    title: "New File Uploaded",
    message: "Asaya Lydiah uploaded Prosecution_Preliminary_Brief_v2.docx to the Memorial Workspace.",
    time: "6 hours ago",
  },
  {
    id: 4, type: "approval", priority: "medium", read: true,
    title: "Section Approved — Part I Jurisdiction",
    message: "Mr. Lubeto approved Section I (Jurisdiction & Admissibility) of the Prosecution Preliminary Brief. No further revisions required.",
    time: "1 day ago",
  },
  {
    id: 5, type: "reminder", priority: "high", read: true,
    title: "Submission Reminder — Preliminary Brief",
    message: "Preliminary Brief submission deadline is 26 June 2026 — 20 days away. Ensure both sides are finalized and coach-approved.",
    time: "1 day ago",
  },
  {
    id: 6, type: "comment", priority: "low", read: true,
    title: "Research Note Added",
    message: "Emmaculate Magoma added a research note on Tallinn Manual §92 to the Research Hub — civilian objects in cyber operations.",
    time: "2 days ago",
  },
  {
    id: 7, type: "upload", priority: "medium", read: true,
    title: "Coach Review Document Uploaded",
    message: "Mr. Lubeto uploaded Coach_Review_Notes_Preliminary.pdf to the Coach Review Centre.",
    time: "2 days ago",
  },
  {
    id: 8, type: "deadline", priority: "low", read: true,
    title: "Competition Countdown — 121 Days",
    message: "Great Lakes Moot Court Competition begins 5 October 2026. Oral advocacy preparation should intensify from July.",
    time: "3 days ago",
  },
];

const typeConfig = {
  deadline: { icon: Calendar,       color: "#DC2626", bg: "#DC262612", label: "Deadline"  },
  upload:   { icon: Upload,         color: "#D4A017", bg: "#D4A01712", label: "Upload"    },
  comment:  { icon: MessageSquare,  color: "#4A5568", bg: "#4A556812", label: "Comment"   },
  reminder: { icon: AlertCircle,    color: "#F59E0B", bg: "#F59E0B12", label: "Reminder"  },
  approval: { icon: CheckCircle,    color: "#1E7D32", bg: "#1E7D3212", label: "Approved"  },
};

const priorityDot = { high: "#DC2626", medium: "#F59E0B", low: "#4A5568" };

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const markRead   = (id: number) => setNotifications((p) => p.map((n) => n.id === id ? { ...n, read: true } : n));
  const markAllRead = ()            => setNotifications((p) => p.map((n) => ({ ...n, read: true })));
  const dismiss    = (id: number) => setNotifications((p) => p.filter((n) => n.id !== id));

  const displayed    = filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount  = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4A017" }}>
              Alerts & Updates
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-sm font-bold"
                  style={{ backgroundColor: "#DC2626", color: "white", fontFamily: "Inter, sans-serif" }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-sm font-semibold hover:opacity-80 transition-opacity"
                style={{ color: "#D4A017", fontFamily: "Inter, sans-serif" }}
              >
                Mark all read
              </button>
            )}
          </div>
        </div>

        {/* Filter tabs */}
        <div
          className="flex gap-1 mb-5 p-1 rounded-xl w-fit"
          style={{ backgroundColor: "#e8e6e0" }}
        >
          {(["all", "unread"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
              style={{
                fontFamily: "Inter, sans-serif",
                backgroundColor: filter === tab ? "#0A2342" : "transparent",
                color: filter === tab ? "#F8F7F3" : "#4A5568",
              }}
            >
              {tab === "all" ? `All (${notifications.length})` : `Unread (${unreadCount})`}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {displayed.length === 0 && (
          <div className="text-center py-20">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "rgba(10,35,66,0.06)" }}
            >
              <BellOff size={24} style={{ color: "rgba(10,35,66,0.25)" }} />
            </div>
            <p style={{ fontFamily: "Playfair Display, serif", fontSize: "1.1rem", color: "#0A2342", fontWeight: 700 }}>
              All caught up
            </p>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#4A5568", marginTop: "4px" }}>
              No {filter === "unread" ? "unread " : ""}notifications to show.
            </p>
          </div>
        )}

        {/* Notification list */}
        <div className="space-y-3">
          {displayed.map((n) => {
            const tc = typeConfig[n.type];
            return (
              <div
                key={n.id}
                className="rounded-xl p-4 transition-all duration-200 hover:shadow-md"
                style={{
                  backgroundColor: n.read ? "#ffffff" : "rgba(212,160,23,0.04)",
                  border: `1px solid ${n.read ? "rgba(10,35,66,0.08)" : "rgba(212,160,23,0.25)"}`,
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: tc.bg }}
                  >
                    <tc.icon size={17} style={{ color: tc.color }} />
                  </div>

                  {/* Body */}
                  <div className="flex-1 min-w-0">
                    {/* Title row */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700, fontSize: "14px", lineHeight: 1.3 }}>
                            {n.title}
                          </h4>
                          {!n.read && (
                            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#D4A017" }} />
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: tc.bg, color: tc.color, fontFamily: "Inter, sans-serif" }}
                          >
                            {tc.label}
                          </span>
                          <span
                            className="text-xs font-semibold"
                            style={{ color: priorityDot[n.priority], fontFamily: "Inter, sans-serif" }}
                          >
                            ● {n.priority.charAt(0).toUpperCase() + n.priority.slice(1)} priority
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {!n.read && (
                          <button
                            onClick={() => markRead(n.id)}
                            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                            title="Mark as read"
                          >
                            <Check size={13} style={{ color: "#1E7D32" }} />
                          </button>
                        )}
                        <button
                          onClick={() => dismiss(n.id)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                          title="Dismiss"
                        >
                          <X size={13} style={{ color: "#4A5568" }} />
                        </button>
                      </div>
                    </div>

                    {/* Message */}
                    <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568", lineHeight: 1.6 }}>
                      {n.message}
                    </p>
                    <p className="mt-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(74,85,104,0.6)" }}>
                      {n.time}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
