export default function HeaderBar() {
  const headerStyle = {
    backgroundColor: "#f4d7a4",
    padding: "28px 32px",
    borderRadius: "20px",
    boxShadow: "0 6px 14px rgba(0, 0, 0, 0.08)",
    border: "1px solid #e8c28f",
  };

  const titleStyle = {
    margin: 0,
    fontSize: "2rem",
    fontWeight: 700,
    color: "#2f1c0f",
  };

  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>Header content here</h1>
    </header>
  );
}
