import { TaskItem } from './TaskItem';

/** PRESENTER: list of tasks. */
export function TaskList({ tasks, projects, onStatusChange, onDelete }) {
  if (tasks.length === 0) return <p className="muted">No tasks match the filters.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          project={projects.find((p) => p.id === task.projectId)}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
