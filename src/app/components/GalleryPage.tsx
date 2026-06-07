import { useState } from "react";
import { Upload, ZoomIn, X, Calendar, Tag } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  date: string;
  description: string;
  url: string;
  alt: string;
}

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "Team Orientation Session",
    category: "Team Photos",
    date: "August 2025",
    description: "Kickoff meeting for Great Lakes Moot 2026 preparation — team roles assigned and competition calendar confirmed.",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780764420/angwenyi_funlku.jpg",
    alt: "University Coach During the Training",
  },
  {
    id: 2,
    title: "First Moot Oral Argument",
    category: "Team Photos",
    date: "August 2025",
    description: "Inaugural  oral argument session chaired by distinguished judges including Ms. Lea Mehari, Addis Ababa University (Ethiopia). Prosecution and defence sides argued for the first time.",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780765674/moot_b5vpq5.jpg",
    alt: "Lady justice scales",
  },
   {
  id: 7,
  title: "Great Lakes Moot 2025 — Finals & Winners",
  category: "Past Competitions",
  date: "August 2025",
  description: "Highlights from the 2025 Great Lakes Moot Court Competition finals. Celebrating the finalist teams and champions who set the benchmark we aspire to surpass.",
  url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780767606/winner_girl_ikzwcr.jpg",
  alt: "2025 Great Lakes Moot Court finalists and winners ceremony",
},
  {
    id: 3,
    title: "IHL Seminar by Ms. Saha Haroon, ICRC Regional Delegation for East Africa (Kenya) ",
    category: "Workshops",
    date: "August 2025",
    description: "Intensive International Humanitarian Law seminar hosted at TLO Advocates LLP. Covered Geneva Conventions and Additional Protocols.",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780767597/training_yv83iz.jpg",
    alt: "Lady justice statue",
  },
  {
    id: 4,
    title: "Research Sprint — Law Library",
    category: "Training Sessions",
    date: "all Through",
    description: "Research and drafting marathon in the Kisii University law library. Rome Statute,ICC jurisprudence and all IHL resource deep-dive.",
    url: "https://res.cloudinary.com/duvqmtvqc/image/upload/v1780768408/lib_tashsw.jpg",
    alt: "Graduates in academic dress",
  },
  {
    id: 5,
    title: "Coach Feedback Session",
    category: "Training Sessions",
    date: "Anytime",
    description: "One-on-one memorial review session with Mr. Lubeto. Section-by-section annotation and oral advocacy tips.",
    url: "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=700&h=500&fit=crop&auto=format",
    alt: "Justice figurine gold",
  },
  {
    id: 6,
    title: " Mock Rounds — Final Prep",
    category: "Mock Moots",
    date: "September 2026",
    description: "Simulated oral argument for the defence with a full judging panel. Cross-examination and rebuttals practised.",
    url: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=700&h=500&fit=crop&auto=format",
    alt: "Justice scales",
  },
];

const categories = ["All", "Team Photos", "Training Sessions", "Workshops", "Mock Moots"];

const catColors: Record<string, string> = {
  "Team Photos":      "#0A2342",
  "Training Sessions":"#1E7D32",
  "Workshops":        "#D4A017",
  "Mock Moots":       "#DC2626",
};

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? gallery
      : gallery.filter((g) => g.category === activeCategory);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6" style={{ backgroundColor: "#F8F7F3" }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-px w-6" style={{ backgroundColor: "#D4A017" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4A017" }}>
              Photo Archive
            </span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h1 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800 }}>
              Team Gallery
            </h1>
            <button
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold hover:brightness-110 transition-all"
              style={{ backgroundColor: "#D4A017", color: "#0A2342", fontFamily: "Inter, sans-serif" }}
            >
              <Upload size={14} /> Upload Photos
            </button>
          </div>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#4A5568", marginTop: "6px" }}>
            Documenting our journey to the Great Lakes Moot Court Competition 2026
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            const cc = cat === "All" ? "#0A2342" : catColors[cat] ?? "#0A2342";
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={{
                  fontFamily: "Inter, sans-serif",
                  backgroundColor: active ? cc : "#ffffff",
                  color: active ? "#F8F7F3" : "#0A2342",
                  border: `1px solid ${active ? "transparent" : "rgba(10,35,66,0.12)"}`,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry-style grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const cc = catColors[item.category] ?? "#0A2342";
            return (
              <div
                key={item.id}
                className="group rounded-xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300"
                style={{ backgroundColor: "#ffffff", border: "1px solid rgba(10,35,66,0.08)" }}
                onClick={() => setLightbox(item)}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: "210px" }}>
                  <img
                    src={item.url}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity p-3 rounded-full" style={{ backgroundColor: "rgba(212,160,23,0.9)" }}>
                      <ZoomIn size={18} style={{ color: "#0A2342" }} />
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: `${cc}ee`, color: "#F8F7F3", fontFamily: "Inter, sans-serif" }}
                    >
                      <Tag size={9} />
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-4" style={{ borderTop: `3px solid ${cc}` }}>
                  <h4 style={{ fontFamily: "Playfair Display, serif", color: "#0A2342", fontWeight: 700, fontSize: "14px" }}>
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1 mb-2">
                    <Calendar size={11} style={{ color: "#4A5568" }} />
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: cc, fontWeight: 600 }}>
                      {item.date}
                    </span>
                  </div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "#4A5568", lineHeight: 1.5 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(7,25,47,0.96)" }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-3xl w-full rounded-2xl overflow-hidden"
            style={{ backgroundColor: "#0A2342", border: "1px solid rgba(212,160,23,0.25)", boxShadow: "0 24px 80px rgba(0,0,0,0.6)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={lightbox.url}
                alt={lightbox.alt}
                className="w-full object-cover"
                style={{ maxHeight: "58vh" }}
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-black/50"
                style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              >
                <X size={15} color="white" />
              </button>
            </div>
            <div className="p-5">
              <span
                className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                style={{
                  backgroundColor: `${catColors[lightbox.category] ?? "#0A2342"}25`,
                  color: catColors[lightbox.category] ?? "#D4A017",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {lightbox.category}
              </span>
              <h3 className="mt-2" style={{ fontFamily: "Playfair Display, serif", color: "#F8F7F3", fontWeight: 800 }}>
                {lightbox.title}
              </h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "rgba(248,247,243,0.55)", marginTop: "4px" }}>
                {lightbox.date}
              </p>
              <p className="mt-2" style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "rgba(248,247,243,0.75)", lineHeight: 1.6 }}>
                {lightbox.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
