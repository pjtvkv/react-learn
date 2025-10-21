export default function UserCard({ name, role, company }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        marginBottom: "12px",
        borderRadius: "8px",
      }}
    >
      <h3>{name}</h3>
      <p>{role}</p>
      <p>{company}</p>
    </div>
  );
}
