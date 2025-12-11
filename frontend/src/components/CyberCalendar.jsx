export default function CyberCalendar() {
  const today = new Date();
  const currentDate = today.getDate();
  const currentMonth = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();

  const days = [...Array(30).keys()].map((d) => d + 1);

  return (
    <div style={styles.card}>
      <h3 style={styles.month}>
        {currentMonth} {currentYear}
      </h3>

      <div style={styles.grid}>
        {days.map((day) => (
          <div
            key={day}
            style={{
              ...styles.day,
              ...(day === currentDate ? styles.activeDay : {})
            }}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "16px",
    minWidth: "240px",
    background: "rgba(10,10,25,0.95)",
    borderRadius: "16px",
    border: "1px solid rgba(77,213,255,0.3)",
    boxShadow: "0 0 18px rgba(77,213,255,0.3)",
    animation: "neonPulse 2s infinite alternate",
  },
  month: {
    fontSize: "14px",
    marginBottom: "10px",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "6px",
  },
  day: {
    fontSize: "12px",
    padding: "6px",
    borderRadius: "6px",
    textAlign: "center",
    cursor: "pointer",
    background: "rgba(255,255,255,0.05)",
    transition: "0.25s",
  },
  activeDay: {
    background: "linear-gradient(90deg,#ff4c8b,#4dd5ff)",
    color: "#000",
    fontWeight: "700",
    boxShadow: "0 0 10px rgba(77,213,255,0.6)",
  },
};
