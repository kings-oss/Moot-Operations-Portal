import { useState } from "react";
import {
  Search, Upload, Download, FileText, BookOpen,
  Globe, Scale, StickyNote, Plus, X, Tag
} from "lucide-react";

interface Authority {
  id: number;
  title: string;
  category: string;
  type: string;
  year: string;
  description: string;
  tags: string[];
}

const authorities: Authority[] = [
  { id: 1, title: "Geneva Convention I — Wounded & Sick in Armed Forces", category: "Geneva Conventions", type: "Treaty", year: "1949", description: "Protects wounded and sick combatants and certain categories of non-combatants in armed conflict.", tags: ["IHL", "Armed Conflict", "Protection"] },
  { id: 2, title: "Geneva Convention IV — Civilian Persons in Time of War", category: "Geneva Conventions", type: "Treaty", year: "1949", description: "Establishes protection for civilians, including occupation law and internment provisions.", tags: ["IHL", "Civilians", "Occupation"] },
  { id: 3, title: "Additional Protocol I to the Geneva Conventions", category: "Additional Protocols", type: "Protocol", year: "1977", description: "Extends IHL protections to international armed conflicts including national liberation movements.", tags: ["IHL", "IAC", "Proportionality", "AP I"] },
  { id: 4, title: "Additional Protocol II to the Geneva Conventions", category: "Additional Protocols", type: "Protocol", year: "1977", description: "Establishes minimum standards of humane treatment in non-international armed conflicts.", tags: ["IHL", "NIAC", "Common Article 3"] },
  { id: 5, title: "Rome Statute of the International Criminal Court", category: "Rome Statute", type: "Statute", year: "1998", description: "Foundational instrument establishing the ICC, defining war crimes, crimes against humanity, and genocide.", tags: ["ICC", "War Crimes", "CAH", "Genocide"] },
  { id: 6, title: "Malabo Protocol — African Court of Justice and Human Rights", category: "Malabo Protocol", type: "Protocol", year: "2014", description: "Amendment extending criminal jurisdiction over international crimes to the African Court.", tags: ["African Union", "Criminal Jurisdiction", "AU"] },
  { id: 7, title: "African Charter on Human and Peoples' Rights (Banjul Charter)", category: "African Charter", type: "Charter", year: "1981", description: "Regional human rights instrument addressing individual rights and peoples' rights across Africa.", tags: ["Human Rights", "African Union", "ACHPR"] },
  { id: 8, title: "Prosecutor v. Lubanga Dyilo (ICC-01/04-01/06)", category: "ICC Cases", type: "Case", year: "2012", description: "First ICC conviction. War crimes of enlisting and conscripting child soldiers in DRC.", tags: ["Child Soldiers", "DRC", "Conviction", "ICC"] },
  { id: 9, title: "Prosecutor v. Katanga (ICC-01/04-01/07)", category: "ICC Cases", type: "Case", year: "2014", description: "War crimes and crimes against humanity in the Bogoro village attack, DRC.", tags: ["DRC", "War Crimes", "Attack on Civilians"] },
  { id: 10, title: "Nicaragua v. United States (ICJ, 1986)", category: "ICJ Cases", type: "Case", year: "1986", description: "Landmark ruling on customary international law, use of force, and the principle of non-intervention.", tags: ["Use of Force", "CIL", "Self-Defence", "ICJ"] },
  { id: 11, title: "Tallinn Manual 2.0 on Cyber Operations", category: "Tallinn Manual", type: "Manual", year: "2017", description: "Non-binding expert manual applying existing international law to cyber operations in armed conflict.", tags: ["Cyber", "IHL", "State Responsibility"] },
  { id: 12, title: "DRC v. Uganda (ICJ, 2005)", category: "ICJ Cases", type: "Case", year: "2005", description: "Armed activities on Congolese territory, occupation law, and concurrent human rights obligations.", tags: ["DRC", "Occupation", "Human Rights", "ICJ"] },
];

const categories = [
  "All",
  "Geneva Conventions",
  "Additional Protocols",
  "Rome Statute",
  "Malabo Protocol",
  "African Charter",
  "ICC Cases",
  "ICJ Cases",
  "Tallinn Manual",
];

const catColors: Record<string, string> = {
  "Geneva Conventions":  "#DC2626",
  "Additional Protocols":"#D4A017",
  "Rome Statute":        "#0A2342",
  "Malabo Protocol":     "#1E7D32",
  "African Charter":     "#4A5568",
  "ICC Cases":           "#7c3aed",
  "ICJ Cases":           "#0284c7",
  "Tallinn Manual":      "#b45309",
};

const typeIcons: Record<string, React.ElementType> = {
  Treaty:   BookOpen,
  Protocol: FileText,
  Statute:  Scale,
  Charter:  Globe,
  Case:     Scale,
  Manual:   FileText,
};

interface Note { id: number; text: string; authority: string; date: string }

export function ResearchHub() {
  const [search, setSearch]       = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showNoteForm, setShowNoteForm]     = useState(false);
  const [newNote, setNewNote]     = useState("");
  const [noteAuth, setNoteAuth]   = useState("");
  const [notes, setNotes]         = useState<Note[]>([
    { id: 1, text: "Tallinn Manual Rule 92 — civilian objects must be protected during cyber operations. Critical for hypothetical scenario.", authority: "Tallinn Manual", date: "2026-06-04" },
    { id: 2, text: "Rome Statute Art. 8(2)(b)(i) — intentional attacks against civilians. Cross-reference AP I Art. 51.", authority: "Rome Statute", date: "2026-06-03" },
  ]);

  const filtered = authorities.filter((a) => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchQ   = !search || [a.title, a.description, ...a.tags].some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchQ;
  });

  const addNote = () => {
    if (!newNote.trim()) return;
    setNotes([{ id: Date.now(), text: newNote, authority: noteAuth || "General", date: new Date().toISOString().slice(0, 10) }, ...notes]);
    setNewNote(""); setNoteAuth(""); setShowNoteForm(false);
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4A017" }}>
              Legal Authorities
            </span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
              Research Hub
            </h1>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#4A5568" }}>
              {authorities.length} authorities · {categories.length - 1} categories
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4A5568" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search treaties, cases, protocols…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.12)", fontFamily: "Inter, sans-serif", color: "#0A2342" }}
            />
          </div>
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110"
            style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}
          >
            <Upload size={14} /> Upload Authority
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            const cc = cat === "All" ? "#0A2342" : catColors[cat] ?? "#0A2342";
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  fontFamily: "Inter, sans-serif",
                  backgroundColor: active ? cc : "#ffffff",
                  color: active ? "#F8F7F3" : "#0A2342",
                  border: `1px solid ${active ? "transparent" : "rgba(10,35,66,0.12)"}`,
                }}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 opacity-70">
                    ({authorities.filter(a => a.category === cat).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Authority list */}
          <div className="lg:col-span-2">
            {filtered.length === 0 && (
              <div className="text-center py-16" style={{ color: "#4A5568", fontFamily: "Inter, sans-serif" }}>
                No authorities match your search.
              </div>
            )}
            <div className="space-y-3">
              {filtered.map((a) => {
                const Icon  = typeIcons[a.type] ?? FileText;
                const color = catColors[a.category] ?? "#0A2342";
                return (
                  <div
                    key={a.id}
                    className="rounded-xl p-4 group hover:shadow-md transition-all duration-200"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid rgba(10,35,66,0.08)",
                      borderLeft: `4px solid ${color}`,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: `${color}12` }}
                      >
                        <Icon size={15} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4
                            style={{
                              fontFamily: "Playfair Display, serif",
                              color: "#0A2342",
                              fontWeight: 700,
                              fontSize: "14px",
                              lineHeight: 1.4,
                            }}
                          >
                            {a.title}
                          </h4>
                          <button
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-gray-50 flex-shrink-0"
                            title="Download"
                          >
                            <Download size={13} style={{ color: "#4A5568" }} />
                          </button>
                        </div>
                        <p
                          className="mt-1"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "#4A5568", lineHeight: 1.5 }}
                        >
                          {a.description}
                        </p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: `${color}12`, color, fontFamily: "Inter, sans-serif", border: `1px solid ${color}25` }}
                          >
                            {a.category}
                          </span>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{ fontFamily: "'JetBrains Mono', monospace", color: "#4A5568", backgroundColor: "#F8F7F3" }}
                          >
                            {a.year}
                          </span>
                          {a.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
                              style={{ backgroundColor: "rgba(212,160,23,0.08)", color: "#b8860b", fontFamily: "Inter, sans-serif" }}
                            >
                              <Tag size={9} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Notes panel */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.2)" }}
            >
              <div className="px-5 pt-5 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <StickyNote size={14} style={{ color: "#D4A017" }} />
                    <h4 style={{ fontFamily: "Playfair Display, serif", color: "#F8F7F3", fontWeight: 700, fontSize: "14px" }}>
                      Research Notes
                    </h4>
                  </div>
                  <button
                    onClick={() => setShowNoteForm(!showNoteForm)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                    style={{ backgroundColor: "rgba(212,160,23,0.18)", color: "#D4A017" }}
                  >
                    {showNoteForm ? <X size={12} /> : <Plus size={12} />}
                  </button>
                </div>

                {showNoteForm && (
                  <div className="mb-4 space-y-2">
                    <input
                      value={noteAuth}
                      onChange={(e) => setNoteAuth(e.target.value)}
                      placeholder="Authority / source…"
                      className="w-full px-3 py-2 rounded-lg text-xs outline-none"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "#F8F7F3", border: "1px solid rgba(212,160,23,0.25)", fontFamily: "Inter, sans-serif" }}
                    />
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add research note…"
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg text-xs outline-none resize-none"
                      style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "#F8F7F3", border: "1px solid rgba(212,160,23,0.25)", fontFamily: "Inter, sans-serif" }}
                    />
                    <button
                      onClick={addNote}
                      className="w-full py-2 rounded-lg text-xs font-semibold hover:opacity-90"
                      style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}
                    >
                      Save Note
                    </button>
                  </div>
                )}

                <div className="space-y-3">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-lg"
                      style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(212,160,23,0.12)" }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#D4A017", fontWeight: 600 }}>
                          {n.authority}
                        </span>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(248,247,243,0.35)" }}>
                          {n.date}
                        </span>
                      </div>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "rgba(248,247,243,0.72)", lineHeight: 1.55 }}>
                        {n.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
            >
              <h4 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700, fontSize: "14px", marginBottom: "14px" }}>
                Authority Breakdown
              </h4>
              {categories.slice(1).map((cat) => {
                const count = authorities.filter((a) => a.category === cat).length;
                const pct   = Math.round((count / authorities.length) * 100);
                const color = catColors[cat] ?? "#0A2342";
                return (
                  <div key={cat} className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#4A5568" }}>{cat}</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "#0A2342", fontWeight: 600 }}>
                        {count}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "#e8e6e0" }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
