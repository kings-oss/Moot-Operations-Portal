import { useState } from "react";
import { Upload, Download, FileText, Clock, Edit, Folder, Plus, ChevronRight, File } from "lucide-react";

interface Version {
  version: string;
  date: string;
  author: string;
  note: string;
  status: "approved" | "revision" | "pending" | "draft";
}

interface MemorialFile {
  id: number;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  author: string;
  versions: Version[];
}

interface Folder {
  id: string;
  label: string;
  color: string;
  description: string;
  files: MemorialFile[];
}

const folders: Folder[] = [
  {
    id: "preliminary",
    label: "Preliminary Briefs",
    color: "#D4A017",
    description: "Initial arguments submitted before full memorials — due 26 June 2026",
    files: [
      { id: 1, name: "Prosecution_Preliminary_Brief_v2.docx", type: "DOCX", size: "245 KB", lastModified: "2026-06-04", author: "Asaya Lydiah", versions: [
        { version: "v2.0", date: "2026-06-04", author: "Asaya Lydiah", note: "Revised after coach feedback", status: "pending" },
        { version: "v1.0", date: "2026-06-01", author: "Asaya Lydiah", note: "Initial submission", status: "revision" },
      ]},
      { id: 2, name: "Defence_Preliminary_Brief_v1.docx", type: "DOCX", size: "218 KB", lastModified: "2026-06-03", author: "Emmaculate Magoma", versions: [
        { version: "v1.0", date: "2026-06-03", author: "Emmaculate Magoma", note: "First draft", status: "revision" },
      ]},
    ],
  },
  {
    id: "prosecution",
    label: "Prosecution Memorial",
    color: "#1E7D32",
    description: "Full prosecution memorial — submission deadline 6 July 2026",
    files: [
      { id: 3, name: "Prosecution_Memorial_Draft_v1.docx", type: "DOCX", size: "512 KB", lastModified: "2026-06-02", author: "Asaya Lydiah", versions: [
        { version: "v1.0", date: "2026-06-02", author: "Asaya Lydiah", note: "First complete draft submitted", status: "revision" },
      ]},
      { id: 4, name: "Prosecution_Research_Annex.pdf", type: "PDF", size: "1.2 MB", lastModified: "2026-05-30", author: "Emmaculate Magoma", versions: [
        { version: "v1.0", date: "2026-05-30", author: "Emmaculate Magoma", note: "Research annexure", status: "approved" },
      ]},
    ],
  },
  {
    id: "defence",
    label: "Defence Memorial",
    color: "#0A2342",
    description: "Full defence memorial — submission deadline 15 July 2026",
    files: [
      { id: 5, name: "Defence_Memorial_Outline.docx", type: "DOCX", size: "128 KB", lastModified: "2026-06-01", author: "Emmaculate Magoma", versions: [
        { version: "v1.0", date: "2026-06-01", author: "Emmaculate Magoma", note: "Structural outline approved", status: "approved" },
      ]},
    ],
  },
  {
    id: "final",
    label: "Final Memorial",
    color: "#DC2626",
    description: "Final polished memorials — submission deadline 31 August 2026",
    files: [],
  },
];

const statusColors: Record<string, string> = {
  approved: "#1E7D32",
  revision: "#F59E0B",
  pending: "#4A5568",
  draft: "#D4A017",
};

const statusLabels: Record<string, string> = {
  approved: "Approved",
  revision: "Revision Required",
  pending: "Under Review",
  draft: "Draft",
};

export function MemorialWorkspace() {
  const [activeFolder, setActiveFolder] = useState("preliminary");
  const [expandedFile, setExpandedFile] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const folder = folders.find((f) => f.id === activeFolder)!;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#D4A017", fontFamily: "Inter, sans-serif" }}>Document Management</span>
          </div>
          <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "2rem", fontWeight: 800 }}>Memorial Workspace</h1>
          <p style={{ color: "#4A5568", fontFamily: "Inter, sans-serif", fontSize: "14px", marginTop: "4px" }}>
            Upload, version, and manage all competition memorials
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Folder sidebar */}
          <div className="lg:col-span-1 space-y-2">
            {folders.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFolder(f.id)}
                className="w-full text-left p-4 rounded-lg transition-all duration-200"
                style={{
                  backgroundColor: activeFolder === f.id ? "#0A2342" : "#ffffff",
                  border: `1px solid ${activeFolder === f.id ? "transparent" : "rgba(10,35,66,0.08)"}`,
                  borderLeft: `3px solid ${f.color}`,
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Folder size={14} style={{ color: f.color }} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: activeFolder === f.id ? "#F8F7F3" : "#0A2342" }}>
                    {f.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: activeFolder === f.id ? "rgba(248,247,243,0.5)" : "#4A5568" }}>
                    {f.files.length} file{f.files.length !== 1 ? "s" : ""}
                  </span>
                  <ChevronRight size={12} style={{ color: activeFolder === f.id ? "rgba(248,247,243,0.5)" : "#4A5568" }} />
                </div>
              </button>
            ))}
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Folder header */}
            <div className="rounded-lg p-5" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)", borderTop: `3px solid ${folder.color}` }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700 }}>{folder.label}</h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568", marginTop: "2px" }}>{folder.description}</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-opacity hover:opacity-90" style={{ backgroundColor: folder.color, color: folder.color === "#0A2342" ? "#F8F7F3" : "#0A2342", fontFamily: "Inter, sans-serif" }}>
                  <Plus size={13} /> Upload File
                </button>
              </div>
            </div>

            {/* Drop zone */}
            <div
              className="rounded-lg border-2 border-dashed p-6 text-center transition-all duration-200"
              style={{ borderColor: dragOver ? "#D4A017" : "rgba(10,35,66,0.15)", backgroundColor: dragOver ? "rgba(212,160,23,0.05)" : "transparent" }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
            >
              <Upload size={24} className="mx-auto mb-2" style={{ color: dragOver ? "#D4A017" : "#4A5568" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>
                Drag & drop files here, or <span style={{ color: "#D4A017", fontWeight: 500 }}>browse</span>
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568", marginTop: "4px" }}>Supports PDF, DOCX, DOC</p>
            </div>

            {/* Files */}
            {folder.files.length === 0 ? (
              <div className="text-center py-12 rounded-lg" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}>
                <Folder size={36} className="mx-auto mb-3" style={{ color: "rgba(10,35,66,0.2)" }} />
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#4A5568" }}>No files yet. Upload your first document.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {folder.files.map((file) => (
                  <div key={file.id} className="rounded-lg overflow-hidden" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}>
                    <div
                      className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => setExpandedFile(expandedFile === file.id ? null : file.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded flex items-center justify-center" style={{ backgroundColor: "rgba(212,160,23,0.12)" }}>
                          <File size={16} style={{ color: "#D4A017" }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#0A2342", fontWeight: 500 }}>{file.name}</p>
                          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568" }}>
                            {file.type} · {file.size} · Modified {file.lastModified} by {file.author}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-full text-xs"
                            style={{
                              backgroundColor: `${statusColors[file.versions[0].status]}15`,
                              color: statusColors[file.versions[0].status],
                              fontFamily: "Inter, sans-serif",
                              border: `1px solid ${statusColors[file.versions[0].status]}30`,
                            }}
                          >
                            {statusLabels[file.versions[0].status]}
                          </span>
                          <button className="p-1.5 rounded hover:bg-gray-100 transition-colors" title="Download">
                            <Download size={14} style={{ color: "#4A5568" }} />
                          </button>
                          <button className="p-1.5 rounded hover:bg-gray-100 transition-colors" title="Edit metadata">
                            <Edit size={14} style={{ color: "#4A5568" }} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Version history */}
                    {expandedFile === file.id && (
                      <div className="border-t px-4 pb-4 pt-3" style={{ borderColor: "rgba(10,35,66,0.08)", backgroundColor: "#F8F7F3" }}>
                        <div className="flex items-center gap-2 mb-3">
                          <Clock size={13} style={{ color: "#4A5568" }} />
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568", fontWeight: 500 }}>Version History</span>
                        </div>
                        <div className="space-y-2">
                          {file.versions.map((v, i) => (
                            <div key={i} className="flex items-start gap-3 p-2.5 rounded" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.06)" }}>
                              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "12px", color: "#D4A017", fontWeight: 600, minWidth: "32px" }}>{v.version}</span>
                              <div className="flex-1">
                                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#0A2342" }}>{v.note}</p>
                                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568" }}>{v.author} · {v.date}</p>
                              </div>
                              <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: `${statusColors[v.status]}12`, color: statusColors[v.status], fontFamily: "Inter, sans-serif" }}>
                                {statusLabels[v.status]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
