import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("user", JSON.stringify({
      fullName,
      email,
      department,
    }));

    alert("Account created!");
    navigate("/home");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Smart Timetable</h1>
        <h3>Create Your Account</h3>

        <form style={styles.form} onSubmit={handleSignup}>
          <input style={styles.input} placeholder="Full Name" required onChange={(e)=>setFullName(e.target.value)} />
          <input style={styles.input} type="email" placeholder="Email" required onChange={(e)=>setEmail(e.target.value)} />
          <input style={styles.input} placeholder="Department" onChange={(e)=>setDepartment(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Password" required onChange={(e)=>setPassword(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Confirm Password" required onChange={(e)=>setConfirmPassword(e.target.value)} />

          <button type="submit" style={styles.button}>Sign Up</button>
        </form>

        <p style={styles.text}>
          Already have an account?{" "}
          <Link to="/" style={styles.link}>Login</Link>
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
  text: { fontSize: "14px", marginTop: "12px", color: "#ccc" },
  link: { color: "#4dd5ff", fontWeight: "600" },
};

