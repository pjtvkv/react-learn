export default function Sidebar() {
  const sidebarStyle = {
    backgroundColor: "#e9f7fb",
    padding: "24px",
    borderRadius: "18px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
    border: "1px solid #c9eaf3",
    minHeight: "360px",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
  };

  const textStyle = {
    margin: 0,
    fontSize: "1.25rem",
    fontWeight: 600,
    color: "#1c3c4d",
  };

  return (
    <aside style={sidebarStyle}>
      <p style={textStyle}>Sidebar content here</p>
    </aside>
  );
}
