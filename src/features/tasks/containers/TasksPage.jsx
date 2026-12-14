import { AsyncContent, Card, ErrorMessage } from '../../../shared/components';
import { useDocumentTitle } from '../../../shared/hooks';
import { useTasks } from '../model/useTasks';
import { TaskFilters } from '../components/TaskFilters';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';

/** CONTAINER: gets everything from the useTasks hook and passes it to presenters. */
export function TasksPage() {
  useDocumentTitle('Projects & Tasks');
  const t = useTasks();

  return (
    <div className="page">
      <h2>Projects & Tasks</h2>
      <AsyncContent status={t.status} error={t.error} onRetry={t.reload}>
        <Card title="Add a task">
          <TaskForm projects={t.projects} onSubmit={t.add} />
        </Card>
        {t.mutationError && <ErrorMessage message={t.mutationError} onRetry={t.dismissError} retryLabel="Dismiss" />}
        <Card title={`Tasks (${t.tasks.length})`}>
          <TaskFilters projects={t.projects} filters={t.filters} onChange={t.setFilter} />
          <TaskList tasks={t.tasks} projects={t.projects} onStatusChange={t.changeStatus} onDelete={t.remove} />
        </Card>
      </AsyncContent>
    </div>
  );
}
