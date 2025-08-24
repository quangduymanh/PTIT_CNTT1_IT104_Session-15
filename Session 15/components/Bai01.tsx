import React, { useState } from "react";
import "../stype/Bai01.css";

const Bai01: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [submittedEmail, setSubmittedEmail] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedEmail(email);
  };

  return (
    <div className="form-container">
      <h2>Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          placeholder="Nhập email..."
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>

      {submittedEmail && (
        <p className="result">{`{ email: '${submittedEmail}' }`}</p>
      )}
    </div>
  );
};

export default Bai01;
