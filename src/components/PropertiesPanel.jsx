import React from "react";

function PropertiesPanel({ elements, selectedId, setElements }) {
  const selectedElement = elements.find((el) => el.id === selectedId);

  // ❌ Nothing selected
  if (!selectedElement) {
    return (
      <div className="properties">
        <h3>Properties</h3>
        <div className="empty-state">
          <p>👈 Select an element to edit</p>
        </div>
      </div>
    );
  }

  // 🔧 update function
  const updateElement = (key, value) => {
    const updated = elements.map((el) =>
      el.id === selectedId ? { ...el, [key]: value } : el
    );
    setElements(updated);
  };

  return (
    <div className="properties">
      <h3>Properties</h3>

      {/* TYPE */}
      <div className="prop-group">
        <label>Type</label>
        <p style={{ color: "#aaa" }}>{selectedElement.type}</p>
      </div>

      {/* TEXT */}
      {selectedElement.type === "text" && (
        <div className="prop-group">
          <label>Text</label>
          <input
            type="text"
            value={selectedElement.content}
            onChange={(e) => updateElement("content", e.target.value)}
          />
        </div>
      )}

      {/* IMAGE URL */}
      {selectedElement.type === "image" && (
        <div className="prop-group">
          <label>Image URL</label>
          <input
            type="text"
            value={selectedElement.content}
            onChange={(e) => updateElement("content", e.target.value)}
          />
        </div>
      )}

      {/* FONT SIZE */}
      <div className="prop-group">
        <label>Font Size</label>
        <input
          type="number"
          value={selectedElement.fontSize || 16}
          onChange={(e) =>
            updateElement("fontSize", Number(e.target.value))
          }
        />
      </div>

      {/* COLOR */}
      <div className="prop-group">
        <label>Color</label>
        <input
          type="color"
          value={selectedElement.color || "#000000"}
          onChange={(e) => updateElement("color", e.target.value)}
        />
      </div>
    </div>
  );
}

export default PropertiesPanel;