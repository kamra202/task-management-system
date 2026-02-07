import { useState } from "react";

interface Props {
  onAdd: (title: string) => void;
}

const TaskForm = ({ onAdd }: Props) => {
  const [title, setTitle] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <div className="task-form">
      <input
        className="task-input"
        placeholder="New task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="add-btn" onClick={submit}>
        Add
      </button>
    </div>
  );
};

export default TaskForm;
