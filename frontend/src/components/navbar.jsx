import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import "../animations.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const links = [
    { label: "Home", path: "/home" },
    { label: "Courses", path: "/courses" },
    { label: "Add Course", path: "/courses/add" },
    { label: "Timetable", path: "/timetable" },
  ];

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <h2 style={styles.logo}>EduTime ⚡</h2>
      </div>

      <div style={styles.center}>
        {links.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="navLink"
            style={{
              ...styles.link,
              ...(location.pathname === item.path ? styles.activeLink : {}),
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Profile Dropdown */}
      <div style={styles.right} ref={dropdownRef}>
        <span style={styles.user} onClick={() => setOpen(!open)}>
          👤 {user.fullName || "Student"}
        </span>

        {open && (
          <div style={styles.dropdown}>
            <span style={styles.item} onClick={() => navigate("/profile/edit")}>
              ✏ Edit Profile
            </span>
            <span style={styles.item} onClick={() => navigate("/profile/settings")}>
              ⚙ Account Settings
            </span>
            <span style={{ ...styles.item, ...styles.logoutItem }} onClick={logout}>
              🚪 Logout
            </span>
          </div>
        )}
      </div>
    </nav>
  );
}

/* 𝗦𝗧𝗬𝗟𝗘𝗦 */
const rainbow = "linear-gradient(90deg,#ff4c8b,#ffb347,#4dd5ff,#7bff9e)";

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 25px",
    background: "rgba(0, 0, 0, 0.85)",
    backdropFilter: "blur(8px)",
    borderBottom: "1px solid rgba(5, 5, 5, 0.1)",
    zIndex: 9999,
  },
  logo: {
    fontSize: "20px",
    fontWeight: 700,
    background: rainbow,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  center: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    fontSize: "14px",
    opacity: 0.75,
    color: "#fff",
    transition: "0.3s",
  },
  activeLink: {
    opacity: 1,
    borderBottom: "3px solid #4dd5ff",
    fontWeight: 600,
  },
  right: {
    position: "relative",
  },
  user: {
    color: "#fff",
    fontSize: "14px",
    padding: "4px 12px",
    borderRadius: "20px",
    cursor: "pointer",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(4px)",
  },

  /* Dropdown Styling */
  dropdown: {
    position: "absolute",
    right: 0,
    marginTop: "10px",
    width: "160px",
    background: "rgba(10,10,35,0.95)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "10px",
    boxShadow: "0 0 20px rgba(77,213,255,0.4)",
    animation: "fadeUp 0.35s ease",
    overflow: "hidden",
    
  },
  item: {
    padding: "10px 14px",
    fontSize: "14px",
    color: "#fff",
    display: "block",
    cursor: "pointer",
    transition: "0.2s",
  },
  logoutItem: {
    color: "#ff4c8b",
  },
};
styles.item = {
  ...styles.item,
  ":hover": {
    background: rainbow,
    color: "#000",
  },
};
