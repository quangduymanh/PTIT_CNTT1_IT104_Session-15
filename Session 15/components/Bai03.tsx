import React, { useState } from "react";
import "../stype/Bai03.css";

const Bai03: React.FC = () => {
  const [birth, setBirth] = useState<string>("");
  const [submittedBirth, setSubmittedBirth] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedBirth(birth);
  };

  return (
    <div className="container">
      {submittedBirth && (
        <h3>Ngày sinh: {submittedBirth}</h3>
      )}

      <form onSubmit={handleSubmit} className="form-box">
        <label className="label">Ngày sinh:</label>
        <input
          type="date"
          value={birth}
          onChange={(e) => setBirth(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Bai03;
