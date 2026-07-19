function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        backgroundColor: "#1f2937",
        color: "white",
      }}
    >
      <h2>NGO AI HUB</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          Home
        </a>

        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          NGOs
        </a>

        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          Events
        </a>

        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          Volunteers
        </a>

        <a href="#" style={{ color: "white", textDecoration: "none" }}>
          About
        </a>
      </div>

      <div>
        <button style={{ marginRight: "10px" }}>Login</button>
        <button>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;