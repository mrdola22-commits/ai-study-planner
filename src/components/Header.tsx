function Header() {
  return (
    <header
      style={{
        textAlign: "center",
        marginBottom: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "38px",
          marginBottom: "10px",
          color: "#2563eb",
        }}
      >
        📚 AI Study Planner
      </h1>

      <p
        style={{
          fontSize: "17px",
          color: "#6b7280",
        }}
      >
        Organize your daily study schedule efficiently.
      </p>
    </header>
  );
}

export default Header;