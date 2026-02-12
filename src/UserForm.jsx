import { useState } from "react";

export default function UserForm() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page refresh
    setSubmittedName(name);
    setName("");
  };

  return (
    <section style={{ marginTop: 20 }}>
      <h2>Enter Your Name</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "8px",
            fontSize: "1rem",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
        <button type="submit">Submit</button>
      </form>

      {submittedName && <p>Welcome, {submittedName}! 🎉</p>}
    </section>
  );
}
