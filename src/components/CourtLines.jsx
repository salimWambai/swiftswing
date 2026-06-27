export default function CourtLines() {
  return (
    <svg
      style={{
        position: "absolute", inset: 0,
        width: "100%", height: "100%",
        opacity: 0.065, pointerEvents: "none",
      }}
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Outer boundary */}
      <rect x="80" y="80" width="1040" height="540" fill="none" stroke="white" strokeWidth="3" />
      {/* Centre line (net) */}
      <line x1="600" y1="80" x2="600" y2="620" stroke="white" strokeWidth="3" />
      {/* Singles sidelines */}
      <rect x="180" y="80" width="840" height="540" fill="none" stroke="white" strokeWidth="2.5" />
      {/* Service boxes */}
      <line x1="180" y1="350" x2="1020" y2="350" stroke="white" strokeWidth="2.5" />
      {/* Service centre T */}
      <line x1="600" y1="80" x2="600" y2="350" stroke="white" strokeWidth="2" />
      {/* Alley lines */}
      <line x1="80" y1="350" x2="180" y2="350" stroke="white" strokeWidth="2" />
      <line x1="1020" y1="350" x2="1120" y2="350" stroke="white" strokeWidth="2" />
      {/* Centre mark on baseline */}
      <line x1="600" y1="600" x2="600" y2="620" stroke="white" strokeWidth="3" />
      <line x1="600" y1="80" x2="600" y2="100" stroke="white" strokeWidth="3" />
      {/* Net post indicators */}
      <circle cx="600" cy="350" r="6" fill="none" stroke="white" strokeWidth="2.5" />
    </svg>
  );
}
