import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Urban Task Manager</h1>
        <nav style={styles.nav}>
          <Link to="/tasks" style={styles.link}>Tugas</Link>
          <Link to="/categories" style={styles.link}>Kategori</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </nav>
      </header>

      <main style={styles.main}>
        <Outlet /> {/* Nested Route: Tasks & Categories */}
      </main>
    </div>
  );
}

const styles = {
  container: { fontFamily: "sans-serif" },
  header: {
    backgroundColor: "#333",
    color: "white",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nav: { display: "flex", gap: "15px", alignItems: "center" },
  link: { color: "white", textDecoration: "none", fontWeight: "bold" },
  logoutBtn: {
    backgroundColor: "#e63946",
    border: "none",
    color: "white",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  },
  main: { padding: "20px" },
};
