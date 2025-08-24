import React, { useState } from "react";
import "../stype/Bai02.css";

const Bai02: React.FC = () => {
  const [color, setColor] = useState<string>("#000000"); // mặc định màu đen
  const [submittedColor, setSubmittedColor] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedColor(color);
  };

  return (
    <div className="color-form">
      <h2>Color: {submittedColor ? submittedColor : ""}</h2>
      
      {submittedColor && (
        <div
          className="preview-box"
          style={{ backgroundColor: submittedColor }}
        ></div>
      )}

      <form onSubmit={handleSubmit}>
        <label>Form</label>
        <div className="input-group">
          <span>Màu sắc</span>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Bai02;
