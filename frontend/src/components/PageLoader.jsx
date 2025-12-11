export default function PageLoader({ show }) {
  if (!show) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.loader}></div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  },
  loader: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    border: "4px solid rgba(255,255,255,0.2)",
    borderTopColor: "#4dd5ff",
    animation: "pulseSpin 1s infinite linear",
  },
};

// Animation insert
const sheet = document.styleSheets[0];
sheet.insertRule(`
@keyframes pulseSpin {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.15); }
  100% { transform: rotate(360deg) scale(1); }
}
`, sheet.cssRules.length);
