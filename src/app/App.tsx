import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HomePage } from "./components/HomePage";
import { DashboardPage } from "./components/DashboardPage";
import { TimelinePage } from "./components/TimelinePage";
import { ResearchHub } from "./components/ResearchHub";
import { MemorialWorkspace } from "./components/MemorialWorkspace";
import { CoachReview } from "./components/CoachReview";
import { FileStorage } from "./components/FileStorage";
import { GalleryPage } from "./components/GalleryPage";
import { AdminPanel } from "./components/AdminPanel";
import { NotificationsPage } from "./components/NotificationsPage";

type Page =
  | "home" | "dashboard" | "timeline" | "research"
  | "memorial" | "coach" | "storage" | "gallery"
  | "admin" | "notifications";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* Nav is 64px fixed; home page hero starts behind it intentionally */
  const needsTopPadding = currentPage !== "home";

  const renderPage = () => {
    switch (currentPage) {
      case "home":          return <HomePage onNavigate={navigate} />;
      case "dashboard":     return <DashboardPage onNavigate={navigate} />;
      case "timeline":      return <TimelinePage />;
      case "research":      return <ResearchHub />;
      case "memorial":      return <MemorialWorkspace />;
      case "coach":         return <CoachReview />;
      case "storage":       return <FileStorage />;
      case "gallery":       return <GalleryPage />;
      case "admin":         return <AdminPanel />;
      case "notifications": return <NotificationsPage />;
      default:              return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8F7F3" }}>
      <Navigation
        currentPage={currentPage}
        onNavigate={navigate}
        notificationCount={3}
      />
      <div style={{ paddingTop: needsTopPadding ? "66px" : "0" }}>
        {renderPage()}
      </div>
    </div>
  );
}
