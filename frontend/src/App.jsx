import { useRef, useState } from "react";
import RoomUploader from "./components/RoomUploader";
import FurnitureCatalog from "./components/FurnitureCatalog";
import CanvasEditor from "./components/CanvasEditor";
import "./App.css";

export default function App() {
  const [roomUrl, setRoomUrl] = useState("");
  const [showUploader, setShowUploader] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const canvasRef = useRef();

  const handleRoomLoaded = (url) => {
    setRoomUrl(url);
    setShowUploader(false);
  };

  const handleAddFurniture = (imageUrl, name) => {
    if (!roomUrl) {
      alert("Please upload a room photo first!");
      return;
    }
    canvasRef.current?.addFurniture(imageUrl, name);
    setShowSidebar(false);
  };

  const handleExport = () => {
    const dataUrl = canvasRef.current?.exportImage();
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.download = `furniture-design-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div style={styles.app}>
      {/* Top bar */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>🛋️</span>
          <span style={styles.logoText}>FurniPlace</span>
        </div>
        <div style={styles.actions}>
          <button
            style={styles.btnSecondary}
            onClick={() => setShowSidebar(!showSidebar)}
          >
            🪑 Furniture
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => setShowUploader(true)}
          >
            📷 New Room
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => canvasRef.current?.deleteSelected()}
          >
            🗑️ Delete
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => canvasRef.current?.clearFurniture()}
          >
            🧹 Clear
          </button>
          <button
            style={styles.btnPrimary}
            onClick={handleExport}
            disabled={!roomUrl}
          >
            ⬇️ Export
          </button>
        </div>
      </header>

      {/* Main layout */}
      <div style={styles.main}>
        {/* Sidebar — hidden on mobile unless toggled */}
        <div
          style={{
            ...styles.sidebarWrapper,
            display: showSidebar ? "block" : "none",
            position: "absolute",
            zIndex: 100,
            height: "calc(100% - 56px)",
            boxShadow: "4px 0 12px rgba(0,0,0,0.1)",
          }}
          className="sidebar-desktop"
        >
          <FurnitureCatalog onSelectFurniture={handleAddFurniture} />
        </div>

        {/* Canvas area */}
        <div style={styles.canvasArea}>
          {showUploader ? (
            <RoomUploader onRoomLoaded={handleRoomLoaded} />
          ) : (
            <CanvasEditor ref={canvasRef} roomImageUrl={roomUrl} />
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .sidebar-desktop {
            display: block !important;
            position: relative !important;
            height: 100% !important;
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    background: "#f9fafb",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 16px",
    background: "#fff",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    zIndex: 10,
    flexWrap: "wrap",
    gap: 8,
  },
  logo: { display: "flex", alignItems: "center", gap: 8 },
  logoIcon: { fontSize: 24 },
  logoText: { fontSize: 18, fontWeight: 700, color: "#7c3aed" },
  actions: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" },
  btnPrimary: {
    background: "#7c3aed",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "7px 14px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
  },
  btnSecondary: {
    background: "#f3f4f6",
    color: "#374151",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "7px 12px",
    cursor: "pointer",
    fontSize: 13,
  },
  main: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
    position: "relative",
  },
  sidebarWrapper: {
    width: 240,
    flexShrink: 0,
  },
  canvasArea: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    height: "calc(100vh - 56px)",
    width: "100%",
  },
};
