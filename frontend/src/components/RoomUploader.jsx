import { useRef, useState } from "react";
import { uploadRoomPhoto } from "../api";

export default function RoomUploader({ onRoomLoaded }) {
  const fileRef = useRef();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file) => {
    if (!file) return;
    setLoading(true);
    setError("");
    try {
      const res = await uploadRoomPhoto(file);
      const imageUrl = res.data.image;
      onRoomLoaded(imageUrl, res.data.id);
    } catch (e) {
      setError("Failed to upload room photo. Make sure Django is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📷 Upload Room Photo</h2>
      <p style={styles.subtitle}>
        Upload a photo of the client's room to start placing furniture
      </p>

      <div
        style={styles.dropzone}
        onClick={() => fileRef.current.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files[0]);
        }}
      >
        {loading ? (
          <p>Uploading...</p>
        ) : (
          <>
            <div style={styles.icon}>🏠</div>
            <p style={styles.dropText}>
              Click or drag & drop a room photo here
            </p>
            <p style={styles.hint}>Supports JPG, PNG, WEBP</p>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        style={{ display: "none" }}
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    maxWidth: 500,
    margin: "0 auto",
  },
  title: { fontSize: 24, fontWeight: 700, marginBottom: 8, color: "#1a1a2e" },
  subtitle: { color: "#666", marginBottom: 24, fontSize: 14 },
  dropzone: {
    border: "2px dashed #c084fc",
    borderRadius: 16,
    padding: "48px 24px",
    cursor: "pointer",
    background: "#faf5ff",
    transition: "background 0.2s",
  },
  icon: { fontSize: 48, marginBottom: 12 },
  dropText: { fontSize: 16, color: "#7c3aed", fontWeight: 600 },
  hint: { fontSize: 12, color: "#999", marginTop: 4 },
  error: { color: "#dc2626", marginTop: 12, fontSize: 14 },
};
