import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
}

function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
  return (
    <div
      className="task-card"
      style={{
        background: task.completed ? "#ecfdf5" : "#ffffff",
        border: task.completed
          ? "2px solid #22c55e"
          : "1px solid #dbeafe",
      }}
    >
      <div>
        <h3
          style={{
            margin: 0,
            color: task.completed ? "#15803d" : "#1f2937",
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </h3>

        <p
          style={{
            marginTop: "6px",
            color: "#6b7280",
          }}
        >
          📖 Subject: {task.subject}
        </p>

        {task.completed && (
          <span
            style={{
              color: "#16a34a",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            ✅ Completed
          </span>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;