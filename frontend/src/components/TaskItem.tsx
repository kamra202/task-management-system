interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface Props {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem = ({ task, onToggle, onDelete }: Props) => {
  return (
    <div className="task-card">
      <span className={`task-title ${task.completed ? "done" : ""}`}>
        {task.title}
      </span>

      <div className="task-actions">
        <button className="toggle-btn" onClick={() => onToggle(task.id)}>
          {task.completed ? "Undo" : "Done"}
        </button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
