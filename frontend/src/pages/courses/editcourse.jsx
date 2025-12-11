import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCourseById, updateCourse } from "../../courseStorage";
import toast from "react-hot-toast";

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [courseName, setCourseName] = useState("");
  const [preferredDays, setPreferredDays] = useState([]);
  const [timeRange, setTimeRange] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");

  useEffect(() => {
    const data = getCourseById(id);
    if (data) {
      setCourseName(data.courseName);
      setPreferredDays(data.preferredDays || []);
      setTimeRange(data.timeRange);
      setHoursPerWeek(data.hoursPerWeek);
    }
  }, [id]);

  const toggleDay = (day) => {
    if (preferredDays.includes(day)) {
      setPreferredDays(preferredDays.filter((d) => d !== day));
    } else {
      setPreferredDays([...preferredDays, day]);
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    updateCourse(id, {
      courseName,
      preferredDays,
      timeRange,
      hoursPerWeek,
    });

    toast.success("Course Updated Successfully!");
    navigate("/courses");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Course</h2>

        <form style={styles.form} onSubmit={handleUpdate}>
          <input
            style={styles.input}
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            placeholder="Course Name"
            required
          />

          <label style={styles.label}>Preferred Days:</label>
          <div style={styles.daysBox}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <label key={day} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={preferredDays.includes(day)}
                  onChange={() => toggleDay(day)}
                />
                {day}
              </label>
            ))}
          </div>

          <label style={styles.label}>Time Range:</label>
          <input
            style={styles.input}
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            placeholder="e.g. 10:00 AM - 11:00 AM"
            required
          />

          <label style={styles.label}>Hours per Week:</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            max="10"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            required
          />

          <button type="submit" style={styles.button}>Update Course</button>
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
    color: "#fff",
  },
  card: {
    width: "420px",
    padding: "28px",
    borderRadius: "18px",
    background: "rgba(20,20,35,0.95)",
    boxShadow: "0 0 25px rgba(0,255,255,0.25)",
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
    gap: "14px",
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
    gap: "10px",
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
    fontSize: "15px",
  },
};
