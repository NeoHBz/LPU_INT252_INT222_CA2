export default function ProgressBar({ percent }) {
  return (
    <div style={styles.container}>
      <div style={{ ...styles.fill, width: `${percent}%` }}></div>
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    height: "8px",
    background: "rgba(255,255,255,0.09)",
    borderRadius: "8px",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    background:
      "linear-gradient(90deg,#ff4c8b,#ffb347,#4dd5ff,#7bff9e)",
    boxShadow: "0px 0px 8px rgba(77,213,255,0.6)",
    borderRadius: "8px",
    transition: "width .6s ease",
  },
};
