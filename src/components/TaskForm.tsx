import { useState } from "react";

interface TaskFormProps {
  onAddTask: (title: string, subject: string) => void;
}

function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !subject.trim()) return;

    onAddTask(title, subject);

    setTitle("");
    setSubject("");
  };

  return (
    <div
      style={{
        marginTop: "20px",
        marginBottom: "20px",
        display: "flex",
        gap: "10px",
      }}
    >
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
        }}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Add
      </button>
    </div>
  );
}

export default TaskForm;