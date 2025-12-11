import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ email }));
    navigate("/home");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Smart Timetable</h1>
        <h3 style={{color: "#ccc"}}>Login to Continue</h3>

        <form style={styles.form} onSubmit={handleLogin}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            required
          />

          <button type="submit" style={styles.button}>Login</button>
        </form>

        <p style={styles.text}>
          Don't have an account?{" "}
          <Link to="/signup" style={styles.link}>Signup</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top, #161623, #000)",
  },
  card: {
    width: "360px",
    padding: "30px 35px",
    borderRadius: "18px",
    background: "rgba(15,15,25,0.95)",
    boxShadow: "0px 0px 35px rgba(0, 255, 255, 0.35)",
    textAlign: "center",
  },
  title: {
    color: "#ccc",
    background: "linear-gradient(90deg, #FF4CFF, #4DD5FF, #7BFF9E)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: "700",
  },
  form: {
    marginTop: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px",
    borderRadius: "12px",
    background: "#111",
    border: "2px solid rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "15px",
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg,#ff4c8b,#ffb347,#4dd5ff)",
    cursor: "pointer",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "15px",
  },
  text: { fontSize: "14px", marginTop: "12px", color: "#ccc"},
  link: { color: "#4dd5ff", fontWeight: "600" },
};
