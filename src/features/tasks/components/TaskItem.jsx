import { STATUS_LABELS, TASK_STATUSES } from '../model/tasksSlice';

/** PRESENTER: one row of the task list. */
export function TaskItem({ task, project, onStatusChange, onDelete }) {
  return (
    <li className={`task-item status-${task.status}`}>
      <span className="project-dot" style={{ background: project?.color }} title={project?.name} />
      <div className="task-main">
        <span className="task-title">{task.title}</span>
        <span className="muted small">
          {project?.name} · created {task.createdAt}
        </span>
      </div>
      <span className={`badge priority-${task.priority}`}>{task.priority}</span>
      <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)}>
        {TASK_STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </select>
      <button className="icon-btn" onClick={() => onDelete(task.id)} title="Delete task">🗑</button>
    </li>
  );
}
