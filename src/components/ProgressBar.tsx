interface ProgressBarProps {
  total: number;
  completed: number;
}

function ProgressBar({ total, completed }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : (completed / total) * 100;

  return (
    <div style={{ marginBottom: "30px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <strong>Progress</strong>
        <strong>{percentage.toFixed(0)}%</strong>
      </div>

      <div
        style={{
          width: "100%",
          height: "18px",
          background: "#e5e7eb",
          borderRadius: "999px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: "linear-gradient(90deg, #2563eb, #3b82f6)",
            borderRadius: "999px",
            transition: "width 0.4s ease",
          }}
        />
      </div>

      <p
        style={{
          marginTop: "10px",
          color: "#6b7280",
          fontSize: "14px",
        }}
      >
        {completed} of {total} task{total !== 1 ? "s" : ""} completed
      </p>
    </div>
  );
}

export default ProgressBar;