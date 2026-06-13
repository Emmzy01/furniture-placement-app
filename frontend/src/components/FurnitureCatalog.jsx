import { useEffect, useState } from "react";
import { getFurniture, uploadFurniture, deleteFurniture } from "../api";

const CATEGORIES = [
  "all",
  "sofa",
  "chair",
  "table",
  "bed",
  "wardrobe",
  "desk",
  "shelf",
  "other",
];

export default function FurnitureCatalog({ onSelectFurniture }) {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    name: "",
    category: "sofa",
    file: null,
  });
  const [uploading, setUploading] = useState(false);

  const loadFurniture = async (cat) => {
    setLoading(true);
    try {
      const res = await getFurniture(cat === "all" ? "" : cat);
      setItems(res.data);
    } catch {
      console.error("Failed to load furniture");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFurniture(category);
  }, [category]);

  const handleUpload = async () => {
    if (!uploadForm.name) {
      alert("Please enter a name");
      return;
    }
    if (!uploadForm.file) {
      alert("Please select a file");
      return;
    }
    setUploading(true);
    try {
      const res = await uploadFurniture(
        uploadForm.name,
        uploadForm.category,
        uploadForm.file,
      );
      console.log("Upload success:", res.data);
      setShowUpload(false);
      setUploadForm({ name: "", category: "sofa", file: null });
      loadFurniture(category);
    } catch (err) {
      console.error("Upload error:", err);
      alert(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm("Remove this furniture item?")) return;
    await deleteFurniture(id);
    loadFurniture(category);
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.header}>
        <h3 style={styles.title}>🪑 Furniture</h3>
        <button
          style={styles.addBtn}
          onClick={() => setShowUpload(!showUpload)}
        >
          {showUpload ? "✕" : "+ Add"}
        </button>
      </div>

      {showUpload && (
        <div style={styles.uploadBox}>
          <input
            style={styles.input}
            placeholder="Name (e.g. Blue Sofa)"
            value={uploadForm.name}
            onChange={(e) =>
              setUploadForm({ ...uploadForm, name: e.target.value })
            }
          />
          <select
            style={styles.input}
            value={uploadForm.category}
            onChange={(e) =>
              setUploadForm({ ...uploadForm, category: e.target.value })
            }
          >
            {CATEGORIES.filter((c) => c !== "all").map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
          <input
            type="file"
            accept="image/png,image/webp"
            style={styles.input}
            onChange={(e) =>
              setUploadForm({ ...uploadForm, file: e.target.files[0] })
            }
          />
          <button
            style={styles.uploadBtn}
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload PNG"}
          </button>
        </div>
      )}

      <div style={styles.categories}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            style={{
              ...styles.catBtn,
              ...(category === c ? styles.catBtnActive : {}),
            }}
            onClick={() => setCategory(c)}
          >
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {loading && <p style={styles.info}>Loading...</p>}
        {!loading && items.length === 0 && (
          <p style={styles.info}>No furniture yet. Add some PNGs!</p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            style={styles.card}
            onClick={() => onSelectFurniture(item.image, item.name)}
            title={`Add ${item.name} to canvas`}
          >
            <img src={item.image} alt={item.name} style={styles.img} />
            <p style={styles.itemName}>{item.name}</p>
            <button
              style={styles.deleteBtn}
              onClick={(e) => handleDelete(item.id, e)}
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 240,
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    overflowY: "auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    borderBottom: "1px solid #f3f4f6",
  },
  title: { margin: 0, fontSize: 16, color: "#1a1a2e" },
  addBtn: {
    background: "#7c3aed",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: 13,
  },
  uploadBox: {
    padding: "12px 16px",
    borderBottom: "1px solid #f3f4f6",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  input: {
    padding: "6px 8px",
    border: "1px solid #d1d5db",
    borderRadius: 6,
    fontSize: 13,
    width: "100%",
    boxSizing: "border-box",
  },
  uploadBtn: {
    background: "#7c3aed",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "7px",
    cursor: "pointer",
    fontSize: 13,
  },
  categories: {
    display: "flex",
    flexWrap: "wrap",
    gap: 4,
    padding: "10px 12px",
    borderBottom: "1px solid #f3f4f6",
  },
  catBtn: {
    fontSize: 11,
    padding: "3px 8px",
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    background: "#f9fafb",
    cursor: "pointer",
    color: "#6b7280",
  },
  catBtnActive: {
    background: "#7c3aed",
    color: "#fff",
    border: "1px solid #7c3aed",
  },
  grid: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    padding: 12,
    flex: 1,
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #f3f4f6",
    cursor: "pointer",
    position: "relative",
    background: "#fafafa",
  },
  img: {
    width: 44,
    height: 44,
    objectFit: "contain",
    background: "#f3f4f6",
    borderRadius: 6,
    flexShrink: 0,
  },
  itemName: {
    margin: 0,
    fontSize: 13,
    color: "#374151",
    flex: 1,
  },
  deleteBtn: {
    position: "absolute",
    top: 4,
    right: 4,
    background: "none",
    border: "none",
    color: "#d1d5db",
    cursor: "pointer",
    fontSize: 12,
    padding: 2,
  },
  info: { fontSize: 13, color: "#9ca3af", textAlign: "center", marginTop: 20 },
};
