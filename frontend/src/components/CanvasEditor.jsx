import {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
} from "react";
import * as fabric from "fabric";

const CanvasEditor = forwardRef(({ roomImageUrl }, ref) => {
  const canvasRef = useRef(null);
  const fabricRef = useRef(null);
  const wrapperRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 560 });

  // Calculate dimensions from wrapper
  useEffect(() => {
    const updateSize = () => {
      if (wrapperRef.current) {
        const rect = wrapperRef.current.getBoundingClientRect();
        const headerHeight = 56;
        const padding = 24;
        setDimensions({
          width: Math.floor(rect.width - padding),
          height: Math.floor(window.innerHeight - headerHeight - padding),
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Initialize Fabric canvas when dimensions are ready
  useEffect(() => {
    if (!canvasRef.current || dimensions.width === 0) return;

    // Dispose old canvas if exists
    if (fabricRef.current) {
      fabricRef.current.dispose();
    }

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: dimensions.width,
      height: dimensions.height,
      backgroundColor: "#f3f4f6",
      preserveObjectStacking: true,
    });
    fabricRef.current = canvas;

    return () => {
      canvas.dispose();
      fabricRef.current = null;
    };
  }, [dimensions]);

  // Load room image as background
  useEffect(() => {
    if (!roomImageUrl || !fabricRef.current) return;
    const canvas = fabricRef.current;

    const imgElement = new Image();
    imgElement.crossOrigin = "anonymous";
    imgElement.onload = () => {
      const scaleX = canvas.width / imgElement.naturalWidth;
      const scaleY = canvas.height / imgElement.naturalHeight;
      const scale = Math.min(scaleX, scaleY);

      const fabricImg = new fabric.FabricImage(imgElement, {
        left: 0,
        top: 0,
        scaleX: scale,
        scaleY: scale,
        originX: "left",
        originY: "top",
        selectable: false,
        evented: false,
      });

      canvas.backgroundImage = fabricImg;
      canvas.renderAll();
    };
    imgElement.src = roomImageUrl;
  }, [roomImageUrl, dimensions]);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    addFurniture(imageUrl, name) {
      const canvas = fabricRef.current;
      fabric.FabricImage.fromURL(imageUrl, { crossOrigin: "anonymous" }).then(
        (img) => {
          const maxSize = 200;
          const scale = Math.min(maxSize / img.width, maxSize / img.height);
          img.set({
            scaleX: scale,
            scaleY: scale,
            left: canvas.width / 2 - (img.width * scale) / 2,
            top: canvas.height / 2 - (img.height * scale) / 2,
            hasControls: true,
            hasBorders: true,
            cornerColor: "#7c3aed",
            cornerSize: 10,
            transparentCorners: false,
          });
          img.name = name;
          canvas.add(img);
          canvas.setActiveObject(img);
          canvas.renderAll();
        },
      );
    },

    deleteSelected() {
      const canvas = fabricRef.current;
      const active = canvas.getActiveObject();
      if (active) {
        canvas.remove(active);
        canvas.renderAll();
      }
    },

    clearFurniture() {
      const canvas = fabricRef.current;
      canvas.getObjects().forEach((obj) => canvas.remove(obj));
      canvas.renderAll();
    },

    exportImage() {
      return fabricRef.current.toDataURL({ format: "png", multiplier: 2 });
    },
  }));

  return (
    <div ref={wrapperRef} style={styles.wrapper}>
      {!roomImageUrl && (
        <div style={styles.placeholder}>
          <p style={styles.placeholderText}>
            ← Upload a room photo to get started
          </p>
        </div>
      )}
      <canvas ref={canvasRef} style={styles.canvas} />
    </div>
  );
});

CanvasEditor.displayName = "CanvasEditor";
export default CanvasEditor;

const styles = {
  wrapper: {
    position: "relative",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f9fafb",
    overflow: "hidden",
    width: "100%",
    height: "calc(100vh - 56px)",
    maxHeight: "calc(100vh - 56px)",
  },
  canvas: {
    boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
    borderRadius: 8,
  },
  placeholder: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
    zIndex: 1,
  },
  placeholderText: {
    fontSize: 16,
    color: "#9ca3af",
    background: "rgba(255,255,255,0.8)",
    padding: "12px 24px",
    borderRadius: 8,
  },
};
