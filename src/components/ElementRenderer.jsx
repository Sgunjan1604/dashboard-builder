import React from "react";

// 📊 Chart imports
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ElementRenderer({
  el,
  elements,
  setElements,
  selectedId,
  setSelectedId
}) {
  const isSelected = el.id === selectedId;

  // ❌ DELETE element
  const deleteElement = async (e) => {
  e.stopPropagation();

  const updated = elements.filter((item) => item.id !== el.id);
  setElements(updated);

  // 🔥 SAVE AFTER DELETE
  await fetch("http://localhost:5000/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updated)
  });
};

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setSelectedId(el.id);
      }}
      style={{
        position: "absolute",
        top: el.y,
        left: el.x,
        width: el.width,
        height: el.height,
        cursor: "pointer"
      }}
    >
      {/* MAIN BOX */}
      <div
        style={{
          width: "100%",
          height: "100%",
          border: isSelected ? "2px solid #4da6ff" : "1px solid #ddd",
          borderRadius: "8px",
          background: "#fff",
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        {/* 📝 TEXT */}
        {el.type === "text" && (
          <p
            style={{
              fontSize: el.fontSize || 16,
              color: el.color || "#000",
              margin: 0,
              padding: "5px"
            }}
          >
            {el.content}
          </p>
        )}

        {/* 🖼 IMAGE */}
        {el.type === "image" && (
          <img
            src={el.content}
            alt="img"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        )}

        {/* 📊 CHART */}
        {el.type === "chart" && (
          <div style={{ width: "100%", height: "100%", padding: "10px" }}>
            <Bar
              data={{
                labels: ["Jan", "Feb", "Mar", "Apr"],
                datasets: [
                  {
                    label: "Sales",
                    data: [12, 19, 3, 5],
                    backgroundColor: "#4da6ff"
                  }
                ]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { display: true }
                }
              }}
            />
          </div>
        )}
      </div>

      {/* ❌ DELETE BUTTON */}
      {isSelected && (
        <button
          onClick={deleteElement}
          style={{
            position: "absolute",
            top: -10,
            right: -10,
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "24px",
            height: "24px",
            cursor: "pointer"
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default ElementRenderer;