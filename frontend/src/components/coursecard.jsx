import { Link } from "react-router-dom";

export default function CourseCard({ course, onDelete }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{course.courseName}</h3>
      <p style={styles.info}>📅 {course.preferredDays.join(", ")}</p>
      <p style={styles.info}>⏱ {course.timeRange}</p>
      <p style={styles.info}>⏳ {course.hoursPerWeek} hrs/week</p>

      <div style={styles.actions}>
        <Link to={`/courses/edit/${course.id}`} style={styles.edit}>
          ✏️ Edit
        </Link>

        <button onClick={() => onDelete(course.id)} style={styles.delete}>
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(20,20,35,0.85)",
    border: "2px solid rgba(255,255,255,0.1)",
    padding: "18px",
    marginBottom: "18px",
    borderRadius: "14px",
    boxShadow: "0 0 20px rgba(0,255,255,0.20)",
    backdropFilter: "blur(6px)",
    transition: "transform .3s",
  },
  title: { fontSize: "20px", marginBottom: "6px", color: "#4dd5ff" },
  info: { fontSize: "14px", margin: "3px 0", opacity: 0.85 },
  actions: {
    display: "flex",
    gap: "12px",
    marginTop: "10px",
  },
  edit: {
    padding: "6px 12px",
    border: "1px solid #4dd5ff",
    borderRadius: "8px",
    color: "#4dd5ff",
    textDecoration: "none",
  },
  delete: {
    padding: "6px 12px",
    borderRadius: "8px",
    background: "#ff4c8b",
    border: "none",
    cursor: "pointer",
    color: "#fff",
  },
};
