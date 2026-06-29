const SkeletonCard = () => (
  <div className="mkt-card h-100">
    <div
      style={{
        height: 190,
        background: "#E5E1D8",
        borderRadius: "12px 12px 0 0",
        animation: "mkt-pulse 1.4s ease-in-out infinite",
      }}
    />
    <div
      style={{
        padding: "10px 12px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div
        style={{
          height: 13,
          width: "75%",
          background: "#E5E1D8",
          borderRadius: 6,
          animation: "mkt-pulse 1.4s ease-in-out infinite",
        }}
      />
      <div
        style={{
          height: 16,
          width: "45%",
          background: "#E5E1D8",
          borderRadius: 6,
          animation: "mkt-pulse 1.4s ease-in-out infinite 0.15s",
        }}
      />
      <div
        style={{
          height: 11,
          width: "35%",
          background: "#E5E1D8",
          borderRadius: 6,
          animation: "mkt-pulse 1.4s ease-in-out infinite 0.3s",
        }}
      />
    </div>
  </div>
);

export default SkeletonCard;
