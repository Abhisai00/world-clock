import React from "react";

const CompareIcons = ({ onCompare }) => (
  <div style={{ display: "flex", justifyContent: "center", gap: "2rem", margin: "2rem 0" }}>
    <button onClick={() => onCompare("india", "usa")} title="Compare India & USA">
      🕑 India vs USA
    </button>
    <button onClick={() => onCompare("india", "uk")} title="Compare India & UK">
      🕑 India vs UK
    </button>
  </div>
);

export default CompareIcons;