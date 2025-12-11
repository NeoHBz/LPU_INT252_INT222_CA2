import { useState } from "react";
import "../../animations.css";

export default function EditProfile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [fullName, setFullName] = useState(user.fullName || "");
  const [department, setDepartment] = useState(user.department || "");

  const handleUpdate = () => {
    const updatedUser = { ...user, fullName, department };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Profile Updated Successfully!");
    window.location.href = "/home";
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Edit Profile</h1>

      <div style={styles.card}>
        <label style={styles.label}>Full Name:</label>
        <input
          style={styles.input}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <label style={styles.label}>Department:</label>
        <input
          style={styles.input}
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button style={styles.btn} onClick={handleUpdate}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px",
    background: "radial-gradient(circle at top, #131322, #000)",
    color: "#fff",
  },
  title: {
    fontSize: "26px",
    textAlign: "center",
    marginBottom: "20px",
  },
  card: {
    width: "350px",
    margin: "0 auto",
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 0 18px rgba(77,213,255,0.4)",
  },
  label: { fontSize: "14px", marginTop: "8px", display: "block" },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.1)",
    marginBottom: "10px",
    color: "#fff",
  },
  btn: {
    width: "100%",
    padding: "10px",
    background: "linear-gradient(90deg,#ff4c8b,#4dd5ff)",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    color: "#000",
  },
};
