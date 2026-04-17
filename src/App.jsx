import { useState, useEffect } from "react";
import Canvas from "./components/Canvas";
import Toolbar from "./components/Toolbar";
import PropertiesPanel from "./components/PropertiesPanel";
import "./App.css";

function App() {
  const [elements, setElements] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  // ✅ LOAD layout from backend
  useEffect(() => {
    fetch("http://localhost:5000/get")
      .then((res) => res.json())
      .then((data) => {
        console.log("🔥 FRONTEND RECEIVED:", data);

        if (Array.isArray(data)) {
          // ensure IDs exist and are stable
          const fixedData = data.map((el) => ({
            ...el,
            id: el.id || Date.now() + Math.random()
          }));

          setElements(fixedData);
        }
      })
      .catch((err) => console.log("Load error:", err));
  }, []);

  // ✅ SAVE layout to backend
  const saveLayout = async () => {
    try {
      console.log("💾 Saving:", elements);

      const res = await fetch("http://localhost:5000/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(elements)
      });

      const msg = await res.text();
      alert(msg);
    } catch (err) {
      console.log("Save error:", err);
    }
  };

  // ➕ Add new element
  const addElement = (type) => {
    const newElement = {
      id: Date.now(), // unique ID
      type,
      x: 50,
      y: 50,
      width: 200,
      height: 100,
      content:
        type === "text"
          ? "Edit me"
          : type === "image"
          ? "https://picsum.photos/200"
          : "",
      fontSize: 16,
      color: "#000000"
    };

    setElements((prev) => [...prev, newElement]);
  };

  // 🧹 Reset layout
  const resetLayout = () => {
    setElements([]);
  };

  return (
    <div className="app">

      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <h3>Elements</h3>

        <Toolbar addElement={addElement} />

        {/* SAVE BUTTON */}
        <button
          onClick={saveLayout}
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#4da6ff",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          💾 Save Layout
        </button>

        {/* RESET BUTTON */}
        <button
          onClick={resetLayout}
          style={{
            marginTop: "10px",
            padding: "10px",
            background: "#ff4d4d",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
            width: "100%"
          }}
        >
          🗑 Reset Layout
        </button>
      </div>

      {/* CANVAS */}
      <div className="canvas-container">
        <Canvas
          elements={elements}
          setElements={setElements}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
      </div>

      {/* RIGHT PANEL */}
      <PropertiesPanel
        elements={elements}
        selectedId={selectedId}
        setElements={setElements}
      />
    </div>
  );
}

export default App;