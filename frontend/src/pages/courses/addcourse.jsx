import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCourse } from "../../courseStorage";
import toast from "react-hot-toast";

export default function AddCourse() {
  const navigate = useNavigate();

  const [courseName, setCourseName] = useState("");
  const [preferredDays, setPreferredDays] = useState([]);
  const [timeRange, setTimeRange] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");

  const handleCheckbox = (e) => {
    if (e.target.checked) {
      setPreferredDays([...preferredDays, e.target.value]);
    } else {
      setPreferredDays(preferredDays.filter(day => day !== e.target.value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!preferredDays.length) {
      alert("Select at least 1 preferred day");
      return;
    }

    addCourse({
      courseName,
      preferredDays,
      timeRange,
      hoursPerWeek
    });

    toast.success("Course Added Successfully!");
    navigate("/courses");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Course</h2>

        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            style={styles.input}
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            required
          />

          <label style={styles.label}>Preferred Days:</label>
          <div style={styles.daysBox}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <label key={day} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  value={day}
                  onChange={handleCheckbox}
                />
                {day}
              </label>
            ))}
          </div>

          <label style={styles.label}>Time Range:</label>
          <input
            style={styles.input}
            type="text"
            placeholder="e.g. 10:00 AM - 11:00 AM"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            required
          />

          <label style={styles.label}>Hours Per Week:</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            max="10"
            placeholder="e.g. 3"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            required
          />

          <button type="submit" style={styles.button}>
            Save Course
          </button>
        </form>
      </div>
    </div>
  );
}

const neonGradient = "linear-gradient(90deg,#ff4c8b,#ffb347,#4dd5ff)";

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #12121c, #000)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    color: "#fff"
  },
  card: {
    width: "420px",
    padding: "28px",
    borderRadius: "18px",
    background: "rgba(20,20,35,0.95)",
    boxShadow: "0 0 25px rgba(0,255,255,0.25)"
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    textAlign: "center",
    background: neonGradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  label: {
    fontSize: "14px",
    color: "#aaa",
  },
  input: {
    padding: "12px",
    borderRadius: "12px",
    background: "#111",
    border: "2px solid rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "15px",
  },
  daysBox: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },
  checkboxLabel: {
    fontSize: "13px",
    color: "#ccc",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: neonGradient,
    cursor: "pointer",
    color: "#fff",
    fontWeight: "700",
    fontSize: "15px"
  }
};
