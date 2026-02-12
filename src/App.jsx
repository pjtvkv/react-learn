import HeaderBar from "./components/HeaderBar.jsx";
import MainContent from "./components/maincontent.jsx";
import Sidebar from "./components/Sidebar.jsx";

export default function App() {
  const appStyle = {
    minHeight: "100vh",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    backgroundColor: "#fdf9f3",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    boxSizing: "border-box",
    maxWidth: "960px",
    margin: "0 auto",
  };

  const layoutStyle = {
    display: "grid",
    gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
    gap: "24px",
    alignItems: "stretch",
  };

  return (
    <div style={appStyle}>
      <HeaderBar />
      <div style={layoutStyle}>
        <MainContent name="Mack" position={5} />
        <Sidebar />
      </div>
    </div>
  );
}
