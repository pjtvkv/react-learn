export default function MainContent({ name = "Mack", position = 5 }) {
  const cardStyle = {
    backgroundColor: "#fcf2c9",
    padding: "32px",
    borderRadius: "20px",
    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.08)",
    border: "1px solid #f0dc9f",
    minHeight: "360px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const headingStyle = {
    margin: 0,
    fontSize: "2.25rem",
    fontWeight: 700,
    color: "#2f2a1f",
  };

  const subheadingStyle = {
    margin: 0,
    fontSize: "1.4rem",
    fontWeight: 600,
    color: "#2f2a1f",
  };

  return (
    <section style={cardStyle}>
      <h2 style={headingStyle}>Hello, {name}</h2>
      <p style={subheadingStyle}>You are in position no. {position}</p>
    </section>
  );
}
