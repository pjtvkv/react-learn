import Greeting from "./Greeting.jsx";
import UserCard from "./UserCard.jsx";
import Footer from "./Footer.jsx";
import UserForm from "./UserForm.jsx";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>React — Props & Components</h1>

      <Greeting name="Pon" />

      <UserForm />

      <UserCard name="Kavitha" role="GenAI Architect" company="EPam" />
      <UserCard name="Jagannath" role="Lead Data Engineer" company="Chubb" />

      <Footer />
    </main>
  );
}
