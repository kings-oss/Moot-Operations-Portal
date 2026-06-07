import { useState, useRef } from "react";
import { Upload, Download, File, FileText, Search, Grid, List, Folder, Clock, User, X, CheckCircle, AlertCircle, Loader } from "lucide-react";

interface StorageFile {
  id: number;
  name: string;
  type: "PDF" | "DOCX" | "DOC" | "XLSX" | "PPT";
  size: string;
  uploadedBy: string;
  uploadedDate: string;
  folder: string;
  version: string;
  url?: string;
}

// ── Cloudinary config ──────────────────────────────────────────
const CLOUDINARY_CLOUD_NAME = "duvqmtvqc";
const CLOUDINARY_UPLOAD_PRESET = "GLM_2026"; // 👈 replace with your preset name
// ──────────────────────────────────────────────────────────────

const initialFiles: StorageFile[] = [
  {
    id: 1,
    name: "Geneva_Convention_I_1949.pdf",
    type: "PDF",
    size: "1.8 MB",
    uploadedBy: "Kingsley",
    uploadedDate: "2026-05-20",
    folder: "Reference Materials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770771/Geneva_Convention_I_1949_uat7ts.pdf",
  },
  {
    id: 2,
    name: "Rome_Statute_2011_Consolidated.pdf",
    type: "PDF",
    size: "2.3 MB",
    uploadedBy: "Kingsley",
    uploadedDate: "2026-05-20",
    folder: "Reference Materials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770771/Rome_Statute_2011_Consolidated_fz2sj1.pdf",
  },
  {
    id: 3,
    name: "Prosecution_Preliminary_Brief_v2.docx",
    type: "DOCX",
    size: "245 KB",
    uploadedBy: "Asaya Lydiah",
    uploadedDate: "2026-06-04",
    folder: "Memorials",
    version: "v2.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770984/KISII_UNIVERSITY.PRELIMINARY_BRIEFS.THE_GREAT_LAKES_MOOT_COMPETITIONS_2025._fda6zu.pdf",
  },
  {
    id: 4,
    name: "Preliminary_Brief_v1.docx",
    type: "DOCX",
    size: "218 KB",
    uploadedBy: "Emmaculate Magoma",
    uploadedDate: "2026-06-03",
    folder: "Memorials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770984/KISII_UNIVERSITY.PRELIMINARY_BRIEFS.THE_GREAT_LAKES_MOOT_COMPETITIONS_2025._fda6zu.pdf",
  },
  {
    id: 5,
    name: "Prosecution_Memorial_Draft.docx",
    type: "DOCX",
    size: "512 KB",
    uploadedBy: "Asaya Lydiah",
    uploadedDate: "2026-06-02",
    folder: "Memorials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770984/KISII_UNIVERSITY.PRELIMINARY_BRIEFS.THE_GREAT_LAKES_MOOT_COMPETITIONS_2025._fda6zu.pdf",
  },
  {
    id: 6,
    name: "Defence_Memorial_Outline.docx",
    type: "DOCX",
    size: "128 KB",
    uploadedBy: "Emmaculate Magoma",
    uploadedDate: "2026-06-01",
    folder: "Memorials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770984/KISII_UNIVERSITY_MEMORIAL.DEFENCE_CASE_zxf71k.pdf",
  },
  {
    id: 7,
    name: "Coach_Review_Notes_Preliminary.pdf",
    type: "PDF",
    size: "340 KB",
    uploadedBy: "Mr. Lubeto",
    uploadedDate: "2026-06-05",
    folder: "Coach Reviews",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/raw/upload/v1/coach_review_notes.pdf",
  },
  {
    id: 8,
    name: "Tallinn_Manual_2.0_Excerpts.pdf",
    type: "PDF",
    size: "890 KB",
    uploadedBy: "Emmaculate Magoma",
    uploadedDate: "2026-05-28",
    folder: "Reference Materials",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780770147/Tallinn_Manual_2.0_on_the_International_Law_Applicable_to_Cyber_Operations_jet9hm.pdf",
  },
  {
    id: 9,
    name: "Team_Schedule_June_2026.xlsx",
    type: "PDF",
    size: "42 KB",
    uploadedBy: "Benta",
    uploadedDate: "2026-06-01",
    folder: "Administration",
    version: "v1.0",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780771765/gl_moot_2026_timeline_yznvny.pdf",
  },
  {
    id: 10,
    name: "Oral_Advocacy_Framework.pptx",
    type: "PPT",
    size: "1.1 MB",
    uploadedBy: "Mr. Lubeto",
    uploadedDate: "2026-05-25",
    folder: "Training",
    version: "v2.0",
    url: "https://res.cloudinary.com/duvqmtvqc/raw/upload/v1/oral_advocacy_framework.pptx",
  },
];

const folderList = ["All Files", "Memorials", "Reference Materials", "Coach Reviews", "Administration", "Training"];

const typeColors: Record<string, string> = {
  PDF: "#DC2626",
  DOCX: "#1E7D32",
  DOC: "#1E7D32",
  XLSX: "#16a34a",
  PPT: "#ea580c",
};

type UploadStatus = "uploading" | "success" | "error";

interface UploadingFile {
  tempId: number;
  name: string;
  progress: number;
  status: UploadStatus;
  error?: string;
}

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function getFileType(filename: string): StorageFile["type"] {
  const ext = filename.split(".").pop()?.toLowerCase();
  const map: Record<string, StorageFile["type"]> = {
    pdf: "PDF",
    docx: "DOCX",
    doc: "DOC",
    xlsx: "XLSX",
    xls: "XLSX",
    ppt: "PPT",
    pptx: "PPT",
  };
  return map[ext || ""] || "PDF";
}

export function FileStorage() {
  const [allFiles, setAllFiles] = useState<StorageFile[]>(initialFiles);
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState("All Files");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [dragOver, setDragOver] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [uploadFolder, setUploadFolder] = useState("Memorials");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = allFiles.filter((f) => {
    const matchFolder = folder === "All Files" || f.folder === folder;
    const matchSearch =
      !search ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.uploadedBy.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  const usedPct = Math.round((7.2 / 20) * 100);

  const handleDownload = (file: StorageFile) => {
    if (file.url) window.open(file.url, "_blank");
  };

  const uploadToCloudinary = async (file: File, tempId: number) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    formData.append("resource_type", "raw");

    // Use XMLHttpRequest to track progress
    return new Promise<string>((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          const pct = Math.round((e.loaded / e.total) * 100);
          setUploadingFiles((prev) =>
            prev.map((u) => (u.tempId === tempId ? { ...u, progress: pct } : u))
          );
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const data = JSON.parse(xhr.responseText);
          resolve(data.secure_url);
        } else {
          reject(new Error("Upload failed"));
        }
      });

      xhr.addEventListener("error", () => reject(new Error("Network error")));

      xhr.open(
        "POST",
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/raw/upload`
      );
      xhr.send(formData);
    });
  };

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (!files.length) return;

    const newUploading: UploadingFile[] = files.map((f, i) => ({
      tempId: Date.now() + i,
      name: f.name,
      progress: 0,
      status: "uploading" as UploadStatus,
    }));

    setUploadingFiles((prev) => [...prev, ...newUploading]);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const { tempId } = newUploading[i];

      try {
        const cloudUrl = await uploadToCloudinary(file, tempId);

        const newFile: StorageFile = {
          id: Date.now() + i,
          name: file.name,
          type: getFileType(file.name),
          size: formatSize(file.size),
          uploadedBy: "You",
          uploadedDate: new Date().toISOString().split("T")[0],
          folder: uploadFolder,
          version: "v1.0",
          url: cloudUrl,
        };

        setAllFiles((prev) => [newFile, ...prev]);
        setUploadingFiles((prev) =>
          prev.map((u) =>
            u.tempId === tempId ? { ...u, status: "success", progress: 100 } : u
          )
        );

        // Auto-remove success toast after 3s
        setTimeout(() => {
          setUploadingFiles((prev) => prev.filter((u) => u.tempId !== tempId));
        }, 3000);
      } catch (err) {
        setUploadingFiles((prev) =>
          prev.map((u) =>
            u.tempId === tempId
              ? { ...u, status: "error", error: "Upload failed. Check your Cloudinary preset." }
              : u
          )
        );
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.xlsx,.xls,.ppt,.pptx"
        style={{ display: "none" }}
        onChange={handleFileInputChange}
      />

      {/* ── Upload progress toasts ── */}
      {uploadingFiles.length > 0 && (
        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-2"
          style={{ maxWidth: "320px" }}
        >
          {uploadingFiles.map((u) => (
            <div
              key={u.tempId}
              className="rounded-lg p-3 shadow-lg"
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid rgba(10,35,66,0.12)",
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                {u.status === "uploading" && (
                  <Loader size={13} style={{ color: "#D4A017", animation: "spin 1s linear infinite" }} />
                )}
                {u.status === "success" && <CheckCircle size={13} style={{ color: "#1E7D32" }} />}
                {u.status === "error" && <AlertCircle size={13} style={{ color: "#DC2626" }} />}
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    color: "#0A2342",
                    flex: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {u.name}
                </span>
                {u.status !== "uploading" && (
                  <button
                    onClick={() =>
                      setUploadingFiles((prev) => prev.filter((x) => x.tempId !== u.tempId))
                    }
                  >
                    <X size={12} style={{ color: "#4A5568" }} />
                  </button>
                )}
              </div>
              {u.status === "uploading" && (
                <div className="h-1.5 rounded-full" style={{ backgroundColor: "rgba(10,35,66,0.08)" }}>
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: `${u.progress}%`, backgroundColor: "#D4A017" }}
                  />
                </div>
              )}
              {u.status === "success" && (
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#1E7D32" }}>
                  Uploaded to Cloudinary ✓
                </p>
              )}
              {u.status === "error" && (
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#DC2626" }}>
                  {u.error}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "#D4A017", fontFamily: "Inter, sans-serif" }}
            >
              Secure Repository
            </span>
          </div>
          <h1
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0A2342",
              fontSize: "2rem",
              fontWeight: 800,
            }}
          >
            Team File Storage
          </h1>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* ── Sidebar ── */}
          <div className="space-y-4">
            {/* Storage usage */}
            <div
              className="rounded-lg p-5"
              style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.2)" }}
            >
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "rgba(248,247,243,0.6)",
                  marginBottom: "8px",
                }}
              >
                Storage Used
              </p>
              <div
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "#D4A017",
                }}
              >
                7.2 GB
                <span style={{ fontSize: "1rem", fontWeight: 400, color: "rgba(248,247,243,0.5)" }}>
                  {" "}/ 20 GB
                </span>
              </div>
              <div className="mt-3 h-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.1)" }}>
                <div className="h-2 rounded-full" style={{ width: `${usedPct}%`, backgroundColor: "#D4A017" }} />
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "rgba(248,247,243,0.4)", marginTop: "6px" }}>
                {usedPct}% used · {allFiles.length} files
              </p>
            </div>

            {/* Upload folder picker */}
            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
            >
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "#4A5568",
                  fontWeight: 500,
                  marginBottom: "8px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Upload to folder
              </p>
              <select
                value={uploadFolder}
                onChange={(e) => setUploadFolder(e.target.value)}
                className="w-full rounded px-2 py-1.5 text-sm outline-none"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  color: "#0A2342",
                  border: "1px solid rgba(10,35,66,0.12)",
                  backgroundColor: "#F8F7F3",
                }}
              >
                {folderList.filter((f) => f !== "All Files").map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            {/* Folders */}
            <div
              className="rounded-lg p-4"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
            >
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "#4A5568",
                  fontWeight: 500,
                  marginBottom: "8px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Folders
              </p>
              {folderList.map((f) => (
                <button
                  key={f}
                  onClick={() => setFolder(f)}
                  className="w-full flex items-center gap-2 px-2 py-2 rounded text-sm transition-colors hover:bg-gray-50"
                  style={{ backgroundColor: folder === f ? "rgba(212,160,23,0.1)" : "transparent" }}
                >
                  <Folder size={13} style={{ color: folder === f ? "#D4A017" : "#4A5568" }} />
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      color: folder === f ? "#0A2342" : "#4A5568",
                      fontWeight: folder === f ? 600 : 400,
                    }}
                  >
                    {f}
                  </span>
                  <span className="ml-auto text-xs" style={{ color: "#4A5568", fontFamily: "JetBrains Mono, monospace" }}>
                    {f === "All Files" ? allFiles.length : allFiles.filter((fi) => fi.folder === f).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Main ── */}
          <div className="lg:col-span-3">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4A5568" }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search files..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(10,35,66,0.12)",
                    fontFamily: "Inter, sans-serif",
                    color: "#0A2342",
                  }}
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("list")}
                  className="p-2.5 rounded"
                  style={{
                    border: "1px solid rgba(10,35,66,0.12)",
                    backgroundColor: viewMode === "list" ? "#0A2342" : "#ffffff",
                    color: viewMode === "list" ? "#F8F7F3" : "#4A5568",
                  }}
                >
                  <List size={15} />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className="p-2.5 rounded"
                  style={{
                    border: "1px solid rgba(10,35,66,0.12)",
                    backgroundColor: viewMode === "grid" ? "#0A2342" : "#ffffff",
                    color: viewMode === "grid" ? "#F8F7F3" : "#4A5568",
                  }}
                >
                  <Grid size={15} />
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium hover:opacity-90"
                  style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}
                >
                  <Upload size={13} /> Upload
                </button>
              </div>
            </div>

            {/* Drop zone */}
            <div
              className="rounded-lg border-2 border-dashed p-6 text-center mb-4 transition-all cursor-pointer"
              style={{
                borderColor: dragOver ? "#D4A017" : "rgba(10,35,66,0.12)",
                backgroundColor: dragOver ? "rgba(212,160,23,0.05)" : "transparent",
              }}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <Upload size={22} className="mx-auto mb-2" style={{ color: dragOver ? "#D4A017" : "#4A5568" }} />
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>
                <span style={{ color: "#D4A017", fontWeight: 600 }}>Click to upload</span> or drag & drop
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568", marginTop: "4px" }}>
                PDF, DOCX, DOC, XLSX, PPT · Files upload directly to Cloudinary
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#D4A017", marginTop: "4px", fontWeight: 500 }}>
                → Will upload to: {uploadFolder}
              </p>
            </div>

            {/* ── List view ── */}
            {viewMode === "list" ? (
              <div className="rounded-lg overflow-hidden" style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}>
                <div
                  className="px-4 py-2.5 border-b grid grid-cols-12 gap-2"
                  style={{ borderColor: "rgba(10,35,66,0.08)", backgroundColor: "#F8F7F3" }}
                >
                  {["Name", "Type", "Size", "Uploaded", ""].map((h, i) => (
                    <span
                      key={h + i}
                      className={`text-xs font-semibold uppercase tracking-wide ${i === 0 ? "col-span-5" : "col-span-2"} ${i === 4 ? "hidden sm:block" : ""}`}
                      style={{ color: "#4A5568", fontFamily: "Inter, sans-serif" }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {filtered.length === 0 && (
                  <div className="px-4 py-10 text-center">
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>No files found.</p>
                  </div>
                )}

                {filtered.map((f) => (
                  <div
                    key={f.id}
                    className="px-4 py-3 border-b grid grid-cols-12 gap-2 items-center hover:bg-gray-50 transition-colors group"
                    style={{ borderColor: "rgba(10,35,66,0.05)" }}
                  >
                    <div className="col-span-5 flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${typeColors[f.type]}12` }}>
                        <FileText size={13} style={{ color: typeColors[f.type] }} />
                      </div>
                      <span
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#0A2342", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                        title={f.name}
                      >
                        {f.name}
                      </span>
                    </div>
                    <span className="col-span-2 text-xs" style={{ fontFamily: "JetBrains Mono, monospace", color: typeColors[f.type] }}>{f.type}</span>
                    <span className="col-span-2 text-xs" style={{ fontFamily: "Inter, sans-serif", color: "#4A5568" }}>{f.size}</span>
                    <span className="col-span-2 text-xs" style={{ fontFamily: "Inter, sans-serif", color: "#4A5568" }}>{f.uploadedDate}</span>
                    <div className="col-span-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleDownload(f)}
                        className="p-1 rounded hover:bg-gray-100"
                        title={f.url ? "Open / download" : "No file linked"}
                        style={{ cursor: f.url ? "pointer" : "not-allowed", opacity: f.url ? 1 : 0.35 }}
                      >
                        <Download size={13} style={{ color: "#4A5568" }} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* ── Grid view ── */
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {filtered.length === 0 && (
                  <div className="col-span-3 py-10 text-center">
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>No files found.</p>
                  </div>
                )}
                {filtered.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-lg p-4 hover:shadow-md transition-all group"
                    style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${typeColors[f.type]}12` }}>
                        <File size={18} style={{ color: typeColors[f.type] }} />
                      </div>
                      <button
                        onClick={() => handleDownload(f)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded hover:bg-gray-50"
                        title={f.url ? "Open / download" : "No file linked"}
                        style={{ cursor: f.url ? "pointer" : "not-allowed", opacity: f.url ? undefined : 0.35 }}
                      >
                        <Download size={14} style={{ color: "#4A5568" }} />
                      </button>
                    </div>

                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#0A2342", fontWeight: 500, wordBreak: "break-all", lineHeight: 1.3, marginBottom: "8px" }}>
                      {f.name}
                    </p>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Clock size={10} style={{ color: "#4A5568" }} />
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568" }}>{f.uploadedDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User size={10} style={{ color: "#4A5568" }} />
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568" }}>{f.uploadedBy}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${typeColors[f.type]}12`, color: typeColors[f.type], fontFamily: "JetBrains Mono, monospace" }}
                      >
                        {f.type}
                      </span>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#4A5568" }}>{f.size}</span>
                    </div>

                    {f.url && (
                      <div className="mt-2 pt-2" style={{ borderTop: "1px solid rgba(10,35,66,0.06)" }}>
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", color: "#1E7D32", display: "flex", alignItems: "center", gap: "4px" }}>
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#1E7D32", display: "inline-block" }} />
                          Hosted · ready to download
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}