import { Link, useNavigate } from "react-router-dom";
import { getCourses } from "../courseStorage";
import "../animations.css";
import CyberCalendar from "../components/CyberCalendar";
import ProgressBar from "../components/ProgressBar";

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // ✔ Dynamic stats from user's courses
  const courses = getCourses();
  const totalCourses = courses.length;
  const totalHours = courses.reduce((sum, c) => sum + Number(c.hoursPerWeek), 0);
  const focusLevel = totalCourses ? Math.min(95, Math.round(70 + totalCourses * 5)) : 0;

  return (
    <div style={styles.page}>
      <div style={styles.bgStrip} />

      {/* Top Greeting Section */}
      <section style={styles.topRow}>
        <div style={styles.greetingCard}>
          <p style={styles.smallLabel}>WELCOME BACK</p>
          <h1 style={styles.mainTitle}>
            {user.fullName || user.email || "Student"}
          </h1>
          <p style={styles.subtitle}>
            Plan • Focus • Conquer your day with a smart timetable.
          </p>

          <div style={styles.profileBadges}>
            {user.email && <span style={styles.badge}>📧 {user.email}</span>}
            {user.department && <span style={styles.badge}>🎓 {user.department}</span>}
          </div>
        </div>

        {/* Stats Cards */}
        <div style={styles.statsColumn}>
          <StatCard label="Total Courses" value={totalCourses} hint="Keep adding!" />
          <StatCard label="Hours / Week" value={totalHours} hint="You got this!" />
          <StatCard label="Focus Level" value={`${focusLevel}%`} hint="Stay consistent 💪" />
        </div>
      </section>

      {/* Action Cards */}
      <section style={styles.actionsRow}>
        <ActionCard
          label="COURSES"
          title="View & Manage Courses"
          text="View subjects, workload & timings."
          button="Open Courses →"
          link="/courses"
        />

        <ActionCard
          label="ADD COURSE"
          title="Add New Course"
          text="Define timings and weekly hours."
          button="Add Course →"
          link="/courses/add"
        />

        <ActionCard
          label="TIMETABLE"
          title="Generate Timetable"
          text="Auto optimize your weekly schedule."
          button="Coming Soon"
          disabled
        />
      </section>

      {/* Weekly Snapshot + Quote */}
      <section style={styles.bottomRow}>
        <div style={styles.scheduleCard}>
          <p style={styles.sectionTitle}>📌 This Week Snapshot</p>

          <ul style={styles.list}>
            {courses.length === 0 ? (
              <li>No courses added yet</li>
            ) : (
              courses.slice(0, 5).map((c, i) => (
                <li key={i}>
                  {c.preferredDays.join(" / ")} · {c.courseName} — {c.hoursPerWeek} hrs
                </li>
              ))
            )}
          </ul>
        </div>
         <CyberCalendar />   
        <div style={styles.quoteCard}>
          <p style={styles.sectionTitle}>✨ Motivation</p>
          <p style={styles.quote}>
            “Your future depends on what you do today, not tomorrow.”
          </p>

          <button style={styles.logoutButton} onClick={logout}>
            Logout
          </button>
        </div>
      </section>
    </div>
  );
}

/* ------------ Small Reusable Stat Card Component ------------ */
function StatCard({ label, value, hint }) {
  return (
    <div style={styles.statCard}>
      <p style={styles.statLabel}>{label}</p>
      <p style={styles.statValue}>{value}</p>
      <ProgressBar percent={Number(value.toString().replace("%",""))} />
      <p style={styles.statHint}>{hint}</p>
    </div>
  );
}

/* ------------ Reusable Action Card Component ------------ */
function ActionCard({ label, title, text, button, link, disabled }) {
  if (disabled) {
    return (
      <div style={{ ...styles.actionCard, ...styles.disabledCard }}>
        <p style={styles.actionLabel}>{label}</p>
        <h2 style={styles.actionTitle}>{title}</h2>
        <p style={styles.actionText}>{text}</p>
        <span style={styles.actionPillDisabled}>{button}</span>
      </div>
    );
  }

  return (
    <Link to={link} style={styles.actionCard}>
      <p style={styles.actionLabel}>{label}</p>
      <h2 style={styles.actionTitle}>{title}</h2>
      <p style={styles.actionText}>{text}</p>
      <span style={styles.actionPill}>{button}</span>
    </Link>
  );
}

/* --------------------- CYBERPUNK STYLES --------------------- */
const rainbowGradient =
  "linear-gradient(120deg,#ff4c8b,#ffb347,#4dd5ff,#7bff9e)";
const glassBg = "rgba(15,15,30,0.9)";

const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px 40px",
    background: "radial-gradient(circle at top, #111322, #020208)",
    color: "#fff",
    overflow: "hidden",
    position: "relative",
    animation: "fadeUp 0.6s ease-in-out",
  },
  bgStrip: {
    position: "absolute",
    top: -80,
    right: -120,
    width: "320px",
    height: "320px",
    background: rainbowGradient,
    opacity: 0.2,
    filter: "blur(40px)",
    animation: "floatGlow 6s infinite ease-in-out",
  },

  topRow: {
    display: "flex",
    gap: "24px",
    flexWrap: "wrap",
  },
  greetingCard: {
    flex: "2",
    padding: "24px",
    background: glassBg,
    borderRadius: "18px",
  },
  smallLabel: { opacity: 0.6, fontSize: "12px" },
  mainTitle: {
    fontSize: "32px",
    background: rainbowGradient,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: "6px 0",
    animation: "fadeUp 0.8s ease-in-out",
  },
  actionCardHover: {
    transform: "translateY(-7px)",
  boxShadow: "0 0 25px rgba(77,213,255,0.6)",
  animation: "neonPulse 1.4s infinite alternate",
  },
  subtitle: { opacity: 0.8, fontSize: "14px" },
  profileBadges: { display: "flex", gap: "10px", marginTop: "10px" },
  badge: {
    padding: "6px 10px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.15)",
    fontSize: "12px",
  },

  statsColumn: { flex: 1.1, display: "flex", flexDirection: "column", gap: "10px" },
  statCard: {
    padding: "12px 14px",
    borderRadius: "16px",
    background: "rgba(10,10,25,0.95)",
    border: "1px solid rgba(77,213,255,0.4)",
    boxShadow: "0 0 15px rgba(77,213,255,0.3)",
    animation: "neonPulse 2.2s infinite alternate",
  },
  statLabel: { fontSize: "12px", opacity: 0.7 },
  statValue: { fontSize: "24px", fontWeight: "700" },
  statHint: { fontSize: "11px", opacity: 0.7 },

  actionsRow: { marginTop: "30px", display: "flex", gap: "20px", flexWrap: "wrap" },
  actionCard: {
    flex: 1,
    minWidth: "260px",
    padding: "18px",
    borderRadius: "18px",
    background: "rgba(15,15,35,0.92)",
    textDecoration: "none",
    color: "#fff",
    transition: "0.3s",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  actionCardHover: {
    transform: "translateY(-6px)",
    borderColor: "#4dd5ff",
    boxShadow: "0 0 20px rgba(77,213,255,0.5)",
  },
  disabledCard: { opacity: 0.6, cursor: "not-allowed", borderStyle: "dashed" },
  actionLabel: { fontSize: "12px", opacity: 0.7 },
  actionTitle: { fontSize: "18px", margin: "6px 0" },
  actionText: { fontSize: "13px", opacity: 0.85, marginBottom: "12px" },
  actionPill: {
    background: rainbowGradient,
    padding: "6px 10px",
    borderRadius: "999px",
    fontWeight: "600",
    color: "#000",
  },
  actionPillDisabled: {
    background: "rgba(120,120,140,0.4)",
    padding: "6px 10px",
    borderRadius: "999px",
  },

  bottomRow: { marginTop: "30px", display: "flex", gap: "20px", flexWrap: "wrap" },
  scheduleCard: {
    flex: 1.2,
    padding: "18px",
    background: glassBg,
    borderRadius: "18px",
  },
  list: { padding: 0, listStyle: "none", lineHeight: 1.6, opacity: 0.9 },
  sectionTitle: { opacity: 0.85, fontSize: "14px", marginBottom: "10px" },
  quoteCard: {
    flex: 1,
    padding: "18px",
    background: "rgba(15,15,35,0.95)",
    borderRadius: "18px",
  },
  quote: { opacity: 0.9, marginBottom: "16px" },
  logoutButton: {
    background: rainbowGradient,
    borderRadius: "999px",
    padding: "8px 14px",
    border: "none",
    cursor: "pointer",
    color: "#000",
    fontWeight: "700",
  },
};

/* ✔ Apply Hover Styles Dynamically */
Object.assign(styles.actionCard, {
  ":hover": styles.actionCardHover
});
