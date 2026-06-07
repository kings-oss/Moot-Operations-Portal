import { useState } from "react";
import {
  Shield, User, Eye, Edit, CheckCircle,
  Users, Settings, Key, Lock, Globe
} from "lucide-react";

type RoleType = "Administrator" | "Coordinator" | "Coach" | "Member";

interface TeamMember {
  name: string;
  initial: string;
  role: RoleType;
  org: string;
  email: string;
  permissions: string[];
  status: "active" | "inactive";
  lastActive: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Kingsley", initial: "K",
    role: "Administrator",
    org: "Kisii University School of Law",
    email: "kingsley@kisii.ac.ke",
    permissions: ["Full Access", "User Management", "Timeline", "Documents", "Reviews", "Admin Settings"],
    status: "active", lastActive: "2026-06-06",
  },
  {
    name: "Benta", initial: "B",
    role: "Coordinator",
    org: "Kisii University School of Law",
    email: "benta@kisii.ac.ke",
    permissions: ["Timeline Management", "Document Access", "Schedule Updates", "Progress Monitoring"],
    status: "active", lastActive: "2026-06-05",
  },
  {
    name: "Mr. Lubeto", initial: "L",
    role: "Coach",
    org: "TLO Advocates LLP",
    email: "lubeto@tloadvocates.co.ke",
    permissions: ["Review Documents", "Leave Comments", "Approve Sections", "Upload Reviewed Drafts"],
    status: "active", lastActive: "2026-06-05",
  },
  {
    name: "Asaya Lydiah", initial: "AL",
    role: "Member",
    org: "Kisii University School of Law",
    email: "asaya@kisii.ac.ke",
    permissions: ["Upload Assigned Documents", "Edit Own Documents", "View Research Hub", "View Timeline"],
    status: "active", lastActive: "2026-06-04",
  },
  {
    name: "Emmaculate Magoma", initial: "EM",
    role: "Member",
    org: "Kisii University School of Law",
    email: "emmaculate@kisii.ac.ke",
    permissions: ["Upload Assigned Documents", "Edit Own Documents", "View Research Hub", "View Timeline"],
    status: "active", lastActive: "2026-06-04",
  },
];

const roleConfig: Record<RoleType, { color: string; icon: React.ElementType; bg: string }> = {
  Administrator: { color: "#DC2626", bg: "#DC262612", icon: Shield },
  Coordinator:   { color: "#D4A017", bg: "#D4A01712", icon: Settings },
  Coach:         { color: "#1E7D32", bg: "#1E7D3212", icon: CheckCircle },
  Member:        { color: "#0A2342", bg: "#0A234212", icon: User },
};

const permMatrix = [
  { perm: "View All Documents",   Admin: true,  Coord: true,       Coach: true,  Member: "own"   },
  { perm: "Upload Documents",     Admin: true,  Coord: true,       Coach: true,  Member: "own"   },
  { perm: "Edit Documents",       Admin: true,  Coord: true,       Coach: false, Member: "own"   },
  { perm: "Delete Documents",     Admin: true,  Coord: false,      Coach: false, Member: false   },
  { perm: "Leave Comments",       Admin: true,  Coord: true,       Coach: true,  Member: false   },
  { perm: "Approve Sections",     Admin: true,  Coord: false,      Coach: true,  Member: false   },
  { perm: "Manage Timeline",      Admin: true,  Coord: true,       Coach: false, Member: false   },
  { perm: "User Management",      Admin: true,  Coord: false,      Coach: false, Member: false   },
  { perm: "Admin Settings",       Admin: true,  Coord: false,      Coach: false, Member: false   },
];

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"members" | "permissions" | "settings">("members");

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4A017" }}>
              Kingsley · Administrator
            </span>
          </div>
          <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
            Admin Panel
          </h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#4A5568", marginTop: "4px" }}>
            Manage team members, roles, and platform permissions
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Team Members", value: teamMembers.length,                                    icon: Users,       color: "#0A2342" },
            { label: "Active Users",  value: teamMembers.filter(m => m.status === "active").length, icon: CheckCircle, color: "#1E7D32" },
            { label: "Roles",         value: 4,                                                     icon: Key,         color: "#D4A017" },
            { label: "Permissions",   value: permMatrix.length,                                     icon: Lock,        color: "#4A5568" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-5 flex items-center gap-4"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${s.color}10` }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <div>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: "1.75rem", fontWeight: 800, color: s.color, lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", marginTop: "2px" }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 mb-6 p-1 rounded-xl"
          style={{ backgroundColor: "#e8e6e0" }}
        >
          {(["members", "permissions", "settings"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
              style={{
                fontFamily: "Inter, sans-serif",
                backgroundColor: activeTab === tab ? "#0A2342" : "transparent",
                color: activeTab === tab ? "#F8F7F3" : "#4A5568",
              }}
            >
              {tab === "members" ? "Team Members" : tab === "permissions" ? "Permission Matrix" : "Settings"}
            </button>
          ))}
        </div>

        {/* Members */}
        {activeTab === "members" && (
          <div className="space-y-4">
            {teamMembers.map((m) => {
              const rc = roleConfig[m.role];
              return (
                <div
                  key={m.name}
                  className="rounded-xl p-5 hover:shadow-md transition-all duration-200"
                  style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
                >
                  <div className="flex flex-wrap items-start gap-4">
                    {/* Avatar */}
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: rc.bg, color: rc.color }}
                    >
                      <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1.1rem", fontWeight: 800 }}>
                        {m.initial}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 800, fontSize: "1.05rem" }}>
                          {m.name}
                        </h3>
                        <span
                          className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: rc.bg, color: rc.color, fontFamily: "Inter, sans-serif", border: `1px solid ${rc.color}30` }}
                        >
                          <rc.icon size={10} /> {m.role}
                        </span>
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#1E7D32" }} title="Active" />
                      </div>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>{m.email}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", marginTop: "1px" }}>
                        {m.org} · Last active {m.lastActive}
                      </p>

                      {/* Permission chips */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {m.permissions.map((p) => (
                          <span
                            key={p}
                            className="text-xs px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: "#F8F7F3",
                              color: "#4A5568",
                              fontFamily: "Inter, sans-serif",
                              border: "1px solid rgba(10,35,66,0.07)",
                            }}
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-1.5">
                      <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors" title="View profile">
                        <Eye size={14} style={{ color: "#4A5568" }} />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors" title="Edit permissions">
                        <Edit size={14} style={{ color: "#4A5568" }} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            <button
              className="w-full py-3.5 rounded-xl border-2 border-dashed text-sm font-semibold transition-colors hover:border-yellow-500"
              style={{ borderColor: "rgba(10,35,66,0.15)", color: "#4A5568", fontFamily: "Inter, sans-serif" }}
            >
              + Invite Team Member
            </button>
          </div>
        )}

        {/* Permission matrix */}
        {activeTab === "permissions" && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: "#0A2342" }}>
                    <th className="text-left px-5 py-3.5 w-48" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "rgba(248,247,243,0.6)", fontWeight: 500 }}>
                      Permission
                    </th>
                    {(["Admin", "Coord", "Coach", "Member"] as const).map((role) => {
                      const labels: Record<string, string> = { Admin: "Administrator", Coord: "Coordinator", Coach: "Coach", Member: "Member" };
                      const colors: Record<string, string> = { Admin: "#DC2626", Coord: "#D4A017", Coach: "#1E7D32", Member: "#4A5568" };
                      return (
                        <th key={role} className="px-5 py-3.5 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: colors[role], fontWeight: 700 }}>
                          {labels[role]}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {permMatrix.map((row, i) => (
                    <tr
                      key={row.perm}
                      style={{
                        backgroundColor: i % 2 === 0 ? "#ffffff" : "#faf9f7",
                        borderBottom: "1px solid rgba(10,35,66,0.05)",
                      }}
                    >
                      <td className="px-5 py-3" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#0A2342" }}>
                        {row.perm}
                      </td>
                      {(["Admin", "Coord", "Coach", "Member"] as const).map((col) => {
                        const val = row[col as keyof typeof row];
                        return (
                          <td key={col} className="px-5 py-3 text-center">
                            {val === true ? (
                              <CheckCircle size={16} className="mx-auto" style={{ color: "#1E7D32" }} />
                            ) : val === "own" ? (
                              <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(212,160,23,0.12)", color: "#D4A017", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>
                                Own only
                              </span>
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full mx-auto" style={{ backgroundColor: "rgba(10,35,66,0.08)" }} />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="space-y-3">
            {[
              { label: "Platform Name",       value: "Great Lakes Moot Operations Portal", icon: Globe,    editable: true  },
              { label: "Competition Year",     value: "2026",                              icon: Key,      editable: false },
              { label: "Institution",          value: "Kisii University School of Law",    icon: Shield,   editable: false },
              { label: "Authentication",       value: "Google OAuth — kisii.ac.ke domain", icon: Lock,     editable: false },
              { label: "File Storage",         value: "20 GB (Supabase Storage)",          icon: Settings, editable: true  },
              { label: "Notification Emails",  value: "Enabled — daily digest",            icon: Settings, editable: true  },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between p-4 rounded-xl"
                style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "rgba(212,160,23,0.1)" }}>
                    <s.icon size={15} style={{ color: "#D4A017" }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", fontWeight: 500 }}>{s.label}</p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#0A2342", fontWeight: 600 }}>{s.value}</p>
                  </div>
                </div>
                {s.editable && (
                  <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <Edit size={14} style={{ color: "#4A5568" }} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
