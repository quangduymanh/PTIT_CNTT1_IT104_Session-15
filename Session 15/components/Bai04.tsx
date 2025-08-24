import React, { useState } from "react";
import "../stype/Bai04.css";

const Bai04: React.FC = () => {
  const [progress, setProgress] = useState<number>(0);
  const [submittedProgress, setSubmittedProgress] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedProgress(progress);
  };

  return (
    <div className="container">
      <h3>
        Tiến độ hoàn thành:{" "}
        {submittedProgress !== null ? `${submittedProgress} %` : "%"}
      </h3>

      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Bai04;
